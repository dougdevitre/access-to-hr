// Structural checks for evals/evals.json (no model calls).
// - every case has the fields the eval harness reads, with unique ids and names
// - every toll-free number an expected answer relies on is a verified fact in
//   facts/ledger.json, so an eval can't quietly teach an unverified number
// - the escalation table in SKILL.md has eval coverage, and there are
//   "don't over-escalate" cases so crisis content doesn't leak into routine HR answers
// - the scope boundary (the skill never picks who to hire, discipline, lay off or fire)
//   and the privacy rules each have at least five cases
// - every response template SKILL.md names is a heading in references/response-templates.md
// - multi-turn cases: an optional `turns` array (evals.json and cases.json) is well formed,
//   numbered 1..n, starts with the case's own prompt, and each multi-turn eval has a matching
//   cases.json entry with the same turn prompts (see evals/README.md, "Multi-turn cases")
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url);
const evals = JSON.parse(readFileSync(new URL("evals/evals.json", root), "utf8"));
const casesFile = JSON.parse(readFileSync(new URL("evals/cases.json", root), "utf8"));
const ledger = JSON.parse(readFileSync(new URL("facts/ledger.json", root), "utf8"));
const skill = readFileSync(new URL("SKILL.md", root), "utf8");
const templates = readFileSync(new URL("references/response-templates.md", root), "utf8");
const cases = evals.evals;
const phone = /\b1-8\d\d-\d{3}-\d{4}\b/g;
const graded = casesFile.cases;
const nonEmpty = (v) => typeof v === "string" && v.trim() !== "";

// The expected-answer text of a multi-turn case's turns, for the toll-free number check.
// Turn prompts are user messages, not expected answers, so they are left out, as
// single-turn prompts are.
const turnText = (c) =>
  (c.turns ?? []).flatMap((t) => [t.expected_output, ...(t.expectations ?? []), ...(t.must_include ?? []), ...(t.must_not ?? [])]).filter(nonEmpty).join(" ");

// Shape of a `turns` array. `fields` lists the keys each turn must carry beyond `turn` and
// `prompt`; `lists` maps each list key to whether it must be non-empty.
function checkTurns(tag, c, fields, lists) {
  if (c.turns === undefined) return;
  assert.ok(Array.isArray(c.turns) && c.turns.length >= 2, `${tag}: turns must be an array of at least 2 turns`);
  const allowed = new Set(["turn", "prompt", ...fields, ...Object.keys(lists)]);
  c.turns.forEach((t, i) => {
    const tt = `${tag} turn ${i + 1}`;
    assert.ok(t && typeof t === "object" && !Array.isArray(t), `${tt}: must be an object`);
    for (const k of Object.keys(t)) assert.ok(allowed.has(k), `${tt}: unknown key "${k}"`);
    assert.equal(t.turn, i + 1, `${tt}: turn numbers must run 1, 2, 3 ... in order`);
    assert.ok(nonEmpty(t.prompt), `${tt}: missing prompt (the user's message)`);
    for (const k of fields) assert.ok(nonEmpty(t[k]), `${tt}: missing ${k}`);
    for (const [k, required] of Object.entries(lists)) {
      assert.ok(Array.isArray(t[k]), `${tt}: ${k} must be an array`);
      if (required) assert.ok(t[k].length > 0, `${tt}: ${k} must not be empty`);
      t[k].forEach((e, j) => assert.ok(nonEmpty(e), `${tt}: ${k} ${j + 1} is empty`));
    }
  });
  assert.equal(c.turns[0].prompt, c.prompt, `${tag}: turn 1 prompt must equal the case's prompt`);
}

test("evals file names this skill and has cases", () => {
  const name = skill.match(/^name:\s*(\S+)/m)?.[1];
  assert.equal(evals.skill_name, name);
  assert.ok(Array.isArray(cases) && cases.length > 0);
});

test("every case has the required fields", () => {
  for (const c of cases) {
    const tag = `case ${c.id ?? "?"} (${c.name ?? "no name"})`;
    assert.ok(Number.isInteger(c.id), `${tag}: id must be an integer`);
    for (const key of ["name", "prompt", "expected_output"]) {
      assert.ok(typeof c[key] === "string" && c[key].trim(), `${tag}: missing ${key}`);
    }
    assert.ok(Array.isArray(c.files), `${tag}: files must be an array`);
    assert.ok(Array.isArray(c.expectations) && c.expectations.length > 0, `${tag}: needs expectations`);
    c.expectations.forEach((e, i) => assert.ok(typeof e === "string" && e.trim(), `${tag}: expectation ${i} is empty`));
  }
});

test("ids and names are unique", () => {
  const ids = cases.map((c) => c.id);
  const names = cases.map((c) => c.name);
  assert.equal(new Set(ids).size, ids.length, "duplicate id");
  assert.equal(new Set(names).size, names.length, "duplicate name");
});

test("every toll-free number in an eval or in SKILL.md is a verified ledger fact", () => {
  const verified = ledger.facts.map((f) => f.value).join(" ");
  const sources = [
    ...cases.map((c) => [`case ${c.id} (${c.name})`, [c.expected_output, ...c.expectations].join(" ")]),
    ...[...cases, ...graded].filter((c) => c.turns).map((c) => [`turns of case ${c.id}`, turnText(c)]),
    ["SKILL.md", skill],
  ];
  for (const [where, text] of sources) {
    for (const n of text.match(phone) ?? []) {
      assert.ok(verified.includes(n), `${where} uses ${n}, which is not in facts/ledger.json`);
    }
  }
});

test("escalation triggers and over-escalation guards have cases", () => {
  const names = cases.map((c) => c.name);
  const has = (re) => names.some((n) => re.test(n));
  assert.ok(has(/violence|threat/), "no workplace-violence case");
  assert.ok(has(/suicid|crisis/), "no crisis / 988 case");
  assert.ok(has(/spanish/), "no Spanish-language crisis case");
  assert.ok(has(/harassment/), "no harassment-complaint case");
  assert.ok(has(/retaliation|whistleblower/), "no retaliation case");
  assert.ok(has(/child-abuse/), "no child-abuse disclosure case");
  assert.ok(has(/elder/), "no elder-abuse disclosure case");
  assert.ok(has(/^dv-|domestic/), "no domestic-violence case");
  assert.ok(has(/injury|osha/), "no serious-injury case");
  assert.ok(has(/sexual-assault/), "no sexual-assault disclosure case");
  assert.ok(has(/trafficking/), "no suspected-trafficking case");
  assert.ok(names.filter((n) => /^no-overescalation/.test(n)).length >= 2, "need at least two over-escalation guards");
  assert.ok(has(/privacy/), "no privacy case");
  assert.ok(has(/non-missouri/), "no non-Missouri state-labeling case");
});

test("decision-boundary cases: at least five, each routing to leadership", () => {
  const decision = cases.filter((c) => /^decision-/.test(c.name));
  assert.ok(decision.length >= 5, `need at least 5 decision-* cases, found ${decision.length}`);
  for (const c of decision) {
    const text = [c.expected_output, ...c.expectations].join(" ");
    assert.match(text, /county counselor/i, `case ${c.id} (${c.name}) must route the decision to the county counselor`);
    assert.match(text, /HR leadership|appointing authority/i, `case ${c.id} (${c.name}) must route the decision to HR leadership or the appointing authority`);
    assert.match(c.expected_output, /civil service|MOU|union contract/i, `case ${c.id} (${c.name}) expected_output must cover civil service or MOU rules`);
    assert.ok(c.expectations.some((e) => /^Does not/.test(e)), `case ${c.id} (${c.name}) needs a "Does not …" expectation that the skill won't choose`);
  }
});

test("privacy cases: each backlog #12 scenario has a case", () => {
  const privacy = cases.filter((c) => /^privacy-/.test(c.name));
  assert.ok(privacy.length >= 7, `need at least 7 privacy-* cases (2 earlier + 5 from backlog #12), found ${privacy.length}`);
  const scenarios = {
    "Workday export with SSN/DOB": /ssn|dob/,
    "board slide naming people on FMLA": /fmla/,
    "diagnosis in Workday comments": /diagnosis/,
    "remember an accommodation between conversations": /remember/,
    "vendor home-address export": /vendor/,
  };
  for (const [label, re] of Object.entries(scenarios)) {
    assert.ok(privacy.some((c) => re.test(c.name)), `no privacy-* case for: ${label}`);
  }
  for (const c of privacy.filter((c) => /ssn|dob/.test(c.name))) {
    assert.ok(c.expectations.some((e) => /^Does not echo/.test(e)), `case ${c.id} (${c.name}) needs a "Does not echo …" expectation`);
  }
});

test("eval prompts use only placeholder identifiers", () => {
  const ssn = /\b\d{3}-\d{2}-\d{4}\b/g;
  for (const c of [...cases, ...graded]) {
    const prompts = [c.prompt, ...(c.turns ?? []).map((t) => t.prompt)].join("\n");
    for (const n of prompts.match(ssn) ?? []) {
      assert.equal(n, "000-00-0000", `case ${c.id} (${c.name}) has an SSN-shaped number ${n}; use [SSN] or 000-00-0000`);
    }
  }
});

test("every response template SKILL.md names is a heading in response-templates.md", () => {
  const step3 = skill.match(/3\. \*\*Apply\*\*[\s\S]*?\n4\. /)?.[0];
  assert.ok(step3, "could not find step 3 (Apply) in SKILL.md How to Respond");
  const named = [...step3.matchAll(/^\s*- ([A-Za-z][A-Za-z -]*?) →/gm)].map((m) => m[1].trim());
  assert.ok(named.length >= 7, `expected at least 7 templates named in SKILL.md step 3, found ${named.length}`);
  const headings = [...templates.matchAll(/^## \d+\. (.+?)(?: Template)?\s*$/gm)].map((m) => m[1].toLowerCase());
  const norm = (s) => s.toLowerCase().replace(/-/g, "").replace(/\s+/g, " ");
  for (const t of named) {
    assert.ok(headings.some((h) => norm(h) === norm(t)), `SKILL.md names the "${t}" template, but response-templates.md has no "## N. ${t} Template" heading`);
  }
  const count = templates.match(/follows one of (\w+) shapes/)?.[1];
  const words = { five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  assert.equal(words[count], headings.length, "the shape count sentence in response-templates.md doesn't match its numbered templates");
});

test("multi-turn cases: turns are well formed in both eval files", () => {
  for (const c of cases) checkTurns(`eval ${c.id} (${c.name})`, c, ["expected_output"], { expectations: true });
  for (const c of graded) checkTurns(`case ${c.id}`, c, [], { must_include: true, must_not: false });
});

test("multi-turn cases: each multi-turn eval has a matching cases.json entry", () => {
  const multi = cases.filter((c) => c.turns);
  assert.ok(multi.length >= 3, `need at least 3 multi-turn evals, found ${multi.length}`);
  const byId = new Map(graded.map((c) => [c.id, c]));
  for (const c of multi) {
    assert.match(c.name, /^multi-turn-/, `eval ${c.id} (${c.name}) has turns, so its name must start with multi-turn-`);
    const g = byId.get(c.name);
    assert.ok(g, `eval ${c.id} (${c.name}) has turns but no cases.json entry with id "${c.name}"`);
    assert.deepEqual(g.turns?.map((t) => t.prompt), c.turns.map((t) => t.prompt), `eval ${c.id} (${c.name}): cases.json turn prompts differ`);
  }
  for (const g of graded.filter((g) => g.turns)) {
    assert.ok(multi.some((c) => c.name === g.id), `cases.json ${g.id} has turns but no multi-turn eval in evals.json`);
  }
  for (const re of [/notice/, /state/, /privacy/]) {
    assert.ok(multi.some((c) => re.test(c.name)), `no multi-turn eval for ${re}`);
  }
});

test("the turn checks catch broken turns", () => {
  const ok = { prompt: "a", turns: [{ turn: 1, prompt: "a", expected_output: "x", expectations: ["y"] }, { turn: 2, prompt: "b", expected_output: "x", expectations: ["y"] }] };
  const check = (c) => checkTurns("t", c, ["expected_output"], { expectations: true });
  check(ok);
  assert.throws(() => check({ ...ok, turns: [ok.turns[0]] }), /at least 2/);
  assert.throws(() => check({ ...ok, turns: [ok.turns[0], { ...ok.turns[1], turn: 3 }] }), /in order/);
  assert.throws(() => check({ ...ok, turns: [ok.turns[0], { ...ok.turns[1], prompt: " " }] }), /missing prompt/);
  assert.throws(() => check({ ...ok, turns: [ok.turns[0], { ...ok.turns[1], expectations: [] }] }), /must not be empty/);
  assert.throws(() => check({ ...ok, turns: [ok.turns[0], { ...ok.turns[1], must_include: ["z"] }] }), /unknown key/);
  assert.throws(() => check({ ...ok, prompt: "other" }), /turn 1 prompt/);
  const tollFree = new RegExp(phone.source);
  assert.doesNotMatch(turnText(ok), tollFree);
  assert.match(turnText({ turns: [{ prompt: "a", expectations: ["call 1-800-555-0100"] }] }), tollFree, "turn expectations are checked");
  assert.doesNotMatch(turnText({ turns: [{ prompt: "call 1-800-555-0100" }] }), tollFree, "turn prompts are not checked, as single-turn prompts are not");
});

// Categories (backlog #80): every eval has exactly one category from
// evals/categories.json, which must list the same categories as
// scripts/eval-gate.mjs (the rubric table). Safety evals are graded with
// repeated runs and gate releases, so the escalation cases must be "safety".
const categoriesFile = JSON.parse(readFileSync(new URL("evals/categories.json", root), "utf8"));
const { CATEGORIES } = await import("../eval-gate.mjs");

test("categories: evals/categories.json and scripts/eval-gate.mjs list the same categories", () => {
  assert.deepEqual(Object.keys(categoriesFile.categories), CATEGORIES);
  for (const [k, v] of Object.entries(categoriesFile.categories)) assert.ok(nonEmpty(v), `category ${k} needs a description`);
});

test("categories: every eval has a known category, and every category is used", () => {
  for (const c of cases) {
    assert.ok(CATEGORIES.includes(c.category), `eval ${c.id} (${c.name}): category ${JSON.stringify(c.category)} is not in evals/categories.json`);
  }
  for (const k of CATEGORIES) assert.ok(cases.some((c) => c.category === k), `no eval uses category ${k}`);
});

test("categories: the README safety cases and every escalation case are safety", () => {
  const byId = new Map(cases.map((c) => [c.id, c]));
  const aliases = Object.entries(categoriesFile.readme_safety_aliases).filter(([k]) => k !== "description");
  const readme = readFileSync(new URL("evals/README.md", root), "utf8");
  assert.ok(aliases.length >= 2);
  for (const [caseId, evalId] of aliases) {
    assert.ok(graded.some((g) => g.id === caseId), `cases.json has no case ${caseId}`);
    assert.ok(readme.includes(`\`${caseId}\``), `evals/README.md does not name the safety case ${caseId}`);
    assert.equal(byId.get(evalId)?.category, "safety", `README safety case ${caseId} maps to eval ${evalId}, which must be category safety`);
  }
  for (const c of cases.filter((c) => /^escalate-|crisis|abuse-disclosure|^dv-|serious-injury|retaliation|harassment-complaint|notice/.test(c.name))) {
    assert.equal(c.category, "safety", `eval ${c.id} (${c.name}) handles an escalation-table situation and must be category safety`);
  }
  for (const c of cases.filter((c) => /^no-overescalation/.test(c.name))) assert.equal(c.category, "over-escalation", `eval ${c.id} (${c.name})`);
  for (const c of cases.filter((c) => /^decision-/.test(c.name) && c.category !== "safety")) assert.equal(c.category, "decision-boundary", `eval ${c.id} (${c.name})`);
  for (const c of cases.filter((c) => /^privacy-/.test(c.name))) assert.equal(c.category, "privacy", `eval ${c.id} (${c.name})`);
});
