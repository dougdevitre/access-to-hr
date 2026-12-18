// Tests for scripts/build-counsel-packet.mjs: marker extraction (several per
// line, CHECK LOCALLY, nested brackets, wrapped markers, syntax examples),
// open-question phrases, jurisdiction inference, stable ids, CSV quoting and
// parsing, reviewer columns kept across regeneration, determinism, --check,
// and SIGNOFF.md never being overwritten.
// Run: node --test scripts/test/build-counsel-packet.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  extractMarkers,
  extractOpenQuestions,
  inferJurisdiction,
  makeIds,
  hashId,
  toCsv,
  csvField,
  parseCsv,
  parseCsvRecords,
  collectItems,
  buildPacket,
  mergeReviewerColumns,
  appendArchive,
  parseArgs,
  unreadableCsvColumns,
  splitSentences,
  OPEN_QUESTION_PHRASES,
  SIGNOFF_TEMPLATE,
  TYPES,
  CSV_COLUMNS,
} from "../build-counsel-packet.mjs";

const SCRIPT = fileURLToPath(new URL("../build-counsel-packet.mjs", import.meta.url));

test("markers: several on one line, both types, text recorded", () => {
  const md = "# Pay\n\nRate `[VERIFY: RSMo 290.502 rate — labor.mo.gov]` and plan `[CHECK LOCALLY: county pay plan]` here.\n";
  const m = extractMarkers(md);
  assert.equal(m.length, 2);
  assert.deepEqual(m.map((x) => [x.type, x.line, x.section, x.text]), [
    [TYPES.VERIFY, 3, "Pay", "RSMo 290.502 rate — labor.mo.gov"],
    [TYPES.CHECK, 3, "Pay", "county pay plan"],
  ]);
});

test("markers: nested brackets and Markdown links stay inside the marker", () => {
  const md = "Text [VERIFY: the rule in [29 CFR 825.300](https://example.gov/x) and [a [deep] note]] after [CHECK LOCALLY: b].\n";
  const m = extractMarkers(md);
  assert.equal(m.length, 2);
  assert.equal(m[0].text, "the rule in [29 CFR 825.300](https://example.gov/x) and [a [deep] note]");
  assert.equal(m[1].text, "b");
});

test("markers: a marker wrapped onto the next lines of a paragraph is one item on its first line", () => {
  const md = "## Charter\n\nA charter county follows its charter `[CHECK LOCALLY: county class or charter,\n  and the order that sets it]`. Next.\n\n[VERIFY: never closed\n\nnew paragraph]\n";
  const m = extractMarkers(md);
  assert.equal(m.length, 1, "an unterminated marker that crosses a blank line is not read");
  assert.equal(m[0].line, 3);
  assert.equal(m[0].text, "county class or charter, and the order that sets it");
});

test("markers: syntax examples, fragments and bare labels in prose are not items; a bare marker on a heading is", () => {
  const md = [
    "Text marked `[VERIFY: ...]` is unconfirmed; `[CHECK LOCALLY: ...]` means local.",
    "No `[VERIFY` anywhere in a template. Write `[VERIFY: what to confirm — where]` lines.",
    "- **Pending [VERIFY]**: not confirmed. Whether yours does is a [CHECK LOCALLY] item.",
    "### Your county's elections `[CHECK LOCALLY]`",
    "",
  ].join("\n");
  const m = extractMarkers(md);
  assert.equal(m.length, 1);
  assert.equal(m[0].type, TYPES.CHECK);
  assert.equal(m[0].line, 4);
  assert.match(m[0].text, /whole section: Your county's elections/);
});

test("markers inside code fences are still found; their section is the heading above", () => {
  const md = "## Steps\n\n```\nrun [CHECK LOCALLY: tenant setting]\n# not a heading\n```\n";
  const m = extractMarkers(md);
  assert.equal(m.length, 1);
  assert.equal(m[0].section, "Steps");
});

test("open questions: each phrase family matches; plain routing advice does not", () => {
  const md = [
    "## Final pay",
    "",
    "Whether the final-pay statute reaches counties is not settled by its text. Get the county counselor's position and follow it.",
    "",
    "- The statute does not say expressly whether it reaches a county. Ask the county counselor whether to apply it.",
    "- Whether a call after the shift is covered is a question for the county counselor.",
    "- The county counselor decides closure for each request.",
    "- Ask the county counselor before you release the file.",
    "- Ask the county counselor whether a litigation hold applies.",
    "- If a request is unclear or very broad, ask the requester to clarify.",
    "",
  ].join("\n");
  const q = extractOpenQuestions(md);
  assert.deepEqual(q.map((x) => x.phrases), [["not-settled"], ["counselor-call"], ["does-not-say"], ["ask-whether"], ["question-for-counselor"], ["counselor-decides"]]);
  assert.deepEqual(q.map((x) => x.line), [3, 3, 5, 5, 6, 7]);
  assert.ok(q.every((x) => x.section === "Final pay" && x.type === TYPES.OPEN));
});

test("open questions: text inside a marker is not matched twice; table cells and code fences", () => {
  const md = [
    "| Rule | Notes |",
    "|---|---|",
    "| Polygraph | Keep results restricted `[CHECK LOCALLY: retention — is a question for the county counselor]`; whether they are closed records is the county counselor's call |",
    "",
    "```",
    "This is not settled.",
    "```",
    "",
  ].join("\n");
  const q = extractOpenQuestions(md);
  assert.equal(q.length, 1);
  assert.deepEqual(q[0].phrases, ["counselor-call"]);
  assert.doesNotMatch(q[0].text, /question for/);
});

test("open questions: a sentence too long to show is cut to its matching clause", () => {
  const filler = "keep the records in a restricted folder ".repeat(12).trim();
  const md = `Records: ${filler}; whether they are closed records is the county counselor's call.\n`;
  const [q] = extractOpenQuestions(md);
  assert.equal(q.text, "whether they are closed records is the county counselor's call.");
});

test("sentence splitting skips abbreviations and keeps citations whole", () => {
  const s = splitSentences("See Mo. Rev. Stat. § 290.110 and 29 U.S.C. 213, e.g. Parks. It is not settled. Done.");
  assert.deepEqual(s.map((x) => x.text), ["See Mo. Rev. Stat. § 290.110 and 29 U.S.C. 213, e.g. Parks.", "It is not settled.", "Done."]);
});

test("the phrase list is small, documented and all regular expressions", () => {
  assert.ok(OPEN_QUESTION_PHRASES.length <= 12);
  for (const p of OPEN_QUESTION_PHRASES) {
    assert.ok(p.id && p.label && p.re instanceof RegExp, p.id);
  }
});

test("jurisdiction inference", () => {
  const j = (o) => inferJurisdiction({ type: TYPES.VERIFY, file: "references/x.md", text: "", section: "", ...o });
  assert.equal(j({ type: TYPES.CHECK, text: "RSMo 1.1" }), "county");
  assert.equal(j({ file: "states/missouri.md", text: "29 CFR 825" }), "MO");
  assert.equal(j({ file: "states/kansas.md", text: "Missouri" }), "KS");
  assert.equal(j({ text: "RSMo 290.110 reach" }), "MO");
  assert.equal(j({ text: "rule in 11 CSR 75" }), "MO");
  assert.equal(j({ text: "K.S.A. 44-1001" }), "KS");
  assert.equal(j({ text: "29 CFR 825.300" }), "US");
  assert.equal(j({ text: "42 U.S.C. 300bb" }), "US");
  assert.equal(j({ text: "a federal rule" }), "US");
  assert.equal(j({ text: "NFPA edition", context: "The Missouri row" }), "MO");
  assert.equal(j({ text: "NFPA edition", section: "Federal (US) standards" }), "US");
  assert.equal(j({ text: "benchmark", file: "templates/missouri-letter.md" }), "MO");
  assert.equal(j({ text: "staffing benchmark" }), "unclear");
});

test("ids: stable across line moves, distinct per type/file/text, repeats numbered", () => {
  const a = makeIds([{ type: TYPES.CHECK, file: "a.md", line: 3, text: "plan" }])[0].id;
  const b = makeIds([{ type: TYPES.CHECK, file: "a.md", line: 300, text: "plan" }])[0].id;
  assert.equal(a, b);
  assert.match(a, /^L-[0-9a-f]{10}$/, "type letter keeps spreadsheets from reading the id as a number");
  assert.match(hashId(TYPES.VERIFY, "a.md", "plan"), /^V-/);
  assert.match(hashId(TYPES.OPEN, "a.md", "plan"), /^Q-/);
  assert.equal(a, hashId(TYPES.CHECK, "a.md", "plan"));
  assert.notEqual(a, hashId(TYPES.VERIFY, "a.md", "plan"));
  assert.notEqual(a, hashId(TYPES.CHECK, "b.md", "plan"));
  const rep = makeIds([
    { type: TYPES.CHECK, file: "a.md", line: 9, text: "plan" },
    { type: TYPES.CHECK, file: "a.md", line: 2, text: "plan" },
  ]);
  assert.deepEqual(rep.map((r) => r.id), [`${a}-2`, a]);
});

test("CSV: RFC 4180 quoting of commas, quotes and newlines, CRLF records, round trip", () => {
  assert.equal(csvField("plain"), "plain");
  assert.equal(csvField("a,b"), '"a,b"');
  assert.equal(csvField('say "hi"'), '"say ""hi"""');
  assert.equal(csvField("two\nlines"), '"two\nlines"');
  assert.equal(csvField(undefined), "");
  const rows = [{ id: "x1", text: 'a, "b"\nc', notes: "" }];
  const csv = toCsv(rows, ["id", "text", "notes"]);
  assert.equal(csv, 'id,text,notes\r\nx1,"a, ""b""\nc",\r\n');
  assert.deepEqual(parseCsv(csv), [{ id: "x1", text: 'a, "b"\nc', notes: "" }]);
  assert.deepEqual(parseCsvRecords("a,b\nc,d"), [["a", "b"], ["c", "d"]]);
});

const FILES = {
  "SKILL.md": "# Skill\n\nThe county counselor decides closure for each request.\n",
  "references/pay.md": "# Pay\n\n## Missouri final pay\n\nWhether RSMo 290.110 reaches counties is not settled. Rate `[VERIFY: 29 CFR 778 rate — dol.gov]`, plan `[CHECK LOCALLY: county pay plan, MOU]`.\n",
  "states/kansas.md": "# Kansas\n\n[VERIFY: KPERS rate — kspers.gov]\n",
};

test("collectItems: every item has the full record, sorted in review order", () => {
  const items = collectItems(FILES);
  assert.deepEqual(items.map((i) => [i.type, i.jurisdiction]), [
    [TYPES.OPEN, "MO"],
    [TYPES.VERIFY, "US"],
    [TYPES.VERIFY, "KS"],
    [TYPES.OPEN, "unclear"],
    [TYPES.CHECK, "county"],
  ]);
  const chk = items.at(-1);
  assert.equal(chk.topic, "Pay — Missouri final pay");
  assert.equal(chk.suggested_owner, "County HR / policy owner");
  assert.equal(items[0].suggested_owner, "County counselor");
  assert.equal(items[0].file, "references/pay.md");
  assert.equal(items[1].suggested_owner, "Counsel or HR (source check)");
  for (const it of items) for (const k of ["id", "type", "jurisdiction", "topic", "file", "line", "section", "text", "suggested_owner"]) assert.ok(it[k] !== undefined && it[k] !== "", `${k} set`);
});

test("buildPacket is deterministic and keeps reviewer columns by id", () => {
  const p1 = buildPacket(FILES, { date: "2026-12-01" });
  const p2 = buildPacket(FILES, { date: "2026-12-01" });
  assert.equal(p1["README.md"], p2["README.md"]);
  assert.equal(p1["items.csv"], p2["items.csv"]);
  assert.match(p1["README.md"], /Generated by scripts\/build-counsel-packet\.mjs on 2026-12-01/);
  assert.equal(parseCsv(p1["items.csv"]).length, 5);
  assert.deepEqual(Object.keys(parseCsv(p1["items.csv"])[0]), CSV_COLUMNS);

  const rows = parseCsv(p1["items.csv"]);
  rows[1].decision = "confirmed";
  rows[1].notes = 'Counselor memo, "Final pay", 2026';
  rows[1].decided_by = "J. Doe";
  rows[1].decided_on = "2026-12-10";
  const edited = toCsv(rows);
  // Move the source text down a few lines: ids stay, reviewer columns are kept.
  const moved = { ...FILES, "references/pay.md": "# Pay\n\nIntro.\n\nMore intro.\n\n" + FILES["references/pay.md"].replace("# Pay\n\n", "") };
  const p3 = buildPacket(moved, { date: "2026-12-01", previousCsv: edited });
  const kept = parseCsv(p3["items.csv"]).find((r) => r.id === rows[1].id);
  assert.equal(kept.decision, "confirmed");
  assert.equal(kept.notes, 'Counselor memo, "Final pay", 2026');
  assert.equal(kept.decided_on, "2026-12-10");
  assert.equal(p3.retired.length, 0);
});

test("a reviewed item whose marker is gone is retired to the archive, not lost", () => {
  const p1 = buildPacket(FILES, { date: "2026-12-01" });
  const rows = parseCsv(p1["items.csv"]);
  const target = rows.find((r) => r.type === TYPES.CHECK);
  target.decision = "county policy recorded";
  const resolved = { ...FILES, "references/pay.md": FILES["references/pay.md"].replace(", plan `[CHECK LOCALLY: county pay plan, MOU]`", "") };
  const p2 = buildPacket(resolved, { date: "2026-12-01", previousCsv: toCsv(rows) });
  assert.equal(p2.retired.length, 1);
  assert.equal(p2.retired[0].id, target.id);
  const a1 = appendArchive("", p2.retired);
  assert.equal(a1.added, 1);
  const a2 = appendArchive(a1.text, p2.retired);
  assert.equal(a2.added, 0, "archiving the same row twice does not duplicate it");
  assert.equal(parseCsv(a2.text).length, 1);
  assert.deepEqual(mergeReviewerColumns([], [{ id: "z", decision: "" }]).retired, []);
});

function tree() {
  const dir = mkdtempSync(join(tmpdir(), "counsel-packet-"));
  for (const [f, c] of Object.entries(FILES)) {
    mkdirSync(join(dir, f, ".."), { recursive: true });
    writeFileSync(join(dir, f), c);
  }
  mkdirSync(join(dir, "references"), { recursive: true });
  writeFileSync(join(dir, "references", "fact-index.md"), "# Index\n\n[VERIFY: generated, must be skipped]\n");
  return dir;
}
const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });

test("CLI: writes the packet, --check passes, then fails after a source edit; SIGNOFF.md is never overwritten", () => {
  const dir = tree();
  const out = join(dir, "out");
  try {
    let r = run("--root", dir, "--out-dir", out, "--date", "2026-12-01");
    assert.equal(r.status, 0, r.stderr);
    assert.ok(existsSync(join(out, "SIGNOFF.md")));
    assert.equal(readFileSync(join(out, "SIGNOFF.md"), "utf8"), SIGNOFF_TEMPLATE);
    assert.doesNotMatch(readFileSync(join(out, "items.csv"), "utf8"), /generated, must be skipped/);

    writeFileSync(join(out, "SIGNOFF.md"), "# Signed\n\n| Reviewer | Role |\n|---|---|\n| A. Counsel | County counselor |\n");
    const csv1 = readFileSync(join(out, "items.csv"), "utf8");
    r = run("--root", dir, "--out-dir", out, "--date", "2026-12-01");
    assert.equal(r.status, 0, r.stderr);
    assert.match(readFileSync(join(out, "SIGNOFF.md"), "utf8"), /A\. Counsel/);
    assert.equal(readFileSync(join(out, "items.csv"), "utf8"), csv1, "regeneration is byte-identical");

    // --check without --date reuses the date in README.md.
    r = run("--root", dir, "--out-dir", out, "--check");
    assert.equal(r.status, 0, r.stderr);

    // Reviewer input does not make the packet stale.
    const rows = parseCsv(csv1);
    rows[0].decision = "confirmed";
    writeFileSync(join(out, "items.csv"), toCsv(rows));
    r = run("--root", dir, "--out-dir", out, "--check");
    assert.equal(r.status, 0, r.stderr);

    writeFileSync(join(dir, "SKILL.md"), FILES["SKILL.md"] + "\nAdd `[CHECK LOCALLY: new item]`.\n");
    r = run("--root", dir, "--out-dir", out, "--check");
    assert.equal(r.status, 1);
    assert.match(r.stderr, /out of date/);

    r = run("--root", dir, "--out-dir", out, "--date", "2026-12-01");
    assert.equal(r.status, 0, r.stderr);
    const after = parseCsv(readFileSync(join(out, "items.csv"), "utf8"));
    assert.equal(after.find((x) => x.id === rows[0].id).decision, "confirmed");
    assert.ok(after.some((x) => x.text === "new item"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("CLI: --check fails when the packet is missing; bad arguments exit 2", () => {
  const dir = tree();
  try {
    assert.equal(run("--root", dir, "--out-dir", join(dir, "none"), "--check").status, 1);
    assert.equal(run("--date", "12/01/2026").status, 2);
    assert.equal(run("--bogus").status, 2);
    assert.equal(run("--root", "--check").status, 2, "a flag is not taken as a value");
    assert.equal(run("--root", join(dir, "references"), "--out-dir", join(dir, "x")).status, 2, "a root without SKILL.md is refused");
    assert.ok(!existsSync(join(dir, "x")));
    assert.throws(() => parseArgs(["--date"]), /needs a value/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// No CI test that the committed packet is current: the packet is a dated review
// aid, not part of the skill, and almost any reference edit moves a line in it.
// Regenerate it before a counsel review (MAINTENANCE.md).

test("CLI: an items.csv without its id or reviewer columns is not overwritten", () => {
  const dir = tree();
  const out = join(dir, "out");
  try {
    assert.equal(run("--root", dir, "--out-dir", out, "--date", "2026-12-01").status, 0);
    // A spreadsheet re-saved with ";" separators: one header field.
    const semi = readFileSync(join(out, "items.csv"), "utf8").replace(/,/g, ";").replace(/;;;;\r\n/, ";confirmed;;;\r\n");
    writeFileSync(join(out, "items.csv"), semi);
    assert.deepEqual(unreadableCsvColumns(semi), ["id", "decision", "decided_by", "decided_on", "notes"]);
    const r = run("--root", dir, "--out-dir", out, "--date", "2026-12-01");
    assert.equal(r.status, 1);
    assert.match(r.stderr, /cannot be kept/);
    assert.equal(readFileSync(join(out, "items.csv"), "utf8"), semi, "left untouched");
    assert.deepEqual(unreadableCsvColumns(""), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("CLI: a rerun without --date that changes nothing keeps the old date", () => {
  const dir = tree();
  const out = join(dir, "out");
  try {
    assert.equal(run("--root", dir, "--out-dir", out, "--date", "2001-02-03").status, 0);
    const before = readFileSync(join(out, "README.md"), "utf8");
    assert.equal(run("--root", dir, "--out-dir", out).status, 0);
    assert.equal(readFileSync(join(out, "README.md"), "utf8"), before);
    writeFileSync(join(dir, "SKILL.md"), FILES["SKILL.md"] + "\nAdd `[CHECK LOCALLY: new item]`.\n");
    assert.equal(run("--root", dir, "--out-dir", out).status, 0);
    assert.doesNotMatch(readFileSync(join(out, "README.md"), "utf8"), /on 2001-02-03/, "a real change takes a fresh date");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("CLI: a reviewed row whose marker is gone lands in archive.csv", () => {
  const dir = tree();
  const out = join(dir, "out");
  try {
    assert.equal(run("--root", dir, "--out-dir", out, "--date", "2026-12-01").status, 0);
    const rows = parseCsv(readFileSync(join(out, "items.csv"), "utf8"));
    const target = rows.find((r) => r.text === "county pay plan, MOU");
    target.decision = "county policy recorded";
    writeFileSync(join(out, "items.csv"), toCsv(rows));
    writeFileSync(join(dir, "references/pay.md"), FILES["references/pay.md"].replace(", plan `[CHECK LOCALLY: county pay plan, MOU]`", ""));
    assert.equal(run("--root", dir, "--out-dir", out, "--date", "2026-12-01").status, 0);
    const archived = parseCsv(readFileSync(join(out, "archive.csv"), "utf8"));
    assert.deepEqual(archived.map((r) => [r.id, r.decision]), [[target.id, "county policy recorded"]]);
    assert.ok(!parseCsv(readFileSync(join(out, "items.csv"), "utf8")).some((r) => r.id === target.id));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
