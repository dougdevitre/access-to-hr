// Ledger facts with jurisdiction "MO" must sit on Missouri-labelled lines
// (backlog #76). Run: node --test scripts/test/mo-fact-labels.test.mjs
//
// check-mo-labels.mjs only catches Missouri-only *terms* (RSMo, LAGERS, ...).
// A Missouri rule stated without one ("$15.00 per hour", "within 30 days")
// would slip past it. The ledger knows which facts are Missouri law, so for
// every fact whose jurisdiction is "MO", each of its match strings (or its
// value), at every place it occurs in each file the fact lists, must be on a
// line that check-mo-labels counts as labelled: the same line, list item or
// paragraph, the table row or its header, or a heading above it says Missouri
// or MO. The labelled-line logic is check-mo-labels' own (labelledLines), so
// the two checks cannot disagree about what a label is.
//
// Facts with jurisdiction "US" or "practice" need no label.
//
// Limit: the label is per line, not per table column. In a table under a
// Missouri heading (e.g. missouri-specific.md "Quick Reference — Missouri vs.
// Federal") every row counts as labelled, so an MO match string sitting in the
// Federal column would pass. That is check-mo-labels' own rule.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { labelledLines } from "../check-mo-labels.mjs";
import { normalise, jurisdictionsOf } from "../check-facts.mjs";

const root = new URL("../../", import.meta.url);
const ledger = JSON.parse(readFileSync(new URL("facts/ledger.json", root), "utf8"));

// The text check-facts compares against (whitespace runs collapsed to one
// space, trimmed), with the 0-based source line of every character.
function normalisedWithLines(text) {
  let out = "";
  const lineOf = [];
  let line = 0;
  let pendingSpace = false;
  for (const ch of text) {
    if (/\s/.test(ch)) {
      if (out.length) pendingSpace = true;
    } else {
      if (pendingSpace) {
        out += " ";
        lineOf.push(line);
        pendingSpace = false;
      }
      out += ch;
      for (let k = 0; k < ch.length; k++) lineOf.push(line);
    }
    if (ch === "\n") line++;
  }
  return { text: out, lineOf };
}

// Every occurrence of needle in text, as [firstLine, lastLine] (0-based).
function occurrences(text, needle) {
  const { text: flat, lineOf } = normalisedWithLines(text);
  const n = normalise(needle);
  const spans = [];
  if (!n) return spans;
  for (let at = flat.indexOf(n); at >= 0; at = flat.indexOf(n, at + 1)) spans.push([lineOf[at], lineOf[at + n.length - 1]]);
  return spans;
}

// Returns one message per occurrence that is not on a labelled line. An
// occurrence that wraps across lines counts as labelled when any of its lines
// is (a sentence wrapped inside a code fence is labelled on its first line).
// `known` lists { fact, file, match, lines, reason } exceptions. An unlabelled
// occurrence of that match string in that file is skipped only when one of its
// source lines contains one of the `lines` substrings (e.g. "I-9"), so a new
// unlabelled occurrence elsewhere in the file still fails. Every `lines`
// substring must still hide an unlabelled occurrence, and every exception
// needs a reason, so the list cannot rot.
function unlabelledMoMatches(facts, readFile, known = []) {
  const problems = [];
  const used = new Set(); // "k:j" — exception k, lines substring j
  const cache = new Map();
  for (const fact of facts) {
    if (fact.jurisdiction !== "MO") continue;
    for (const rel of fact.files) {
      if (!cache.has(rel)) {
        const text = readFile(rel);
        cache.set(rel, text === null ? null : { text, rows: text.split("\n"), labelled: labelledLines(text) });
      }
      const file = cache.get(rel);
      if (!file) continue; // check-facts reports missing files
      for (const needle of fact.match ?? [fact.value]) {
        const k = known.findIndex((x) => x.fact === fact.id && x.file === rel && x.match === needle);
        for (const [a, b] of occurrences(file.text, needle)) {
          let ok = false;
          for (let i = a; i <= b; i++) if (file.labelled[i]) ok = true;
          if (ok) continue;
          if (k >= 0) {
            const subs = known[k].lines ?? [];
            const j = subs.findIndex((sub) => file.rows.slice(a, b + 1).some((row) => row.includes(sub)));
            if (j >= 0) {
              used.add(`${k}:${j}`);
              continue;
            }
          }
          problems.push(`${fact.id}: ${rel}:${a + 1}: "${needle}" is a Missouri (MO) fact but its line, table row or heading does not say Missouri or MO`);
        }
      }
    }
  }
  known.forEach((x, k) => {
    if (!(typeof x.reason === "string" && x.reason.trim())) problems.push(`known exception ${k} (${x.fact}): needs a reason`);
    if (!(Array.isArray(x.lines) && x.lines.length && x.lines.every((sub) => typeof sub === "string" && sub.trim()))) problems.push(`known exception ${k} (${x.fact}): needs "lines", the substrings that mark the exempt source lines`);
    else x.lines.forEach((sub, j) => {
      if (!used.has(`${k}:${j}`)) problems.push(`known exception ${k} (${x.fact}, ${x.file}: "${x.match}", line "${sub}") hides no unlabelled occurrence; remove it`);
    });
  });
  return problems;
}

// MO facts whose match strings also hit text that is not Missouri law. These
// are ledger anchoring problems, reported in the backlog #76 change rather
// than fixed silently (match strings are ledger content). Labelling the
// federal text "Missouri" would be wrong, so they are listed here instead;
// drop an entry when the ledger's match string is fixed.
const KNOWN_UNLABELLED = [
  {
    fact: "mhra-180-day-filing",
    file: "references/compliance.md",
    match: "| Employee's deadline to file EEOC charge | 180 days; 300 days where a state agency enforces a similar law | EEOC |",
    lines: ["EEOC charge"],
    reason: "The Missouri (MCHR) fact anchors the federal EEOC-charge row, which is correctly unlabelled and is also anchored by the US fact eeoc-charge-180-300-days. The MCHR row is the next line and is labelled. The ledger should drop this match string from the MCHR fact.",
  },
  {
    fact: "sunshine-3-business-day-response",
    file: "references/compliance.md",
    match: "within 3 business days",
    lines: ["I-9", "Section 2 deadline"],
    reason: "Generic match string: in this file it also matches the federal Form I-9 deadlines (Section 2, inspection), which must not be labelled Missouri. The Sunshine occurrences (the KPI row and the RSMo 610.023.3 row) are labelled. The ledger should drop this match string; the fact's files are already anchored by the RSMo 610.023.3 and \"third business day\" strings.",
  },
  {
    fact: "sunshine-3-business-day-response",
    file: "references/records-management.md",
    match: "within 3 business days",
    lines: ["8 CFR 274a.2", "Section 2"],
    reason: "Generic match string: every occurrence in this file is a federal Form I-9 deadline. The fact's Missouri text in this file is anchored by \"RSMo 610.023.3\". The ledger should drop this match string for this file or anchor on Missouri wording.",
  },
];

const readRepoFile = (rel) => {
  try {
    return readFileSync(new URL(rel, root), "utf8");
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
};

test("occurrences maps a whitespace-normalised match back to its source lines", () => {
  const text = "# T\n\nThe rate is\n  $15.00 per hour.\n\n$15.00 per hour again";
  assert.deepEqual(occurrences(text, "rate is $15.00"), [[2, 3]]);
  assert.deepEqual(occurrences(text, "$15.00 per hour"), [[3, 3], [5, 5]]);
  assert.deepEqual(occurrences(text, "absent"), []);
});

test("an MO fact must sit on a labelled line; US and practice facts need nothing", () => {
  const files = {
    "a.md": "# Wages\n\n## Missouri\n\n- The rate is $15.00 per hour.\n\n## Federal\n\n- The rate is $7.25 per hour.\n\n| Topic | Rule |\n|---|---|\n| Pay | $15.00 per hour (MO) |\n| Pay | $15.00 per hour |",
  };
  const read = (rel) => files[rel] ?? null;
  const mo = { id: "mo-rate", jurisdiction: "MO", files: ["a.md"], match: ["$15.00 per hour"] };
  const problems = unlabelledMoMatches([mo], read);
  assert.equal(problems.length, 1, problems.join("\n"));
  assert.match(problems[0], /^mo-rate: a\.md:14:/);
  assert.deepEqual(unlabelledMoMatches([{ ...mo, jurisdiction: "US" }], read), []);
  assert.deepEqual(unlabelledMoMatches([{ ...mo, jurisdiction: "practice" }], read), []);
  assert.deepEqual(unlabelledMoMatches([{ id: "fed", jurisdiction: "MO", files: ["a.md"], value: "$7.25 per hour" }], read).length, 1, "value is used when there is no match");
});

test("a wrapped match counts as labelled when any of its lines is; known exceptions must still be needed", () => {
  const files = { "t.md": "# Reply\n\n```\nMissouri only: answer by the end of the\n  third business day.\n```\n\n- I-9: within 3 business days\n" };
  const read = (rel) => files[rel] ?? null;
  const wrapped = { id: "w", jurisdiction: "MO", files: ["t.md"], match: ["the end of the third business day"] };
  assert.deepEqual(unlabelledMoMatches([wrapped], read), []);
  const generic = { id: "g", jurisdiction: "MO", files: ["t.md"], match: ["within 3 business days"] };
  const known = [{ fact: "g", file: "t.md", match: "within 3 business days", lines: ["I-9"], reason: "federal I-9 text" }];
  assert.equal(unlabelledMoMatches([generic], read).length, 1);
  assert.deepEqual(unlabelledMoMatches([generic], read, known), []);
  assert.match(unlabelledMoMatches([wrapped], read, known).join(), /hides no unlabelled occurrence/);
  assert.match(unlabelledMoMatches([generic], read, [{ ...known[0], reason: "" }]).join(), /needs a reason/);
  assert.match(unlabelledMoMatches([generic], read, [{ ...known[0], lines: undefined }]).join(), /needs "lines"/);
  assert.match(unlabelledMoMatches([generic], read, [{ ...known[0], lines: ["I-9", "USCIS"] }]).join(), /line "USCIS"\) hides no unlabelled occurrence/, "each lines substring must be needed");
});

test("a known exception hides only the occurrences on its lines, not a new unlabelled one in the same file", () => {
  const files = { "t.md": "# Reply\n\n- I-9: within 3 business days\n\n## Records requests\n\nAnswer each records request within 3 business days.\n" };
  const read = (rel) => files[rel] ?? null;
  const generic = { id: "g", jurisdiction: "MO", files: ["t.md"], match: ["within 3 business days"] };
  const known = [{ fact: "g", file: "t.md", match: "within 3 business days", lines: ["I-9"], reason: "federal I-9 text" }];
  const problems = unlabelledMoMatches([generic], read, known);
  assert.equal(problems.length, 1, problems.join("\n"));
  assert.match(problems[0], /^g: t\.md:7:/);
});

test("this ledger defines jurisdictions and every fact has one (check-facts enforces rule 7 only when they are defined)", () => {
  assert.deepEqual(jurisdictionsOf(ledger), ["US", "MO", "practice"]);
  const missing = ledger.facts.filter((f) => typeof f.jurisdiction !== "string" || !f.jurisdiction).map((f) => f.id);
  assert.deepEqual(missing, []);
});

test("every MO ledger fact's match strings sit on Missouri-labelled lines in every listed file", () => {
  const mo = ledger.facts.filter((f) => f.jurisdiction === "MO");
  assert.ok(mo.length > 0, "the ledger has MO facts");
  const problems = unlabelledMoMatches(ledger.facts, readRepoFile, KNOWN_UNLABELLED);
  assert.deepEqual(problems, [], `${problems.length} MO match(es) on unlabelled lines:\n${problems.join("\n")}`);
});
