// Tests for scripts/scan-unledgered.mjs: the extractor (with negatives), the
// coverage rules, the not-legal allowlist, the baseline ratchet and the eval
// check. Inline fixtures only, plus one run against the repo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { extractTokens, tokensInText, evaluateScan, compareBaseline, baselineGrowth, checkMoves, baselineFrom, validateAllowlist, evalExpectations, formatBaseline, citeCovers } from "../scan-unledgered.mjs";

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
  assert.equal(one("Respond within thirty (30) days."), "30 days", "a parenthesised numeral is read");
  assert.equal(one("Report within twenty-four (24) hours."), "24 hours");
  assert.equal(one("Kept at least 3 years."), "3 years", "'at least' anchors a limit");
  assert.equal(one("Coverage lasts up to 18 months."), "18 months");
  assert.equal(one("Sue no later than 2 years after."), "2 years");
  assert.equal(one("Eligible after at least 1,250 hours."), "1,250 hours");
  assert.equal(one("No more than 3 hours on a school day."), "3 hours");
  assert.deepEqual(toks("Follow up after 30–60 days."), [], "neither end of an en-dash range is read as a deadline");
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
  assert.equal(one("Missouri WC (RSMo 287)."), "RSMo Chapter 287", "a dotless RSMo number is a chapter");
  assert.equal(one("See Chapter 287, RSMo."), "RSMo Chapter 287");
  assert.equal(one("Mo. Rev. Stat. § 213.070 bars it."), "RSMo 213.070");
  assert.equal(one("Under RSMo. 213.070 too."), "RSMo 213.070");
  assert.deepEqual(toks("sections 105.500 to 105.530, RSMo"), ["RSMo 105.500"], "lowercase and plural 'sections'");
  assert.deepEqual(toks("the normal-retirement requirements of section 70.645;\nduty disability under the LAGERS law,\nRSMo Chapter 70."), ["RSMo 70.645", "RSMo Chapter 70"], "RSMo anywhere in the paragraph makes a bare section Missouri");
  // Letter and hyphen suffixes are part of the section.
  assert.deepEqual(toks("COBRA: 42 U.S.C. 300bb-1(a) and 300bb-6"), ["42 U.S.C. 300bb-1(a)"]);
  assert.equal(one("Under 26 CFR 54.4980H-1(a)(21)."), "26 CFR 54.4980H-1(a)(21)");
  assert.equal(one("Under 26 CFR 54.4980H-9."), "26 CFR 54.4980H-9", "a sentence-ending period is not part of the section");
  assert.equal(one("COBRA is 26 CFR 54.4980B-6."), "26 CFR 54.4980B-6");
  assert.equal(one("The mandate is 26 U.S.C. 4980H."), "26 U.S.C. 4980H");
  assert.equal(one("Clause 48 CFR 52.222-54 applies."), "48 CFR 52.222-54");
  assert.equal(one("Notice under 29 CFR 2590.606-4(b)(2)."), "29 CFR 2590.606-4(b)(2)");
  assert.equal(one("Title VII, 42 U.S.C. 2000e-2(a)."), "42 U.S.C. 2000e-2(a)");
  assert.equal(one("See 29 CFR 1630.13-1630.14."), "29 CFR 1630.13", "a hyphenated range reads as its first section");
  assert.equal(one("FLSA, 29 U.S.C. §§ 201-219."), "29 U.S.C. 201", "a U.S.C. range reads as its first section");
});

test("citation coverage: subsections yes, chapters and parts no", () => {
  assert.ok(citeCovers("29 CFR 516.5", "29 CFR 516.5(a)"));
  assert.ok(citeCovers("RSMo 610.023.3", "RSMo 610.023"));
  assert.ok(!citeCovers("RSMo 287.999", "RSMo Chapter 287"), "a chapter does not cover its sections");
  assert.ok(!citeCovers("RSMo 287.120", "RSMo 287"));
  assert.ok(!citeCovers("29 CFR 570.2", "29 CFR 570"), "a part does not cover its sections");
  assert.ok(!citeCovers("29 CFR 516.50", "29 CFR 516.5"));
  assert.ok(!citeCovers("26 CFR 54.4980H-2", "26 CFR 54.4980H-1"));
});

test("phone numbers (short codes are not extracted)", () => {
  assert.equal(one("Call 1-800-321-6742."), "800-321-6742");
  assert.equal(one("Call 1-800-321-OSHA."), "800-321-6742", "vanity toll-free numbers are dialled");
  assert.equal(one("Call (800) 321-6742."), "800-321-6742", "one spelling with or without the leading 1");
  assert.equal(one("Call 573.751.2461."), "573-751-2461", "dotted numbers too");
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
  assert.deepEqual(toks("RSMo 610.023 is at section 610.023.3."), ["RSMo 610.023", "RSMo 610.023.3"]);
  assert.deepEqual(toks("Sections 1.2 and 3.4 of the manual."), [], "a bare section with no RSMo in the paragraph is not a citation");
});

test("Sources sections: lines with a URL are bibliography and are skipped; other lines are scanned", () => {
  const text = "## Rules\n\nFile within 30 days (RSMo 213.075).\n\n## Sources\n\n- RSMo 213.075, read 2026-12-17: https://revisor.mo.gov/x\n- 29 CFR 1904.39 <https://www.govinfo.gov/y>\n\nEmployees must appeal within 17 days or pay $4,321.\n\n## After\n\nWithin 5 days.\n";
  assert.deepEqual(toks(text), ["RSMo 213.075", "30 days", "$4,321", "17 days", "5 days"]);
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
  assert.deepEqual(statuses(scan("Report within 24 hours.", [fact({ match: ["Report within 24 hours"] })])), ["24 hours=ledger"]);
  assert.deepEqual(statuses(scan("Missouri WC (RSMo 287). File within 2 years (RSMo 287.999).", [fact({ match: ["Missouri WC (RSMo 287)"] })])), ["RSMo Chapter 287=ledger", "RSMo 287.999=uncovered", "2 years=uncovered"], "a chapter-level fact does not cover a section");
});

test("coverage (a): dollar amounts and deadlines are covered only in the block where the fact's match string sits", () => {
  const text = "Report a fatality within **8 hours**.\n\n| KPI | Close within 8 hours |\n\nFile within 30 days\nof the injury (RSMo 287.380).\n\nPay $5,000 on a contract.";
  const facts = [fact({ match: ["fatality within **8 hours**", "within 30 days of the injury", "small claims up to $5,000"] })];
  assert.deepEqual(statuses(scan(text, facts)), ["8 hours=ledger", "8 hours=uncovered", "30 days=ledger", "RSMo 287.380=uncovered", "$5,000=uncovered"], "a match string spanning wrapped lines covers its paragraph; the same figure elsewhere is not covered");
  assert.deepEqual(statuses(scan("See 29 CFR 1904.39.\n\nAgain, 29 CFR 1904.39.", [fact({ match: ["See 29 CFR 1904.39."] })])), ["29 CFR 1904.39=ledger", "29 CFR 1904.39=ledger"], "a citation names one thing anywhere in the file");
  assert.deepEqual(statuses(scan("Cap: $24,500.\n\nAgain $24,500.", [fact({ value: "$24,500" })])), ["$24,500=ledger", "$24,500=ledger"], "a value found in the file covers every block it is in");
});

test("coverage (b): a [VERIFY or [CHECK LOCALLY marker in the same paragraph, item or row", () => {
  assert.deepEqual(statuses(scan("A fine of $500\nper violation [VERIFY: statute].\n\nWithin 10 days.", [])), ["$500=marker", "10 days=uncovered"]);
  assert.deepEqual(statuses(scan("| Fee | $25 | [CHECK LOCALLY: ordinance] |\n| Cap | $50 | none |", [])), ["$25=marker", "$50=uncovered"]);
  assert.deepEqual(statuses(scan("- $25 per day [VERIFY: x]\n- $30 per day", [])), ["$25=marker", "$30=uncovered"]);
  assert.deepEqual(statuses(scan("- Text marked `[VERIFY: ...]` is unconfirmed; fines of $40 apply.", [])), ["$40=uncovered"], "the convention being explained is not a marker");
});

test("coverage (c): the not-legal allowlist, validation, counts and stale entries", () => {
  const allow = [{ file: "a.md", token: "30 days", count: 1, reason: "KPI target" }];
  const r = scan("Close cases within 30 days.", [], allow);
  assert.deepEqual(statuses(r), ["30 days=allowlist"]);
  assert.deepEqual(r.allowErrors, []);
  const stale = scan("Close cases within 30 days [VERIFY: x].", [], allow);
  assert.match(stale.allowErrors.join("\n"), /matches no uncovered token; remove it/, "an entry that covers nothing is stale");
  assert.match(scan("x", [], [{ file: "z.md", token: "1 day", count: 1, reason: "r" }]).allowErrors.join("\n"), /z\.md is not a scanned file/);
  assert.match(validateAllowlist([{ file: "a.md", token: "30 days", count: 1, reason: " " }]).join(), /needs a non-empty "reason"/);
  assert.match(validateAllowlist([{ file: "a.md", token: "", count: 1, reason: "r" }]).join(), /non-empty "token"/);
  assert.match(validateAllowlist([{ file: "a.md", token: "30 days", reason: "r" }]).join(), /positive integer "count"/);
  // An entry covers at most `count` occurrences: a new legal use of the same number still fails.
  const more = scan("Close cases within 30 days.\n\nUnder Missouri law a charge must be filed within 30 days.", [], allow);
  assert.deepEqual(statuses(more), ["30 days=allowlist", "30 days=uncovered"]);
  assert.deepEqual([...more.uncovered], [["a.md\u000030 days", 1]]);
  const fewer = scan("Close cases within 30 days.", [], [{ ...allow[0], count: 2 }]);
  assert.match(fewer.allowErrors.join("\n"), /covers 1 occurrence\(s\) but says 2; lower its count to 1/);
  assert.match(validateAllowlist([allow[0], allow[0]]).join(), /duplicate/);
  assert.match(validateAllowlist({}).join(), /must be an array/);
  // An entry without a reason covers nothing.
  assert.deepEqual(statuses(scan("Within 30 days.", [], [{ file: "a.md", token: "30 days", count: 1 }])), ["30 days=uncovered"]);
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

test("ratchet: a moved file keeps its baseline entries, and a move cannot grow the baseline", () => {
  const base = [
    { file: "references/old.md", token: "30 days", count: 2 },
    { file: "references/other.md", token: "$500", count: 1 },
  ];
  const moved = { "states/new.md": "references/old.md" };
  const rekeyed = [{ file: "states/new.md", token: "30 days", count: 2 }, { file: "references/other.md", token: "$500", count: 1 }];
  assert.match(baselineGrowth(rekeyed, base).join(), /GROWN states\/new\.md: 30 days/, "without the mapping a re-keyed entry reads as new");
  assert.deepEqual(baselineGrowth(rekeyed, base, moved), []);
  const more = baselineGrowth([{ file: "states/new.md", token: "30 days", count: 3 }], base, moved);
  assert.match(more.join(), /GROWN states\/new\.md: 30 days: baseline count 3, base branch had 2/);
  const both = baselineGrowth([...rekeyed, { file: "references/old.md", token: "30 days", count: 2 }], base, moved);
  assert.match(both.join(), /GROWN references\/old\.md: 30 days/, "the old path's entries move; they are not counted twice");
  assert.match(baselineGrowth(rekeyed, base, { "a.md": "references/old.md", "b.md": "references/old.md" }).join(), /one new path only/);
  const formatted = JSON.parse(formatBaseline({ $comment: "c", moved, entries: rekeyed }));
  assert.deepEqual(formatted.moved, moved, "--write-baseline keeps the mapping");
});

test("ratchet: a \"moved\" pair must be a real file move", () => {
  const base = [{ file: "references/compliance.md", token: "$999", count: 3 }];
  const tree = new Set(["references/compliance.md", "references/benefits.md", "states/new.md"]);
  const exists = (p) => tree.has(p);
  const fake = checkMoves({ "references/benefits.md": "references/compliance.md" }, base, exists);
  assert.match(fake.errors.join(), /not a file move \(references\/compliance\.md still exists\)/, "an old path that still exists is not a move");
  const ghost = checkMoves({ "states/gone.md": "references/old.md" }, [{ file: "references/old.md", token: "x", count: 1 }], exists);
  assert.match(ghost.errors.join(), /states\/gone\.md does not exist/);
  const real = checkMoves({ "states/new.md": "references/old.md" }, [{ file: "references/old.md", token: "30 days", count: 1 }], exists);
  assert.deepEqual(real, { errors: [], stale: [] });
  const stale = checkMoves({ "states/new.md": "references/old.md" }, base, exists);
  assert.deepEqual(stale, { errors: [], stale: ["states/new.md <- references/old.md"] }, "a pair the base has no entries for is stale");
  const swap = baselineGrowth([], base, { "b.md": "a.md", "a.md": "b.md" });
  assert.match(swap.join(), /may not chain or swap/);
  const chain = baselineGrowth([], base, { "c.md": "b.md", "b.md": "a.md" });
  assert.match(chain.join(), /may not chain or swap/);
});

test("ratchet: the baseline may not grow against the base branch's baseline", () => {
  const base = [
    { file: "a.md", token: "30 days", count: 2 },
    { file: "a.md", token: "$500", count: 1 },
  ];
  assert.deepEqual(baselineGrowth([{ file: "a.md", token: "30 days", count: 1 }], base), [], "shrinking is fine");
  const errs = baselineGrowth(
    [
      { file: "a.md", token: "30 days", count: 3 },
      { file: "a.md", token: "$9", count: 1 },
    ],
    base,
  );
  assert.equal(errs.length, 2, errs.join("\n"));
  assert.ok(errs.some((e) => /^GROWN a\.md: 30 days: baseline count 3, base branch had 2/.test(e)));
  assert.ok(errs.some((e) => /^GROWN a\.md: \$9 \(1x\) was not in the base branch's baseline/.test(e)));
});

test("evals: a number in an expectation must be stated by some ledger fact (any file) or allowlisted", () => {
  const evals = new Map([["evals/evals.json", ["File within 180 calendar days (RSMo 213.075).", "Suspend for 3 days?"]]]);
  const facts = [fact({ files: ["b.md"], match: ["180 calendar days"], claim: "Missouri: file under RSMo 213.075." })];
  const r = scan("", facts, [], evals);
  assert.deepEqual(r.evalErrors.length, 1, r.evalErrors.join("\n"));
  assert.match(r.evalErrors[0], /expectation 2 states 3 days/);
  const allowed = scan("", facts, [{ file: "evals/evals.json", token: "3 days", count: 1, reason: "the user's proposed suspension" }], evals);
  assert.deepEqual(allowed.evalErrors, []);
  assert.deepEqual(allowed.allowErrors, []);
  assert.deepEqual(evalExpectations({ evals: [{ id: 69, expected_output: "a", expectations: ["b"] }], cases: [{ id: "leave-01", must_include: ["c"], must_not: ["d"] }] }), [
    { where: "eval 69 expected_output", text: "a" },
    { where: "eval 69 expectation 1", text: "b" },
    { where: "case leave-01 must_include 1", text: "c" },
    { where: "case leave-01 must_not 1", text: "d" },
  ]);
  const labelled = scan("", facts, [], new Map([["evals/evals.json", evalExpectations({ evals: [{ id: 105, expectations: ["Suspend for 3 days?"] }] })]]));
  assert.match(labelled.evalErrors.join("\n"), /eval 105 expectation 1 states 3 days/, "failures name the eval");
  assert.deepEqual(evalExpectations({ evals: [{ id: 70, turns: [{ turn: 2, expected_output: "e", expectations: ["f"] }] }], cases: [{ id: "mt", turns: [{ turn: 1, must_include: ["g"], must_not: ["h"] }] }] }), [
    { where: "eval 70 turn 2 expected_output", text: "e" },
    { where: "eval 70 turn 2 expectation 1", text: "f" },
    { where: "case mt turn 1 must_include 1", text: "g" },
    { where: "case mt turn 1 must_not 1", text: "h" },
  ], "multi-turn expectations are scanned too");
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
