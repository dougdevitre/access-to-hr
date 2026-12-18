#!/usr/bin/env node
// check-mo-labels.mjs — keeps Missouri-only law labelled as Missouri.
//
// Missouri is the skill's default state, but counties in other states use it
// too. A Kansas or Illinois county must not read a Missouri statute as general
// law, so CONTRIBUTING.md makes "label Missouri law" a ground rule. This script
// enforces it (exit 1 on any hit).
//
// It flags a line in SKILL.md, references/*.md, states/*.md, templates/*.md or
// templates/job-aids/*.md that mentions a
// Missouri-only term:
//   RSMo, LAGERS, MHRA, MCHR, Sunshine Law, POST (Missouri's Peace Officer
//   Standards and Training program, upper case only) or a 1-800-392- number
//   (Missouri state agency lines)
// unless one of these says "Missouri" or "MO" (upper case, as a word):
//   1. the same line, or the wrapped lines of the same list item or paragraph
//      (Markdown hard-wraps a sentence across lines; it is still one sentence);
//   2. for a table row: the same row (any cell, including its row label) or
//      the table's header row;
//   3. the nearest preceding heading, or the heading it sits under at each
//      higher level (an "### Coverage" under "## Missouri Workers'
//      Compensation" is a Missouri section).
// Lines inside fenced code blocks are checked against rules 1 (that line only)
// and 3, and "#" lines inside a fence are not headings. YAML frontmatter is checked line by
// line.
//
// True false positives go in facts/mo-label-allowlist.json, each with the
// file, a `match` substring of the flagged line and a `reason`. An allowlist
// entry that no longer matches any hit is an error too, so the list cannot rot.
//
// Usage:
//   node scripts/check-mo-labels.mjs              # check the repo
//   node scripts/check-mo-labels.mjs --root <dir> # check another tree
//
// No dependencies. The pure function `checkMoLabels` is exported and tested in
// scripts/test/check-mo-labels.test.mjs; main() does the IO.

import { readFile, readdir, access } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

export const TERMS = [
  { name: "RSMo", re: /\bRSMo\b/ },
  { name: "LAGERS", re: /\bLAGERS\b/ },
  { name: "MHRA", re: /\bMHRA\b/ },
  { name: "MCHR", re: /\bMCHR\b/ },
  { name: "Sunshine Law", re: /\bSunshine Law\b/i },
  { name: "POST", re: /\bPOST\b/ },
  { name: "1-800-392- number", re: /\b1-800-392-\d{4}\b/ },
];
export const LABEL = /\bMissouri\b|\bMO\b/;

const isHeading = (l) => /^#{1,6}\s/.test(l);
const isTableRow = (l) => /^\s*\|/.test(l);
const isTableSep = (l) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(l);
const isListStart = (l) => /^\s*(?:[-*+]|\d+[.)])\s+/.test(l);
const isFence = (l) => /^\s*(```|~~~)/.test(l);
const isBlank = (l) => l.trim() === "";
const isQuote = (l) => /^\s*>/.test(l);

// For each line, the text that counts as "the same line" (rule 1 or 2) and the
// nearest preceding heading (rule 3).
export function contexts(text) {
  const lines = text.split(/\r?\n/);
  const out = lines.map(() => ({ block: "", heading: "", table: "" }));
  let chain = []; // chain[k] = nearest heading of level k+1
  let heading = "";
  let inFence = false;
  let inFrontmatter = lines[0] === "---";
  let blockStart = -1; // first line of the current list item / paragraph
  let tableHeader = "";

  const closeBlock = (end) => {
    if (blockStart < 0) return;
    const joined = lines.slice(blockStart, end).join(" ");
    for (let j = blockStart; j < end; j++) out[j].block = joined;
    blockStart = -1;
  };

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (inFrontmatter) {
      out[i].block = l;
      if (i > 0 && l === "---") inFrontmatter = false;
      continue;
    }
    if (isFence(l)) {
      closeBlock(i);
      inFence = !inFence;
      out[i].block = "";
      out[i].heading = heading;
      continue;
    }
    if (inFence) {
      out[i].block = l;
      out[i].heading = heading;
      continue;
    }
    if (isHeading(l)) {
      closeBlock(i);
      const level = l.match(/^#+/)[0].length;
      chain = chain.slice(0, level - 1);
      chain[level - 1] = l;
      heading = chain.filter(Boolean).join(" / ");
      out[i].block = l;
      out[i].heading = l;
      tableHeader = "";
      continue;
    }
    out[i].heading = heading;
    if (isTableRow(l)) {
      closeBlock(i);
      const prevIsRow = i > 0 && isTableRow(lines[i - 1]);
      if (!prevIsRow) tableHeader = l; // first row of a table is its header
      out[i].block = l;
      out[i].table = tableHeader;
      continue;
    }
    tableHeader = "";
    if (isBlank(l) || isTableSep(l)) {
      closeBlock(i);
      continue;
    }
    // A list item or the start of a blockquote opens a new block; a line
    // without ">" after a quote line is a lazy continuation of that quote.
    if (isListStart(l) || (isQuote(l) && !(blockStart >= 0 && isQuote(lines[blockStart])))) {
      closeBlock(i);
      blockStart = i;
      continue;
    }
    if (blockStart < 0) blockStart = i;
  }
  closeBlock(lines.length);
  return { lines, out };
}

// For each line of a file, whether it counts as labelled Missouri under rules
// 1-3 above (its block, its table row or header, or its heading says Missouri
// or MO). checkMoLabels uses it, and scripts/test/mo-fact-labels.test.mjs uses
// it to check that ledger facts with jurisdiction "MO" sit on labelled lines.
export function labelledLines(text) {
  const { out } = contexts(text);
  return out.map((c) => LABEL.test(c.block) || LABEL.test(c.table) || LABEL.test(c.heading));
}

// files: Map<relativePath, text>; allowlist: [{ file, match, reason }]
// Returns { hits: [{file, line, term, text}], errors: [string] }.
export function checkMoLabels(files, allowlist = []) {
  const hits = [];
  const errors = [];
  const used = new Set();
  allowlist.forEach((a, k) => {
    if (!a || typeof a.file !== "string" || typeof a.match !== "string" || !a.match.trim()) {
      errors.push(`allowlist entry ${k}: needs "file" and a non-empty "match"`);
    } else if (typeof a.reason !== "string" || !a.reason.trim()) {
      errors.push(`allowlist entry ${k} (${a.file}): needs a "reason"`);
    }
  });

  for (const [file, text] of files) {
    const lines = text.split(/\r?\n/);
    const labelled = labelledLines(text);
    lines.forEach((l, i) => {
      const terms = TERMS.filter((t) => t.re.test(l)).map((t) => t.name);
      if (!terms.length) return;
      if (labelled[i]) return;
      const allowed = allowlist.findIndex((a) => a && a.file === file && typeof a.match === "string" && a.match && l.includes(a.match));
      if (allowed >= 0) {
        used.add(allowed);
        return;
      }
      hits.push({ file, line: i + 1, term: terms.join(", "), text: l.trim() });
    });
  }

  allowlist.forEach((a, k) => {
    if (a && typeof a.match === "string" && a.match && !used.has(k) && files.has(a.file)) {
      errors.push(`allowlist entry ${k} (${a.file}: "${a.match}") matches no unlabelled line; remove it`);
    }
    if (a && typeof a.file === "string" && !files.has(a.file)) {
      errors.push(`allowlist entry ${k}: ${a.file} is not a checked file`);
    }
  });
  return { hits, errors };
}

export async function loadFiles(root) {
  const files = new Map();
  files.set("SKILL.md", await readFile(join(root, "SKILL.md"), "utf8"));
  const refs = (await readdir(join(root, "references"))).filter((f) => f.endsWith(".md")).sort();
  for (const f of refs) files.set(`references/${f}`, await readFile(join(root, "references", f), "utf8"));
  // states/ (one file per state, plus _template.md and README.md) is optional;
  // check every .md in it when present, the template and README included.
  const sdir = join(root, "states");
  const states = await readdir(sdir).then((l) => l.filter((f) => f.endsWith(".md")).sort(), (e) => {
    if (e.code === "ENOENT" || e.code === "ENOTDIR") return [];
    throw e;
  });
  for (const f of states) files.set(`states/${f}`, await readFile(join(sdir, f), "utf8"));
  // templates/ (letter and notice drafts) is optional; check it when present.
  const tdir = join(root, "templates");
  const tpls = await readdir(tdir).then((l) => l.filter((f) => f.endsWith(".md")).sort(), (e) => {
    if (e.code === "ENOENT") return [];
    throw e;
  });
  for (const f of tpls) files.set(`templates/${f}`, await readFile(join(tdir, f), "utf8"));
  // templates/job-aids/ (printable one-page job aids) is optional too.
  const adir = join(tdir, "job-aids");
  const aids = await readdir(adir).then((l) => l.filter((f) => f.endsWith(".md")).sort(), (e) => {
    if (e.code === "ENOENT" || e.code === "ENOTDIR") return [];
    throw e;
  });
  for (const f of aids) files.set(`templates/job-aids/${f}`, await readFile(join(adir, f), "utf8"));
  return files;
}

export async function main(argv = process.argv.slice(2)) {
  let root = resolve(new URL("..", import.meta.url).pathname);
  const at = argv.indexOf("--root");
  if (at >= 0 && argv[at + 1]) root = resolve(argv[at + 1]);
  const files = await loadFiles(root);
  const allowPath = join(root, "facts", "mo-label-allowlist.json");
  let allowlist = [];
  try {
    await access(allowPath);
    allowlist = JSON.parse(await readFile(allowPath, "utf8")).entries ?? [];
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
  const { hits, errors } = checkMoLabels(files, allowlist);
  for (const h of hits) {
    console.error(`${h.file}:${h.line}: ${h.term} without a Missouri label: ${h.text}`);
  }
  for (const e of errors) console.error(`error: ${e}`);
  if (hits.length || errors.length) {
    console.error(
      `\ncheck-mo-labels: ${hits.length} unlabelled Missouri reference(s), ${errors.length} allowlist error(s).\n` +
        `Add "Missouri" or "(Missouri only)" to the line, its table header or its heading. ` +
        `For a true false positive, add an entry with a reason to facts/mo-label-allowlist.json.`,
    );
    return 1;
  }
  console.log(`check-mo-labels: ${files.size} files clean (${allowlist.length} allowlisted line(s)).`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = await main();
}
