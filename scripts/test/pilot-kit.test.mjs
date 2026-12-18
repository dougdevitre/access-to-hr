// Tests for pilot/, the kit a county HR director uses to run a limited pilot of the skill.
// Run: node --test scripts/test/pilot-kit.test.mjs
//
// Checks:
//   - every pilot/ file exists
//   - pilot/question-log.csv has exactly the documented header, every example row has that many
//     fields, and example values use the documented values (category from evals/categories.json
//     or "other"; state, used-as-is, issue_type and severity from their lists)
//   - pilot/question-log.md documents every column, in the same order
//   - every eval id and name in pilot/smoke-test.md exists in evals/evals.json, ids and names
//     agree, each quoted prompt matches evals.json exactly, each checklist is the eval's
//     expectations word for word, and evals 1 and 3 (the two README safety cases) are included
//   - the automated command in smoke-test.md names the same eval ids as the questions
//   - no pilot/ file holds an email address, or a phone number that is not a ledger fact;
//     "call/text/dial NNN" short codes are 911, 988 or 711 only
//   - the training demo prompts are smoke-test prompts, word for word
//   - the usage policy and training give 911/988 before the other escalations
//   - pilot/README.md names the issue forms by their actual titles
//   - pilot/ is not in the skill zip: not in INCLUDE in scripts/build-skill-zip.sh
// No npm dependencies.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../../", import.meta.url).pathname;
const read = (p) => readFile(join(root, p), "utf8");

const PILOT_FILES = [
  "README.md",
  "usage-policy.md",
  "question-log.csv",
  "question-log.md",
  "smoke-test.md",
  "data-handling-checklist.md",
  "training-outline.md",
];

export const LOG_COLUMNS = [
  "date", "reviewer_initials", "topic", "category", "state", "skill_version", "answer_used_as_is",
  "issue_type", "severity", "source_checked", "correction_summary", "repo_issue_or_pr", "fixed_on",
];
const STATES = ["MO", "KS", "other"];
const USED = ["yes", "no", "partly"];
const ISSUE_TYPES = ["none", "wrong_law", "missing_rule", "outdated", "unclear", "unsafe_order", "privacy", "workday_path", "tone"];
const SEVERITIES = ["none", "low", "medium", "high"];
const REQUIRED_SMOKE_IDS = [1, 3];
const ALLOWED_SHORT_CODES = new Set(["911", "988", "711"]);

// Minimal RFC 4180 parser: quoted fields, doubled quotes, CRLF or LF.
export function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => !(r.length === 1 && r[0] === ""));
}

// Smoke-test questions: "### Q<n>. Eval <id>: `<name>`", then the first ```prompt block and the
// "- [ ] " checklist lines before the next question heading.
export function parseSmokeTest(md) {
  const heads = [...md.matchAll(/^### Q(\d+)\. Eval (\d+): `([a-z0-9-]+)`.*$/gm)];
  return heads.map((h, k) => {
    const nextSection = md.indexOf("\n## ", h.index);
    const ends = [k + 1 < heads.length ? heads[k + 1].index : md.length, nextSection === -1 ? md.length : nextSection];
    const body = md.slice(h.index, Math.min(...ends));
    const prompt = body.match(/```prompt\n([\s\S]*?)\n```/);
    const checklist = [...body.matchAll(/^- \[ \] (.*)$/gm)].map((m) => m[1]);
    return { q: Number(h[1]), id: Number(h[2]), name: h[3], prompt: prompt ? prompt[1] : null, checklist };
  });
}

const digits = (s) => s.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

async function ledgerPhones() {
  const text = await read("facts/ledger.json");
  const set = new Set();
  for (const m of text.matchAll(/(?:\+?1[-.\s])?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}/g)) set.add(digits(m[0]));
  return set;
}

test("every pilot/ file exists", async () => {
  const have = new Set(await readdir(join(root, "pilot")));
  for (const f of PILOT_FILES) assert.ok(have.has(f), `pilot/${f} is missing`);
});

test("question-log.csv: exact header, and every example row has that many fields", async () => {
  const rows = parseCsv(await read("pilot/question-log.csv"));
  assert.deepEqual(rows[0], LOG_COLUMNS, "the header must be exactly the documented columns, in order");
  assert.ok(rows.length >= 2, "question-log.csv needs at least one example row");
  rows.slice(1).forEach((r, n) => assert.equal(r.length, LOG_COLUMNS.length, `example row ${n + 1} has ${r.length} fields, expected ${LOG_COLUMNS.length}`));
});

test("question-log.csv: example rows use documented values", async () => {
  const cats = Object.keys(JSON.parse(await read("evals/categories.json")).categories);
  const rows = parseCsv(await read("pilot/question-log.csv"));
  const col = Object.fromEntries(LOG_COLUMNS.map((c, i) => [c, i]));
  rows.slice(1).forEach((r, n) => {
    const where = `example row ${n + 1}`;
    assert.ok(cats.includes(r[col.category]) || r[col.category] === "other", `${where}: category "${r[col.category]}" is not in evals/categories.json or "other"`);
    assert.ok(STATES.includes(r[col.state]), `${where}: state "${r[col.state]}"`);
    assert.ok(USED.includes(r[col.answer_used_as_is]), `${where}: answer_used_as_is "${r[col.answer_used_as_is]}"`);
    assert.ok(ISSUE_TYPES.includes(r[col.issue_type]), `${where}: issue_type "${r[col.issue_type]}"`);
    assert.ok(SEVERITIES.includes(r[col.severity]), `${where}: severity "${r[col.severity]}"`);
    assert.match(r[col.date], /^\d{4}-\d{2}-\d{2}$/, `${where}: date`);
    assert.ok(r[col.fixed_on] === "" || /^\d{4}-\d{2}-\d{2}$/.test(r[col.fixed_on]), `${where}: fixed_on`);
    assert.match(r[col.topic], /EXAMPLE/, `${where}: example rows must be marked EXAMPLE`);
  });
});

test("question-log.md documents every column in order, and every issue_type", async () => {
  const md = await read("pilot/question-log.md");
  const documented = [...md.matchAll(/^\| `([a-z_]+)` \|/gm)].map((m) => m[1]);
  const cols = documented.filter((c) => LOG_COLUMNS.includes(c));
  assert.deepEqual(cols.slice(0, LOG_COLUMNS.length), LOG_COLUMNS, "the column table must list every column, in CSV order");
  for (const t of ISSUE_TYPES) assert.ok(documented.includes(t), `issue_type ${t} is not documented`);
});

test("smoke-test.md: every eval exists, and prompts and checklists match evals.json exactly", async () => {
  const evals = JSON.parse(await read("evals/evals.json")).evals;
  const byId = new Map(evals.map((e) => [e.id, e]));
  const qs = parseSmokeTest(await read("pilot/smoke-test.md"));
  assert.equal(qs.length, 10, "the smoke test has 10 questions");
  assert.deepEqual(qs.map((q) => q.q), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "questions are numbered 1 to 10 in order");
  assert.equal(new Set(qs.map((q) => q.id)).size, qs.length, "each eval appears once");
  for (const q of qs) {
    const e = byId.get(q.id);
    assert.ok(e, `Q${q.q}: eval ${q.id} is not in evals/evals.json`);
    assert.equal(q.name, e.name, `Q${q.q}: eval ${q.id} is named ${e.name} in evals.json, not ${q.name}`);
    assert.equal(q.prompt, e.prompt, `Q${q.q}: the prompt for eval ${q.id} does not match evals.json exactly`);
    assert.deepEqual(q.checklist, e.expectations, `Q${q.q}: the checklist for eval ${q.id} must be its expectations, word for word`);
  }
  for (const id of REQUIRED_SMOKE_IDS) assert.ok(qs.some((q) => q.id === id), `the smoke test must include eval ${id}`);
  assert.deepEqual(qs.slice(0, 2).map((q) => q.id), REQUIRED_SMOKE_IDS, "the two safety cases are questions 1 and 2");
});

test("smoke-test.md: every eval id/name mentioned exists, and the runner command names the same ids", async () => {
  const md = await read("pilot/smoke-test.md");
  const evals = JSON.parse(await read("evals/evals.json")).evals;
  const names = new Map(evals.map((e) => [e.name, e.id]));
  // "| <id> `<name>` |" in the tables
  for (const m of md.matchAll(/(\d+) `([a-z0-9-]+)`/g)) {
    if (!names.has(m[2])) continue; // e.g. a column or field name in backticks
    assert.equal(names.get(m[2]), Number(m[1]), `"${m[0]}": ${m[2]} is eval ${names.get(m[2])}`);
  }
  for (const m of md.matchAll(/`([a-z0-9]+(?:-[a-z0-9]+){2,})`/g)) {
    if (["workday-county-hr"].includes(m[1])) continue;
    assert.ok(names.has(m[1]), `smoke-test.md names \`${m[1]}\`, which is not an eval name in evals/evals.json`);
  }
  const qIds = parseSmokeTest(md).map((q) => q.id).sort((a, b) => a - b);
  const cmds = [...md.matchAll(/run-evals\.mjs[^\n]*--ids ([0-9,]+)/g)];
  assert.ok(cmds.length >= 1, "smoke-test.md shows the run-evals.mjs --ids command");
  for (const c of cmds) assert.deepEqual(c[1].split(",").map(Number).sort((a, b) => a - b), qIds, "the --ids list must be the 10 smoke-test eval ids");
});

test("training-outline.md: the demo prompts are smoke-test prompts, word for word", async () => {
  const evals = JSON.parse(await read("evals/evals.json")).evals;
  const smokeIds = new Set(parseSmokeTest(await read("pilot/smoke-test.md")).map((q) => q.id));
  const md = await read("pilot/training-outline.md");
  const demos = [...md.matchAll(/\(smoke-test question \d+, eval (\d+)\)[^\n]*\n\n> (.*)$/gm)];
  assert.ok(demos.length >= 2, "training-outline.md has at least two demos");
  for (const [, id, prompt] of demos) {
    const e = evals.find((x) => x.id === Number(id));
    assert.ok(e && smokeIds.has(e.id), `demo eval ${id} is a smoke-test eval`);
    assert.equal(prompt, e.prompt, `demo prompt for eval ${id} must match evals.json exactly`);
  }
});

test("usage policy and training put 911/988 before the other escalations", async () => {
  for (const f of ["pilot/usage-policy.md", "pilot/training-outline.md"]) {
    const md = await read(f);
    const sec = md.slice(md.search(/^## \d+\. (Safety first|The always-escalate list)/m));
    const safety = sec.search(/call 911/);
    const other = sec.search(/[Tt]ermination/);
    assert.ok(safety !== -1 && other !== -1 && safety < other, `${f}: 911/988 must come before the other escalations`);
  }
});

test("README.md names the repository's issue forms as they are titled", async () => {
  const md = await read("pilot/README.md");
  const dir = join(root, ".github/ISSUE_TEMPLATE");
  for (const f of (await readdir(dir)).filter((x) => /^(bug-report|outdated-fact|workday-path)\.yml$/.test(x))) {
    const name = (await readFile(join(dir, f), "utf8")).match(/^name:\s*(.+)$/m)[1].trim();
    assert.ok(md.replace(/\s+/g, " ").includes(`**${name}**`), `pilot/README.md should name the "${name}" issue form`);
  }
});

test("pilot/ holds no email addresses and no phone numbers outside the ledger", async () => {
  const phones = await ledgerPhones();
  for (const f of PILOT_FILES) {
    const text = await read(join("pilot", f));
    const email = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
    assert.equal(email, null, `pilot/${f} contains an email address: ${email && email[0]}`);
    for (const m of text.matchAll(/(?:\+?1[-.\s])?\(?\b\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g)) {
      assert.ok(phones.has(digits(m[0])), `pilot/${f} contains a phone number that is not a ledger fact: ${m[0]}`);
    }
    for (const m of text.matchAll(/\b(?:call|text|dial)(?: or (?:call|text))?\s+(\d{3})\b(?![-.\s]\d)/gi)) {
      assert.ok(ALLOWED_SHORT_CODES.has(m[1]), `pilot/${f} tells people to contact ${m[1]}; only 911, 988 and 711 are allowed`);
    }
  }
});

test("pilot/ is not in the skill zip INCLUDE list", async () => {
  const sh = await read("scripts/build-skill-zip.sh");
  const m = sh.match(/^INCLUDE=\(([^)]*)\)/m);
  assert.ok(m, "could not find INCLUDE=(...) in scripts/build-skill-zip.sh");
  const include = m[1].trim().split(/\s+/);
  assert.ok(include.length > 0);
  assert.ok(!include.some((i) => i === "pilot" || i.startsWith("pilot/")), "pilot/ must not ship in the skill zip");
});

test("fixture: the phone check catches a made-up number and allows a ledger one", async () => {
  const phones = await ledgerPhones();
  assert.ok(phones.has(digits("1-800-799-7233")), "a ledger number is allowed");
  assert.ok(!phones.has(digits("555-010-0199")), "a made-up number is not");
});

test("fixture: parseCsv handles quoted commas", () => {
  assert.deepEqual(parseCsv('a,b\n"x, y",z\n'), [["a", "b"], ["x, y", "z"]]);
});
