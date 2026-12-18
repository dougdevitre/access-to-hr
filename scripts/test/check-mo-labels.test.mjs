// Unit tests for the Missouri-label lint (scripts/check-mo-labels.mjs).
// Run: node --test scripts/test/check-mo-labels.test.mjs
// The pure checker is tested with in-memory files; the CLI is run once against
// the repo so the gate CI relies on is covered too.

import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { checkMoLabels, loadFiles } from "../check-mo-labels.mjs";

const SCRIPT = new URL("../check-mo-labels.mjs", import.meta.url).pathname;
const check = (text, allow = [], file = "references/x.md") => checkMoLabels(new Map([[file, text]]), allow);
const hitLines = (text, allow) => check(text, allow).hits.map((h) => h.line);

test("each Missouri-only term is flagged when nothing says Missouri", () => {
  const text = [
    "# Benefits",
    "",
    "- Records are open under RSMo 610.021.",
    "- Coordinate with LAGERS.",
    "- The MHRA covers counties.",
    "- File a charge with the MCHR.",
    "- Pay data is open under the Sunshine Law.",
    "- Track POST licenses.",
    "- Call 1-800-392-0000.",
    "- Track post-incident EAP referrals.",
  ].join("\n");
  assert.deepEqual(hitLines(text), [3, 4, 5, 6, 7, 8, 9]);
});

test("'Missouri' or 'MO' on the same line clears it; lower-case 'mo' does not", () => {
  assert.deepEqual(hitLines("# A\n\n- Missouri: RSMo 290.140 applies."), []);
  assert.deepEqual(hitLines("# A\n\n- Sunshine Law (MO RSMo 610)."), []);
  assert.deepEqual(hitLines("# A\n\n- LAGERS (Missouri's plan)."), []);
  assert.deepEqual(hitLines("# A\n\n- mo. RSMo 610 applies."), [3]);
});

test("a wrapped line counts with its list item, paragraph or quote, but not the next item", () => {
  const wrapped = "# A\n\n- In Missouri, records may be closed under\n  RSMo 610.021(13).\n- Coordinate with LAGERS.";
  assert.deepEqual(hitLines(wrapped), [5]);
  const para = "# A\n\nMissouri law sets the rule\nin RSMo 109.241.\n\nRSMo 109.241 again.";
  assert.deepEqual(hitLines(para), [6]);
  const quote = "# A\n\n> Governed by Missouri public sector labor law\n  (RSMo 105.500).";
  assert.deepEqual(hitLines(quote), []);
});

test("a table row is cleared by its own cells or the table header, not another row", () => {
  const byRow = "# A\n\n| Topic | Rule |\n|---|---|\n| Missouri records | RSMo 610 |\n| Retirement | LAGERS |";
  assert.deepEqual(hitLines(byRow), [6]);
  const byHeader = "# A\n\n| Topic | Missouri rule |\n|---|---|\n| Records | RSMo 610 |\n| Retirement | LAGERS |";
  assert.deepEqual(hitLines(byHeader), []);
  const nextTable = "# A\n\n| Missouri | x |\n|---|---|\n| a | b |\n\n| Topic | Rule |\n|---|---|\n| Retirement | LAGERS |";
  assert.deepEqual(hitLines(nextTable), [9]);
});

test("the nearest heading, or the heading it sits under, clears a section", () => {
  const nearest = "# Guide\n\n## Missouri Workers' Compensation\n\n- RSMo 287.170 sets the maximum.";
  assert.deepEqual(hitLines(nearest), []);
  const parent = "# Guide\n\n## Missouri Rules\n\n### Coverage\n\n- RSMo 287.020 defines employee.";
  assert.deepEqual(hitLines(parent), []);
  const sibling = "# Guide\n\n## Missouri Rules\n\n- ok\n\n## Federal Rules\n\n- RSMo 287.020 defines employee.";
  assert.deepEqual(hitLines(sibling), [9]);
});

// Accepted trade-off, pinned so it stays deliberate: any heading above a line
// counts, so a sub-section about another state under a Missouri heading is
// treated as Missouri and its RSMo/LAGERS lines pass unlabelled. CONTRIBUTING.md
// tells authors to keep other-state content out from under a Missouri heading.
test("known false negative: another state's sub-section under a Missouri heading passes", () => {
  const nested = "# Guide\n\n## Missouri Rules\n\n### Kansas comparison\n\n- KPERS differs from LAGERS.";
  assert.deepEqual(hitLines(nested), []);
});

test("a heading that itself mentions a term must carry the label", () => {
  assert.deepEqual(hitLines("# Guide\n\n## POST Certification Management\n"), [3]);
  assert.deepEqual(hitLines("# Guide\n\n## POST Certification Management (Missouri)\n"), []);
});

test("'#' lines inside a fenced code block are not headings", () => {
  const text = "# Guide\n\n```\n# Missouri\n├── LAGERS / Pension\n```";
  assert.deepEqual(hitLines(text), [5]);
  assert.deepEqual(hitLines("# Guide\n\n```\n├── LAGERS (Missouri)\n```"), []);
});

test("an allowlisted line passes; entries need a reason and must still match", () => {
  const text = "# A\n\n| KPI | Target |\n|---|---|\n| POST certification compliance | 100% |";
  const entry = { file: "references/x.md", match: "| POST certification compliance |", reason: "Generic KPI." };
  assert.deepEqual(check(text, [entry]), { hits: [], errors: [] });

  const noReason = check(text, [{ ...entry, reason: "" }]);
  assert.equal(noReason.errors.length, 1);
  assert.match(noReason.errors[0], /needs a "reason"/);

  const stale = check("# Missouri\n\n- POST", [entry]);
  assert.equal(stale.errors.length, 1);
  assert.match(stale.errors[0], /matches no unlabelled line/);

  const wrongFile = check(text, [{ ...entry, file: "references/missing.md" }]);
  assert.equal(wrongFile.hits.length, 1);
  assert.ok(wrongFile.errors.some((e) => /not a checked file/.test(e)));
});

test("the repo passes the lint (CLI exits 0)", () => {
  const res = spawnSync(process.execPath, [SCRIPT], { encoding: "utf8" });
  assert.equal(res.status, 0, res.stderr || res.stdout);
});

test("loadFiles checks states/, templates/ and templates/job-aids/ as well as SKILL.md and references/", async () => {
  const files = await loadFiles(new URL("../../", import.meta.url).pathname);
  assert.ok(files.has("SKILL.md"));
  assert.ok([...files.keys()].some((f) => f.startsWith("references/")));
  for (const f of ["states/missouri.md", "states/kansas.md", "states/_template.md", "states/README.md"]) {
    assert.ok(files.has(f), `${f} should be checked`);
  }
  assert.ok(!files.has("references/missouri-specific.md"), "the Missouri file moved to states/missouri.md");
  assert.ok(files.has("templates/sunshine-request-acknowledgment.md"), "templates/*.md should be checked");
  assert.ok(files.has("templates/job-aids/missouri-supervisor-injury-quick-card.md"), "templates/job-aids/*.md should be checked");
});
