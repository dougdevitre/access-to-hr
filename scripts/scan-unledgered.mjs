#!/usr/bin/env node
// scan-unledgered.mjs — legal numbers that are not in the fact ledger (backlog #5).
//
// check-facts.mjs only checks the facts the ledger already lists. This script
// finds the legal-looking numbers the skill states and the ledger does not
// know about, so a new deadline, dollar figure, citation or phone number
// cannot slip in unverified. It extracts these tokens from SKILL.md,
// references/*.md and templates/*.md:
//   - dollar amounts: $1,234  $24,500  $7.25  $1.2 million
//   - deadlines: "N calendar days", "N business days", "N working days",
//     "N days", and "within N hours|weeks|months|years" (a bare "N hours" or
//     "N years" is not extracted: it is too often a shift length or tenure)
//   - citations: RSMo 213.070, RSMo Chapter 287, Section 105.055 RSMo, and a
//     bare "§ 610.023.3" or "Section 610.023" only on a line that says RSMo;
//     29 CFR 1904.39, 29 C.F.R. § 516.5; 29 U.S.C. § 2612, 42 U.S.C. 12112
//     (the first section of a range or list only)
//   - phone numbers: 1-800-321-6742 (or a vanity 1-800-321-OSHA),
//     (573) 751-2461, 573-751-2461. Three-digit short codes (911, 988, 711)
//     are not extracted: they are national dialing codes, and a bare
//     three-digit number cannot be told apart from a count or a section.
// Before extraction, URLs, Markdown link targets, inline-code spans and
// **bold** / __bold__ / backtick markers are removed, so "within **8 hours**"
// reads as "within 8 hours" and "section=213.070" in a link is ignored.
// Lines inside fenced code blocks and YAML frontmatter are scanned too.
//
// A token is COVERED when:
//   (a) a ledger fact whose `files` lists the file states it: the same
//       token is extracted from one of the fact's `match` strings or its
//       `value` (compared after whitespace normalisation, with one spelling
//       per citation, so "29 C.F.R. § 516.5" equals "29 CFR 516.5"; a
//       citation also counts when one side is a subsection of the other,
//       e.g. "29 CFR 516.5" and "29 CFR 516.5(a)");
//   (b) its line, wrapped paragraph, list item or table row carries a
//       "[VERIFY" or "[CHECK LOCALLY" marker (the reader is already told it
//       is unconfirmed or county-specific); or
//   (c) it is in facts/not-legal.json, an allowlist of { file, token, reason }
//       for numbers that are not legal claims (KPI targets, illustrative
//       examples, budget figures). Every entry needs a reason, and an entry
//       that no longer matches an otherwise-uncovered token fails, so the
//       allowlist cannot rot.
//
// RATCHET: the uncovered tokens that existed when this check was added are
// in facts/unledgered-baseline.json ({ file, token, count }). CI fails on
//   - an uncovered token that is not in the baseline, or more occurrences
//     than its baseline count (new unledgered number: ledger it, mark it
//     [VERIFY], or allowlist it with a reason);
//   - a baseline entry whose token is now covered or gone, or whose count is
//     now lower ("remove from baseline" / "lower the count"), so the baseline
//     only shrinks.
// `--write-baseline` rewrites the baseline from the current tree. Use it only
// to SHRINK the baseline after ledgering numbers; reviewers should reject a
// pull request whose baseline grows. It prints any growth as a warning.
//
// EVALS: the same extractor runs on evals/evals.json (expected_output and
// expectations) and evals/cases.json (must_include and must_not). A number in
// an eval expectation must be stated by some ledger fact (any file) or be
// allowlisted under the eval file's path. Evals have no baseline.
//
// Every failure is printed, not just the first. Exit 1 on any failure.
//
// Usage:
//   node scripts/scan-unledgered.mjs                   # check the repo
//   node scripts/scan-unledgered.mjs --root <dir>      # check another tree
//   node scripts/scan-unledgered.mjs --write-baseline  # shrink-only regeneration
//   node scripts/scan-unledgered.mjs --report          # per-file counts, then the check
//
// No dependencies. The pure functions (`extractTokens`, `evaluateScan`,
// `compareBaseline`, ...) are exported and tested in
// scripts/test/scan-unledgered.test.mjs; main() does the IO.

import { readFile, writeFile, access } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { loadFiles, contexts } from "./check-mo-labels.mjs";

export const MARKER = /\[VERIFY|\[CHECK LOCALLY/;
export const normalise = (s) => String(s).replace(/[\s\u00a0]+/g, " ").trim();

// Remove things that carry digits but are not claims, and Markdown emphasis
// that would split "within **8 hours**". Replacing with spaces keeps offsets
// irrelevant (we only report the line number).
export function cleanLine(line) {
  return String(line)
    .replace(/\]\([^)]*\)/g, "] ") // [text](target) -> keep text, drop target
    .replace(/<https?:\/\/[^>]*>/g, " ")
    .replace(/\bhttps?:\/\/\S+/g, " ")
    .replace(/\bwww\.\S+/g, " ")
    .replace(/\*\*|__|`/g, "");
}

const NUM = String.raw`\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?`;
const DOLLAR = new RegExp(String.raw`\$(?:${NUM})(?:\s+(?:million|billion|thousand)\b)?`, "gi");
// N calendar/business/working days, or N days. Not "N-day" (an adjective) and
// not a number that is part of a larger figure such as 1.5 or 2,000.
const DAYS = new RegExp(String.raw`(?<![\d.,$\-])(${NUM})\s+(?:(calendar|business|working)\s+)?days?\b`, "gi");
const WITHIN = new RegExp(String.raw`\bwithin\s+(${NUM})\s+(hours?|weeks?|months?|years?)\b`, "gi");
const LOOSE_UNIT = new RegExp(String.raw`(?<![\d.,$\-])(${NUM})\s+(hours?|weeks?|months?|years?)\b`, "gi");
const SEC = String.raw`\d+(?:\.\d+)*(?:\([a-zA-Z0-9]+\))*`;
const CFR_SEC = String.raw`\d+[a-z]?(?:\.\d+[a-z]?)*(?:\([a-zA-Z0-9]+\))*`; // 8 CFR 274a.2(b)
const RSMO = new RegExp(String.raw`\bRSMo\s+(?:(Chapter|ch\.)\s+)?(?:§§?\s*)?(${SEC})|\b(?:Section|§§?)\s*(\d+\.\d+${String.raw`(?:\.\d+)*(?:\([a-zA-Z0-9]+\))*`})\s*,?\s+RSMo\b`, "g");
const BARE_SEC = new RegExp(String.raw`(?:\bSection\s+|§§?\s*)(\d+\.\d+(?:\.\d+)*(?:\([a-zA-Z0-9]+\))*)`, "g");
const CFR = new RegExp(String.raw`\b(\d+)\s+C\.?\s?F\.?\s?R\.?\s+(?:Part\s+|§§?\s*)?(${CFR_SEC})`, "g");
const USC = new RegExp(String.raw`\b(\d+)\s+U\.?\s?S\.?\s?C\.?\s+(?:§§?\s*)?(\d+[a-z]?(?:-\d+)?(?:\([a-zA-Z0-9]+\))*)`, "g");
const PHONE = /(?<![\d-])(?:1-(\d{3})-([A-Z0-9]{3})-([A-Z0-9]{4})\b|\((\d{3})\)\s?(\d{3})-(\d{4})\b|(\d{3})-(\d{3})-(\d{4})\b)/g;

const KEYPAD = { A: 2, B: 2, C: 2, D: 3, E: 3, F: 3, G: 4, H: 4, I: 4, J: 5, K: 5, L: 5, M: 6, N: 6, O: 6, P: 7, Q: 7, R: 7, S: 7, T: 8, U: 8, V: 8, W: 9, X: 9, Y: 9, Z: 9 };
const dial = (s) => s.replace(/[A-Z]/g, (c) => String(KEYPAD[c]));
const unitWord = (u, n) => u.toLowerCase().replace(/s$/, "") + (n === "1" ? "" : "s");
const num = (n) => n.replace(/,/g, "");
const fmtNum = (n) => {
  const [i, d] = num(n).split(".");
  return i.replace(/\B(?=(\d{3})+$)/g, ",") + (d ? `.${d}` : "");
};

// One token: { kind, token } where token is the canonical spelling used for
// coverage, the allowlist and the baseline.
function tokensInLine(raw, { loose = false } = {}) {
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
  for (const m of line.matchAll(RSMO)) {
    if (m[1]) claim(m, "citation", `RSMo Chapter ${m[2]}`);
    else claim(m, "citation", `RSMo ${m[2] ?? m[3]}`);
  }
  if (loose || /\bRSMo\b/.test(line)) for (const m of line.matchAll(BARE_SEC)) claim(m, "citation", `RSMo ${m[1]}`);
  for (const m of line.matchAll(PHONE)) {
    if (m[1]) {
      if (!/^8\d\d$/.test(m[1]) && /[A-Z]/.test(m[2] + m[3])) continue; // vanity only for toll-free
      claim(m, "phone", `1-${m[1]}-${dial(m[2])}-${dial(m[3])}`);
    } else if (m[4]) claim(m, "phone", `${m[4]}-${m[5]}-${m[6]}`);
    else claim(m, "phone", `${m[7]}-${m[8]}-${m[9]}`);
  }
  for (const m of line.matchAll(DOLLAR)) claim(m, "dollar", "$" + fmtNum(m[0].slice(1).replace(/\s+.*$/, "")) + (/\s+(million|billion|thousand)/i.test(m[0]) ? " " + m[0].match(/(million|billion|thousand)/i)[1].toLowerCase() : ""));
  for (const m of line.matchAll(DAYS)) claim(m, "deadline", `${fmtNum(m[1])} ${m[2] ? m[2].toLowerCase() + " " : ""}${num(m[1]) === "1" ? "day" : "days"}`);
  for (const m of line.matchAll(loose ? LOOSE_UNIT : WITHIN)) claim(m, "deadline", `${fmtNum(m[1])} ${unitWord(m[2], num(m[1]))}`);
  return found;
}

// Extract tokens from a whole file. Returns [{ kind, token, line, block }]:
// `line` is 1-based, `block` the line's paragraph / list item / table row
// (used for the [VERIFY / [CHECK LOCALLY rule).
export const SOURCES_HEADING = /^#{1,6}\s+Sources\s*$/i;
export function extractTokens(text) {
  const { lines, out } = contexts(String(text));
  const tokens = [];
  let sourcesLevel = 0; // inside a "## Sources" section: bibliography, not claims
  let inFence = false;
  lines.forEach((l, i) => {
    if (/^\s*(```|~~~)/.test(l)) inFence = !inFence;
    const h = inFence ? null : l.match(/^(#{1,6})\s/);
    if (h) {
      if (sourcesLevel && h[1].length <= sourcesLevel) sourcesLevel = 0;
      if (SOURCES_HEADING.test(l)) sourcesLevel = h[1].length;
    }
    if (sourcesLevel) return;
    for (const t of tokensInLine(l)) tokens.push({ ...t, line: i + 1, block: out[i].block || l });
  });
  return tokens;
}

// Tokens in a free-standing string (an eval expectation, a ledger match
// string). `loose` also reads a bare "N hours|weeks|months|years" and a bare
// "§ N.NNN", because a match string is a fragment that may have lost its
// "within" or its "RSMo".
export const tokensInText = (text, opts = {}) => String(text).split(/\r?\n/).flatMap((l) => tokensInLine(l, opts));

// Citation coverage: equal, or one is a subsection of the other.
const citeCovers = (a, b) => a === b || a.startsWith(b + "(") || b.startsWith(a + "(") || a.startsWith(b + ".") || b.startsWith(a + ".");
const covers = (have, t) => (t.kind === "citation" ? [...have].some((h) => h.kind === "citation" && citeCovers(h.token, t.token)) : [...have].some((h) => h.kind === t.kind && h.token === t.token));

// The tokens each file's ledger facts state, and the tokens any fact states.
export function ledgerTokens(ledger) {
  const byFile = new Map();
  const all = [];
  for (const f of ledger?.facts ?? []) {
    const strings = [...(Array.isArray(f.match) ? f.match : []), f.value].filter((s) => typeof s === "string").map(normalise);
    const toks = strings.flatMap((s) => tokensInText(s, { loose: true }));
    // Evals may lean on anything a fact verified, so its claim counts there too.
    all.push(...toks, ...(typeof f.claim === "string" ? tokensInText(normalise(f.claim), { loose: true }) : []));
    for (const file of Array.isArray(f.files) ? f.files : []) {
      if (!byFile.has(file)) byFile.set(file, []);
      byFile.get(file).push(...toks);
    }
  }
  return { byFile, all };
}

// Validate the not-legal allowlist's shape. Returns error strings.
export function validateAllowlist(entries) {
  const errors = [];
  if (!Array.isArray(entries)) return ["not-legal allowlist: entries must be an array"];
  const seen = new Set();
  entries.forEach((a, k) => {
    if (!a || typeof a.file !== "string" || !a.file || typeof a.token !== "string" || !a.token.trim()) errors.push(`not-legal entry ${k}: needs "file" and a non-empty "token"`);
    else if (typeof a.reason !== "string" || !a.reason.trim()) errors.push(`not-legal entry ${k} (${a.file}: "${a.token}"): needs a non-empty "reason"`);
    else {
      const key = `${a.file}\u0000${a.token}`;
      if (seen.has(key)) errors.push(`not-legal entry ${k} (${a.file}: "${a.token}"): duplicate`);
      seen.add(key);
    }
  });
  return errors;
}

// Classify every token. files: Map<path, text>; evals: Map<path, string[]>
// (the expectation strings of each eval file). Returns
// { tokens: [{file, kind, token, line, status}], uncovered: Map<"file\0token", count>,
//   evalErrors: [string], allowErrors: [string] }.
// status is "ledger", "marker", "allowlist" or "uncovered".
export function evaluateScan({ files, ledger, allowlist = [], evals = new Map() }) {
  const allowErrors = validateAllowlist(allowlist);
  const { byFile, all } = ledgerTokens(ledger);
  const allow = new Map();
  allowlist.forEach((a, k) => {
    if (a && typeof a.file === "string" && typeof a.token === "string" && typeof a.reason === "string" && a.reason.trim()) allow.set(`${a.file}\u0000${a.token}`, k);
  });
  const used = new Set();
  const tokens = [];
  const uncovered = new Map();
  for (const [file, text] of files) {
    const have = byFile.get(file) ?? [];
    for (const t of extractTokens(text)) {
      let status = "uncovered";
      if (covers(have, t)) status = "ledger";
      else if (MARKER.test(t.block)) status = "marker";
      else if (allow.has(`${file}\u0000${t.token}`)) {
        status = "allowlist";
        used.add(allow.get(`${file}\u0000${t.token}`));
      }
      tokens.push({ file, kind: t.kind, token: t.token, line: t.line, status });
      if (status === "uncovered") {
        const key = `${file}\u0000${t.token}`;
        uncovered.set(key, (uncovered.get(key) ?? 0) + 1);
      }
    }
  }
  const evalErrors = [];
  for (const [file, strings] of evals) {
    strings.forEach((s, i) => {
      for (const t of tokensInText(s)) {
        let status = "uncovered";
        if (covers(all, t)) status = "ledger";
        else if (allow.has(`${file}\u0000${t.token}`)) {
          status = "allowlist";
          used.add(allow.get(`${file}\u0000${t.token}`));
        }
        tokens.push({ file, kind: t.kind, token: t.token, line: null, status });
        if (status === "uncovered") evalErrors.push(`${file}: expectation ${i + 1} states ${t.token}, which no ledger fact states — ledger it, or allowlist it in facts/not-legal.json with a reason: "${normalise(s).slice(0, 120)}"`);
      }
    });
  }
  const scanned = new Set([...files.keys(), ...evals.keys()]);
  allowlist.forEach((a, k) => {
    if (!a || typeof a.file !== "string" || typeof a.token !== "string") return;
    if (!scanned.has(a.file)) allowErrors.push(`not-legal entry ${k}: ${a.file} is not a scanned file`);
    else if (!used.has(k) && allow.get(`${a.file}\u0000${a.token}`) === k) allowErrors.push(`not-legal entry ${k} (${a.file}: "${a.token}") matches no uncovered token; remove it`);
  });
  return { tokens, uncovered, evalErrors, allowErrors };
}

// Compare current uncovered counts with the baseline. baseline: [{file, token, count}].
// Returns error strings (new tokens, counts above baseline, stale entries).
export function compareBaseline(uncovered, baseline) {
  const errors = [];
  const base = new Map();
  if (!Array.isArray(baseline)) return ["baseline: entries must be an array"];
  baseline.forEach((b, k) => {
    if (!b || typeof b.file !== "string" || typeof b.token !== "string" || !Number.isInteger(b.count) || b.count <= 0) {
      errors.push(`baseline entry ${k}: needs "file", "token" and a positive integer "count"`);
      return;
    }
    const key = `${b.file}\u0000${b.token}`;
    if (base.has(key)) errors.push(`baseline entry ${k} (${b.file}: ${b.token}): duplicate`);
    base.set(key, b.count);
  });
  const show = (key) => key.replace("\u0000", ": ");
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

// One entry per line, so a diff of the baseline shows exactly which tokens left it.
export function formatBaseline(doc) {
  const rows = doc.entries.map((e) => "    " + JSON.stringify({ file: e.file, token: e.token, count: e.count }));
  return `{\n  "$comment": ${JSON.stringify(doc.$comment)},\n  "entries": [\n${rows.join(",\n")}\n  ]\n}\n`;
}

export function baselineFrom(uncovered) {
  return [...uncovered]
    .map(([key, count]) => {
      const [file, token] = key.split("\u0000");
      return { file, token, count };
    })
    .sort((a, b) => (a.file === b.file ? (a.token < b.token ? -1 : a.token > b.token ? 1 : 0) : a.file < b.file ? -1 : 1));
}

// The strings in an eval file that state what a good answer says.
export function evalExpectations(json) {
  const out = [];
  for (const c of json?.evals ?? []) out.push(c.expected_output, ...(c.expectations ?? []));
  for (const c of json?.cases ?? []) out.push(...(c.must_include ?? []), ...(c.must_not ?? []));
  return out.filter((s) => typeof s === "string");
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
  const opts = { root: null, write: false, report: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--root") opts.root = argv[++i];
    else if (a.startsWith("--root=")) opts.root = a.slice(7);
    else if (a === "--write-baseline") opts.write = true;
    else if (a === "--report") opts.report = true;
    else if (a === "--help" || a === "-h") {
      console.log("usage: scan-unledgered.mjs [--root <dir>] [--write-baseline] [--report]");
      process.exit(0);
    } else throw new Error(`unknown argument: ${a}`);
  }
  if (opts.root === "" || (opts.root === undefined && argv.includes("--root"))) throw new Error("--root needs a value");
  return opts;
}

export async function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  const root = opts.root ? resolve(opts.root) : resolve(new URL("..", import.meta.url).pathname);
  const files = await loadFiles(root);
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
    const next = baselineFrom(uncovered);
    const existed = await access(baselinePath).then(() => true, () => false);
    const grow = existed ? compareBaseline(uncovered, baselineDoc.entries ?? []).filter((e) => /^(NEW|MORE) /.test(e)) : [];
    if (grow.length) console.warn(`WARNING: the baseline GROWS (${grow.length} entr${grow.length === 1 ? "y" : "ies"}). Reviewers should reject this; ledger the numbers instead:\n` + grow.map((e) => `  !  ${e}`).join("\n"));
    const doc = { $comment: baselineDoc.$comment ?? BASELINE_COMMENT, entries: next };
    await writeFile(baselinePath, formatBaseline(doc));
    console.log(`Wrote ${next.length} baseline entr${next.length === 1 ? "y" : "ies"} (${[...uncovered.values()].reduce((a, b) => a + b, 0)} uncovered occurrence(s)) to ${baselinePath}.`);
    return evalErrors.length || allowErrors.length ? 1 : 0;
  }

  const baseErrors = compareBaseline(uncovered, baselineDoc.entries ?? []);
  const errors = [...baseErrors, ...evalErrors, ...allowErrors];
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
  "Ratchet baseline for scripts/scan-unledgered.mjs: legal-looking numbers (dollar amounts, deadlines, RSMo/CFR/U.S.C. citations, phone numbers) that were in the skill, not stated by a ledger fact for that file, not marked [VERIFY]/[CHECK LOCALLY] and not allowlisted in facts/not-legal.json, when the scan was added. CI fails on any uncovered token not listed here, on a count above the one listed, and on an entry that is now covered, gone or lower (remove it or lower its count). This file may only shrink: ledger a number (or allowlist it with a reason) and delete its entry. `node scripts/scan-unledgered.mjs --write-baseline` regenerates it; use that only to shrink it, and reviewers should reject a pull request that grows it.";

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().then(
    (code) => (process.exitCode = code),
    (e) => {
      console.error(`✗  ${e.message}`);
      process.exitCode = 1;
    },
  );
}
