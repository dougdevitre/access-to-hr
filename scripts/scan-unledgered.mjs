#!/usr/bin/env node
// scan-unledgered.mjs — legal numbers that are not in the fact ledger (backlog #5).
//
// check-facts.mjs only checks the facts the ledger already lists. This script
// finds the legal-looking numbers the skill states and the ledger does not
// know about, so a new deadline, dollar figure, citation or phone number
// cannot slip in unverified. It extracts these tokens from SKILL.md,
// references/*.md, states/*.md, templates/*.md and templates/job-aids/*.md
// (not references/fact-index.md, which is generated from the ledger; see
// GENERATED_FILES):
//   - dollar amounts: $1,234  $24,500  $7.25  $1.2 million
//   - deadlines: "N calendar days", "N business days", "N working days",
//     "N days", and "N hours|weeks|months|years" after "within", "at least",
//     "up to", "no later than", "not more than", "no more than" or "at most"
//     (a bare "N hours" or "N years" is not extracted: it is too often a shift
//     length or a tenure). "thirty (30) days" reads as 30 days. Neither end of
//     a range ("12–16 days", "30–60 days") nor a hyphenated adjective
//     ("30-day") is extracted.
//   - citations, one spelling each: RSMo 213.070; RSMo Chapter 287 (also
//     "RSMo 287" and "Chapter 287, RSMo": a dotless number is a chapter);
//     Section/§ 105.055 RSMo; Mo. Rev. Stat. § 213.070; and a bare
//     "§ 610.023.3" or "section(s) 70.645" only when its line or paragraph
//     says RSMo. 29 CFR 1904.39 and 29 C.F.R. § 516.5 (letter and hyphen
//     suffixes kept: 26 CFR 54.4980H-1, 48 CFR 52.222-54); 29 U.S.C. § 2612,
//     42 U.S.C. 300bb-1, 26 U.S.C. 4980H. Only the first section of a range
//     or list is read.
//   - phone numbers: 1-800-321-6742 (or a vanity 1-800-321-OSHA),
//     (800) 321-6742, 800-321-6742 and 800.321.6742 all read as
//     800-321-6742. Three-digit short codes (911, 988, 711) are not
//     extracted: they are national dialing codes, and a bare three-digit
//     number cannot be told apart from a count or a section.
// Before extraction, URLs, Markdown link targets and **bold** / __bold__ /
// backtick markers are removed (the text inside an inline-code span is kept),
// so "within **8 hours**" reads as "within 8 hours" and "section=213.070" in a
// link is ignored. Lines inside fenced code blocks and YAML frontmatter are
// scanned too. Under a "## Sources" heading, lines that carry a URL are
// bibliography and are skipped; any other line there is scanned.
//
// A token is COVERED when:
//   (a) a ledger fact whose `files` lists the file states it: the same token
//       is extracted from one of the fact's `match` strings or its `value`
//       (compared after whitespace normalisation, with one spelling per
//       citation). A citation or phone number is covered anywhere in the
//       file; a citation also counts when one side is a subsection of the
//       other ("29 CFR 516.5" and "516.5(a)", "RSMo 610.023" and
//       "610.023.3"), but a chapter or part covers none of its sections
//       ("RSMo Chapter 287" does not cover "RSMo 287.120"). A dollar amount
//       or deadline is covered only in the paragraph, list item or table row
//       where that match string (or value) sits, because the same figure
//       elsewhere is often a different rule or a KPI;
//   (b) its line, wrapped paragraph, list item or table row carries a
//       "[VERIFY" or "[CHECK LOCALLY" marker (the reader is already told it
//       is unconfirmed or county-specific). "[VERIFY: ...]" with a literal
//       "..." explains the convention and is not a marker; or
//   (c) it is in facts/not-legal.json, an allowlist of
//       { file, token, count, reason } for numbers that are not legal claims
//       (KPI targets, illustrative examples, budget figures). An entry covers
//       at most `count` occurrences of the token in the file, so a new legal
//       use of the same number still fails. Every entry needs a reason, and
//       an entry that covers fewer occurrences than its count (or none)
//       fails, so the allowlist cannot rot.
//
// RATCHET: the uncovered tokens that existed when this check was added are
// in facts/unledgered-baseline.json ({ file, token, count }). CI fails on
//   - an uncovered token that is not in the baseline, or more occurrences
//     than its baseline count (new unledgered number: ledger it, mark it
//     [VERIFY], or allowlist it with a reason);
//   - a baseline entry whose token is now covered or gone, or whose count is
//     now lower ("remove from baseline" / "lower the count"), so the baseline
//     only shrinks;
//   - on a pull request, a baseline entry that is not in the target branch's
//     baseline or has a higher count there (`--base-baseline <file>`), so a
//     hand edit cannot grow it either. A file moved with git mv keeps its
//     entries: the baseline's optional "moved" object ({ "new/path.md":
//     "old/path.md" }) compares the target branch's old-path entries with the
//     new path (see baselineGrowth). Each pair must be a real move: the old
//     path is gone, the new path exists and the target branch's baseline has
//     entries for the old path (see checkMoves).
// `--write-baseline` rewrites the baseline from the current tree. Use it only
// to SHRINK the baseline after ledgering numbers: it refuses to write a
// baseline that grows. `--allow-growth` overrides that for a change to the
// extractor itself; reviewers should reject growth from anything else.
//
// EVALS: the same extractor runs on evals/evals.json (expected_output and
// expectations) and evals/cases.json (must_include and must_not), including
// the same fields inside a multi-turn case's `turns`. A number in
// an eval expectation must be stated by some ledger fact (any file; its claim
// counts too) or be allowlisted under the eval file's path. Evals have no
// baseline. Failures name the eval or case id.
//
// Every failure is printed, not just the first. Exit 1 on any failure.
//
// Usage:
//   node scripts/scan-unledgered.mjs                         # check the repo
//   node scripts/scan-unledgered.mjs --root <dir>            # check another tree
//   node scripts/scan-unledgered.mjs --base-baseline <file>  # also fail if the baseline grew against <file>
//   node scripts/scan-unledgered.mjs --write-baseline        # shrink-only regeneration
//   node scripts/scan-unledgered.mjs --report                # per-file counts, then the check
//
// No dependencies. The pure functions (`extractTokens`, `evaluateScan`,
// `compareBaseline`, ...) are exported and tested in
// scripts/test/scan-unledgered.test.mjs; main() does the IO.

import { readFile, writeFile, access } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { loadFiles, contexts } from "./check-mo-labels.mjs";
import { INDEX_PATH } from "./build-fact-index.mjs";

// Files generated from the ledger itself and therefore not scanned:
// references/fact-index.md (scripts/build-fact-index.mjs) repeats every ledger
// fact's value next to its source, so every number in it is ledgered by
// construction, and `build-fact-index.mjs --check` fails CI when it drifts from
// the ledger. Scanning it would need the index in every fact's `files`, which
// would make check-facts compare every fact against a copy of itself.
export const GENERATED_FILES = [INDEX_PATH];

// A marker that tells the reader the figure is unconfirmed or county-specific.
// "[VERIFY: ...]" / "[CHECK LOCALLY: ...]" with a literal "..." is the
// convention being explained (SKILL.md, file intros), not a marker.
export const MARKER = /\[VERIFY(?!:\s*(?:\.\.\.|…)\])|\[CHECK LOCALLY(?!:\s*(?:\.\.\.|…)\])/;
export const normalise = (s) => String(s).replace(/[\s\u00a0]+/g, " ").trim();

// Remove things that carry digits but are not claims, and Markdown emphasis
// that would split "within **8 hours**". Backticks are dropped but the text of
// an inline-code span is kept (it is often a figure: `$24,500`).
export function cleanLine(line) {
  return String(line)
    .replace(/\]\([^)]*\)/g, "] ") // [text](target) -> keep text, drop target
    .replace(/<https?:\/\/[^>]*>/g, " ")
    .replace(/\bhttps?:\/\/\S+/g, " ")
    .replace(/\bwww\.\S+/g, " ")
    .replace(/\*\*|__|`/g, "");
}

const NUM = String.raw`\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?`;
// A figure may be written "thirty (30) days": the spelled-out word is skipped
// and the parenthesised numeral read.
const PNUM = String.raw`(?:[A-Za-z]+(?:-[A-Za-z]+)?\s+(?=\())?\(?(${NUM})\)?`;
const DOLLAR = new RegExp(String.raw`\$(?:${NUM})(?:\s+(?:million|billion|thousand)\b)?`, "gi");
// N calendar/business/working days, or N days. Not "N-day" (an adjective), not
// the end of a range ("12–16 days" reads as neither) and not a number that is
// part of a larger figure such as 1.5 or 2,000.
const DAYS = new RegExp(String.raw`(?<![\d.,$\-–—])\(?(${NUM})\)?\s+(?:(calendar|business|working)\s+)?days?\b`, "gi");
// Hours, weeks, months and years only after a deadline or limit word: a bare
// "12 hours" or "5 years" is too often a shift length or a tenure.
const LIMIT_WORDS = String.raw`within|at least|up to|no later than|not more than|no more than|at most`;
const WITHIN = new RegExp(String.raw`\b(?:${LIMIT_WORDS})\s+${PNUM}\s+(hours?|weeks?|months?|years?)\b`, "gi");
const LOOSE_UNIT = new RegExp(String.raw`(?<![\d.,$\-–—])\(?(${NUM})\)?\s+(hours?|weeks?|months?|years?)\b`, "gi");
const SUBS = String.raw`(?:\([a-zA-Z0-9]+\))*`;
const SEC = String.raw`\d+(?:\.\d+)*${SUBS}`;
// CFR sections keep their letter and hyphen suffixes, so 26 CFR 54.4980H-1,
// 54.4980B-6, 29 CFR 2590.606-4 and 48 CFR 52.222-54 are different sections.
// A hyphen followed by another dotted section is a range ("1630.13-1630.14"):
// only the first section is read.
const CFR_SEC = String.raw`\d+[A-Za-z]*(?:\.\d+[A-Za-z]*)*(?:-\d+(?!\.?\d))?${SUBS}`;
// U.S.C. sections keep a letter suffix and a hyphen after it (300bb-1, 2000e-2,
// 4980H); a hyphen straight after digits is a range ("201-219" reads as 201).
const USC_SEC = String.raw`\d+(?:[A-Za-z]+(?:-\d+(?!\.?\d))?)?${SUBS}`;
const RSMO = new RegExp(String.raw`\bRSMo\.?\s+(?:(Chapter|ch\.)\s+)?(?:§§?\s*)?(${SEC})`, "g");
const RSMO_AFTER = new RegExp(String.raw`\b(?:[Ss]ections?|§§?)\s*(\d+\.\d+(?:\.\d+)*${SUBS})\s*,?\s+RSMo\b`, "g");
const RSMO_CHAPTER_AFTER = /\b[Cc]hapters?\s+(\d+)\s*,?\s+RSMo\b/g;
const MO_REV_STAT = new RegExp(String.raw`\bMo\.\s?Rev\.\s?Stat\.\s*(?:§§?\s*)?(${SEC})`, "g");
const BARE_SEC = new RegExp(String.raw`(?:\b[Ss]ections?\s+|§§?\s*)(\d+\.\d+(?:\.\d+)*${SUBS})`, "g");
const CFR = new RegExp(String.raw`\b(\d+)\s+C\.?\s?F\.?\s?R\.?\s+(?:Part\s+|§§?\s*)?(${CFR_SEC})`, "g");
const USC = new RegExp(String.raw`\b(\d+)\s+U\.?\s?S\.?\s?C\.?\s+(?:§§?\s*)?(${USC_SEC})`, "g");
const PHONE = /(?<![\d-])(?:1-(\d{3})-([A-Z0-9]{3})-([A-Z0-9]{4})\b|\((\d{3})\)\s?(\d{3})-(\d{4})\b|(\d{3})-(\d{3})-(\d{4})\b)|(?<![\d.])(\d{3})\.(\d{3})\.(\d{4})(?!\.?\d)/g;

const KEYPAD = { A: 2, B: 2, C: 2, D: 3, E: 3, F: 3, G: 4, H: 4, I: 4, J: 5, K: 5, L: 5, M: 6, N: 6, O: 6, P: 7, Q: 7, R: 7, S: 7, T: 8, U: 8, V: 8, W: 9, X: 9, Y: 9, Z: 9 };
const dial = (s) => s.replace(/[A-Z]/g, (c) => String(KEYPAD[c]));
const unitWord = (u, n) => u.toLowerCase().replace(/s$/, "") + (n === "1" ? "" : "s");
const num = (n) => n.replace(/,/g, "");
const fmtNum = (n) => {
  const [i, d] = num(n).split(".");
  return i.replace(/\B(?=(\d{3})+$)/g, ",") + (d ? `.${d}` : "");
};
// One spelling per RSMo citation: a dotless number is a chapter.
const rsmo = (sec) => (/^\d+$/.test(sec) ? `RSMo Chapter ${sec}` : `RSMo ${sec}`);

// One token: { kind, token } where token is the canonical spelling used for
// coverage, the allowlist and the baseline. `ctx` is the line's paragraph /
// list item / table row: a bare "§ 610.023" or "section 70.645" is read as
// RSMo when the line or its block says RSMo.
function tokensInLine(raw, { loose = false, ctx = "" } = {}) {
  const line = cleanLine(raw);
  const found = [];
  const taken = []; // [start, end) spans already claimed, so "29 C.F.R. § 516.5" is not also a bare §
  const claim = (m, kind, token) => {
    const s = m.index;
    const e = s + m[0].length;
    if (taken.some(([a, b]) => s < b && e > a)) return;
    taken.push([s, e]);
    found.push({ kind, token });
  };
  for (const m of line.matchAll(CFR)) claim(m, "citation", `${m[1]} CFR ${m[2]}`);
  for (const m of line.matchAll(USC)) claim(m, "citation", `${m[1]} U.S.C. ${m[2]}`);
  for (const m of line.matchAll(RSMO)) claim(m, "citation", m[1] ? `RSMo Chapter ${m[2]}` : rsmo(m[2]));
  for (const m of line.matchAll(RSMO_AFTER)) claim(m, "citation", rsmo(m[1]));
  for (const m of line.matchAll(RSMO_CHAPTER_AFTER)) claim(m, "citation", `RSMo Chapter ${m[1]}`);
  for (const m of line.matchAll(MO_REV_STAT)) claim(m, "citation", rsmo(m[1]));
  if (loose || /\bRSMo\b|\bMo\.\s?Rev\.\s?Stat\./.test(line + " " + cleanLine(ctx))) for (const m of line.matchAll(BARE_SEC)) claim(m, "citation", `RSMo ${m[1]}`);
  for (const m of line.matchAll(PHONE)) {
    // One spelling: 800-321-6742 for 1-800-321-6742, 1-800-321-OSHA,
    // (800) 321-6742 and 800.321.6742.
    if (m[1]) {
      if (!/^8\d\d$/.test(m[1]) && /[A-Z]/.test(m[2] + m[3])) continue; // vanity only for toll-free
      claim(m, "phone", `${m[1]}-${dial(m[2])}-${dial(m[3])}`);
    } else if (m[4]) claim(m, "phone", `${m[4]}-${m[5]}-${m[6]}`);
    else if (m[7]) claim(m, "phone", `${m[7]}-${m[8]}-${m[9]}`);
    else claim(m, "phone", `${m[10]}-${m[11]}-${m[12]}`);
  }
  for (const m of line.matchAll(DOLLAR)) claim(m, "dollar", "$" + fmtNum(m[0].slice(1).replace(/\s+.*$/, "")) + (/\s+(million|billion|thousand)/i.test(m[0]) ? " " + m[0].match(/(million|billion|thousand)/i)[1].toLowerCase() : ""));
  for (const m of line.matchAll(DAYS)) claim(m, "deadline", `${fmtNum(m[1])} ${m[2] ? m[2].toLowerCase() + " " : ""}${num(m[1]) === "1" ? "day" : "days"}`);
  for (const m of line.matchAll(loose ? LOOSE_UNIT : WITHIN)) claim(m, "deadline", `${fmtNum(m[1])} ${unitWord(m[2], num(m[1]))}`);
  return found;
}

// Extract tokens from a whole file. Returns [{ kind, token, line, block, from, to }]:
// `line` is 1-based, `block` the line's paragraph / list item / table row
// (used for the [VERIFY / [CHECK LOCALLY rule) and [from, to] its 0-based
// line range (used to tie a dollar amount or deadline to the ledger fact that
// states it in the same block).
export const SOURCES_HEADING = /^#{1,6}\s+Sources\s*$/i;
const HAS_URL = /https?:\/\/|www\./;
export function extractTokens(text) {
  const { lines, out } = contexts(String(text));
  const ranges = blockRanges(out);
  const tokens = [];
  let sourcesLevel = 0; // inside a "## Sources" section: a line with a URL is bibliography
  let inFence = false;
  lines.forEach((l, i) => {
    if (/^\s*(```|~~~)/.test(l)) inFence = !inFence;
    const h = inFence ? null : l.match(/^(#{1,6})\s/);
    if (h) {
      if (sourcesLevel && h[1].length <= sourcesLevel) sourcesLevel = 0;
      if (SOURCES_HEADING.test(l)) sourcesLevel = h[1].length;
    }
    if (sourcesLevel && HAS_URL.test(l)) return;
    const [from, to] = ranges[i];
    for (const t of tokensInLine(l, { ctx: out[i].block })) tokens.push({ ...t, line: i + 1, block: out[i].block || l, from, to });
  });
  return tokens;
}

// [from, to] (inclusive, 0-based) of each line's block: consecutive lines that
// share a non-empty block string; a line without one is its own block.
function blockRanges(out) {
  const ranges = out.map((_, i) => [i, i]);
  let i = 0;
  while (i < out.length) {
    let j = i;
    if (out[i].block) while (j + 1 < out.length && out[j + 1].block === out[i].block) j++;
    for (let k = i; k <= j; k++) ranges[k] = [i, j];
    i = j + 1;
  }
  return ranges;
}

// Tokens in a free-standing string (an eval expectation, a ledger match
// string). `loose` also reads a bare "N hours|weeks|months|years" and a bare
// "§ N.NNN", because a match string is a fragment that may have lost its
// "within" or its "RSMo".
export const tokensInText = (text, opts = {}) => String(text).split(/\r?\n/).flatMap((l) => tokensInLine(l, opts));

// Citation coverage: equal, or one is a subsection of the other. "516.5"
// covers "516.5(a)" and "610.023" covers "610.023.3", but a chapter or part
// ("RSMo Chapter 287", "29 CFR 570") covers none of its sections, and "516.5"
// does not cover "516.50".
const isSection = (t) => /\d\.\d/.test(t);
export const citeCovers = (a, b) =>
  a === b || a.startsWith(b + "(") || b.startsWith(a + "(") || (isSection(b) && a.startsWith(b + ".")) || (isSection(a) && b.startsWith(a + "."));
const covers = (have, t) => (t.kind === "citation" ? have.some((h) => h.kind === "citation" && citeCovers(h.token, t.token)) : have.some((h) => h.kind === t.kind && h.token === t.token));
// Dollar amounts and deadlines are tied to their block; citations and phone
// numbers name one thing wherever they appear in the file.
const LOCAL_KINDS = new Set(["dollar", "deadline"]);

// The ledger strings of each file with the tokens they state, and the tokens
// any fact states. byFile: Map<file, [{ needle, toks }]>.
export function ledgerTokens(ledger) {
  const byFile = new Map();
  const all = [];
  for (const f of ledger?.facts ?? []) {
    const needles = [...new Set([...(Array.isArray(f.match) ? f.match : []), f.value].filter((s) => typeof s === "string").map(normalise))]
      .filter(Boolean)
      .map((needle) => ({ needle, toks: tokensInText(needle, { loose: true }) }));
    // Evals may lean on anything a fact verified, so its claim counts there too.
    all.push(...needles.flatMap((n) => n.toks), ...(typeof f.claim === "string" ? tokensInText(normalise(f.claim), { loose: true }) : []));
    for (const file of Array.isArray(f.files) ? f.files : []) {
      if (!byFile.has(file)) byFile.set(file, []);
      byFile.get(file).push(...needles);
    }
  }
  return { byFile, all };
}

// Where each ledger string sits in a file: [{ from, to, toks }] (0-based,
// inclusive line ranges). The file is normalised the way check-facts.mjs
// normalises it (whitespace runs to one space), keeping each line's offset.
function locateNeedles(text, needles) {
  const lines = String(text).split(/\r?\n/);
  let flat = "";
  const starts = []; // [offset, line]
  lines.forEach((l, i) => {
    const n = normalise(l);
    if (!n) return;
    if (flat) flat += " ";
    starts.push([flat.length, i]);
    flat += n;
  });
  const lineAt = (off) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid][0] <= off) lo = mid;
      else hi = mid - 1;
    }
    return starts[lo][1];
  };
  const found = [];
  for (const { needle, toks } of needles) {
    if (!toks.some((t) => LOCAL_KINDS.has(t.kind))) continue;
    for (let at = flat.indexOf(needle); at >= 0; at = flat.indexOf(needle, at + 1)) found.push({ from: lineAt(at), to: lineAt(at + needle.length - 1), toks });
  }
  return found;
}

// Validate the not-legal allowlist's shape. Returns error strings.
export function validateAllowlist(entries) {
  const errors = [];
  if (!Array.isArray(entries)) return ["not-legal allowlist: entries must be an array"];
  const seen = new Set();
  entries.forEach((a, k) => {
    if (!a || typeof a.file !== "string" || !a.file || typeof a.token !== "string" || !a.token.trim()) errors.push(`not-legal entry ${k}: needs "file" and a non-empty "token"`);
    else if (typeof a.reason !== "string" || !a.reason.trim()) errors.push(`not-legal entry ${k} (${a.file}: "${a.token}"): needs a non-empty "reason"`);
    else if (!Number.isInteger(a.count) || a.count <= 0) errors.push(`not-legal entry ${k} (${a.file}: "${a.token}"): needs a positive integer "count" (the occurrences it covers)`);
    else {
      const key = `${a.file}\u0000${a.token}`;
      if (seen.has(key)) errors.push(`not-legal entry ${k} (${a.file}: "${a.token}"): duplicate`);
      seen.add(key);
    }
  });
  return errors;
}

// Classify every token. files: Map<path, text>; evals: Map<path, [{ where, text }]>
// (the expectation strings of each eval file; a bare string is accepted too).
// Returns { tokens: [{file, kind, token, line, status}], uncovered: Map<"file\0token", count>,
//   evalErrors: [string], allowErrors: [string] }.
// status is "ledger", "marker", "allowlist" or "uncovered".
export function evaluateScan({ files, ledger, allowlist = [], evals = new Map() }) {
  const allowErrors = validateAllowlist(allowlist);
  const { byFile, all } = ledgerTokens(ledger);
  // key -> { k, count, used }: an entry covers at most `count` occurrences;
  // any more are uncovered, so a new use of an allowlisted token still fails.
  const allow = new Map();
  allowlist.forEach((a, k) => {
    if (a && typeof a.file === "string" && typeof a.token === "string" && typeof a.reason === "string" && a.reason.trim() && Number.isInteger(a.count) && a.count > 0) {
      const key = `${a.file}\u0000${a.token}`;
      if (!allow.has(key)) allow.set(key, { k, count: a.count, used: 0 });
    }
  });
  const takeAllow = (file, token) => {
    const e = allow.get(`${file}\u0000${token}`);
    if (!e || e.used >= e.count) return false;
    e.used++;
    return true;
  };
  const tokens = [];
  const uncovered = new Map();
  for (const [file, text] of files) {
    const needles = byFile.get(file) ?? [];
    const fileWide = needles.flatMap((n) => n.toks).filter((t) => !LOCAL_KINDS.has(t.kind));
    const located = locateNeedles(text, needles);
    for (const t of extractTokens(text)) {
      let status = "uncovered";
      const have = LOCAL_KINDS.has(t.kind) ? located.filter((n) => n.from <= t.to && n.to >= t.from).flatMap((n) => n.toks) : fileWide;
      if (covers(have, t)) status = "ledger";
      else if (MARKER.test(t.block)) status = "marker";
      else if (takeAllow(file, t.token)) status = "allowlist";
      tokens.push({ file, kind: t.kind, token: t.token, line: t.line, status });
      if (status === "uncovered") {
        const key = `${file}\u0000${t.token}`;
        uncovered.set(key, (uncovered.get(key) ?? 0) + 1);
      }
    }
  }
  const evalErrors = [];
  for (const [file, items] of evals) {
    items.forEach((item, i) => {
      const { where, text } = typeof item === "string" ? { where: `expectation ${i + 1}`, text: item } : item;
      for (const t of tokensInText(text)) {
        let status = "uncovered";
        if (covers(all, t)) status = "ledger";
        else if (takeAllow(file, t.token)) status = "allowlist";
        tokens.push({ file, kind: t.kind, token: t.token, line: null, status });
        if (status === "uncovered") evalErrors.push(`${file}: ${where} states ${t.token}, which no ledger fact states — ledger it, or allowlist it in facts/not-legal.json with a reason: "${normalise(text).slice(0, 120)}"`);
      }
    });
  }
  const scanned = new Set([...files.keys(), ...evals.keys()]);
  allowlist.forEach((a, k) => {
    if (!a || typeof a.file !== "string" || typeof a.token !== "string") return;
    const e = allow.get(`${a.file}\u0000${a.token}`);
    if (!scanned.has(a.file)) allowErrors.push(`not-legal entry ${k}: ${a.file} is not a scanned file`);
    else if (!e || e.k !== k) return;
    else if (!e.used) allowErrors.push(`not-legal entry ${k} (${a.file}: "${a.token}") matches no uncovered token; remove it`);
    else if (e.used < e.count) allowErrors.push(`not-legal entry ${k} (${a.file}: "${a.token}") covers ${e.used} occurrence(s) but says ${e.count}; lower its count to ${e.used}`);
  });
  return { tokens, uncovered, evalErrors, allowErrors };
}

const parseBaseline = (baseline, errors, label = "baseline") => {
  const base = new Map();
  baseline.forEach((b, k) => {
    if (!b || typeof b.file !== "string" || typeof b.token !== "string" || !Number.isInteger(b.count) || b.count <= 0) {
      errors.push(`${label} entry ${k}: needs "file", "token" and a positive integer "count"`);
      return;
    }
    const key = `${b.file}\u0000${b.token}`;
    if (base.has(key)) errors.push(`${label} entry ${k} (${b.file}: ${b.token}): duplicate`);
    base.set(key, b.count);
  });
  return base;
};
const show = (key) => key.replace("\u0000", ": ");

// Compare current uncovered counts with the baseline. baseline: [{file, token, count}].
// Returns error strings (new tokens, counts above baseline, stale entries).
export function compareBaseline(uncovered, baseline) {
  const errors = [];
  if (!Array.isArray(baseline)) return ["baseline: entries must be an array"];
  const base = parseBaseline(baseline, errors);
  for (const [key, count] of uncovered) {
    const allowed = base.get(key) ?? 0;
    if (!allowed) errors.push(`NEW ${show(key)} (${count}x) is not in the ledger — add a ledger fact that lists this file, mark it [VERIFY: ...], or (if it is not a legal claim) allowlist it in facts/not-legal.json with a reason`);
    else if (count > allowed) errors.push(`MORE ${show(key)}: ${count} uncovered, baseline allows ${allowed} — ledger the new occurrence(s)`);
  }
  for (const [key, allowed] of base) {
    const count = uncovered.get(key) ?? 0;
    if (!count) errors.push(`STALE ${show(key)} is now covered or gone — remove it from facts/unledgered-baseline.json`);
    else if (count < allowed) errors.push(`STALE ${show(key)}: ${count} uncovered, baseline says ${allowed} — lower its count in facts/unledgered-baseline.json to ${count}`);
  }
  return errors;
}

// The baseline may only shrink: every entry of `current` must be in `base`
// (the target branch's baseline) with a count no higher. Returns error strings.
//
// `moved` ({ newPath: oldPath }, the baseline's optional "moved" object) lets a
// pull request that moves a file (git mv) carry its entries to the new path:
// the base branch's entries for oldPath are compared as if they were filed
// under newPath. It cannot grow the baseline: each old path is read once, only
// when the base has no entries of its own under the new path, and the old
// path's base entries no longer count for the old path. Once the move is on the
// target branch the mapping matches nothing and can be deleted.
// checkMoves: each "moved" pair must describe a real file move — the old path
// is gone from the current tree, the new path is there, and the base branch's
// baseline has entries for the old path — so the map cannot shift a baseline
// allowance onto an unrelated file that still exists. `exists(path)` reports
// whether a path is in the current tree. A pair whose old path has no entries
// in the base baseline does nothing (the move is already on the target branch,
// or the file never had entries); it is returned as `stale` so it gets deleted.
export function checkMoves(moved, base, exists) {
  const errors = [];
  const stale = [];
  if (!moved || typeof moved !== "object" || Array.isArray(moved)) return { errors, stale };
  const baseFiles = new Set((Array.isArray(base) ? base : []).map((b) => b && b.file));
  for (const [n, o] of Object.entries(moved)) {
    if (typeof o !== "string" || !o) continue; // baselineGrowth reports the shape
    if (exists(o)) errors.push(`baseline "moved": ${n} <- ${o} is not a file move (${o} still exists)`);
    else if (!exists(n)) errors.push(`baseline "moved": ${n} <- ${o} is not a file move (${n} does not exist)`);
    else if (!baseFiles.has(o)) stale.push(`${n} <- ${o}`);
  }
  return { errors, stale };
}

export function baselineGrowth(current, base, moved = {}) {
  const errors = [];
  if (!Array.isArray(current) || !Array.isArray(base)) return ["baseline: entries must be an array"];
  if (moved === null || typeof moved !== "object" || Array.isArray(moved)) return ['baseline: "moved" must be an object of { "new/path.md": "old/path.md" }'];
  const pairs = Object.entries(moved);
  const olds = pairs.map(([, o]) => o);
  pairs.forEach(([n, o]) => {
    if (typeof o !== "string" || !o || o === n) errors.push(`baseline "moved": ${n} needs a different old path`);
  });
  if (new Set(olds).size !== olds.length) errors.push('baseline "moved": an old path may be claimed by one new path only');
  const news = new Set(pairs.map(([n]) => n));
  olds.forEach((o) => {
    if (news.has(o)) errors.push(`baseline "moved": ${o} is both a new and an old path; a map may not chain or swap paths`);
  });
  if (errors.length) return errors;
  const newOf = new Map(pairs.map(([n, o]) => [o, n]));
  const baseHas = new Set(base.map((b) => b && b.file));
  base = base.map((b) => {
    const n = b && newOf.get(b.file);
    return n && !baseHas.has(n) ? { ...b, file: n } : b;
  });
  const was = parseBaseline(base, errors, "base-branch baseline");
  const now = parseBaseline(current, errors);
  for (const [key, count] of now) {
    const before = was.get(key) ?? 0;
    if (!before) errors.push(`GROWN ${show(key)} (${count}x) was not in the base branch's baseline — ledger it, mark it [VERIFY: ...] or allowlist it; the baseline may only shrink`);
    else if (count > before) errors.push(`GROWN ${show(key)}: baseline count ${count}, base branch had ${before} — the baseline may only shrink`);
  }
  return errors;
}

// One entry per line, so a diff of the baseline shows exactly which tokens left it.
export function formatBaseline(doc) {
  const rows = doc.entries.map((e) => "    " + JSON.stringify({ file: e.file, token: e.token, count: e.count }));
  const moved = doc.moved && Object.keys(doc.moved).length ? `  "moved": ${JSON.stringify(doc.moved)},\n` : "";
  return `{\n  "$comment": ${JSON.stringify(doc.$comment)},\n${moved}  "entries": [\n${rows.join(",\n")}\n  ]\n}\n`;
}

export function baselineFrom(uncovered) {
  return [...uncovered]
    .map(([key, count]) => {
      const [file, token] = key.split("\u0000");
      return { file, token, count };
    })
    .sort((a, b) => (a.file === b.file ? (a.token < b.token ? -1 : a.token > b.token ? 1 : 0) : a.file < b.file ? -1 : 1));
}

// The strings in an eval file that state what a good answer says, each with
// where it is ("eval 69 expectation 2", "case leave-01 must_include 1").
export function evalExpectations(json) {
  const out = [];
  const add = (where, s) => typeof s === "string" && out.push({ where, text: s });
  (json?.evals ?? []).forEach((c, n) => {
    const id = `eval ${c?.id ?? `#${n + 1}`}`;
    add(`${id} expected_output`, c?.expected_output);
    (c?.expectations ?? []).forEach((s, i) => add(`${id} expectation ${i + 1}`, s));
    (c?.turns ?? []).forEach((t, k) => {
      const tid = `${id} turn ${t?.turn ?? k + 1}`;
      add(`${tid} expected_output`, t?.expected_output);
      (t?.expectations ?? []).forEach((s, i) => add(`${tid} expectation ${i + 1}`, s));
    });
  });
  (json?.cases ?? []).forEach((c, n) => {
    const id = `case ${c?.id ?? c?.name ?? `#${n + 1}`}`;
    (c?.must_include ?? []).forEach((s, i) => add(`${id} must_include ${i + 1}`, s));
    (c?.must_not ?? []).forEach((s, i) => add(`${id} must_not ${i + 1}`, s));
    (c?.turns ?? []).forEach((t, k) => {
      const tid = `${id} turn ${t?.turn ?? k + 1}`;
      (t?.must_include ?? []).forEach((s, i) => add(`${tid} must_include ${i + 1}`, s));
      (t?.must_not ?? []).forEach((s, i) => add(`${tid} must_not ${i + 1}`, s));
    });
  });
  return out;
}

async function readJson(path, fallback) {
  try {
    await access(path);
  } catch {
    return fallback;
  }
  return JSON.parse(await readFile(path, "utf8"));
}

function parseArgs(argv) {
  const opts = { root: null, write: false, report: false, allowGrowth: false, baseBaseline: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--root") opts.root = argv[++i];
    else if (a.startsWith("--root=")) opts.root = a.slice(7);
    else if (a === "--write-baseline") opts.write = true;
    else if (a === "--allow-growth") opts.allowGrowth = true;
    else if (a === "--base-baseline") opts.baseBaseline = argv[++i];
    else if (a.startsWith("--base-baseline=")) opts.baseBaseline = a.slice(16);
    else if (a === "--report") opts.report = true;
    else if (a === "--help" || a === "-h") {
      console.log("usage: scan-unledgered.mjs [--root <dir>] [--report] [--base-baseline <file>] [--write-baseline [--allow-growth]]");
      process.exit(0);
    } else throw new Error(`unknown argument: ${a}`);
  }
  if (opts.root === "" || (opts.root === undefined && argv.includes("--root"))) throw new Error("--root needs a value");
  if (opts.baseBaseline === "" || opts.baseBaseline === undefined) throw new Error("--base-baseline needs a file");
  return opts;
}

export async function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  const root = opts.root ? resolve(opts.root) : resolve(new URL("..", import.meta.url).pathname);
  const files = await loadFiles(root);
  for (const rel of GENERATED_FILES) files.delete(rel);
  const ledger = JSON.parse(await readFile(join(root, "facts", "ledger.json"), "utf8"));
  const allowlist = (await readJson(join(root, "facts", "not-legal.json"), { entries: [] })).entries ?? [];
  const baselinePath = join(root, "facts", "unledgered-baseline.json");
  const baselineDoc = await readJson(baselinePath, { entries: [] });
  const evals = new Map();
  for (const rel of ["evals/evals.json", "evals/cases.json"]) {
    const json = await readJson(join(root, rel), null);
    if (json) evals.set(rel, evalExpectations(json));
  }

  const { tokens, uncovered, evalErrors, allowErrors } = evaluateScan({ files, ledger, allowlist, evals });

  if (opts.report) {
    const rows = new Map();
    for (const t of tokens) {
      if (!rows.has(t.file)) rows.set(t.file, { total: 0, ledger: 0, marker: 0, allowlist: 0, uncovered: 0 });
      const r = rows.get(t.file);
      r.total++;
      r[t.status]++;
    }
    console.log("file\ttotal\tledger\tmarker\tallowlist\tuncovered(baselined)");
    const sum = { total: 0, ledger: 0, marker: 0, allowlist: 0, uncovered: 0 };
    for (const [f, r] of [...rows].sort()) {
      console.log(`${f}\t${r.total}\t${r.ledger}\t${r.marker}\t${r.allowlist}\t${r.uncovered}`);
      for (const k in sum) sum[k] += r[k];
    }
    console.log(`TOTAL\t${sum.total}\t${sum.ledger}\t${sum.marker}\t${sum.allowlist}\t${sum.uncovered}\n`);
  }

  if (opts.write) {
    if (evalErrors.length || allowErrors.length) {
      console.error("Not writing the baseline: fix these first (the baseline covers SKILL.md, references, states and templates only):\n" + [...evalErrors, ...allowErrors].map((e) => `  ✗  ${e}`).join("\n"));
      return 1;
    }
    const next = baselineFrom(uncovered);
    const existed = await access(baselinePath).then(() => true, () => false);
    const grow = existed ? compareBaseline(uncovered, baselineDoc.entries ?? []).filter((e) => /^(NEW|MORE) /.test(e)) : [];
    if (grow.length && !opts.allowGrowth) {
      console.error(
        `Not writing the baseline: it would GROW (${grow.length} entr${grow.length === 1 ? "y" : "ies"}). Ledger these numbers, mark them [VERIFY: ...] or allowlist them instead. ` +
          "(A change to the extractor itself may pass --allow-growth; reviewers should check every added entry.)\n" +
          grow.map((e) => `  ✗  ${e}`).join("\n"),
      );
      return 1;
    }
    if (grow.length) console.warn(`WARNING: --allow-growth: the baseline GROWS (${grow.length} entr${grow.length === 1 ? "y" : "ies"}). Reviewers should check each one:\n` + grow.map((e) => `  !  ${e}`).join("\n"));
    const doc = { $comment: baselineDoc.$comment ?? BASELINE_COMMENT, moved: baselineDoc.moved, entries: next };
    await writeFile(baselinePath, formatBaseline(doc));
    console.log(`Wrote ${next.length} baseline entr${next.length === 1 ? "y" : "ies"} (${[...uncovered.values()].reduce((a, b) => a + b, 0)} uncovered occurrence(s)) to ${baselinePath}.`);
    return 0;
  }

  const baseErrors = compareBaseline(uncovered, baselineDoc.entries ?? []);
  const growErrors = [];
  if (opts.baseBaseline) {
    const base = await readJson(resolve(opts.baseBaseline), null);
    if (!base) throw new Error(`--base-baseline: cannot read ${opts.baseBaseline}`);
    const moves = checkMoves(baselineDoc.moved, base.entries ?? [], (rel) => existsSync(join(root, rel)));
    growErrors.push(...moves.errors);
    if (moves.stale.length)
      console.warn(`scan-unledgered: the baseline's "moved" map is stale (the base branch has no entries for the old path): ${moves.stale.join(", ")}. Delete these pairs.`);
    if (!moves.errors.length) growErrors.push(...baselineGrowth(baselineDoc.entries ?? [], base.entries ?? [], baselineDoc.moved ?? {}));
  }
  const errors = [...baseErrors, ...growErrors, ...evalErrors, ...allowErrors];
  if (errors.length) {
    console.error(`Unledgered-number scan FAILURES (${errors.length}):\n` + errors.map((e) => `  ✗  ${e}`).join("\n"));
    console.error(
      "\nA legal number (dollar amount, deadline, citation or phone number) must be stated by a ledger fact that lists the file, " +
        "carry a [VERIFY: ...] or [CHECK LOCALLY: ...] marker, or be allowlisted in facts/not-legal.json with a reason. " +
        "facts/unledgered-baseline.json may only shrink.",
    );
    return 1;
  }
  const counts = { ledger: 0, marker: 0, allowlist: 0, uncovered: 0 };
  for (const t of tokens) counts[t.status]++;
  console.log(
    `scan-unledgered: ${tokens.length} token(s) in ${files.size} file(s) and ${evals.size} eval file(s): ${counts.ledger} in the ledger, ${counts.marker} marked [VERIFY]/[CHECK LOCALLY], ${counts.allowlist} allowlisted, ${counts.uncovered} baselined (${(baselineDoc.entries ?? []).length} baseline entr${(baselineDoc.entries ?? []).length === 1 ? "y" : "ies"}). No new unledgered numbers.`,
  );
  return 0;
}

export const BASELINE_COMMENT =
  "Ratchet baseline for scripts/scan-unledgered.mjs: legal-looking numbers (dollar amounts, deadlines, RSMo/CFR/U.S.C. citations, phone numbers) that were in the skill, not stated by a ledger fact for that file, not marked [VERIFY]/[CHECK LOCALLY] and not allowlisted in facts/not-legal.json, when the scan was added. CI fails on any uncovered token not listed here, on a count above the one listed, and on an entry that is now covered, gone or lower (remove it or lower its count). This file may only shrink: ledger a number (or allowlist it with a reason) and delete its entry. A git mv may carry entries via the optional \"moved\" map ({new: old}); delete it once the move is on main. `node scripts/scan-unledgered.mjs --write-baseline` regenerates it and refuses to write a baseline that grows; on a pull request CI also fails if any entry is missing from, or has a higher count than, the target branch's baseline. Only a change to the extractor itself may grow it (--allow-growth, and the baseline-growth-approved label in CI); reviewers should reject growth from anything else.";

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().then(
    (code) => (process.exitCode = code),
    (e) => {
      console.error(`✗  ${e.message}`);
      process.exitCode = 1;
    },
  );
}
