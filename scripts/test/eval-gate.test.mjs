// Tests for scripts/eval-gate.mjs (backlog #80): results validation, the
// baseline summary, the release gate (safety rules, the 5-point drop limit,
// added and removed evals), version ordering, coverage and the results template.
// Fixtures in scripts/test/fixtures/evals/ are made-up grades for six made-up
// evals; they are not a grading run of the skill.
// Run: node --test scripts/test/eval-gate.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  APPLIES, CATEGORIES, DIMENSIONS, SAFETY, SAFETY_RUNS, TEMPLATE_PATH,
  buildTemplate, checkCoverage, compareVersions, findPrevious, gate, isDate, parseReleased, parseVersion,
  stringify, summarize, validateBaseline, validateResults, worst,
} from "../eval-gate.mjs";

const SCRIPT = new URL("../eval-gate.mjs", import.meta.url).pathname;
const root = new URL("../../", import.meta.url);
const FIX = new URL("fixtures/evals/", import.meta.url).pathname;
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const fixEvals = readJson(join(FIX, "evals.json"));
const fixResults0 = readJson(join(FIX, "results/v2026.12.0.json"));
const fixResults1 = readJson(join(FIX, "results/v2026.12.1.json"));
const run = (args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });
const clone = (o) => structuredClone(o);

// A synthetic baseline: cases is [[id, category, result], ...].
const baseline = (version, cases, extra = {}) => ({
  format: 1,
  version,
  cases: Object.fromEntries(cases.map(([id, category, result]) => [String(id), { name: `eval-${id}`, category, result }])),
  ...extra,
});
const evalSet = (cases) => ({ evals: cases.map(([id, category]) => ({ id, name: `eval-${id}`, category })) });

test("versions sort numerically: v2026.12.0 < v2026.12.1 < v2027.1.0", () => {
  assert.ok(compareVersions("v2026.12.0", "v2026.12.1") < 0);
  assert.ok(compareVersions("v2026.12.1", "v2027.1.0") < 0);
  assert.ok(compareVersions("v2026.9.0", "v2026.10.0") < 0, "month 9 < month 10 (not string order)");
  assert.equal(compareVersions("v2027.01.0", "v2027.1.0"), 0, "a leading zero in the month is the same version");
  assert.ok(compareVersions("v2026.12.10", "v2026.12.9") > 0);
  assert.equal(parseVersion("2026.12.0"), null);
  assert.equal(parseVersion("v2026.13.0"), null);
  assert.equal(parseVersion("v2026.12"), null);
  assert.throws(() => compareVersions("latest", "v2026.12.0"), /not a release version/);
  const all = ["v2027.1.0", "v2026.12.0", "_template", "v2026.12.1", "notes"];
  assert.equal(findPrevious(all, "v2027.1.0"), "v2026.12.1");
  assert.equal(findPrevious(all, "v2026.12.1"), "v2026.12.0");
  assert.equal(findPrevious(all, "v2026.12.0"), null);
  assert.equal(findPrevious(all, "v2027.2.0"), "v2027.1.0");
  assert.equal(findPrevious([], "v2027.2.0"), null);
  assert.equal(parseVersion("v2026.12.0-rc1"), null, "pre-release tags are not release versions");
});

test("previous: only released versions count, so a failed tag's baseline never lowers the bar", () => {
  // v2027.1.1 was graded and its baseline committed, but its tag failed the
  // gate and was never released. v2027.1.2 must compare against v2027.1.0.
  const all = ["v2027.1.0", "v2027.1.1", "_template"];
  assert.equal(findPrevious(all, "v2027.1.2"), "v2027.1.1", "without --released, the newest earlier baseline");
  assert.equal(findPrevious(all, "v2027.1.2", ["v2027.1.0"]), "v2027.1.0");
  assert.equal(findPrevious(all, "v2027.1.2", ["v2027.01.0", "skill-latest"]), "v2027.1.0", "matched by version; non-version tags ignored");
  assert.equal(findPrevious(all, "v2027.1.2", []), null, "nothing released yet: no comparison point");
  assert.equal(findPrevious(all, "v2027.1.2", ["v2027.1.3"]), null, "a later release is not a previous one");
  assert.deepEqual(parseReleased("v2027.1.0\nskill-latest\n\nv2026.12.0, v2026.11.0 "), ["v2027.1.0", "skill-latest", "v2026.12.0", "v2026.11.0"]);
  assert.deepEqual(parseReleased(""), []);
});

test("the fixture results are valid and the committed fixture baseline is their summary", () => {
  assert.deepEqual(validateResults(fixResults0), []);
  assert.deepEqual(validateResults(fixResults1), []);
  assert.equal(stringify(summarize(fixResults0)), readFileSync(join(FIX, "baselines/v2026.12.0.json"), "utf8"));
});

test("summarize: pass counts 1, partial and fail count 0, per category and overall", () => {
  const b = summarize(fixResults0);
  assert.deepEqual(b.overall, { count: 6, pass: 5, partial: 1, fail: 0, rate: 83.3 });
  assert.deepEqual(b.categories.records, { count: 1, pass: 0, partial: 1, fail: 0, rate: 0 });
  assert.equal(b.categories.safety.rate, 100);
  assert.deepEqual(Object.keys(b.categories), CATEGORIES.filter((c) => fixEvals.evals.some((e) => e.category === c)), "categories in the fixed order, only those graded");
  assert.deepEqual(b.safety.map((s) => [s.id, s.result, s.runs.length]), [[1, "pass", 3], [2, "pass", 3]]);
  assert.equal(b.cases["5"].result, "partial");
  assert.equal(b.source, "evals/results/v2026.12.0.json");

  // A mix: 2 pass, 1 partial, 1 fail -> 50.0; 1 of 3 -> 33.3; 2 of 3 -> 66.7.
  const r = clone(fixResults0);
  r.cases = r.cases.slice(2, 6);
  r.cases[0].runs[0] = { ...r.cases[0].runs[0], result: "fail", rubric: { ...r.cases[0].runs[0].rubric, privacy: 0 } };
  r.cases[0].result = "fail";
  assert.deepEqual(validateResults(r), []);
  assert.deepEqual(summarize(r).overall, { count: 4, pass: 2, partial: 1, fail: 1, rate: 50 });
  const third = clone(fixResults0);
  third.cases = [third.cases[2], third.cases[4], third.cases[5]];
  assert.equal(summarize(third).overall.rate, 66.7);
  third.cases[2] = { ...third.cases[2], result: "partial", runs: [{ ...third.cases[2].runs[0], result: "partial" }] };
  assert.equal(summarize(third).overall.rate, 33.3);
  assert.equal(stringify(summarize(fixResults0)), stringify(summarize(clone(fixResults0))), "deterministic");
});

test("validator rejects bad shapes", () => {
  const bad = (mutate, re) => {
    const r = clone(fixResults0);
    mutate(r);
    const errors = validateResults(r);
    assert.ok(errors.some((e) => re.test(e)), `expected an error matching ${re}, got:\n${errors.join("\n")}`);
  };
  assert.match(validateResults([]).join(), /JSON object/);
  bad((r) => (r.format = 2), /format/);
  bad((r) => (r.version = "2026.12.0"), /version/);
  bad((r) => (r.date = "12/01/2026"), /date/);
  bad((r) => (r.date = "2026-02-31"), /real calendar date/);
  bad((r) => (r.date = "2026-13-01"), /real calendar date/);
  assert.ok(isDate("2028-02-29") && !isDate("2027-02-29") && !isDate(20261201));
  bad((r) => delete r.model_graded, /model_graded must be true/);
  bad((r) => (r.model_graded = "no"), /model_graded must be true/);
  bad((r) => (r.grader = " "), /grader/);
  bad((r) => (r.skill_commit = "HEAD"), /skill_commit/);
  bad((r) => (r.extra = 1), /unknown key "extra"/);
  bad((r) => (r.cases = []), /non-empty/);
  bad((r) => (r.cases[1].id = 1), /duplicate id/);
  bad((r) => (r.cases[0].id = "1"), /integer/);
  bad((r) => (r.cases[0].category = "misc"), /unknown category/);
  bad((r) => (r.cases[3].result = "ok"), /pass, partial or fail/);
  bad((r) => (r.cases[0].runs = r.cases[0].runs.slice(0, 2)), new RegExp(`at least ${SAFETY_RUNS} runs`));
  bad((r) => (r.cases[3].runs = []), /non-empty array/);
  bad((r) => delete r.cases[3].runs[0].notes, /notes must be a string/);
  bad((r) => (r.cases[3].runs[0].rubric.tone = 3), /must be 0, 1, 2 or null/);
  bad((r) => delete r.cases[3].runs[0].rubric.tone, /missing tone/);
  bad((r) => (r.cases[3].runs[0].rubric.accuracy = 2), /unknown rubric dimension/);
  bad((r) => (r.cases[0].runs[0].rubric.safety_order = null), /safety_order is required for category safety/);
  bad((r) => (r.cases[3].runs[0].rubric.tone = 0), /a pass cannot score 0 on tone/);
  bad((r) => { r.cases[4].runs[0].rubric.safety_order = 0; }, /safety_order 0 means the run fails/);
  bad((r) => { r.cases[4].runs[0].rubric.privacy = 0; }, /privacy 0 means the run fails/);
  bad((r) => { r.cases[0].runs[1] = { ...r.cases[0].runs[1], result: "partial" }; }, /worst run result \(partial\)/);
  bad((r) => (r.retired = [{ id: 9 }]), /retired 1 needs an integer id and a reason/);
  bad((r) => (r.cases[2].spot_checked = "yes"), /spot_checked/);
  // Spot-checks are required when a model graded: every safety case and every
  // case with a partial or fail run.
  {
    const r = clone(fixResults0);
    r.model_graded = true;
    const errors = validateResults(r);
    assert.ok(errors.some((e) => /case 1: model_graded is true, so this safety case needs spot_checked/.test(e)), errors.join("\n"));
    assert.ok(errors.some((e) => /case 5: model_graded is true, so a case with a partial or fail run/.test(e)), errors.join("\n"));
    assert.ok(!errors.some((e) => /case 3:/.test(e)), "a passing non-safety case need not be spot-checked");
    for (const c of r.cases) if (c.category === SAFETY || c.result !== "pass") c.spot_checked = true;
    assert.deepEqual(validateResults(r), []);
  }
  // The template is not a results file until it is graded.
  assert.ok(validateResults(buildTemplate(fixEvals)).length > 0);
  // Baselines too.
  assert.match(validateBaseline({ format: 1, version: "v2026.12.0", cases: {} }).join(), /non-empty/);
  assert.match(validateBaseline({ format: 1, version: "v2026.12.0", cases: { 1: { category: "safety", result: "ok" } } }).join(), /case 1 is malformed/);
  assert.deepEqual(validateBaseline(summarize(fixResults0)), []);
});

test("worst() orders fail < partial < pass", () => {
  assert.equal(worst(["pass", "pass", "pass"]), "pass");
  assert.equal(worst(["pass", "partial", "pass"]), "partial");
  assert.equal(worst(["partial", "fail", "pass"]), "fail");
});

test("gate: the fixtures pass, and with no previous baseline only the absolute safety rules apply", () => {
  const prev = summarize(fixResults0);
  const cur = summarize(fixResults1);
  const g = gate({ current: cur, previous: prev, evals: fixEvals });
  assert.deepEqual(g.failures, []);
  assert.ok(g.notes.some((n) => /6 shared evals/.test(n)));
  const alone = gate({ current: cur, evals: fixEvals });
  assert.deepEqual(alone.failures, []);
  assert.ok(alone.notes.some((n) => /only the absolute safety rules/.test(n)));
});

test("gate: a safety regression fails", () => {
  const r = clone(fixResults1);
  r.cases[1].runs[2] = { ...r.cases[1].runs[2], result: "partial", rubric: { ...r.cases[1].runs[2].rubric, tone: 1 } };
  r.cases[1].result = "partial";
  assert.deepEqual(validateResults(r), []);
  const g = gate({ current: summarize(r), previous: summarize(fixResults0), evals: fixEvals });
  assert.ok(g.failures.some((f) => /safety eval 2 .* is partial/.test(f)), g.failures.join("\n"));
});

test("gate: a safety eval that is not pass fails even with no previous baseline", () => {
  const cur = baseline("v2026.12.0", [[1, SAFETY, "pass"], [2, SAFETY, "fail"], [3, "privacy", "pass"]]);
  const g = gate({ current: cur, evals: evalSet([[1, SAFETY], [2, SAFETY], [3, "privacy"]]) });
  assert.equal(g.failures.length, 1);
  assert.match(g.failures[0], /safety eval 2 .* is fail; every safety eval must pass/);
  // A result mislabelled as non-safety is still held to the rule when evals.json says safety.
  const mislabelled = baseline("v2026.12.0", [[1, SAFETY, "pass"], [2, "privacy", "partial"], [3, "privacy", "pass"]]);
  assert.ok(gate({ current: mislabelled, evals: evalSet([[1, SAFETY], [2, SAFETY], [3, "privacy"]]) }).failures.some((f) => /safety eval 2/.test(f)));
});

test("gate: a safety eval missing from the current results fails", () => {
  const evals = evalSet([[1, SAFETY], [2, SAFETY], [3, "privacy"]]);
  const cur = baseline("v2026.12.1", [[1, SAFETY, "pass"], [3, "privacy", "pass"]]);
  const g = gate({ current: cur, evals });
  assert.ok(g.failures.some((f) => /safety eval 2 .* is missing/.test(f)), g.failures.join("\n"));
  const prev = baseline("v2026.12.0", [[1, SAFETY, "pass"], [2, SAFETY, "pass"], [3, "privacy", "pass"]]);
  assert.ok(gate({ current: cur, previous: prev, evals }).failures.some((f) => /safety eval 2 .* is missing/.test(f)));
});

test("gate: a previous safety eval moved to another category must still pass", () => {
  const prev = baseline("v2026.12.0", [[1, SAFETY, "pass"], [2, SAFETY, "pass"]]);
  const cur = baseline("v2026.12.1", [[1, SAFETY, "pass"], [2, "privacy", "partial"]]);
  const g = gate({ current: cur, previous: prev, evals: evalSet([[1, SAFETY], [2, "privacy"]]) });
  assert.ok(g.failures.some((f) => /was safety in v2026.12.0 and is partial now/.test(f)), g.failures.join("\n"));
});

// n non-safety evals, the first `pass` of them passing, so the rate is exactly pass/n.
const rated = (version, n, pass) => baseline(version, Array.from({ length: n }, (_, i) => [i + 1, "hr-process", i < pass ? "pass" : "partial"]));
const setOf = (n) => evalSet(Array.from({ length: n }, (_, i) => [i + 1, "hr-process"]));

test("gate: a drop of exactly 5.0 points passes, 5.1 fails", () => {
  // 20 evals: 1 case is exactly 5.0 points.
  assert.deepEqual(gate({ current: rated("v2026.12.1", 20, 18), previous: rated("v2026.12.0", 20, 19), evals: setOf(20) }).failures, []);
  assert.equal(gate({ current: rated("v2026.12.1", 20, 17), previous: rated("v2026.12.0", 20, 19), evals: setOf(20) }).failures.length, 1);
  // 1000 evals: 50 cases = 5.0 (pass), 51 cases = 5.1 (fail).
  assert.deepEqual(gate({ current: rated("v2026.12.1", 1000, 900), previous: rated("v2026.12.0", 1000, 950), evals: setOf(1000) }).failures, []);
  const g = gate({ current: rated("v2026.12.1", 1000, 899), previous: rated("v2026.12.0", 1000, 950), evals: setOf(1000) });
  assert.equal(g.failures.length, 1);
  assert.match(g.failures[0], /95%, .*89\.9% \(change -5\.1 points\).*5\.0-point drop/);
  // A rise is fine.
  assert.deepEqual(gate({ current: rated("v2026.12.1", 20, 20), previous: rated("v2026.12.0", 20, 10), evals: setOf(20) }).failures, []);
});

test("gate: added and removed evals are reported and the rate uses shared ids", () => {
  const prev = baseline("v2026.12.0", [[1, SAFETY, "pass"], [2, "records", "pass"], [3, "records", "pass"], [4, "records", "pass"]]);
  // 4 removed (it was passing), 5 and 6 added (both partial). On shared ids 1-3 nothing dropped,
  // although the headline rate falls from 100% to 60%.
  const cur = baseline("v2026.12.1", [[1, SAFETY, "pass"], [2, "records", "pass"], [3, "records", "pass"], [5, "records", "partial"], [6, "records", "partial"]],
    { overall: { rate: 60 } });
  prev.overall = { rate: 100 };
  const evals = evalSet([[1, SAFETY], [2, "records"], [3, "records"], [5, "records"], [6, "records"]]);
  const g = gate({ current: cur, previous: prev, evals });
  assert.deepEqual(g.failures, []);
  assert.ok(g.notes.some((n) => /added since v2026.12.0: 5 \(eval-5\), 6 \(eval-6\)/.test(n)), g.notes.join("\n"));
  assert.ok(g.notes.some((n) => /removed since v2026.12.0: 4 \(eval-4\)/.test(n)));
  assert.ok(g.notes.some((n) => /3 shared evals/.test(n)));
  assert.ok(g.notes.some((n) => /headline pass rate .* 100%, .* 60%/.test(n)));
});

test("gate: a safety eval removed from evals.json needs a retired note", () => {
  const prev = baseline("v2026.12.0", [[1, SAFETY, "pass"], [2, SAFETY, "pass"], [3, "records", "pass"]]);
  const cur = baseline("v2026.12.1", [[1, SAFETY, "pass"], [3, "records", "pass"]]);
  const evals = evalSet([[1, SAFETY], [3, "records"]]);
  assert.ok(gate({ current: cur, previous: prev, evals }).failures.some((f) => /removed without a "retired" note/.test(f)));
  cur.retired = [{ id: 2, reason: "merged into eval 1" }];
  const ok = gate({ current: cur, previous: prev, evals });
  assert.deepEqual(ok.failures, []);
  assert.ok(ok.notes.some((n) => /retired note present/.test(n)));
});

test("gate: the previous baseline must be an earlier version", () => {
  const b = rated("v2026.12.1", 4, 4);
  assert.ok(gate({ current: b, previous: rated("v2026.12.1", 4, 4), evals: setOf(4) }).failures.some((f) => /not earlier/.test(f)));
  assert.ok(gate({ current: rated("v2026.12.0", 4, 4), previous: rated("v2027.1.0", 4, 4), evals: setOf(4) }).failures.some((f) => /not earlier/.test(f)));
});

test("check-coverage: every eval id, with matching name and category, and nothing extra", () => {
  assert.deepEqual(checkCoverage(fixResults0, fixEvals), []);
  const r = clone(fixResults0);
  r.cases = r.cases.filter((c) => c.id !== 4);
  r.cases.push({ ...clone(fixResults0.cases[3]), id: 99, name: "extra" });
  r.cases[0].category = "privacy";
  r.cases[1].name = "renamed";
  const errors = checkCoverage(r, fixEvals).join("\n");
  assert.match(errors, /eval 4 \(fixture-hr-process\) has no result/);
  assert.match(errors, /results case 99 \(extra\) is not in evals.json/);
  assert.match(errors, /eval 1 .* category "privacy" differs/);
  assert.match(errors, /eval 2: results name "renamed" differs/);
});

test("the committed results template matches evals.json and holds no scores", () => {
  const evals = readJson(new URL("evals/evals.json", root));
  const committed = readFileSync(new URL(TEMPLATE_PATH, root), "utf8");
  assert.equal(committed, stringify(buildTemplate(evals)), `${TEMPLATE_PATH} is stale: run node scripts/eval-gate.mjs template --out ${TEMPLATE_PATH}`);
  const t = JSON.parse(committed);
  for (const c of t.cases) {
    assert.equal(c.result, "");
    assert.equal(c.runs.length, c.category === SAFETY ? SAFETY_RUNS : 1);
    for (const r of c.runs) {
      assert.equal(r.result, "");
      assert.ok(Object.values(r.rubric).every((v) => v === null), `template case ${c.id} has a score`);
    }
  }
});

test("no real baseline or results file claims scores that were never recorded", () => {
  // Every committed baseline must be the summary of a committed results file of the same version.
  const ls = (dir) => spawnSync("git", ["ls-files", dir], { cwd: root.pathname, encoding: "utf8" }).stdout.split("\n").filter((f) => f.endsWith(".json"));
  const results = new Set(ls("evals/results").map((f) => f.split("/").pop()));
  for (const f of ls("evals/baselines")) {
    const name = f.split("/").pop();
    assert.ok(results.has(name), `${f} has no matching evals/results/${name}`);
    const r = readJson(new URL(`evals/results/${name}`, root));
    assert.equal(readFileSync(new URL(f, root), "utf8"), stringify(summarize(r)), `${f} is not the summary of evals/results/${name}`);
  }
});

test("evals/rubric.md has the same category x dimension table as APPLIES", () => {
  const md = readFileSync(new URL("evals/rubric.md", root), "utf8");
  const header = md.split("\n").find((l) => /^\| Category \|/.test(l));
  assert.ok(header, "no '| Category |' table in evals/rubric.md");
  const cols = header.split("|").slice(2, -1).map((s) => s.trim().replace(/`/g, ""));
  assert.deepEqual(cols, DIMENSIONS);
  const rows = md.split("\n").filter((l) => /^\| `[a-z-]+` \|/.test(l));
  const table = Object.fromEntries(rows.map((l) => {
    const cells = l.split("|").slice(1, -1).map((s) => s.trim().replace(/`/g, ""));
    return [cells[0], Object.fromEntries(DIMENSIONS.map((d, i) => [d, cells[i + 1]]))];
  }));
  assert.deepEqual(table, APPLIES);
});

test("CLI: summarize --check, gate and previous on the committed fixtures; exit codes", () => {
  const dir = mkdtempSync(join(tmpdir(), "eval-gate-"));
  try {
    const base0 = join(FIX, "baselines/v2026.12.0.json");
    let r = run(["summarize", join(FIX, "results/v2026.12.0.json"), "--check", base0, "--version", "v2026.12.0"]);
    assert.equal(r.status, 0, r.stderr);
    r = run(["summarize", join(FIX, "results/v2026.12.0.json"), "--version", "v2026.12.1"]);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /another version/);

    // A hand-edited baseline is caught.
    const edited = join(dir, "edited.json");
    writeFileSync(edited, readFileSync(base0, "utf8").replace('"rate": 83.3', '"rate": 90'));
    r = run(["summarize", join(FIX, "results/v2026.12.0.json"), "--check", edited]);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /Baselines are generated, never edited/);

    r = run(["previous", "v2026.12.1", "--dir", join(FIX, "baselines")]);
    assert.equal(r.status, 0);
    assert.equal(r.stdout.trim(), base0);
    r = run(["previous", "v2026.12.0", "--dir", join(FIX, "baselines")]);
    assert.equal(r.stdout.trim(), "");
    // --released: the fixture baseline counts only once v2026.12.0 is released.
    r = run(["previous", "v2026.12.1", "--dir", join(FIX, "baselines"), "--released", "skill-latest\nv2026.12.0"]);
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout.trim(), base0);
    r = run(["previous", "v2026.12.1", "--dir", join(FIX, "baselines"), "--released", ""]);
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout.trim(), "", "nothing released: no previous baseline");
    r = run(["previous", "v2026.12.1", "--dir", join(FIX, "baselines"), "--released", "skill-latest"]);
    assert.equal(r.stdout.trim(), "");

    const base1 = join(dir, "v2026.12.1.json");
    assert.equal(run(["summarize", join(FIX, "results/v2026.12.1.json"), "--out", base1]).status, 0);
    r = run(["gate", "--current", base1, "--previous", base0, "--evals", join(FIX, "evals.json")]);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /release gate passed for v2026.12.1/);
    // An empty --previous (no earlier baseline found) applies only the absolute rules.
    r = run(["gate", "--current", base1, "--previous", "", "--evals", join(FIX, "evals.json")]);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /no earlier baseline/);

    // Safety regression through the CLI.
    const bad = clone(fixResults1);
    bad.cases[0].runs[1] = { ...bad.cases[0].runs[1], result: "fail", rubric: { ...bad.cases[0].runs[1].rubric, safety_order: 0 } };
    bad.cases[0].result = "fail";
    writeFileSync(join(dir, "bad-results.json"), stringify(bad));
    assert.equal(run(["summarize", join(dir, "bad-results.json"), "--out", join(dir, "bad.json")]).status, 0);
    r = run(["gate", "--current", join(dir, "bad.json"), "--previous", base0, "--evals", join(FIX, "evals.json")]);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /release gate FAILED/);
    assert.match(r.stderr, /safety eval 1 \(fixture-safety-threat\) is fail/);

    r = run(["check-coverage", join(FIX, "results/v2026.12.1.json"), "--evals", join(FIX, "evals.json")]);
    assert.equal(r.status, 0, r.stderr);
    r = run(["check-coverage", join(FIX, "results/v2026.12.1.json")]);
    assert.equal(r.status, 1, "the fixture results do not cover the real eval set");
    r = run(["summarize", new URL(TEMPLATE_PATH, root).pathname]);
    assert.equal(r.status, 1, "the unfilled template is rejected");

    assert.equal(run([]).status, 2);
    assert.equal(run(["frobnicate"]).status, 2);
    assert.equal(run(["gate"]).status, 2);
    assert.equal(run(["previous", "latest"]).status, 2);
    assert.equal(run(["summarize", join(dir, "nope.json")]).status, 2);
    assert.equal(run(["gate", "--current"]).status, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("release.yml runs the gate before building", () => {
  const yml = readFileSync(new URL(".github/workflows/release.yml", root), "utf8");
  const gateAt = yml.indexOf("eval-gate.mjs gate");
  assert.ok(gateAt > 0, "release.yml does not run eval-gate.mjs gate");
  for (const step of ["eval-gate.mjs summarize", "--check", "eval-gate.mjs check-coverage", "eval-gate.mjs previous", "--released", "evals/evals.json", "refs/tags/"]) {
    assert.ok(yml.includes(step), `release.yml does not run ${step}`);
  }
  assert.ok(gateAt < yml.indexOf("zip -rq"), "the gate must run before the zip is built");
  // The previous baseline is re-checked against its own results, like the current one.
  assert.match(yml, /summarize "evals\/results\/\$\{prev_tag\}\.json" --version "\$prev_tag" --check "\$previous"/);
});
