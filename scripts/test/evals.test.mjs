// Structural checks for evals/evals.json (no model calls).
// - every case has the fields the eval harness reads, with unique ids and names
// - every toll-free number an expected answer relies on is a verified fact in
//   facts/ledger.json, so an eval can't quietly teach an unverified number
// - the escalation table in SKILL.md has eval coverage, and there are
//   "don't over-escalate" cases so crisis content doesn't leak into routine HR answers
// - the scope boundary (the skill never picks who to hire, discipline, lay off or fire)
//   and the privacy rules each have at least five cases
// - every response template SKILL.md names is a heading in references/response-templates.md
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url);
const evals = JSON.parse(readFileSync(new URL("evals/evals.json", root), "utf8"));
const ledger = JSON.parse(readFileSync(new URL("facts/ledger.json", root), "utf8"));
const skill = readFileSync(new URL("SKILL.md", root), "utf8");
const templates = readFileSync(new URL("references/response-templates.md", root), "utf8");
const cases = evals.evals;
const phone = /\b1-8\d\d-\d{3}-\d{4}\b/g;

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
  for (const c of cases) {
    for (const n of c.prompt.match(ssn) ?? []) {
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
