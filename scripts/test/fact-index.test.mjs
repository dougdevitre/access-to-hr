// Tests for scripts/build-fact-index.mjs (backlog #78): grouping, Missouri
// section labelling, pipe escaping, determinism, --check drift detection on a
// temp copy, and every ledger fact appearing exactly once.
// Run: node --test scripts/test/fact-index.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildIndex, groupFacts, topicOf, escapeCell, humanise, stats, INDEX_PATH, SECTIONS } from "../build-fact-index.mjs";
import { checkMoLabels } from "../check-mo-labels.mjs";
import { GENERATED_FILES } from "../scan-unledgered.mjs";

const SCRIPT = new URL("../build-fact-index.mjs", import.meta.url).pathname;
const root = new URL("../../", import.meta.url);
const ledger = JSON.parse(readFileSync(new URL("facts/ledger.json", root), "utf8"));

const fact = (id, jurisdiction, files, value = `value of ${id}`, extra = {}) => ({
  id,
  claim: `claim ${id}`,
  value,
  match: [value],
  source: `https://example.gov/${id}`,
  jurisdiction,
  verified_on: "2026-12-01",
  files,
  ...extra,
});
const tiny = {
  facts: [
    fact("z-us", "US", ["references/benefits.md"]),
    fact("a-us", "US", ["references/benefits.md", "SKILL.md"]),
    fact("mo-wage", "MO", ["references/compensation.md", "states/missouri.md"], "$15.00 per hour (RSMo 290.502)"),
    fact("mo-lagers", "MO", ["references/lagers-reporting-retirement.md"], "LAGERS reporting"),
    fact("p-1", "practice", ["templates/some-new-thing.md"], "a | b | c"),
  ],
};

test("topic is the primary (first) file, with a readable name", () => {
  assert.deepEqual(topicOf(fact("x", "US", ["references/benefits.md", "SKILL.md"])), { file: "references/benefits.md", name: "Benefits, COBRA, ACA" });
  assert.deepEqual(topicOf(fact("x", "US", ["templates/board-memo-new-position.md"])), {
    file: "templates/board-memo-new-position.md",
    name: "Board memo new position",
  });
  assert.equal(humanise("references/i9-everify.md"), "I9 everify");
});

test("grouping: fixed section order (MO, US, practice), topics by name, facts by id", () => {
  const groups = groupFacts(tiny.facts);
  assert.deepEqual(groups.map((g) => g.section.jurisdiction), ["MO", "US", "practice"]);
  const mo = groups[0].topics;
  assert.deepEqual(mo.map((t) => t.file), ["references/compensation.md", "references/lagers-reporting-retirement.md"]);
  assert.deepEqual(groups[1].topics[0].facts.map((f) => f.id), ["a-us", "z-us"]);
  assert.deepEqual(groups[2].topics.map((t) => t.name), ["Some new thing"]);
});

test("an unknown jurisdiction is an error, not a dropped fact", () => {
  assert.throws(() => groupFacts([fact("k", "KS", ["states/kansas.md"])]), /jurisdiction "KS" has no section/);
  assert.throws(() => buildIndex({ facts: [fact("d", "US", ["SKILL.md"]), fact("d", "US", ["SKILL.md"])] }), /duplicate fact id d/);
});

test("every section of the real ledger's jurisdictions has a section here", () => {
  assert.deepEqual(Object.keys(ledger.jurisdictions).sort(), SECTIONS.map((s) => s.jurisdiction).sort());
});

test("pipes and whitespace in cells are escaped, so a row keeps four cells", () => {
  assert.equal(escapeCell("a | b"), "a \\| b");
  assert.equal(escapeCell("line one\n  line two"), "line one line two");
  assert.equal(escapeCell("back\\slash"), "back\\\\slash");
  const md = buildIndex(tiny);
  const row = md.split("\n").find((l) => l.startsWith("| p-1 "));
  assert.equal(row, "| p-1 | a \\| b \\| c | https://example.gov/p-1 | 2026-12-01 |");
  // Unescaped pipes only: 5 delimiters for 4 cells.
  assert.equal(row.replace(/\\\|/g, "").split("|").length - 1, 5);
});

test("Missouri section: every heading and table header says Missouri (MO), and the MO-label lint passes", () => {
  const md = buildIndex(tiny);
  const lines = md.split("\n");
  const start = lines.indexOf("## Missouri (MO) facts");
  const end = lines.indexOf("## Federal (US) facts");
  assert.ok(start >= 0 && end > start, "Missouri section comes first, before the federal section");
  let headers = 0;
  for (let i = start; i < end; i++) {
    const l = lines[i];
    if (l.startsWith("#")) assert.match(l, /Missouri \(MO\)/, `heading not labelled: ${l}`);
    if (l.startsWith("| ") && lines[i - 1] === "") {
      headers++;
      assert.match(l, /Missouri \(MO\)/, `table header not labelled: ${l}`);
    }
  }
  assert.equal(headers, 2, "one labelled table per Missouri topic");
  // A Missouri-only term (RSMo, LAGERS) in a Missouri row is labelled by its section.
  const { hits, errors } = checkMoLabels(new Map([[INDEX_PATH, md]]));
  assert.deepEqual(hits, []);
  assert.deepEqual(errors, []);
  // The same term in the federal section would be flagged, so the label really comes from the section.
  const leaked = buildIndex({ facts: [fact("us-x", "US", ["SKILL.md"], "RSMo 1.010")] });
  assert.equal(checkMoLabels(new Map([[INDEX_PATH, leaked]])).hits.length, 1);
});

test("the generated index for the real ledger passes the MO-label lint", () => {
  const { hits } = checkMoLabels(new Map([[INDEX_PATH, buildIndex(ledger)]]));
  assert.deepEqual(hits, []);
});

test("banner: generated-file notice and the educational / verify note, no timestamp", () => {
  const md = buildIndex(tiny);
  assert.match(md, /Generated from facts\/ledger\.json by scripts\/build-fact-index\.mjs — do not edit by hand/);
  assert.match(md, /Educational information only, not legal advice/);
  assert.match(md, /confirm the current figure at the source/);
  assert.doesNotMatch(md, /\d{4}-\d{2}-\d{2}T\d{2}:/);
});

test("determinism: same output for the same ledger, whatever the fact order", () => {
  const shuffled = { ...ledger, facts: [...ledger.facts].reverse() };
  assert.equal(buildIndex(ledger), buildIndex(ledger));
  assert.equal(buildIndex(shuffled), buildIndex(ledger));
});

test("every ledger fact appears exactly once, and row counts match the ledger", () => {
  const md = buildIndex(ledger);
  const rowIds = md
    .split("\n")
    .filter((l) => l.startsWith("| ") && !/^\| (Missouri \(MO\)|Federal \(US\)|Practice) fact \|/.test(l))
    .map((l) => l.slice(2, l.indexOf(" |")));
  assert.equal(rowIds.length, ledger.facts.length);
  assert.deepEqual([...rowIds].sort(), ledger.facts.map((f) => f.id).sort());
  const s = stats(ledger);
  assert.equal(s.reduce((n, x) => n + x.rows, 0), ledger.facts.length);
  for (const sec of SECTIONS) {
    assert.equal(
      s.find((x) => x.section === sec.heading).rows,
      ledger.facts.filter((f) => f.jurisdiction === sec.jurisdiction).length,
    );
  }
});

test("the committed index is up to date and scan-unledgered skips it", () => {
  assert.equal(readFileSync(new URL(INDEX_PATH, root), "utf8"), buildIndex(ledger), "run: node scripts/build-fact-index.mjs");
  assert.ok(GENERATED_FILES.includes(INDEX_PATH));
});

test("--check passes on a fresh build and fails on drift, a hand edit or a missing index (temp copy)", () => {
  const dir = mkdtempSync(join(tmpdir(), "fact-index-"));
  try {
    mkdirSync(join(dir, "facts"));
    mkdirSync(join(dir, "references"));
    writeFileSync(join(dir, "facts", "ledger.json"), JSON.stringify(tiny));
    const run = (...args) => spawnSync(process.execPath, [SCRIPT, "--root", dir, ...args], { encoding: "utf8" });

    let r = run("--check");
    assert.equal(r.status, 1, "missing index fails");
    assert.match(r.stderr, /missing/);

    r = run();
    assert.equal(r.status, 0, r.stderr);
    r = run("--check");
    assert.equal(r.status, 0, r.stderr);

    // The ledger changes (a re-verified date) but the index is not regenerated.
    const changed = structuredClone(tiny);
    changed.facts[0].verified_on = "2026-12-15";
    writeFileSync(join(dir, "facts", "ledger.json"), JSON.stringify(changed));
    r = run("--check");
    assert.equal(r.status, 1, "ledger drift fails");
    assert.match(r.stderr, /out of date/);
    assert.equal(run().status, 0);
    assert.equal(run("--check").status, 0);

    // A hand edit to the index fails too.
    const p = join(dir, INDEX_PATH);
    writeFileSync(p, readFileSync(p, "utf8").replace("2026-12-15", "2026-12-16"));
    assert.equal(run("--check").status, 1, "hand edit fails");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// Eval 82 (and its case in evals/cases.json) quotes the source and verified
// date of one ledger fact. Dates are not scanned by scan-unledgered.mjs, so
// without this test a re-verification would regenerate the index, keep CI
// green, and leave the eval rewarding a stale as-of date. When this fails,
// update the eval text to the fact's current source and verified_on.
test("eval 82 quotes the current source and verified date of its ledger fact", () => {
  const FACT_ID = "mo-min-wage-15-2026";
  const f = ledger.facts.find((x) => x.id === FACT_ID);
  assert.ok(f, `${FACT_ID} is in the ledger`);
  const evals = JSON.parse(readFileSync(new URL("evals/evals.json", root), "utf8"));
  const cases = JSON.parse(readFileSync(new URL("evals/cases.json", root), "utf8"));
  const ev = evals.evals.find((e) => e.id === 82);
  assert.ok(ev, "eval 82 exists");
  const c = cases.cases.find((x) => x.id === ev.name);
  assert.ok(c, `case ${ev.name} exists`);
  const evalText = [ev.expected_output, ...ev.expectations].join("\n");
  const caseText = c.must_include.join("\n");
  for (const [what, value] of [["verified_on", f.verified_on], ["source", f.source]]) {
    assert.ok(ev.expected_output.includes(value), `eval 82 expected_output has the ledger ${what} ${value}`);
    assert.ok(caseText.includes(value), `case ${ev.name} must_include has the ledger ${what} ${value}`);
  }
  assert.ok(ev.expectations.some((x) => x.includes(f.verified_on)), "an eval 82 expectation has the ledger verified_on");
  // No other date in the eval text that could be a stale as-of date.
  for (const d of (ev.expected_output + "\n" + evalText + "\n" + caseText).match(/\d{4}-\d{2}-\d{2}/g) ?? []) {
    assert.equal(d, f.verified_on, `eval 82 / its case quote no date other than the ledger's verified_on (found ${d})`);
  }
});
