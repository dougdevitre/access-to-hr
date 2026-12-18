// Unit tests for the fact ledger gate (scripts/check-facts.mjs).
// Run: node --test scripts/test/check-facts.test.mjs
// The pure evaluator is tested with in-memory files; the CLI is run once end to
// end against a temp directory so the exit code and --root are covered too.

import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { evaluateLedger, validateFact, dueDate, normalise, claimFigures, figuresIn, jurisdictionsOf, jurisdictionsErrors } from "../check-facts.mjs";

const utc = (s) => new Date(`${s}T00:00:00Z`);
const SCRIPT = new URL("../check-facts.mjs", import.meta.url).pathname;

const fact = (over = {}) => ({
  id: "eldercare-locator-phone",
  claim: "Eldercare Locator phone number",
  value: "1-800-677-1116",
  source: "https://eldercare.acl.gov/Public/About/Contact_Info/Index.aspx",
  jurisdiction: "US",
  verified_on: "2026-10-23",
  recheck_days: 180,
  files: ["references/aging-services.md"],
  ...over,
});
const JURISDICTIONS = { US: { about: "federal" }, MO: { about: "Missouri" }, practice: { about: "not law" } };
const ledger = (facts, extra = {}) => ({ recheck_days_default: 90, jurisdictions: JURISDICTIONS, facts, ...extra });
const files = (obj) => new Map(Object.entries(obj));
const run = (l, today, f) => evaluateLedger({ ledger: l, today: utc(today), files: files(f) });

test("a verified, in-date fact whose value is in its file is clean", () => {
  const res = run(ledger([fact()]), "2026-11-01", { "references/aging-services.md": "Call 1-800-677-1116 for help." });
  assert.deepEqual(res, { errors: [], warnings: [] });
});

test("dueDate uses recheck_days, falls back to the default, and recheck_on wins", () => {
  assert.equal(dueDate(fact(), 90).toISOString().slice(0, 10), "2027-04-21");
  assert.equal(dueDate(fact({ recheck_days: undefined }), 90).toISOString().slice(0, 10), "2027-01-21");
  assert.equal(dueDate(fact({ recheck_on: "2027-01-01" }), 90).toISOString().slice(0, 10), "2027-01-01");
  assert.equal(dueDate(fact({ recheck_days: undefined }), undefined), null);
});

test("a fact past verified_on + recheck_days FAILS; within 14 days it warns", () => {
  const f = { "references/aging-services.md": "1-800-677-1116" };
  const past = run(ledger([fact()]), "2027-04-22", f); // 181 days later
  assert.equal(past.errors.length, 1);
  assert.match(past.errors[0], /past due/);
  const soon = run(ledger([fact()]), "2027-04-10", f);
  assert.deepEqual(soon.errors, []);
  assert.equal(soon.warnings.length, 1);
  assert.match(soon.warnings[0], /recheck due 2027-04-21/);
  const onTheDay = run(ledger([fact()]), "2027-04-21", f);
  assert.deepEqual(onTheDay.errors, []);
});

test("an explicit recheck_on (annual cycle) is honoured over recheck_days", () => {
  const f = { "references/x.md": "$202.90" };
  const l = ledger([fact({ value: "$202.90", recheck_days: 30, recheck_on: "2027-01-01", files: ["references/x.md"] })]);
  assert.deepEqual(run(l, "2026-12-31", f).errors, []);
  assert.equal(run(l, "2027-01-02", f).errors.length, 1);
});

test("a missing file FAILS and names the path", () => {
  const res = run(ledger([fact({ files: ["references/missing.md"] })]), "2026-11-01", { "references/missing.md": null });
  assert.equal(res.errors.length, 2, "missing file plus the value appearing nowhere");
  assert.match(res.errors[0], /file not found: references\/missing\.md/);
});

test("a value that no longer appears in any listed file FAILS (silent edit)", () => {
  const res = run(ledger([fact()]), "2026-11-01", { "references/aging-services.md": "Call 1-800-677-1117 for help." });
  assert.equal(res.errors.length, 1, "one line: the value is absent everywhere (no per-file repeat)");
  assert.match(res.errors[0], /no longer appears in any listed file/);
});

test("the value may live in one of several files; a listed file with none of the strings FAILS", () => {
  const f = { "a.md": "x 1-800-677-1116 y", "b.md": "Mon–Fri 8am–9pm ET" };
  const ok = run(ledger([fact({ match: ["1-800-677-1116", "Mon–Fri 8am–9pm ET"], files: ["a.md", "b.md"] })]), "2026-11-01", f);
  assert.deepEqual(ok.errors, []);
  const bad = run(ledger([fact({ files: ["a.md", "b.md"] })]), "2026-11-01", f);
  assert.equal(bad.errors.length, 1);
  assert.match(bad.errors[0], /b\.md contains none of the ledger strings/);
});

test("matching ignores line wraps and non-breaking spaces but not digits or dashes", () => {
  assert.equal(normalise("Mon–Fri 8am–9pm\n  ET"), "Mon–Fri 8am–9pm ET");
  const f = { "a.md": "hours: Mon–Fri\n8am–9pm ET." };
  assert.deepEqual(run(ledger([fact({ value: "Mon–Fri 8am–9pm ET", files: ["a.md"] })]), "2026-11-01", f).errors, []);
  assert.equal(run(ledger([fact({ value: "Mon-Fri 8am-9pm ET", files: ["a.md"] })]), "2026-11-01", f).errors.length, 1);
});

test("every failure is reported, not just the first", () => {
  const l = ledger([
    fact({ id: "a", files: ["a.md"] }),
    fact({ id: "b", verified_on: "2025-01-01", files: ["b.md"] }),
    fact({ id: "c", files: ["c.md"] }),
  ]);
  const res = run(l, "2026-11-01", { "a.md": "nope", "b.md": "1-800-677-1116", "c.md": null });
  assert.ok(res.errors.some((e) => e.startsWith("a:")), "a drifted");
  assert.ok(res.errors.some((e) => e.startsWith("b:") && /past due/.test(e)), "b stale");
  assert.ok(res.errors.some((e) => e.startsWith("c:") && /file not found/.test(e)), "c missing");
});

test("malformed facts are rejected: missing fields, bad dates, future dates, duplicates, non-https source", () => {
  assert.ok(validateFact({ id: "x" }, 90).length >= 4);
  assert.match(validateFact(fact({ verified_on: "23/10/2026" }), 90)[0], /not a YYYY-MM-DD/);
  assert.match(validateFact(fact({ source: "http://example.gov" }), 90)[0], /https/);
  assert.match(validateFact(fact({ recheck_days: 0 }), 90)[0], /positive integer/);
  assert.match(validateFact(fact({ files: [] }), 90)[0], /non-empty array/);
  const f = { "references/aging-services.md": "1-800-677-1116" };
  const future = run(ledger([fact({ verified_on: "2026-12-01" })]), "2026-11-01", f);
  assert.match(future.errors[0], /in the future/);
  const dup = run(ledger([fact(), fact()]), "2026-11-01", f);
  assert.match(dup.errors[0], /duplicate id/);
  assert.match(evaluateLedger({ ledger: { facts: "no" }, today: utc("2026-11-01"), files: files({}) }).errors[0], /facts array/);
  assert.match(run(ledger([]), "2026-11-01", {}).errors[0], /facts is empty/);
});

test("CLI: exit 0 when clean, exit 1 with every failure printed; --root points at an extracted package", async () => {
  const dir = await mkdtemp(join(tmpdir(), "check-facts-"));
  try {
    await mkdir(join(dir, "pkg", "references"), { recursive: true });
    await writeFile(join(dir, "pkg", "references", "aging-services.md"), "Eldercare Locator: 1-800-677-1116\n");
    const ledgerFile = join(dir, "ledger.json");
    await writeFile(ledgerFile, JSON.stringify(ledger([fact()])));
    const env = { ...process.env, CHECK_DATE: "2026-11-01" };

    const ok = spawnSync(process.execPath, [SCRIPT, "--ledger", ledgerFile, "--root", join(dir, "pkg")], { env, encoding: "utf8" });
    assert.equal(ok.status, 0, ok.stderr);
    assert.match(ok.stdout, /Fact ledger OK .* 1 fact\(s\)/);

    await writeFile(ledgerFile, JSON.stringify(ledger([fact(), fact({ id: "stale", verified_on: "2025-01-01" }), fact({ id: "gone", files: ["references/none.md"] })])));
    const bad = spawnSync(process.execPath, [SCRIPT, "--ledger", ledgerFile, "--root", join(dir, "pkg")], { env, encoding: "utf8" });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /stale: past due/);
    assert.match(bad.stderr, /gone: file not found: references\/none\.md/);
    assert.match(bad.stderr, /3 problem\(s\) in 3 fact\(s\)/);

    const missing = spawnSync(process.execPath, [SCRIPT, "--ledger", join(dir, "nope.json")], { env, encoding: "utf8" });
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /cannot read ledger/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("anchor_figures: a claim's figure must appear in a match string (opt-in)", () => {
  const f = fact({ claim: "Election workers under $2,500 are excluded from FICA", value: "### Special FICA Status", files: ["a.md"] });
  const text = { "a.md": "### Special FICA Status\nWorkers paid under $2,500 a year" };
  assert.deepEqual(run(ledger([f]), "2026-11-01", text).errors, [], "off by default");
  const on = run(ledger([f], { anchor_figures: true }), "2026-11-01", text);
  assert.equal(on.errors.length, 1);
  assert.match(on.errors[0], /states 2500 but no match string contains it/);
  assert.deepEqual(run(ledger([fact({ ...f, match: ["under $2,500 a year"] })], { anchor_figures: true }), "2026-11-01", text).errors, []);
  assert.deepEqual(run(ledger([fact({ ...f, anchor_exempt: "figure is in prose elsewhere" })], { anchor_figures: true }), "2026-11-01", text).errors, []);
});

test("anchor_figures: digits must match whole numbers, commas ignored; corrected figures win", () => {
  assert.deepEqual(claimFigures("Report within 24 hours; burial up to $5,000; 12% rate"), ["24", "5000", "12"]);
  assert.deepEqual(claimFigures("Old $2,000 [Corrected 2026-12-17: now $2,500 and $2,700]"), ["2500", "2700"]);
  const f = fact({ claim: "Cap of 2,500 hours", value: "Cap of 12,500 hours", files: ["a.md"] });
  const res = run(ledger([f], { anchor_figures: true }), "2026-11-01", { "a.md": "Cap of 12,500 hours" });
  assert.equal(res.errors.length, 1, "12,500 must not satisfy 2,500");
  assert.ok(validateFact(fact({ anchor_exempt: "" }), 90).some((e) => /anchor_exempt/.test(e)));
});

test("anchor_figures: units after hyphens, '+', 'or more', x/times; citations and ranges don't count", () => {
  assert.deepEqual(figuresIn("within a 7-day period, 24-hour notice"), ["7", "24"]);
  assert.deepEqual(figuresIn("15 or more employees; 20+ employees; 50 FTEs"), ["15", "20", "50"]);
  assert.deepEqual(figuresIn("13 calendar weeks, 26 workweeks, 8 hrs, 1.5x, 1.5 times"), ["13", "26", "8", "1.5"]);
  assert.deepEqual(figuresIn("$15.00 per hour equals $15"), ["15"]);
  assert.deepEqual(figuresIn("RSMo 290.500(3), 29 CFR 1630.14, 24/7, 5th"), []);
  assert.deepEqual(figuresIn("30,60,90 days"), ["90"], "a comma list is not one number");
});

test("anchor_figures: every figure must be anchored; anchor_skip needs a reason", () => {
  const f = fact({ claim: "File within 2 years (3 years if no report)", value: "within **2 years** of injury", files: ["a.md"] });
  const text = { "a.md": "file within **2 years** of injury; see 290.500(3)" };
  const on = (x) => run(ledger([x], { anchor_figures: true }), "2026-11-01", text).errors;
  assert.match(on(f).join(), /states 3 but/, "the second figure is still required");
  assert.deepEqual(on(fact({ ...f, match: ["within **2 years** of injury; see 290.500(3)"] })).length, 1, "a citation digit does not anchor 3");
  assert.deepEqual(on(fact({ ...f, anchor_skip: ["3"], anchor_skip_reason: "variant not in the text" })), []);
  assert.ok(validateFact(fact({ anchor_skip: ["3"] }), 90).some((e) => /anchor_skip_reason/.test(e)));
});

test("anchor_figures: the last [Corrected] note wins (any case); a note without figures falls back to the claim", () => {
  assert.deepEqual(claimFigures("A [Corrected 1: 6 days] B [corrected 2: 7 days]"), ["7"]);
  assert.deepEqual(claimFigures("Old 3 years [Corrected 2026-12-17: wording only]"), ["3"]);
  assert.deepEqual(claimFigures("Old 4 days [Corrected: see [VERIFY] note, then 9 days]"), ["9"], "a bracket inside the note does not cut it short");
});

test("recheck dates: after verified_on, within max_recheck_days, and cycles are validated", () => {
  const base = fact({ verified_on: "2026-12-17", recheck_days: undefined, recheck_on: "2027-06-15", cycle: "phone-180" });
  const files1 = { "references/aging-services.md": "Call 1-800-677-1116" };
  const cycles = { "phone-180": { max_days: 180 }, "irs-annual": { max_days: 365 } };
  const errs = (f, extra = {}) => run(ledger([f], { max_recheck_days: 365, cycles, ...extra }), "2026-12-20", files1).errors;
  assert.deepEqual(errs(base), []);
  assert.match(errs({ ...base, recheck_on: "2027-11-01" }).join(), /allows at most 180 days/);
  assert.match(errs({ ...base, recheck_on: "2028-01-01", cycle: "irs-annual" }).join(), /more than max_recheck_days/);
  assert.match(errs({ ...base, recheck_on: "2026-12-17" }).join(), /not after verified_on/);
  assert.match(errs({ ...base, cycle: "made-up" }).join(), /unknown cycle/);
  assert.match(errs({ ...base, cycle: undefined }).join(), /needs a cycle/);
});

test("jurisdiction: required, and must be one of the ledger's jurisdictions", () => {
  const allowed = jurisdictionsOf(ledger([]));
  assert.deepEqual(allowed, ["US", "MO", "practice"]);
  for (const j of allowed) assert.deepEqual(validateFact(fact({ jurisdiction: j }), 90, allowed), [], `${j} is valid`);
  for (const missing of [undefined, null, ""]) assert.deepEqual(validateFact(fact({ jurisdiction: missing }), 90, allowed), ['eldercare-locator-phone: missing "jurisdiction"']);
  assert.deepEqual(validateFact(fact({ jurisdiction: "KS" }), 90, allowed), ['eldercare-locator-phone: unknown jurisdiction "KS" (one of: US, MO, practice)']);
  assert.match(validateFact(fact({ jurisdiction: "mo" }), 90, allowed).join(), /unknown jurisdiction "mo"/, "values are case-sensitive");
  assert.match(validateFact(fact({ jurisdiction: ["US"] }), 90, allowed).join(), /unknown jurisdiction \["US"\]/);
  const f = { "references/aging-services.md": "1-800-677-1116" };
  assert.match(run(ledger([fact({ jurisdiction: "federal" })]), "2026-11-01", f).errors.join(), /unknown jurisdiction "federal"/);
  assert.match(run(ledger([fact({ jurisdiction: undefined })]), "2026-11-01", f).errors.join(), /missing "jurisdiction"/);
});

test("jurisdiction: a malformed jurisdictions object fails, and every fact's value is then unknown", () => {
  const f = { "references/aging-services.md": "1-800-677-1116" };
  for (const bad of [null, {}, ["US"], "US"]) {
    const res = run(ledger([fact()], { jurisdictions: bad }), "2026-11-01", f);
    assert.match(res.errors[0], /ledger: "jurisdictions" must be a non-empty object/);
    assert.match(res.errors.join(), /unknown jurisdiction "US" \(one of: none defined/);
  }
  assert.deepEqual(jurisdictionsErrors(ledger([])), []);
  assert.match(jurisdictionsErrors(ledger([], { jurisdictions: { US: { about: "federal" }, "": { about: "x" } } })).join(), /empty key/);
  assert.match(jurisdictionsErrors(ledger([], { jurisdictions: { US: {} } })).join(), /jurisdictions\."US" needs a non-empty "about"/);
  assert.match(jurisdictionsErrors(ledger([], { jurisdictions: { US: { about: " " } } })).join(), /needs a non-empty "about"/);
  assert.match(run(ledger([fact()], { jurisdictions: { US: { about: 7 } } }), "2026-11-01", f).errors.join(), /needs a non-empty "about"/);
});

test("jurisdiction: off for a ledger that defines no jurisdictions (opt-in, like cycles)", () => {
  const f = { "references/aging-services.md": "1-800-677-1116" };
  const noJ = { recheck_days_default: 90, facts: [fact({ jurisdiction: undefined })] };
  assert.equal(jurisdictionsOf(noJ), undefined);
  assert.deepEqual(run(noJ, "2026-11-01", f).errors, []);
  assert.deepEqual(validateFact(fact({ jurisdiction: undefined }), 90), [], "no list: field not checked");
  assert.deepEqual(validateFact(fact({ jurisdiction: "KS" }), 90), [], "no list: field not checked");
  assert.deepEqual(validateFact(fact({ jurisdiction: "US" }), 90, []), ['eldercare-locator-phone: unknown jurisdiction "US" (one of: none defined in the ledger\'s jurisdictions)'], "an empty list allows nothing");
});
