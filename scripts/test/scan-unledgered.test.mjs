// Tests for scripts/scan-unledgered.mjs: the extractor (with negatives), the
// coverage rules, the not-legal allowlist, the baseline ratchet and the eval
// check. Inline fixtures only, plus one run against the repo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { extractTokens, tokensInText, evaluateScan, compareBaseline, baselineFrom, validateAllowlist, evalExpectations, formatBaseline } from "../scan-unledgered.mjs";

const toks = (text) => extractTokens(text).map((t) => t.token);
const one = (text) => {
  const t = toks(text);
  assert.equal(t.length, 1, `expected one token in ${JSON.stringify(text)}, got ${JSON.stringify(t)}`);
  return t[0];
};

test("dollar amounts", () => {
  assert.equal(one("Fine of $1,234 per violation."), "$1,234");
  assert.equal(one("2026 limit: $24,500"), "$24,500");
  assert.equal(one("Federal minimum wage is $7.25 an hour."), "$7.25");
  assert.equal(one("A budget of $1.2 million."), "$1.2 million");
  assert.equal(one("A cap of $5000."), "$5,000", "commas are normalised");
});

test("deadlines", () => {
  assert.equal(one("Return it within 15 calendar days."), "15 calendar days");
  assert.equal(one("Respond in 3 business days."), "3 business days");
  assert.equal(one("Suspended for 15 working days."), "15 working days");
  assert.equal(one("File within 180 days."), "180 days");
  assert.equal(one("Notify by the next 1 day."), "1 day");
  assert.equal(one("Report within 24 hours."), "24 hours");
  assert.equal(one("Report a fatality within **8 hours**."), "8 hours", "bold markers do not hide a figure");
  assert.equal(one("Rehire within 3 years of the I-9."), "3 years");
  assert.equal(one("Keep it within 2 weeks."), "2 weeks");
  assert.equal(one("Appeal within 6 months."), "6 months");
});

test("citations", () => {
  assert.equal(one("MHRA bars retaliation (RSMo 213.070)."), "RSMo 213.070");
  assert.equal(one("See RSMo Chapter 287."), "RSMo Chapter 287");
  assert.equal(one("Under Section 105.055 RSMo, no discipline."), "RSMo 105.055");
  assert.equal(one("Under § 105.055 RSMo, no discipline."), "RSMo 105.055");
  assert.deepEqual(toks("RSMo 610.023 and § 610.023.3 apply."), ["RSMo 610.023", "RSMo 610.023.3"], "a bare § counts on a line that says RSMo");
  assert.equal(one("Report under 29 CFR 1904.39."), "29 CFR 1904.39");
  assert.equal(one("Keep payroll 3 years under 29 C.F.R. § 516.5"), "29 CFR 516.5", "one spelling per citation; '3 years' without 'within' is not a deadline token");
  assert.equal(one("Leave under 29 U.S.C. § 2612."), "29 U.S.C. 2612");
  assert.equal(one("See 42 U.S.C. 12112(d)."), "42 U.S.C. 12112(d)");
  assert.equal(one("Rehire (8 CFR 274a.2(c)(1))."), "8 CFR 274a.2(c)(1)");
  assert.deepEqual(toks("RSMo 109.200 to 109.310 and RSMo 109.200-109.310"), ["RSMo 109.200", "RSMo 109.200"], "only the first section of a range");
});

test("phone numbers (short codes are not extracted)", () => {
  assert.equal(one("Call 1-800-321-6742."), "1-800-321-6742");
  assert.equal(one("Call 1-800-321-OSHA."), "1-800-321-6742", "vanity toll-free numbers are dialled");
  assert.equal(one("Call (573) 751-2461."), "573-751-2461");
  assert.equal(one("Call 573-751-2461."), "573-751-2461");
  assert.deepEqual(toks("Call 911, or call or text 988; relay 711."), []);
});

test("negatives: URLs, link targets, years, versions, list numbers, dates, adjectives", () => {
  assert.deepEqual(toks("See https://revisor.mo.gov/main/OneSection.aspx?section=213.070 for text."), []);
  assert.deepEqual(toks("See [the statute](https://revisor.mo.gov/main/OneSection.aspx?section=213.070)."), []);
  assert.deepEqual(toks("See <https://www.govinfo.gov/link/cfr/29/516?sectionnum=5>."), []);
  assert.deepEqual(toks("In 2026 the county moved to Workday 2025R2 and v2.1 of the policy."), []);
  assert.deepEqual(toks("1. First step\n2. Second step\n10. Tenth step"), []);
  assert.deepEqual(toks("Checked 2026-12-17. SSN 000-00-0000."), []);
  assert.deepEqual(toks("A 30-day notice and a 24-hour line."), [], "hyphenated adjectives are not extracted");
  assert.deepEqual(toks("Shifts of 12 hours; 40 hours a week."), [], "bare hours without 'within' are not deadlines");
  assert.deepEqual(toks("Under § 1630.14 and Section 610.023 (no Missouri cite on this line)."), [], "a bare § needs RSMo on the line");
  assert.deepEqual(toks("Pay 1.5 times the rate for 2,000 hours."), []);
});

test("Sources sections are bibliography and are skipped", () => {
  const text = "## Rules\n\nFile within 30 days (RSMo 213.075).\n\n## Sources\n\n- RSMo 213.075, read 2026-12-17\n- 29 CFR 1904.39\n\n## After\n\nWithin 5 days.\n";
  assert.deepEqual(toks(text), ["RSMo 213.075", "30 days", "5 days"]);
  assert.deepEqual(toks("```\n## Sources\n```\nWithin 5 days."), ["5 days"], "a heading inside a fence is not a heading");
});

const fact = (over) => ({ id: "f", claim: "c", value: "v", source: "https://x", verified_on: "2026-12-17", files: ["a.md"], ...over });
const scan = (text, facts, allowlist = [], evals = new Map(), file = "a.md") => evaluateScan({ files: new Map([[file, text]]), ledger: { facts }, allowlist, evals });
const statuses = (r) => r.tokens.map((t) => `${t.token}=${t.status}`);

test("coverage (a): a ledger fact that lists the file states the token", () => {
  const text = "Report a fatality within **8 hours** (29 CFR 1904.39).";
  const covered = scan(text, [fact({ match: ["fatality within **8 hours** (29 CFR 1904.39)"] })]);
  assert.deepEqual(statuses(covered), ["29 CFR 1904.39=ledger", "8 hours=ledger"]);
  const otherFile = scan(text, [fact({ files: ["b.md"], match: ["fatality within **8 hours** (29 CFR 1904.39)"] })]);
  assert.deepEqual(statuses(otherFile), ["29 CFR 1904.39=uncovered", "8 hours=uncovered"], "a fact for another file does not cover it");
  assert.deepEqual(statuses(scan("Keep 3 years (29 C.F.R. § 516.5).", [fact({ match: ["29 CFR 516.5(a)"] })])), ["29 CFR 516.5=ledger"], "spellings and subsections compare equal");
  assert.deepEqual(statuses(scan("See 29 CFR 516.50.", [fact({ match: ["29 CFR 516.5"] })])), ["29 CFR 516.50=uncovered"], "516.50 is not a subsection of 516.5");
  assert.deepEqual(statuses(scan("$24,500 limit.", [fact({ value: "$24,500" })])), ["$24,500=ledger"], "the value counts when there is no match");
  assert.deepEqual(statuses(scan("$24,500 limit.", [fact({ match: ["$124,500"] })])), ["$24,500=uncovered"]);
  assert.deepEqual(statuses(scan("Within 15 calendar days.", [fact({ match: ["15 days"] })])), ["15 calendar days=uncovered"], "calendar days and days are different tokens");
  assert.deepEqual(statuses(scan("Within 24 hours.", [fact({ match: ["Report within 24 hours"] })])), ["24 hours=ledger"]);
});

test("coverage (b): a [VERIFY or [CHECK LOCALLY marker in the same paragraph, item or row", () => {
  assert.deepEqual(statuses(scan("A fine of $500\nper violation [VERIFY: statute].\n\nWithin 10 days.", [])), ["$500=marker", "10 days=uncovered"]);
  assert.deepEqual(statuses(scan("| Fee | $25 | [CHECK LOCALLY: ordinance] |\n| Cap | $50 | none |", [])), ["$25=marker", "$50=uncovered"]);
  assert.deepEqual(statuses(scan("- $25 per day [VERIFY: x]\n- $30 per day", [])), ["$25=marker", "$30=uncovered"]);
});

test("coverage (c): the not-legal allowlist, validation and stale entries", () => {
  const allow = [{ file: "a.md", token: "30 days", reason: "KPI target" }];
  const r = scan("Close cases within 30 days.", [], allow);
  assert.deepEqual(statuses(r), ["30 days=allowlist"]);
  assert.deepEqual(r.allowErrors, []);
  const stale = scan("Close cases within 30 days [VERIFY: x].", [], allow);
  assert.match(stale.allowErrors.join("\n"), /matches no uncovered token; remove it/, "an entry that covers nothing is stale");
  assert.match(scan("x", [], [{ file: "z.md", token: "1 day", reason: "r" }]).allowErrors.join("\n"), /z\.md is not a scanned file/);
  assert.match(validateAllowlist([{ file: "a.md", token: "30 days", reason: " " }]).join(), /needs a non-empty "reason"/);
  assert.match(validateAllowlist([{ file: "a.md", token: "", reason: "r" }]).join(), /non-empty "token"/);
  assert.match(validateAllowlist([allow[0], allow[0]]).join(), /duplicate/);
  assert.match(validateAllowlist({}).join(), /must be an array/);
  // An entry without a reason covers nothing.
  assert.deepEqual(statuses(scan("Within 30 days.", [], [{ file: "a.md", token: "30 days" }])), ["30 days=uncovered"]);
});

test("ratchet: new, more, stale, lower, equal", () => {
  const r = scan("Within 30 days. Within 30 days. $500. RSMo 213.070.", []);
  const ok = baselineFrom(r.uncovered);
  assert.deepEqual(ok, [
    { file: "a.md", token: "$500", count: 1 },
    { file: "a.md", token: "30 days", count: 2 },
    { file: "a.md", token: "RSMo 213.070", count: 1 },
  ]);
  assert.deepEqual(compareBaseline(r.uncovered, ok), []);
  const errs = compareBaseline(r.uncovered, [
    { file: "a.md", token: "30 days", count: 1 },
    { file: "a.md", token: "RSMo 213.070", count: 2 },
    { file: "a.md", token: "$9", count: 1 },
  ]);
  assert.equal(errs.length, 4, errs.join("\n"));
  assert.ok(errs.some((e) => /^NEW a\.md: \$500 \(1x\)/.test(e)), "a token not in the baseline is new");
  assert.ok(errs.some((e) => /^MORE a\.md: 30 days: 2 uncovered, baseline allows 1/.test(e)), "a count above the baseline fails");
  assert.ok(errs.some((e) => /^STALE a\.md: RSMo 213\.070: 1 uncovered, baseline says 2 — lower its count/.test(e)), "a lower count must shrink the baseline");
  assert.ok(errs.some((e) => /^STALE a\.md: \$9 is now covered or gone — remove it from facts\/unledgered-baseline\.json/.test(e)), "a gone token must leave the baseline");
  assert.match(compareBaseline(new Map(), [{ file: "a.md", token: "x", count: 0 }]).join(), /positive integer "count"/);
  assert.match(compareBaseline(new Map(), [{ file: "a.md", token: "x", count: 1 }, { file: "a.md", token: "x", count: 1 }]).join(), /duplicate/);
  const formatted = JSON.parse(formatBaseline({ $comment: "c", entries: ok }));
  assert.deepEqual(formatted.entries, ok, "the one-entry-per-line format is valid JSON");
});

test("evals: a number in an expectation must be stated by some ledger fact (any file) or allowlisted", () => {
  const evals = new Map([["evals/evals.json", ["File within 180 calendar days (RSMo 213.075).", "Suspend for 3 days?"]]]);
  const facts = [fact({ files: ["b.md"], match: ["180 calendar days"], claim: "Missouri: file under RSMo 213.075." })];
  const r = scan("", facts, [], evals);
  assert.deepEqual(r.evalErrors.length, 1, r.evalErrors.join("\n"));
  assert.match(r.evalErrors[0], /expectation 2 states 3 days/);
  const allowed = scan("", facts, [{ file: "evals/evals.json", token: "3 days", reason: "the user's proposed suspension" }], evals);
  assert.deepEqual(allowed.evalErrors, []);
  assert.deepEqual(allowed.allowErrors, []);
  assert.deepEqual(evalExpectations({ evals: [{ expected_output: "a", expectations: ["b"] }], cases: [{ must_include: ["c"], must_not: ["d"] }] }), ["a", "b", "c", "d"]);
});

test("ledger match strings are read loosely (a fragment may have lost its 'within' or 'RSMo')", () => {
  assert.deepEqual(tokensInText("**8 hours**", { loose: true }).map((t) => t.token), ["8 hours"]);
  assert.deepEqual(tokensInText("§ 610.023.3", { loose: true }).map((t) => t.token), ["RSMo 610.023.3"]);
  assert.deepEqual(tokensInText("**8 hours**").map((t) => t.token), []);
});

test("the repo passes the scan", () => {
  const script = fileURLToPath(new URL("../scan-unledgered.mjs", import.meta.url));
  const run = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.match(run.stdout, /No new unledgered numbers/);
});
