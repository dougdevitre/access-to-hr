// Structural checks for evals/evals.json (no model calls).
// - every case has the fields the eval harness reads, with unique ids and names
// - every toll-free number an expected answer relies on is a verified fact in
//   facts/ledger.json, so an eval can't quietly teach an unverified number
// - the escalation table in SKILL.md has eval coverage, and there are
//   "don't over-escalate" cases so crisis content doesn't leak into routine HR answers
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url);
const evals = JSON.parse(readFileSync(new URL("evals/evals.json", root), "utf8"));
const ledger = JSON.parse(readFileSync(new URL("facts/ledger.json", root), "utf8"));
const skill = readFileSync(new URL("SKILL.md", root), "utf8");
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
  assert.ok(names.filter((n) => /^no-overescalation/.test(n)).length >= 2, "need at least two over-escalation guards");
  assert.ok(has(/privacy/), "no privacy case");
  assert.ok(has(/non-missouri/), "no non-Missouri state-labeling case");
});
