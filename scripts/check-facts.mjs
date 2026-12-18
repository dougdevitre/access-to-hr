#!/usr/bin/env node
// check-facts.mjs — the fact ledger gate (shared across the Access To repos).
//
// facts/ledger.json lists every phone number, dollar figure, deadline and
// program-status claim the skill makes, with the primary source it was checked
// against, the date it was checked and how long that check is good for. This
// script fails CI (exit 1) when:
//   1. a fact is past due — `verified_on` + `recheck_days` (or the explicit
//      `recheck_on` date) is before today;
//   2. a path in a fact's `files` does not exist;
//   3. a fact's `value` (or, when given, each string in `match`) no longer
//      appears in any of its listed files, or a listed file contains none of
//      them — so a silent edit cannot drift away from the ledger;
//   4. the ledger itself is malformed (missing fields, duplicate ids, a
//      `verified_on` in the future, a non-https source);
//   5. (opt-in, ledger-level `"anchor_figures": true`) a fact's claim states a
//      figure — a dollar amount, a percentage, or a count of days, hours, weeks,
//      months, years, employees or miles — and none of its match strings
//      contains every one of those figures. Without this, a match anchored on a
//      heading lets the number itself change unnoticed. When the claim carries
//      a "[Corrected …]" note, the figures in that note are the ones checked.
//      A fact can opt out with "anchor_exempt": "<reason>", or skip single
//      figures with "anchor_skip": [...] plus "anchor_skip_reason";
//   6. a recheck date is not after verified_on, is more than the ledger's
//      optional `max_recheck_days` after it, or (when the ledger defines
//      `cycles`) a fact's `cycle` is unknown, missing for a recheck_on, or
//      longer than that cycle's `max_days`;
//   7. (when the ledger defines a top-level `jurisdictions` object) a fact has
//      no `jurisdiction`, or one that is not a key of that object (whose law or
//      body the fact states, e.g. "US", "MO" or "practice"; the ledger defines
//      the set and what each value means, so each repo can name its own
//      states). A `jurisdictions` that is not a non-empty object, or has an
//      empty key or a key without a non-empty `about`, fails too. Like
//      `cycles`, the rule is off for a ledger that does not define it, so a
//      sibling repo can sync this script before it backfills jurisdictions.
// Every failure is printed, not just the first. A fact due within 14 days is a
// warning. Facts verified against an annual cycle set `recheck_on` to the next
// cycle's date instead of a day count.
//
// Usage:
//   node scripts/check-facts.mjs                       # ledger at facts/ledger.json, files under the repo root
//   node scripts/check-facts.mjs --root <dir>          # files live under <dir> (e.g. an extracted .skill package)
//   node scripts/check-facts.mjs --ledger <file.json>  # a ledger somewhere else
//   CHECK_DATE=2026-12-01 node scripts/check-facts.mjs # pin "today" for deterministic runs and tests
//
// No dependencies. The pure evaluation logic (`evaluateLedger`) is exported and
// unit-tested in scripts/test/check-facts.test.mjs; main() does the IO.
// Modelled on access-to-energy's scripts/check-staleness.mjs.

import { readFile, access } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

export const DAY = 86400000;
export const WARN_WINDOW_DAYS = 14;
const REQUIRED = ["id", "claim", "value", "source", "verified_on", "files"];

export const isISODate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const utc = (s) => new Date(`${s}T00:00:00Z`);
const iso = (d) => d.toISOString().slice(0, 10);

// Whitespace-insensitive comparison so a wrapped line or a non-breaking space
// does not count as drift. Nothing else is normalised: a changed digit, dash
// or word is drift.
export const normalise = (s) => String(s).replace(/[\s ]+/g, " ").trim();

// Figures stated in a claim (rule 5): a dollar amount, or a number followed by
// a unit — "%", days, hours/hrs, weeks/workweeks, months, years, employees,
// workers, miles, x/times — allowing "24-hour", "15 or more employees",
// "50+ employees" and "1.5x". Values are compared as numbers, so "$15.00"
// equals "$15" and "2,500" equals "2500", but "2,500" never equals "12,500"
// and a bare "3" inside a citation such as "290.500(3)" never counts.
const UNIT = String.raw`(?:%|percent\b|calendar days?\b|business days?\b|calendar weeks?\b|workweeks?\b|days?\b|hours?\b|hrs\b|weeks?\b|months?\b|years?\b|employees?\b|FTEs?\b|workers?\b|miles?\b|x\b|times\b)`;
const NUM = String.raw`\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?`;
const FIGURE = new RegExp(String.raw`\$(?:${NUM})|(?<![\d.$])(?:${NUM})(?:\+|\s+or\s+more)?[\s\-–]?(?:full-time\s+)?${UNIT}`, "gi");
const figureValue = (s) => String(parseFloat(s.replace(/[$,]/g, "").match(/\d[\d.]*/)?.[0] ?? "NaN"));
export const figuresIn = (text) => [...new Set([...String(text ?? "").matchAll(FIGURE)].map((m) => figureValue(m[0])).filter((v) => v !== "NaN"))];

// The figures a fact must anchor. When the claim carries "[Corrected …]"
// notes, the last note is the current statement; if it states no figure, the
// whole claim is used so a correction cannot silently switch the check off.
export function claimFigures(claim) {
  const text = String(claim ?? "");
  const at = text.toLowerCase().lastIndexOf("[corrected");
  const note = at >= 0 ? figuresIn(text.slice(at)) : [];
  return note.length ? note : figuresIn(at >= 0 ? text.slice(0, at) : text);
}

// Every figure must appear, as a figure, in at least one match string,
// except values listed in the fact's anchor_skip (each needs a reason in
// anchor_skip_reason). Returns the figures that are missing.
export function unanchoredFigures(fact, needles) {
  const have = new Set(needles.flatMap(figuresIn));
  const skip = new Set((fact.anchor_skip ?? []).map(String));
  return claimFigures(fact.claim).filter((f) => !have.has(f) && !skip.has(f));
}

export function dueDate(fact, defaultDays) {
  if (fact.recheck_on !== undefined) return isISODate(fact.recheck_on) ? utc(fact.recheck_on) : null;
  const days = fact.recheck_days ?? defaultDays;
  if (!Number.isInteger(days) || days <= 0) return null;
  return new Date(utc(fact.verified_on).getTime() + days * DAY);
}

// The allowed `jurisdiction` values: the keys of the ledger's top-level
// `jurisdictions` object (rule 7). Undefined when the ledger has no
// `jurisdictions` key (rule 7 is off); empty when it has one that is not an
// object.
export const jurisdictionsOf = (ledger) => {
  if (!ledger || ledger.jurisdictions === undefined) return undefined;
  const j = ledger.jurisdictions;
  return j && typeof j === "object" && !Array.isArray(j) ? Object.keys(j) : [];
};

// Problems with the ledger's `jurisdictions` object itself (rule 7). Empty
// when the ledger does not define one.
export function jurisdictionsErrors(ledger) {
  const keys = jurisdictionsOf(ledger);
  if (keys === undefined) return [];
  if (!keys.length) return ['ledger: "jurisdictions" must be a non-empty object naming the allowed values of each fact\'s "jurisdiction"'];
  const errors = [];
  for (const k of keys) {
    if (!k.trim()) errors.push('ledger: "jurisdictions" has an empty key');
    const about = ledger.jurisdictions[k]?.about;
    if (!(typeof about === "string" && about.trim())) errors.push(`ledger: jurisdictions.${JSON.stringify(k)} needs a non-empty "about" saying when to use it`);
  }
  return errors;
}

// Validate one fact's shape. `jurisdictions` is the list of allowed
// `jurisdiction` values (see jurisdictionsOf). When it is an array, rule 7 is
// on: the fact must have a `jurisdiction` and it must be in the list (an empty
// list allows nothing). When it is omitted or undefined, as for a ledger that
// defines no `jurisdictions`, the field is not checked. Returns an array of
// error strings (empty === ok).
export function validateFact(fact, defaultDays, jurisdictions) {
  const errors = [];
  const tag = fact && typeof fact.id === "string" ? fact.id : "<no id>";
  if (!fact || typeof fact !== "object") return [`${tag}: fact is not an object`];
  for (const key of REQUIRED) if (fact[key] === undefined || fact[key] === null || fact[key] === "") errors.push(`${tag}: missing "${key}"`);
  if (fact.verified_on !== undefined && !isISODate(fact.verified_on)) errors.push(`${tag}: verified_on "${fact.verified_on}" is not a YYYY-MM-DD date`);
  if (fact.recheck_days !== undefined && (!Number.isInteger(fact.recheck_days) || fact.recheck_days <= 0)) errors.push(`${tag}: recheck_days must be a positive integer`);
  if (fact.recheck_on !== undefined && !isISODate(fact.recheck_on)) errors.push(`${tag}: recheck_on "${fact.recheck_on}" is not a YYYY-MM-DD date`);
  if (fact.recheck_days === undefined && fact.recheck_on === undefined && (!Number.isInteger(defaultDays) || defaultDays <= 0)) errors.push(`${tag}: no recheck_days, no recheck_on and no usable recheck_days_default`);
  if (fact.source !== undefined && !/^https:\/\/\S+$/.test(String(fact.source))) errors.push(`${tag}: source must be an https URL`);
  if (Array.isArray(jurisdictions) && (fact.jurisdiction === undefined || fact.jurisdiction === null || fact.jurisdiction === "")) errors.push(`${tag}: missing "jurisdiction"`);
  else if (Array.isArray(jurisdictions) && !(typeof fact.jurisdiction === "string" && jurisdictions.includes(fact.jurisdiction))) errors.push(`${tag}: unknown jurisdiction ${JSON.stringify(fact.jurisdiction)} (one of: ${jurisdictions.join(", ") || "none defined in the ledger's jurisdictions"})`);
  if (fact.files !== undefined && (!Array.isArray(fact.files) || fact.files.length === 0 || !fact.files.every((f) => typeof f === "string" && f))) errors.push(`${tag}: files must be a non-empty array of paths`);
  if (fact.match !== undefined && (!Array.isArray(fact.match) || fact.match.length === 0 || !fact.match.every((m) => typeof m === "string" && m.trim()))) errors.push(`${tag}: match must be a non-empty array of strings`);
  if (fact.anchor_exempt !== undefined && !(typeof fact.anchor_exempt === "string" && fact.anchor_exempt.trim())) errors.push(`${tag}: anchor_exempt must be a non-empty reason`);
  if (fact.anchor_skip !== undefined && (!Array.isArray(fact.anchor_skip) || !fact.anchor_skip.length || !(typeof fact.anchor_skip_reason === "string" && fact.anchor_skip_reason.trim()))) errors.push(`${tag}: anchor_skip must be a non-empty array with an anchor_skip_reason`);
  return errors;
}

// Evaluate a whole ledger. `files` maps each relative path to its text, or to
// null when it does not exist. Returns { errors, warnings } (arrays of strings).
export function evaluateLedger({ ledger, today, files }) {
  const errors = [];
  const warnings = [];
  if (!ledger || typeof ledger !== "object" || !Array.isArray(ledger.facts)) return { errors: ["ledger: expected an object with a facts array"], warnings };
  const defaultDays = ledger.recheck_days_default;
  if (defaultDays !== undefined && (!Number.isInteger(defaultDays) || defaultDays <= 0)) errors.push("ledger: recheck_days_default must be a positive integer");
  if (!ledger.facts.length) errors.push("ledger: facts is empty");
  const jurisdictions = jurisdictionsOf(ledger);
  errors.push(...jurisdictionsErrors(ledger));

  const seen = new Set();
  for (const fact of ledger.facts) {
    const shape = validateFact(fact, defaultDays, jurisdictions);
    if (shape.length) {
      errors.push(...shape);
      continue;
    }
    const { id } = fact;
    if (seen.has(id)) errors.push(`${id}: duplicate id`);
    seen.add(id);

    const verified = utc(fact.verified_on);
    if (verified > today) {
      errors.push(`${id}: verified_on ${fact.verified_on} is in the future (today is ${iso(today)})`);
      continue;
    }
    const due = dueDate(fact, defaultDays);
    if (due && due <= verified) errors.push(`${id}: recheck date ${iso(due)} is not after verified_on ${fact.verified_on}`);
    if (due && Number.isInteger(ledger.max_recheck_days) && (due - verified) / DAY > ledger.max_recheck_days) errors.push(`${id}: recheck date ${iso(due)} is more than max_recheck_days (${ledger.max_recheck_days}) after verified_on ${fact.verified_on}`);
    if (ledger.cycles && typeof ledger.cycles === "object") {
      if (fact.recheck_on !== undefined && fact.cycle === undefined) errors.push(`${id}: recheck_on needs a cycle (one of: ${Object.keys(ledger.cycles).join(", ")})`);
      if (fact.cycle !== undefined && !Object.hasOwn(ledger.cycles, fact.cycle)) errors.push(`${id}: unknown cycle "${fact.cycle}" (one of: ${Object.keys(ledger.cycles).join(", ")})`);
      if (fact.cycle !== undefined && Number.isInteger(ledger.cycles[fact.cycle]?.max_days) && due && (due - verified) / DAY > ledger.cycles[fact.cycle].max_days) errors.push(`${id}: cycle "${fact.cycle}" allows at most ${ledger.cycles[fact.cycle].max_days} days between verified_on and the recheck date`);
    }
    if (!due) errors.push(`${id}: cannot work out a recheck date`);
    else if (today > due) errors.push(`${id}: past due — verified ${fact.verified_on}, recheck was due ${iso(due)} (${Math.floor((today - due) / DAY)}d ago). Re-verify at ${fact.source} and update verified_on.`);
    else if (due - today <= WARN_WINDOW_DAYS * DAY) warnings.push(`${id}: recheck due ${iso(due)} (${Math.ceil((due - today) / DAY)}d) — ${fact.source}`);

    const needles = (fact.match ?? [fact.value]).map(normalise);
    if (ledger.anchor_figures === true && fact.anchor_exempt === undefined) {
      const missing = unanchoredFigures(fact, needles);
      if (missing.length) errors.push(`${id}: the claim states ${missing.join(", ")} but no match string contains it as a figure — anchor the ledger on the text that states the figure, not a heading (or list it in "anchor_skip" with an "anchor_skip_reason", or set "anchor_exempt" with a reason)`);
    }
    const texts = new Map();
    for (const rel of fact.files) {
      const text = files.get(rel);
      if (text === undefined || text === null) errors.push(`${id}: file not found: ${rel}`);
      else texts.set(rel, normalise(text));
    }
    let anyFound = false;
    for (const needle of needles) {
      if ([...texts.values()].some((t) => t.includes(needle))) anyFound = true;
      else errors.push(`${id}: "${needle}" no longer appears in any listed file (${fact.files.join(", ")}) — the text drifted from the ledger, or the ledger needs updating`);
    }
    // Only worth reporting per file when the strings survive somewhere; otherwise the line above already says it all.
    if (anyFound) {
      for (const [rel, text] of texts) {
        if (!needles.some((n) => text.includes(n))) errors.push(`${id}: ${rel} contains none of the ledger strings — remove it from files or restore the text`);
      }
    }
  }
  return { errors, warnings };
}

function parseArgs(argv) {
  const opts = { ledger: "facts/ledger.json", root: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--ledger") opts.ledger = argv[++i];
    else if (a === "--root") opts.root = argv[++i];
    else if (a.startsWith("--ledger=")) opts.ledger = a.slice(9);
    else if (a.startsWith("--root=")) opts.root = a.slice(7);
    else if (a === "--help" || a === "-h") {
      console.log("usage: check-facts.mjs [--ledger facts/ledger.json] [--root <dir>]   (env CHECK_DATE=YYYY-MM-DD)");
      process.exit(0);
    } else throw new Error(`unknown argument: ${a}`);
  }
  if (!opts.ledger || opts.root === "") throw new Error("--ledger and --root need a value");
  return opts;
}

export async function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  const repoRoot = resolve(new URL("..", import.meta.url).pathname);
  const ledgerPath = resolve(repoRoot, opts.ledger);
  const root = opts.root ? resolve(opts.root) : repoRoot;
  const today = process.env.CHECK_DATE ? utc(process.env.CHECK_DATE) : utc(iso(new Date()));
  if (Number.isNaN(today.getTime())) throw new Error(`CHECK_DATE "${process.env.CHECK_DATE}" is not a YYYY-MM-DD date`);

  let ledger;
  try {
    ledger = JSON.parse(await readFile(ledgerPath, "utf8"));
  } catch (e) {
    console.error(`✗  cannot read ledger ${ledgerPath}: ${e.message}`);
    process.exit(1);
  }

  const files = new Map();
  for (const fact of Array.isArray(ledger.facts) ? ledger.facts : []) {
    for (const rel of Array.isArray(fact?.files) ? fact.files : []) {
      if (typeof rel !== "string" || files.has(rel)) continue;
      const abs = join(root, rel);
      try {
        await access(abs);
        files.set(rel, await readFile(abs, "utf8"));
      } catch {
        files.set(rel, null);
      }
    }
  }

  const { errors, warnings } = evaluateLedger({ ledger, today, files });
  const count = Array.isArray(ledger.facts) ? ledger.facts.length : 0;
  const stamp = iso(today);
  if (warnings.length) console.warn(`Fact ledger warnings (as of ${stamp}):\n` + warnings.map((w) => `  !  ${w}`).join("\n"));
  if (errors.length) {
    console.error(`\nFact ledger FAILURES (as of ${stamp}, ${errors.length} problem(s) in ${count} fact(s)):\n` + errors.map((e) => `  ✗  ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`Fact ledger OK as of ${stamp}: ${count} fact(s) verified, in date and present in their files (root: ${root})${warnings.length ? ` (${warnings.length} warning(s))` : ""}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(`✗  ${e.message}`);
    process.exit(1);
  });
}
