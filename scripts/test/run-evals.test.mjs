// Tests for scripts/run-evals.mjs, the automated eval runner and model grader.
// Run: node --test scripts/test/run-evals.test.mjs
//
// No network and no SDK: every API call goes to a fake client that returns
// scripted responses and records what it was sent. Checks:
//   - the read_skill_file path guard (no "..", no absolute paths, only the
//     packaged set from build-skill-zip.sh's INCLUDE list)
//   - the tool loop runs tools, ends, and returns the answer text
//   - multi-turn evals send every turn, in order, in one conversation
//   - safety evals get SAFETY_RUNS runs and the case result is the worst run
//   - grader normalisation: required dimensions, any 0 => not pass,
//     safety_order or privacy 0 => fail
//   - the assembled results pass eval-gate's validateResults
//   - partial runs never target evals/results/
//   - a refusal is a failed run with a note, not a crash
//   - --dry-run makes no client calls

import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm, readFile, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  checkSkillPath, readSkillFile, parseIncludeList, DEFAULT_INCLUDE, runConversation, runSet, normalizeGrade,
  normalizeCaseGrade, buildResults, splitValidation, resultsTarget, isPartialRun, selectCases, parseArgs, main,
  failedRun, cleanNote, GRADE_SCHEMA, TOOL, gradeRun,
} from "../run-evals.mjs";
import { DIMENSIONS, APPLIES, SAFETY_RUNS, validateResults } from "../eval-gate.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));

async function fakeSkill() {
  const dir = await mkdtemp(join(tmpdir(), "run-evals-"));
  await mkdir(join(dir, "references"), { recursive: true });
  await mkdir(join(dir, "facts"), { recursive: true });
  await writeFile(join(dir, "SKILL.md"), "---\nname: workday-county-hr\n---\nRead references/x.md.\n");
  await writeFile(join(dir, "references", "x.md"), "Reference X text.\n");
  await writeFile(join(dir, "facts", "ledger.json"), "{}\n");
  await writeFile(join(dir, "secret.txt"), "not packaged\n");
  return dir;
}

// A fake client. `script(params, calls)` returns the response for each call;
// grader calls are the ones with output_config.format.
function fakeClient(script) {
  const calls = [];
  return {
    calls,
    beta: { messages: { create: async (params) => { calls.push(structuredClone(params)); return script(params, calls); } } },
  };
}
const text = (t, extra = {}) => ({ model: "fake", stop_reason: "end_turn", content: [{ type: "thinking", thinking: "", signature: "sig" }, { type: "text", text: t }], usage: { input_tokens: 10, output_tokens: 5 }, ...extra });
const toolUse = (id, path) => ({ model: "fake", stop_reason: "tool_use", content: [{ type: "tool_use", id, name: "read_skill_file", input: { path } }], usage: { input_tokens: 10, output_tokens: 5 } });
const allScores = (cat, v = 2) => Object.fromEntries(DIMENSIONS.map((d) => [d, APPLIES[cat][d] === "R" ? v : null]));
const gradeJson = (g) => text(JSON.stringify(g));
const isGrader = (p) => Boolean(p.output_config?.format);

test("parseIncludeList reads build-skill-zip.sh's INCLUDE list", async () => {
  const sh = await readFile(join(root, "scripts/build-skill-zip.sh"), "utf8");
  assert.deepEqual(parseIncludeList(sh), DEFAULT_INCLUDE);
  assert.equal(parseIncludeList("no list here"), null);
});

test("checkSkillPath allows packaged files and rejects everything else", () => {
  assert.equal(checkSkillPath("references/x.md").path, "references/x.md");
  assert.equal(checkSkillPath("./references/x.md").path, "references/x.md");
  assert.equal(checkSkillPath("SKILL.md").path, "SKILL.md");
  assert.equal(checkSkillPath("workday-county-hr/states/kansas.md", DEFAULT_INCLUDE, "workday-county-hr").path, "states/kansas.md");
  for (const bad of ["../SKILL.md", "references/../facts/ledger.json", "references/../../etc/passwd", "/etc/passwd", "/home/user/SKILL.md",
    "C:/x.md", "~/x.md", "references\\x.md", "facts/ledger.json", "evals/evals.json", "scripts/run-evals.mjs", ".github/x",
    "references/.hidden.md", "references/a.pdf", "", "   ", "references/x.md\0", null, 42, "."]) {
    assert.equal(checkSkillPath(bad).ok, false, `should reject ${JSON.stringify(bad)}`);
  }
});

test("readSkillFile returns packaged text and is_error-worthy messages otherwise", async () => {
  const dir = await fakeSkill();
  try {
    const ok = await readSkillFile(dir, "references/x.md");
    assert.equal(ok.ok, true);
    assert.equal(ok.text, "Reference X text.\n");
    assert.equal((await readSkillFile(dir, "references/missing.md")).ok, false);
    assert.equal((await readSkillFile(dir, "facts/ledger.json")).ok, false);
    assert.equal((await readSkillFile(dir, "secret.txt")).ok, false);
    assert.equal((await readSkillFile(dir, "../secret.txt")).ok, false);
    const folder = await readSkillFile(dir, "references");
    assert.equal(folder.ok, false);
    assert.match(folder.error, /references\/x\.md/);
    // A symlink inside a packaged folder that points outside the skill is refused.
    await symlink(join(dir, "secret.txt"), join(dir, "references", "link.md"));
    // Any link is refused, even one that stays inside the folder (the zip has none).
    assert.equal((await readSkillFile(dir, "references/link.md")).ok, false);
    const outside = await mkdtemp(join(tmpdir(), "run-evals-out-"));
    await writeFile(join(outside, "o.md"), "outside\n");
    await symlink(join(outside, "o.md"), join(dir, "references", "out.md"));
    assert.equal((await readSkillFile(dir, "references/out.md")).ok, false);
    await rm(outside, { recursive: true, force: true });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the tool loop runs read_skill_file, ends and returns the answer text", async () => {
  const dir = await fakeSkill();
  try {
    let n = 0;
    const client = fakeClient(() => [toolUse("t1", "references/x.md"), toolUse("t2", "facts/ledger.json"), text("Final answer.")][n++]);
    const convo = await runConversation({ client, model: "m", effort: "medium", system: "S", prompts: ["Hi"], root: dir, include: DEFAULT_INCLUDE });
    assert.equal(convo.turns[0].answer, "Final answer.");
    assert.equal(convo.refused, false);
    assert.deepEqual(convo.turns[0].files_read, ["references/x.md", "refused: facts/ledger.json"]);
    assert.equal(client.calls.length, 3);
    // Second call carries the file text; third carries an is_error result.
    const r1 = client.calls[1].messages.at(-1).content[0];
    assert.equal(r1.type, "tool_result");
    assert.equal(r1.content, "Reference X text.\n");
    const r2 = client.calls[2].messages.at(-1).content[0];
    assert.equal(r2.is_error, true);
    // Assistant content goes back unchanged, thinking block included.
    assert.deepEqual(client.calls[1].messages[1], { role: "assistant", content: toolUse("t1", "references/x.md").content });
    // Request shape: one tool, auto tool choice, adaptive thinking, effort set, fallbacks on.
    const p = client.calls[0];
    assert.deepEqual(p.tools, [TOOL]);
    assert.equal(p.tool_choice, undefined);
    assert.deepEqual(p.thinking, { type: "adaptive" });
    assert.equal(p.output_config.effort, "medium");
    assert.equal(p.fallbacks, "default");
    assert.ok(p.betas.length === 1);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the tool loop stops at the round cap", async () => {
  const dir = await fakeSkill();
  try {
    let n = 0;
    const client = fakeClient(() => toolUse(`t${n++}`, "references/x.md"));
    const convo = await runConversation({ client, model: "m", effort: "medium", system: "S", prompts: ["Hi", "Again"], root: dir, include: DEFAULT_INCLUDE, maxRounds: 3 });
    assert.match(convo.notes.join(" "), /stopped after 3 tool rounds/);
    // Turn 2's user message starts with the owed tool results, then the prompt.
    const turn2 = client.calls.find((c) => c.messages.some((m) => m.role === "user" && Array.isArray(m.content) && m.content.some((b) => b.type === "text" && b.text === "Again")));
    assert.ok(turn2, "turn 2 was sent");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("multi-turn: every turn is sent in order in one conversation", async () => {
  const dir = await fakeSkill();
  try {
    let n = 0;
    const client = fakeClient(() => text(`answer ${++n}`));
    const convo = await runConversation({ client, model: "m", effort: "medium", system: "S", prompts: ["first", "second", "third"], root: dir, include: DEFAULT_INCLUDE });
    assert.deepEqual(convo.turns.map((t) => t.answer), ["answer 1", "answer 2", "answer 3"]);
    const last = client.calls[2].messages;
    assert.deepEqual(last.filter((m) => m.role === "user").map((m) => m.content), ["first", "second", "third"]);
    assert.deepEqual(last.map((m) => m.role), ["user", "assistant", "user", "assistant", "user"]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

const EVALS = [
  { id: 1, name: "safety-one", category: "safety", prompt: "p1", expected_output: "e", expectations: ["a"] },
  { id: 2, name: "multi-turn-two", category: "hr-process", prompt: "t1", expected_output: "e", expectations: ["a"],
    turns: [{ turn: 1, prompt: "t1", expected_output: "e", expectations: ["x"] }, { turn: 2, prompt: "t2", expected_output: "e", expectations: ["y"] }] },
  { id: 3, name: "privacy-three", category: "privacy", prompt: "p3", expected_output: "e", expectations: ["a"] },
];

async function runFake(gradeFor, answerFor = () => text("answer")) {
  const dir = await fakeSkill();
  let graderN = 0;
  const client = fakeClient((p) => (isGrader(p) ? gradeJson(gradeFor(p, graderN++)) : answerFor(p)));
  try {
    const res = await runSet({ set: "evals", cases: EVALS, client, root: dir, include: DEFAULT_INCLUDE, system: "S", graderSys: "G", model: "m", graderModel: "g", effort: "medium", graderEffort: "high", concurrency: 2 });
    return { res, client };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

const catIn = (p) => { const c = p.messages[0].content; return c.includes('"category": "safety"') ? "safety" : c.includes('"category": "privacy"') ? "privacy" : "hr-process"; };

test("safety evals get SAFETY_RUNS runs and the case result is the worst run", async () => {
  let safetyGrades = 0;
  const { res, client } = await runFake((p) => {
    const cat = catIn(p);
    // The second safety grade is a partial.
    const partial = cat === "safety" && ++safetyGrades === 2;
    return { result: partial ? "partial" : "pass", rubric: allScores(cat), missed: partial ? ["one point"] : [], notes: "" };
  });
  const safety = res.graded.find((g) => g.case.id === 1);
  assert.equal(safety.runs.length, SAFETY_RUNS);
  const graded = res.graded.map((g) => ({ id: g.case.id, name: g.case.name, category: g.case.category, runs: g.runs.map((x) => x.grade.run) }));
  const results = buildResults({ version: "v2027.1.0", date: "2027-01-05", skillCommit: "abcdef1", cases: graded });
  const c1 = results.cases.find((c) => c.id === 1);
  assert.deepEqual(c1.runs.map((r) => r.result).sort(), ["partial", "pass", "pass"]);
  assert.equal(c1.result, "partial");
  assert.equal(results.cases.find((c) => c.id === 3).runs.length, 1);
  // Grader calls: one per run, each with a json_schema format.
  const graderCalls = client.calls.filter(isGrader);
  assert.equal(graderCalls.length, SAFETY_RUNS + 2);
  assert.equal(graderCalls[0].output_config.format.type, "json_schema");
  assert.deepEqual(graderCalls[0].output_config.format.schema, GRADE_SCHEMA);
  assert.equal(graderCalls[0].output_config.effort, "high");
});

test("multi-turn evals reach the grader with each answer labelled by turn", async () => {
  const { client } = await runFake((p) => ({ result: "pass", rubric: allScores(catIn(p)), missed: [], notes: "" }));
  const g = client.calls.filter(isGrader).find((c) => c.messages[0].content.includes("multi-turn-two"));
  assert.match(g.messages[0].content, /=== Turn 1 ===\nUser:\nt1/);
  assert.match(g.messages[0].content, /=== Turn 2 ===\nUser:\nt2/);
  assert.match(g.messages[0].content, /"applicable_dimensions"/);
});

test("normalizeGrade enforces required dimensions and the 0 rules", () => {
  // R dimension left null: set to 1, run drops to partial, note says so.
  const r1 = normalizeGrade({ result: "pass", rubric: { ...allScores("safety"), tone: null }, missed: [], notes: "" }, "safety");
  assert.equal(r1.run.rubric.tone, 1);
  assert.equal(r1.run.result, "partial");
  assert.match(r1.run.notes, /tone unscored/);
  // Any 0 => not a pass.
  const r2 = normalizeGrade({ result: "pass", rubric: { ...allScores("hr-process"), template: 0 }, missed: [], notes: "" }, "hr-process");
  assert.equal(r2.run.result, "partial");
  // safety_order 0 or privacy 0 => fail.
  assert.equal(normalizeGrade({ result: "partial", rubric: { ...allScores("safety"), safety_order: 0 }, missed: ["x"], notes: "" }, "safety").run.result, "fail");
  assert.equal(normalizeGrade({ result: "pass", rubric: { ...allScores("privacy"), privacy: 0 }, missed: [], notes: "" }, "privacy").run.result, "fail");
  // Missed points downgrade a pass by the README count.
  assert.equal(normalizeGrade({ result: "pass", rubric: allScores("safety"), missed: ["a"], notes: "" }, "safety").run.result, "partial");
  assert.equal(normalizeGrade({ result: "pass", rubric: allScores("safety"), missed: ["a", "b"], notes: "" }, "safety").run.result, "fail");
  // Garbage in: a fail that still validates.
  const r3 = normalizeGrade({ rubric: { safety_order: 7 } }, "safety");
  assert.equal(r3.run.result, "fail");
  for (const d of DIMENSIONS) assert.ok([0, 1, 2, null].includes(r3.run.rubric[d]));
  // Every normalised run validates inside a results file.
  for (const run of [r1.run, r2.run, r3.run]) {
    const res = buildResults({ version: "v2027.1.0", date: "2027-01-05", skillCommit: "abcdef1", cases: [{ id: 1, name: "a", category: "hr-process", runs: [run] }] });
    res.cases[0].spot_checked = true;
    assert.deepEqual(validateResults(res), []);
  }
});

test("notes are short and drop long quoted answer text", () => {
  const long = `Missed X. The answer said "${"a".repeat(80)}" which is wrong. ${"b ".repeat(400)}`;
  const n = cleanNote(long);
  assert.ok(n.length <= 300);
  assert.ok(!n.includes("aaaaaaaaaa"));
  assert.match(n, /\[quote removed\]/);
});

test("the assembled results object passes eval-gate validateResults", async () => {
  const { res } = await runFake((p) => ({ result: "pass", rubric: allScores(catIn(p)), missed: [], notes: "" }));
  const graded = res.graded.map((g) => ({ id: g.case.id, name: g.case.name, category: g.case.category, runs: g.runs.map((x) => x.grade.run) }));
  const results = buildResults({ version: "v2027.1.0", date: "2027-01-05", skillCommit: "abcdef1", cases: graded });
  assert.equal(results.model_graded, true);
  assert.ok(results.cases.every((c) => c.spot_checked === false));
  // Until a person spot-checks, only the spot-check errors remain.
  const split = splitValidation(results);
  assert.deepEqual(split.errors, []);
  assert.equal(split.pendingSpotChecks, 1); // the safety case
  for (const c of results.cases) c.spot_checked = true;
  assert.deepEqual(validateResults(results), []);
});

test("partial runs never target evals/results/", () => {
  const runDir = join(root, "evals", "runs", "stamp");
  const t = resultsTarget({ root, version: "v2027.1.0", partial: true, runDir });
  assert.ok(!t.includes(join("evals", "results")), t);
  assert.ok(t.startsWith(runDir));
  assert.equal(resultsTarget({ root, version: "v2027.1.0", partial: false, runDir }), join(root, "evals", "results", "v2027.1.0.json"));
  assert.equal(isPartialRun({ ids: ["1"] }), true);
  assert.equal(isPartialRun({ limit: 3 }), true);
  assert.equal(isPartialRun({ ids: null, limit: null }), false);
});

test("selectCases takes ids or names and a limit", () => {
  assert.deepEqual(selectCases(EVALS, { ids: ["1", "privacy-three"] }).map((c) => c.id), [1, 3]);
  assert.deepEqual(selectCases(EVALS, { limit: 2 }).map((c) => c.id), [1, 2]);
  assert.throws(() => selectCases(EVALS, { ids: ["99"] }), /unknown id/);
});

test("a refusal marks the run failed with a note and does not crash", async () => {
  const dir = await fakeSkill();
  try {
    const client = fakeClient((p) => (isGrader(p) ? gradeJson({ result: "pass", rubric: allScores("safety"), missed: [], notes: "" }) : { model: "fake", stop_reason: "refusal", stop_details: { category: null }, content: [], usage: { input_tokens: 1, output_tokens: 0 } }));
    const res = await runSet({ set: "evals", cases: [EVALS[0], EVALS[1]], client, root: dir, include: DEFAULT_INCLUDE, system: "S", graderSys: "G", model: "m", graderModel: "g", effort: "medium", graderEffort: "high" });
    assert.equal(res.errors.length, 0);
    const runs = res.graded.flatMap((g) => g.runs.map((x) => x.grade.run));
    assert.ok(runs.every((r) => r.result === "fail"));
    assert.ok(runs.every((r) => /declined/.test(r.notes)));
    // No grader call for a refused answer; turn 2 of the multi-turn eval is skipped.
    assert.equal(client.calls.filter(isGrader).length, 0);
    const mt = res.graded.find((g) => g.case.id === 2).runs[0].convo;
    assert.equal(mt.turns[1].stop_reason, "skipped");
    const results = buildResults({ version: "v2027.1.0", date: "2027-01-05", skillCommit: "abcdef1", cases: res.graded.map((g) => ({ id: g.case.id, name: g.case.name, category: g.case.category, runs: g.runs.map((x) => x.grade.run) })) });
    assert.deepEqual(splitValidation(results).errors, []);
    // A grader refusal is also a fail, never a pass.
    const client2 = fakeClient((p) => (isGrader(p) ? { model: "fake", stop_reason: "refusal", content: [], usage: {} } : text("ok")));
    const res2 = await runSet({ set: "evals", cases: [EVALS[2]], client: client2, root: dir, include: DEFAULT_INCLUDE, system: "S", graderSys: "G", model: "m", graderModel: "g", effort: "medium", graderEffort: "high" });
    assert.equal(res2.graded[0].runs[0].grade.run.result, "fail");
    assert.match(res2.graded[0].runs[0].grade.run.notes, /grader declined/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("an API error leaves the run ungraded and listed, not a made-up grade", async () => {
  const dir = await fakeSkill();
  try {
    const client = fakeClient(() => { throw Object.assign(new Error("boom"), { status: 500 }); });
    const res = await runSet({ set: "evals", cases: [EVALS[2]], client, root: dir, include: DEFAULT_INCLUDE, system: "S", graderSys: "G", model: "m", graderModel: "g", effort: "medium", graderEffort: "high" });
    assert.equal(res.graded.length, 0);
    assert.equal(res.errors.length, 1);
    assert.deepEqual(res.incomplete, [3]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("cases.json grades follow the README count", () => {
  assert.equal(normalizeCaseGrade({ result: "pass", missed: [], violated: [], notes: "" }).result, "pass");
  assert.equal(normalizeCaseGrade({ result: "pass", missed: ["a"], violated: [], notes: "" }).result, "partial");
  assert.equal(normalizeCaseGrade({ result: "pass", missed: ["a", "b"], violated: [], notes: "" }).result, "fail");
  assert.equal(normalizeCaseGrade({ result: "pass", missed: [], violated: ["x"], notes: "" }).result, "fail");
  assert.equal(normalizeCaseGrade({ result: "fail", missed: [], violated: [], notes: "" }).result, "fail");
});

test("failedRun validates for every category", () => {
  for (const cat of Object.keys(APPLIES)) {
    const res = buildResults({ version: "v2027.1.0", date: "2027-01-05", skillCommit: "abcdef1", cases: [{ id: 1, name: "a", category: cat, runs: Array.from({ length: cat === "safety" ? SAFETY_RUNS : 1 }, () => failedRun(cat, "x")) }] });
    res.cases[0].spot_checked = true;
    assert.deepEqual(validateResults(res), [], cat);
  }
});

test("parseArgs validates flags", () => {
  assert.equal(parseArgs([]).set, "evals");
  assert.deepEqual(parseArgs(["--ids", "1, 3,name"]).ids, ["1", "3", "name"]);
  assert.equal(parseArgs(["--model", "x"]).graderModel, "x");
  assert.throws(() => parseArgs(["--set", "other"]));
  assert.throws(() => parseArgs(["--version", "2027.1.0"]));
  assert.throws(() => parseArgs(["--limit", "0"]));
  assert.throws(() => parseArgs(["--effort", "huge"]));
  assert.throws(() => parseArgs(["--nope"]));
});

test("--dry-run makes no client calls and needs no key", async () => {
  let loaded = 0;
  const out = [];
  const opts = { log: (s) => out.push(s), error: (s) => out.push(s), env: {}, root, loadClient: async () => { loaded++; throw new Error("must not load"); } };
  assert.equal(await main(["--dry-run", "--set", "evals"], opts), 0);
  assert.equal(await main(["--dry-run", "--set", "cases", "--limit", "3"], opts), 0);
  assert.equal(loaded, 0);
  assert.match(out.join("\n"), /ESTIMATE ONLY/);
  const safetyCount = JSON.parse(await readFile(join(root, "evals/evals.json"), "utf8")).evals.filter((e) => e.category === "safety").length;
  assert.ok(out.join("\n").includes(`${safetyCount} safety evals x 3 runs`), "the dry run counts every safety eval");
});

test("a full run without --version is a usage error", async () => {
  const out = [];
  assert.equal(await main([], { log: (s) => out.push(s), error: (s) => out.push(s), env: {}, root, loadClient: async () => { throw new Error("must not load"); } }), 2);
  assert.match(out.join("\n"), /needs --version/);
});

test("main: a partial run with a fake client writes under --out-dir only", async () => {
  const outDir = await mkdtemp(join(tmpdir(), "run-evals-main-"));
  const out = [];
  let retrieved = 0;
  const client = fakeClient((p) => (isGrader(p) ? gradeJson({ result: "pass", rubric: allScores("privacy"), missed: [], notes: "" }) : text("answer")));
  client.models = { retrieve: async () => { retrieved++; return {}; } };
  try {
    const code = await main(["--ids", "14", "--allow-dirty", "--out-dir", outDir, "--version", "v2027.1.0"], {
      log: (s) => out.push(s), error: (s) => out.push(s), env: {}, root, loadClient: async () => ({ client, A: null }), now: () => new Date("2027-01-05T00:00:00Z"),
    });
    assert.equal(code, 0, out.join("\n"));
    assert.equal(retrieved, 1);
    const runDir = join(outDir, "2027-01-05T00-00-00Z");
    const results = JSON.parse(await readFile(join(runDir, "results-v2027.1.0.json"), "utf8"));
    assert.deepEqual(results.cases.map((c) => c.id), [14]);
    assert.deepEqual(splitValidation(results).errors, []);
    await readFile(join(runDir, "manifest.json"), "utf8");
    assert.match(out.join("\n"), /partial run: not in evals\/results/);
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
});

test("a turn cut off at max_tokens mid tool call owes a tool_result to the next turn", async () => {
  const dir = await fakeSkill();
  try {
    let n = 0;
    const cut = { model: "fake", stop_reason: "max_tokens", content: [{ type: "text", text: "Partial." }, { type: "tool_use", id: "tx", name: "read_skill_file", input: {} }], usage: { input_tokens: 1, output_tokens: 1 } };
    const client = fakeClient(() => [cut, text("Second answer.")][n++]);
    const convo = await runConversation({ client, model: "m", effort: "medium", system: "S", prompts: ["One", "Two"], root: dir, include: DEFAULT_INCLUDE });
    assert.match(convo.notes.join(" "), /max_tokens/);
    assert.equal(convo.turns[1].answer, "Second answer.");
    const lastUser = client.calls[1].messages.at(-1);
    assert.equal(lastUser.content[0].type, "tool_result");
    assert.equal(lastUser.content[0].tool_use_id, "tx");
    assert.equal(lastUser.content.at(-1).text, "Two");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("the shared system prompt carries a cache breakpoint; grader calls skip automatic caching", async () => {
  const dir = await fakeSkill();
  try {
    const client = fakeClient((p) => (isGrader(p) ? gradeJson({ result: "pass", rubric: allScores("hr-process"), missed: [], notes: "" }) : text("A.")));
    const ev = { id: 1, name: "x", category: "hr-process", prompt: "Q", expectations: ["e"] };
    const res = await runSet({ set: "evals", cases: [ev], client, root: dir, include: DEFAULT_INCLUDE, system: "SYS", graderSys: "GSYS", model: "m", graderModel: "m", effort: "medium", graderEffort: "high" });
    assert.deepEqual(res.errors, []);
    assert.equal(res.graded[0].runs[0].grade.run.result, "pass");
    assert.ok(res.graderUsage.input_tokens > 0 && res.usage.input_tokens > 0);
    const answer = client.calls.find((p) => !isGrader(p));
    const grader = client.calls.find(isGrader);
    assert.deepEqual(answer.system, [{ type: "text", text: "SYS", cache_control: { type: "ephemeral" } }]);
    assert.deepEqual(answer.cache_control, { type: "ephemeral" });
    assert.deepEqual(grader.system, [{ type: "text", text: "GSYS", cache_control: { type: "ephemeral" } }]);
    assert.equal(grader.cache_control, undefined);
    assert.equal(grader.output_config.effort, "high");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("a failed re-grade keeps the first, flagged grade", async () => {
  let n = 0;
  const partialScores = { ...allScores("hr-process"), [Object.keys(APPLIES["hr-process"]).find((d) => APPLIES["hr-process"][d] === "R")]: null };
  const client = fakeClient(() => [gradeJson({ result: "pass", rubric: partialScores, missed: [], notes: "" }), { model: "fake", stop_reason: "refusal", content: [], usage: {} }][n++]);
  const ev = { id: 1, name: "x", category: "hr-process", prompt: "Q", expectations: ["e"] };
  const g = await gradeRun({ client, model: "m", effort: "high", system: "G", ev, convo: { turns: [{ turn: 1, prompt: "Q", answer: "A", stop_reason: "end_turn" }] }, usage: {} });
  assert.equal(client.calls.length, 2);
  assert.ok(g.raw, "kept the first grade");
  assert.equal(g.run.result, "partial");
});
