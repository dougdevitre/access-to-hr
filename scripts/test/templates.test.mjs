// Lint for the letter and notice templates (templates/README.md defines the format).
// Run: node --test scripts/test/templates.test.mjs
//
// Scans every templates/*.md file except README.md, and every fenced block in
// references/*.md whose info string is `letter` (```letter), and checks:
//   - the "Draft for HR or counsel review — not legal advice" banner is present
//     (in the file and inside every letter block);
//   - templates carry the standard header (purpose, when to use, who signs,
//     category, Missouri only, records category, ledger facts), the records
//     category is one of the Document Categories in references/records-management.md,
//     and there is a ## Letter section with a letter block;
//   - no "[VERIFY" marker anywhere in a template or letter (its figures must be
//     ledger facts) and no "[CHECK LOCALLY" marker inside a letter block (the
//     letter is sent as is; county specifics are [PLACEHOLDERS]);
//   - fill-in fields are [UPPER CASE IN BRACKETS] only: no {curly} or <angle>
//     fields, no XXX, no underscore blanks;
//   - no realistic names, no SSN-shaped numbers other than 000-00-0000, no email
//     addresses, and no phone number that is not a fact value in facts/ledger.json;
//   - Missouri-only terms (RSMo, the Sunshine Law, LAGERS, ...) carry a Missouri
//     label, using checkMoLabels from scripts/check-mo-labels.mjs, on the whole file
//     and on each letter block alone (a letter is copied out without its heading);
//     a template citing Missouri law says "Missouri only: Yes" and the reverse;
//   - discipline and separation templates (by header category or filename) carry
//     the counsel-review line, in the file and inside each letter block;
//   - the internal lines at the top of a letter block (the banner, and the
//     counsel-review line when present) come first, together, and the last of them
//     ends with "Remove this line before sending." (or "these lines" when there
//     are two), so nothing meant for HR is sent;
//   - every figure (figuresIn from scripts/check-facts.mjs, after spelled-out
//     numbers such as "third" or "ten" are turned into digits) and every
//     citation (RSMo, CFR or C.F.R., U.S.C. with or without §, and a bare § or
//     "Section" number) comes from a ledger fact listed in the template's header
//     (for a block in references/: a fact that lists that reference file);
//   - each header fact id exists in the ledger and lists the template in its
//     `files` (so check-facts.mjs catches drift), and every fact that lists the
//     template is named in its header;
//   - each header fact matches the template through a match string that holds
//     every figure in the fact's claim, so check-facts.mjs fails if the stated
//     figure or deadline in the template changes (a bare citation is not enough).
// Job aids in templates/job-aids/ get their own lint (lintJobAid, below).
// Data templates (a file in templates/ that is not .md, such as the KPI dictionary
// templates/kpi-dictionary.csv) are not letters: each must be listed in
// DATA_TEMPLATES with the test file that lints it, and in templates/README.md, so a
// new non-Markdown file cannot skip every lint.
// The lint functions are tested against inline fixtures first, so a check that
// stopped matching anything would fail rather than pass vacuously.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { checkMoLabels, TERMS } from "../check-mo-labels.mjs";
import { figuresIn, claimFigures, normalise } from "../check-facts.mjs";

const root = new URL("../../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, root), "utf8");

export const BANNER = "Draft for HR or counsel review — not legal advice";
export const COUNSEL_LINE = "Have the county counselor review this draft before it is sent.";
const HEADER_FIELDS = ["purpose", "when to use", "who signs", "category", "missouri only", "records category", "ledger facts"];
const CATEGORIES = ["routine", "discipline", "separation"];
const DS_FILENAME = /discipl|separat|terminat|dismiss|suspen|layoff|reduction-in-force|demotion/i;
const DS_WORDS = /\b(?:suspension|termination|dismissal|discipline|disciplinary|separation|layoff|demotion)\b/i;
// Common placeholder-style names; a template uses [EMPLOYEE NAME] instead.
const COMMON_NAMES = ["John", "Jane", "Doe", "Smith", "Johnson", "Williams", "Jones", "Garcia", "Miller", "Davis", "Mary", "Michael", "Robert", "Jennifer", "Linda", "Patricia", "Maria", "Jose"];
const CITATION = /\bRSMo\s+(?:Chapter\s+|ch\.\s+|§§?\s*)?\d+(?:\.\d+)*(?:\(\d+\))*|\b\d+\s+C\.?F\.?R\.?\s+(?:Part\s+|§§?\s*)?\d+(?:\.\d+)*(?:\([a-z0-9]+\))*|\b\d+\s+U\.?S\.?C\.?\s+(?:§§?\s*)?\d+[\w-]*(?:\([a-z0-9]+\))*|§§?\s*\d+(?:\.\d+)*(?:\([a-z0-9]+\))*|\bSection\s+\d+\.\d+(?:\.\d+)*(?:\([a-z0-9]+\))*/g;
// One spelling per citation, so "29 C.F.R. § 1630.14" and "29 CFR 1630.14" compare equal.
const canonCite = (s) => norm(s).replace(/C\.?F\.?R\.?/g, "CFR").replace(/U\.?S\.?C\.?/g, "USC").replace(/§§?\s*/g, "").replace(/\bSection\s+/g, "").replace(/\bRSMo\s+(?:Chapter|ch\.)\s+/g, "RSMo ");
// Spelled-out numbers and ordinals, so "the third business day" is checked like "3 business days".
// An ordinal counts only as a deadline ("third business day", "tenth day after"), so "your
// first day" of work is not read as a figure.
const NUMBER_WORDS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];
export const withDigits = (text) =>
  String(text ?? "")
    .replace(new RegExp(`\\b(${NUMBER_WORDS.join("|")})\\b`, "gi"), (w) => String(NUMBER_WORDS.indexOf(w.toLowerCase()) + 1))
    .replace(new RegExp(`\\b(${ORDINALS.join("|")})(?=\\s+(?:(?:business|calendar|working)\\s+days?\\b|days?\\s+(?:after|following|from)\\b))`, "gi"), (w) => String(ORDINALS.indexOf(w.toLowerCase()) + 1));
const figures = (text) => figuresIn(withDigits(text));
const REMOVE_NOTE = /Remove (this line|these lines) before sending\.\s*$/;
const PHONE = /(?:\b1[-. ])?(?:\(\d{3}\)\s?|\b\d{3}[-. ])\d{3}[-. ]\d{4}\b/g;
const norm = (s) => String(s).replace(/\s+/g, " ").trim();

// Fenced blocks with the info string `letter`: [{ line, body }].
export function letterBlocks(text) {
  const lines = text.split("\n");
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)/);
    if (!open) continue;
    const fence = open[1];
    let j = i + 1;
    while (j < lines.length && !lines[j].trim().startsWith(fence)) j++;
    if (open[2] === "letter") out.push({ line: i + 1, body: lines.slice(i + 1, j).join("\n") });
    i = j;
  }
  return out;
}

// The header table: "| Field | Value |" rows before the first "## " heading.
export function parseHeader(text) {
  const fields = new Map();
  for (const line of text.split("\n")) {
    if (/^##\s/.test(line)) break;
    const m = line.match(/^\|\s*([^|]+?)\s*\|\s*(.*?)\s*\|\s*$/);
    if (m && !/^-+$/.test(m[1]) && m[1].toLowerCase() !== "field") fields.set(m[1].toLowerCase(), m[2]);
  }
  return fields;
}

// The Document Categories table in references/records-management.md.
export function recordsCategories(text) {
  const at = text.indexOf("### Document Categories Setup");
  const section = at >= 0 ? text.slice(at).split(/\n### /)[0] : "";
  return section
    .split("\n")
    .map((l) => l.match(/^\|\s*([^|]+?)\s*\|/)?.[1])
    .filter((c) => c && c !== "Category" && !/^-+$/.test(c));
}

// Unconfirmed-fact markers: "[VERIFY" never belongs in a template or letter, and
// "[CHECK LOCALLY" never belongs inside a letter that is sent to a reader.
// Pass { verify: false } to skip the [VERIFY] check when the caller already ran it.
export function markerErrors(where, text, { letter = false, verify = true } = {}) {
  const errors = [];
  text.split("\n").forEach((line, i) => {
    if (verify && /\[VERIFY\b/.test(line)) errors.push(`${where}:${i + 1}: unconfirmed [VERIFY] marker; ledger the fact first or leave it out of the template`);
    if (letter && /\[CHECK LOCALLY\b/.test(line)) errors.push(`${where}:${i + 1}: [CHECK LOCALLY] marker inside a letter; use a [PLACEHOLDER] for the county's own detail`);
  });
  return errors;
}

// Checks shared by templates and reference blocks. `facts` are the ledger facts
// the text may draw figures and citations from; `ledger` is the whole ledger (for phones).
export function contentErrors(where, text, { facts, ledger }) {
  const errors = [];
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    const at = `${where}:${i + 1}`;
    for (const m of line.matchAll(/\{[^}]*\}/g)) errors.push(`${at}: use [BRACKETS] for placeholders, not ${m[0]}`);
    for (const m of line.matchAll(/<[^>]+>/g)) errors.push(`${at}: use [BRACKETS] for placeholders, not ${m[0]}`);
    if (/\b[Xx]{3,}\b/.test(line)) errors.push(`${at}: use a [BRACKETED] placeholder, not XXX`);
    if (/_{3,}/.test(line)) errors.push(`${at}: use a [BRACKETED] placeholder (for example [SIGNATURE]), not a blank line of underscores`);
    for (const m of line.matchAll(/\[([^\]]*)\]/g)) {
      const after = line[m.index + m[0].length];
      if (after === "(") continue; // a Markdown link
      if (/^[ xX]$/.test(m[1]) && /^\s*[-*]\s*$/.test(line.slice(0, m.index))) continue; // a checklist box
      const inner = m[1].replace(/"[^"]*"/g, "");
      if (!/^[A-Z0-9][^a-z]*$/.test(inner.trim())) errors.push(`${at}: placeholder ${m[0]} must be UPPER CASE in brackets, for example [EMPLOYEE NAME]`);
    }
    for (const m of line.matchAll(/\b\d{3}-\d{2}-\d{4}\b/g)) if (m[0] !== "000-00-0000") errors.push(`${at}: SSN-shaped number ${m[0]}; use [SSN]`);
    for (const m of line.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)) errors.push(`${at}: email address ${m[0]}; use [EMAIL]`);
    for (const m of line.matchAll(PHONE)) {
      if (!ledger.facts.some((f) => String(f.value).includes(m[0].trim()))) errors.push(`${at}: phone number ${m[0].trim()} is not a fact value in facts/ledger.json; use [PHONE]`);
    }
    for (const m of line.matchAll(/\b(?:Dear|Mr\.|Mrs\.|Ms\.|Mx\.|Dr\.)\s+(?!\[)([A-Z][a-z]+)/g)) errors.push(`${at}: "${m[0]}" looks like a real name; use [EMPLOYEE NAME] or a role`);
    for (const n of COMMON_NAMES) if (new RegExp(`\\b${n}\\b`).test(line)) errors.push(`${at}: "${n}" looks like a real name; use a [PLACEHOLDER] or a role`);
  });

  const factText = canonCite(facts.flatMap((f) => [f.claim, f.value, ...(f.match ?? [])]).join(" "));
  const allowed = new Set(facts.flatMap((f) => [f.claim, f.value, ...(f.match ?? [])].flatMap(figures)));
  for (const fig of figures(text)) {
    if (!allowed.has(fig)) errors.push(`${where}: states the figure ${fig}, which is in none of its ledger facts (${facts.map((f) => f.id).join(", ") || "none listed"})`);
  }
  for (const m of text.matchAll(CITATION)) {
    const cite = canonCite(m[0]).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!new RegExp(`(?<![\\d.])${cite}(?!\\d|\\.\\d)`).test(factText)) errors.push(`${where}: cites ${norm(m[0])}, which is in none of its ledger facts (${facts.map((f) => f.id).join(", ") || "none listed"})`);
  }

  const mo = checkMoLabels(new Map([[where, text]]));
  for (const h of mo.hits) errors.push(`${where}:${h.line}: ${h.term} without a Missouri label`);
  return errors;
}

// The internal lines of a letter block (the banner and the counsel-review line)
// must come first, together, and the last one must tell HR to remove them.
export function removalErrors(where, body) {
  const lines = body.split("\n");
  const internal = lines.map((l, i) => (l.includes(BANNER) || l.includes(COUNSEL_LINE) ? i : -1)).filter((i) => i >= 0);
  if (!internal.length) return [];
  const errors = [];
  const first = lines.findIndex((l) => l.trim());
  if (internal[0] !== first || internal.some((n, k) => n !== internal[0] + k)) errors.push(`${where}: the banner and counsel-review lines must be the first lines of the letter, together, so they can be removed in one go`);
  const last = lines[internal[internal.length - 1]];
  const m = last.match(REMOVE_NOTE);
  if (!m) errors.push(`${where}: the last internal line must end with "Remove ${internal.length > 1 ? "these lines" : "this line"} before sending."`);
  else if (internal.length > 1 && m[1] !== "these lines") errors.push(`${where}: there are ${internal.length} internal lines, so say "Remove these lines before sending."`);
  return errors;
}

const missouriTerms = (text) => TERMS.some((t) => t.re.test(text));

// The "Ledger facts" header field: each id exists, lists the file in its `files`,
// and matches the file through a match string that holds every figure in its
// claim; and every fact that lists the file is named. Shared by templates and
// job aids. Returns { errors, facts }.
export function headerFactErrors({ file, text, header, ledger }) {
  const errors = [];
  const ids = /^none$/i.test((header.get("ledger facts") ?? "").trim()) ? [] : [...(header.get("ledger facts") ?? "").matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  if (header.get("ledger facts") && !/^none$/i.test(header.get("ledger facts").trim()) && !ids.length) errors.push(`${file}: ledger facts must be backticked fact ids or "none"`);
  const facts = [];
  for (const id of ids) {
    const f = ledger.facts.find((x) => x.id === id);
    if (!f) errors.push(`${file}: ledger fact \`${id}\` does not exist in facts/ledger.json`);
    else {
      facts.push(f);
      if (!f.files.includes(file)) errors.push(`${file}: ledger fact \`${id}\` does not list ${file} in its files, so check-facts.mjs can't verify it`);
    }
  }
  const flat = normalise(text);
  for (const f of facts) {
    const need = claimFigures(withDigits(f.claim)).filter((x) => !(f.anchor_skip ?? []).map(String).includes(x));
    const anchored = (f.match ?? [f.value]).some((n) => flat.includes(normalise(n)) && need.every((x) => figures(n).includes(x)));
    if (!anchored) errors.push(`${file}: ledger fact \`${f.id}\` must match this template through a match string that holds ${need.length ? `its figure${need.length > 1 ? "s" : ""} ${need.join(", ")}` : "the text it backs"} (add the template's own sentence to the fact's match list)`);
  }
  for (const f of ledger.facts) {
    if (f.files.includes(file) && !ids.includes(f.id)) errors.push(`${file}: ledger fact \`${f.id}\` lists this file, but its header doesn't name it`);
  }
  return { errors, facts };
}

// Lint one template file. `file` is its repo path (templates/x.md).
export function lintTemplate({ file, text, ledger, categories }) {
  const errors = [];
  const header = parseHeader(text);
  for (const f of HEADER_FIELDS) {
    if (!(header.get(f) ?? "").trim()) errors.push(`${file}: header is missing "${f}"`);
  }
  if (!text.includes(BANNER)) errors.push(`${file}: missing the banner "${BANNER}"`);
  if (!/^#\s+\S/m.test(text)) errors.push(`${file}: missing a # title`);
  if (!/^## Letter\s*$/m.test(text)) errors.push(`${file}: missing the ## Letter section`);

  const category = (header.get("category") ?? "").trim().toLowerCase();
  if (header.has("category") && !CATEGORIES.includes(category)) errors.push(`${file}: category "${category}" must be one of ${CATEGORIES.join(", ")}`);
  const records = (header.get("records category") ?? "").trim();
  if (records && !categories.includes(records)) errors.push(`${file}: records category "${records}" is not a Document Category in references/records-management.md (${categories.join(", ")})`);

  const { errors: factErrors, facts } = headerFactErrors({ file, text, header, ledger });
  errors.push(...factErrors);

  const blocks = letterBlocks(text);
  if (!blocks.length) errors.push(`${file}: no \`\`\`letter block`);
  const ds = category === "discipline" || category === "separation" || DS_FILENAME.test(file);
  if (ds && !text.includes(COUNSEL_LINE)) errors.push(`${file}: a discipline or separation template must carry the counsel-review line "${COUNSEL_LINE}"`);

  const moOnly = (header.get("missouri only") ?? "").trim().toLowerCase();
  if (header.has("missouri only") && !["yes", "no"].includes(moOnly)) errors.push(`${file}: "Missouri only" must be Yes or No`);
  if (missouriTerms(text) && moOnly !== "yes") errors.push(`${file}: cites Missouri law, so its header must say "Missouri only | Yes"`);
  if (moOnly === "yes" && !/^#\s.*\bMissouri\b/m.test(text)) errors.push(`${file}: a Missouri-only template must say Missouri in its title`);

  for (const b of blocks) {
    const where = `${file} (letter at line ${b.line})`;
    if (!b.body.includes(BANNER)) errors.push(`${where}: the letter must carry the banner "${BANNER}"`);
    if (ds && !b.body.includes(COUNSEL_LINE)) errors.push(`${where}: the letter must carry the counsel-review line`);
    errors.push(...removalErrors(where, b.body));
    if (moOnly === "yes" && !/\bMissouri\b/.test(b.body)) errors.push(`${where}: a Missouri-only letter must say Missouri inside the letter`);
    for (const h of checkMoLabels(new Map([[where, b.body]])).hits) errors.push(`${where}:${h.line}: ${h.term} without a Missouri label inside the letter`);
    errors.push(...markerErrors(where, b.body, { letter: true, verify: false }));
  }
  errors.push(...markerErrors(file, text));
  errors.push(...contentErrors(file, text, { facts, ledger }));
  return errors;
}

// Lint the ```letter blocks of one reference file.
export function lintReferenceBlocks({ file, text, ledger }) {
  const errors = [];
  const facts = ledger.facts.filter((f) => f.files.includes(file));
  for (const b of letterBlocks(text)) {
    const where = `${file} (letter at line ${b.line})`;
    if (!b.body.includes(BANNER)) errors.push(`${where}: the letter must carry the banner "${BANNER}"`);
    if (DS_WORDS.test(b.body) && !b.body.includes(COUNSEL_LINE)) errors.push(`${where}: a discipline or separation letter must carry the counsel-review line "${COUNSEL_LINE}"`);
    errors.push(...removalErrors(where, b.body));
    errors.push(...markerErrors(where, b.body, { letter: true }));
    errors.push(...contentErrors(where, b.body, { facts, ledger }));
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Job aids (templates/job-aids/*.md): printable one-page aids for managers,
// supervisors, new hires and HR. They are not letters, so they carry the job-aid
// header (templates/README.md, "Job aids") and a "## Job aid" section instead of
// a ```letter block. The "## Job aid" section is what gets printed, so it must
// stand alone: the "Workday path (verify in your tenant)" line, the "Who to call"
// box, the closing note, its own Missouri labels, and no [VERIFY] or
// [CHECK LOCALLY] marker. Every Workday path, written in `backticks`, must
// appear in SKILL.md or a references/*.md file (compared case-insensitively),
// or the aid says PATH_VARIES instead; an aid never invents a menu path.
export const JOB_AID_DIR = "templates/job-aids/";
const JOB_AID_FIELDS = ["purpose", "who uses it", "workday path", "missouri only", "ledger facts"];
export const PATH_LINE = "Workday path (verify in your tenant)";
export const PATH_VARIES = "path varies by tenant — check with your HRIS admin";
export const AID_NOTE = "Job aid, not policy or legal advice. Your county's policy, MOU and Workday tenant decide.";
const pathKey = (s) => norm(s).toLowerCase();

// True when `docs` holds `path` as a whole path: not a piece of a longer one.
// Each match must start after the start of a line, a table cell (|), a colon, a
// backtick, a parenthesis, bold or a quote, and end before the end of a line, a
// table cell, a backtick, a parenthesis, bold, a quote or punctuation.
const PATH_BEFORE = new Set(["", "|", ":", "`", "(", "*", '"', "'"]);
const PATH_AFTER = new Set(["", "|", "`", ")", "*", '"', "'", ".", ",", ";"]);
export function documentsPath(docs, path) {
  const hay = String(docs).toLowerCase().replace(/[ \t]+/g, " ");
  const key = pathKey(path);
  for (let i = hay.indexOf(key); i >= 0; i = hay.indexOf(key, i + 1)) {
    const before = hay.slice(0, i).replace(/ +$/, "").slice(-1).replace("\n", "");
    const after = hay.slice(i + key.length).replace(/^ +/, "").charAt(0).replace("\n", "");
    if (PATH_BEFORE.has(before) && PATH_AFTER.has(after)) return true;
  }
  return false;
}

// The text of the "## Job aid" section (up to the next "## " heading).
export function jobAidSection(text) {
  const m = text.match(/^## Job aid\s*$/m);
  if (!m) return null;
  const rest = text.slice(m.index + m[0].length);
  const next = rest.search(/^## /m);
  return next >= 0 ? rest.slice(0, next) : rest;
}

// Lint one job aid. `docs` is the text of SKILL.md and references/*.md, where
// every Workday path the aid gives must already be documented.
export function lintJobAid({ file, text, ledger, docs }) {
  const errors = [];
  const header = parseHeader(text);
  for (const f of JOB_AID_FIELDS) {
    if (!(header.get(f) ?? "").trim()) errors.push(`${file}: header is missing "${f}"`);
  }
  if (!text.includes(BANNER)) errors.push(`${file}: missing the banner "${BANNER}"`);
  if (!/^#\s+Job Aid:\s*\S/m.test(text)) errors.push(`${file}: the title must start with "# Job Aid:"`);
  const { errors: factErrors, facts } = headerFactErrors({ file, text, header, ledger });
  errors.push(...factErrors);

  const aid = jobAidSection(text);
  if (aid === null) errors.push(`${file}: missing the ## Job aid section`);
  const body = aid ?? "";
  if (aid !== null) {
    if (!body.includes(`**${PATH_LINE}:**`)) errors.push(`${file}: the job aid must carry the line "**${PATH_LINE}:**"`);
    if (!/\*\*Who to call\*\*/.test(body) || !/\|[^\n]*\[[A-Z][^\]]*\][^\n]*\|/.test(body.slice(body.indexOf("**Who to call**")))) errors.push(`${file}: the job aid must end with a "**Who to call**" box: a table of [PLACEHOLDER] contacts`);
    if (!body.includes(AID_NOTE)) errors.push(`${file}: the job aid must carry the note "${AID_NOTE}"`);
    if (body.split("\n").filter((l) => l.trim()).length > 60) errors.push(`${file}: the job aid is longer than one printed page (60 lines); split it`);
    errors.push(...markerErrors(`${file} (job aid)`, body, { letter: true }));
    for (const h of checkMoLabels(new Map([[`${file} (job aid)`, body]])).hits) errors.push(`${file} (job aid):${h.line}: ${h.term} without a Missouri label inside the job aid`);
  }

  // Workday paths: every `A > B` in backticks is documented as a whole path, or the
  // aid says the path varies. Menu paths in the printed aid go in backticks.
  const pathSpans = [...text.matchAll(/`([^`\n]* > [^`\n]*)`/g)].map((m) => m[1]);
  for (const p of pathSpans) {
    if (!documentsPath(docs, p)) errors.push(`${file}: Workday path \`${p}\` is not in SKILL.md Quick Navigation or a references/ file; use a documented path or "${PATH_VARIES}"`);
  }
  for (const line of body.replace(/`[^`\n]*`/g, "").split("\n")) {
    const bare = line.match(/[\w\]][^>|`\n]* > [^>|`\n]* > [^>|`\n]*\w/);
    if (bare) errors.push(`${file}: the menu path "${bare[0].trim()}" in the job aid must be in \`backticks\` so it can be checked`);
  }
  const pathField = header.get("workday path") ?? "";
  if (pathField && !/`[^`]* > [^`]*`/.test(pathField) && !pathField.includes(PATH_VARIES)) errors.push(`${file}: the "Workday path" header gives a documented path in \`backticks\` or says "${PATH_VARIES}"`);
  for (const line of body.split("\n").filter((l) => l.includes(`**${PATH_LINE}:**`))) {
    if (!/`[^`]* > [^`]*`/.test(line) && !line.includes(PATH_VARIES)) errors.push(`${file}: the "${PATH_LINE}" line gives a documented path in \`backticks\` or says "${PATH_VARIES}"`);
  }

  const moOnly = (header.get("missouri only") ?? "").trim().toLowerCase();
  if (header.has("missouri only") && !["yes", "no"].includes(moOnly)) errors.push(`${file}: "Missouri only" must be Yes or No`);
  if (missouriTerms(text) && moOnly !== "yes") errors.push(`${file}: cites Missouri law, so its header must say "Missouri only | Yes"`);
  if (moOnly === "yes" && !/^#\s.*\bMissouri\b/m.test(text)) errors.push(`${file}: a Missouri-only job aid must say Missouri in its title`);
  if (moOnly === "yes" && aid !== null && !/\bMissouri\b/.test(body)) errors.push(`${file}: a Missouri-only job aid must say Missouri inside the job aid`);

  errors.push(...markerErrors(file, text, { verify: true }));
  errors.push(...contentErrors(file, text, { facts, ledger }));
  return errors;
}

// ---------------------------------------------------------------------------
// Fixtures: the lint must catch each problem it claims to catch.

const FILE = "templates/example-letter.md";
const fixtureLedger = (files = [FILE]) => ({
  facts: [
    { id: "fixture-15-days", claim: "Return the form within 15 calendar days (29 CFR 825.305(b)).", value: "within 15 calendar days", match: ["within 15 calendar days", "29 CFR 825.305(b)"], files },
    { id: "fixture-phone", claim: "A verified hotline.", value: "1-800-799-7233", files: ["SKILL.md"] },
    { id: "fixture-mo", claim: "Missouri response rule, RSMo 610.023.3.", value: "RSMo 610.023.3", match: ["RSMo 610.023.3"], files: ["templates/missouri-letter.md"] },
  ],
});
const CATS = ["General HR", "Confidential — Medical", "Disciplinary"];
const TOP = `${BANNER}. Remove this line before sending.`;
const DS_TOP = `${BANNER}.\n${COUNSEL_LINE} Remove these lines before sending.`;
const good = ({ category = "routine", mo = "No", facts = "`fixture-15-days`", body = "", notes = "", title = "Example Letter", top = TOP } = {}) => `# ${title}

> **${BANNER}.** Check it first.

| Field | Value |
|---|---|
| Purpose | Ask for a form. |
| When to use | When a form is needed. |
| Who signs | HR Partner |
| Category | ${category} |
| Missouri only | ${mo} |
| Records category | General HR |
| Ledger facts | ${facts} |

## Letter

\`\`\`letter
${top}

[DATE]

Dear [EMPLOYEE NAME]:

Please return the form within 15 calendar days. Contact [CONTACT ROLE] at [EMAIL] or [PHONE].
${body}
Sincerely,

[SIGNER ROLE]
\`\`\`

## Notes for HR

- The rule is 29 CFR 825.305(b).
- [ ] Filed in Workday
${notes}`;
const lint = (text, opts = {}) => lintTemplate({ file: opts.file ?? FILE, text, ledger: opts.ledger ?? fixtureLedger(), categories: CATS });
const expectError = (text, re, opts) => {
  const errs = lint(text, opts);
  assert.ok(errs.some((e) => re.test(e)), `expected an error matching ${re}, got:\n${errs.join("\n") || "(none)"}`);
};

test("fixture: a well-formed template is clean", () => {
  assert.deepEqual(lint(good()), []);
});

test("fixture: missing banner, header field, letter block or records category fail", () => {
  expectError(good().replaceAll(BANNER, "Draft"), /missing the banner/);
  expectError(good().replace("| Who signs | HR Partner |\n", ""), /missing "who signs"/);
  expectError(good().replace("```letter", "```text"), /no ```letter block/);
  expectError(good().replace("| Records category | General HR |", "| Records category | Misc |"), /not a Document Category/);
  expectError(good({ category: "urgent" }), /category "urgent" must be one of/);
});

test("fixture: placeholders must be [UPPER CASE BRACKETS]", () => {
  expectError(good({ body: "Your start date is {start_date}." }), /not \{start_date\}/);
  expectError(good({ body: "Your start date is <start date>." }), /not <start date>/);
  expectError(good({ body: "Your ID is XXX." }), /not XXX/);
  expectError(good({ body: "Signed: ____________" }), /underscores/);
  expectError(good({ body: "Your start date is [start date]." }), /\[start date\] must be UPPER CASE/);
  assert.deepEqual(lint(good({ body: 'Status: [BARGAINING UNIT, OR "Not represented"]' })), [], "quoted default text inside a placeholder is allowed");
});

test("fixture: no realistic names, SSNs, emails or unverified phone numbers", () => {
  expectError(good().replace("Dear [EMPLOYEE NAME]", "Dear Pat"), /"Dear Pat" looks like a real name/);
  expectError(good({ body: "Copy to Ms. Alvarez." }), /looks like a real name/);
  expectError(good({ body: "Employee: Jane Doe" }), /"Jane" looks like a real name/);
  expectError(good({ body: "SSN: 123-45-6789" }), /SSN-shaped number 123-45-6789/);
  assert.ok(!lint(good({ body: "SSN: 000-00-0000" })).some((e) => /SSN/.test(e)), "000-00-0000 is the allowed placeholder");
  expectError(good({ body: "Email hr@example.gov with questions." }), /email address hr@example.gov/);
  expectError(good({ body: "Call 314-555-0100." }), /phone number 314-555-0100 is not a fact value/);
  expectError(good({ body: "Call (314) 555-0100." }), /phone number \(314\) 555-0100 is not a fact value/);
  assert.ok(!lint(good({ body: "Call 1-800-799-7233." })).some((e) => /phone/.test(e)), "a ledger phone number is allowed");
});

test("fixture: Missouri law needs a Missouri label and a Missouri-only header", () => {
  const file = "templates/missouri-letter.md";
  const opts = { file, ledger: fixtureLedger([FILE, file]) };
  const facts = "`fixture-15-days`, `fixture-mo`";
  // Unlabelled RSMo citation, and the header says No.
  const bad = good({ facts, notes: "- Respond under RSMo 610.023.3." });
  expectError(bad, /RSMo without a Missouri label/, opts);
  expectError(bad, /must say "Missouri only \| Yes"/, opts);
  expectError(good({ facts, mo: "Yes" }), /must say Missouri in its title/, opts);
  // Labelled by the title only: the letter itself still needs the label, because it is copied out alone.
  const titled = good({ facts, mo: "Yes", title: "Missouri Example (Missouri only)", body: "We will respond under RSMo 610.023.3." });
  expectError(titled, /without a Missouri label inside the letter/, opts);
  expectError(titled, /Missouri-only letter must say Missouri inside the letter/, opts);
  const fixed = titled.replace("We will respond under RSMo 610.023.3.", "Missouri only: we will respond under RSMo 610.023.3.");
  assert.deepEqual(lint(fixed, opts), []);
});

test("fixture: discipline and separation templates carry the counsel-review line", () => {
  expectError(good({ category: "separation" }), /must carry the counsel-review line/);
  expectError(good(), /must carry the counsel-review line/, { file: "templates/written-warning-discipline.md", ledger: fixtureLedger(["templates/written-warning-discipline.md"]) });
  const withLine = good({ category: "separation", top: DS_TOP });
  assert.deepEqual(lint(withLine), []);
  expectError(good({ category: "separation", notes: COUNSEL_LINE }), /the letter must carry the counsel-review line/);
});

test("fixture: internal lines come first and are covered by a removal note", () => {
  // The counsel-review line further down the letter would be sent as written.
  expectError(good({ category: "separation", body: COUNSEL_LINE }), /must be the first lines of the letter, together/);
  // Two internal lines, but the note only covers one.
  expectError(good({ category: "separation", top: `${BANNER}. Remove this line before sending.\n${COUNSEL_LINE}` }), /must end with "Remove these lines before sending\."/);
  expectError(good({ category: "separation", top: `${BANNER}.\n${COUNSEL_LINE} Remove this line before sending.` }), /say "Remove these lines before sending\."/);
  expectError(good({ top: `${BANNER}.` }), /must end with "Remove this line before sending\."/);
});

test("fixture: figures and citations must come from the header's ledger facts", () => {
  expectError(good({ body: "Your appeal is due in 30 days." }), /states the figure 30/);
  expectError(good({ body: "Pay is $1,500." }), /states the figure 1500/);
  expectError(good({ facts: "none" }), /states the figure 15/);
  expectError(good({ body: "See 29 CFR 1630.14(b)." }), /cites 29 CFR 1630.14\(b\)/);
  expectError(good({ body: "See RSMo 290.110." }), /cites RSMo 290.110/);
  // Other citation forms are checked too.
  expectError(good({ body: "See 29 C.F.R. 1630.14(b)." }), /cites 29 C\.F\.R\. 1630\.14\(b\), which is in none of its ledger facts/);
  expectError(good({ body: "We respond under § 610.023." }), /cites § 610\.023, which is in none of its ledger facts/);
  expectError(good({ body: "We respond under Section 610.023." }), /cites Section 610\.023, which is in none of its ledger facts/);
  expectError(good({ body: "See 42 U.S.C. § 12112." }), /cites 42 U\.S\.C\. § 12112, which is in none of its ledger facts/);
  assert.deepEqual(lint(good({ body: "See 29 C.F.R. § 825.305(b)." })), [], "another spelling of a ledger citation is allowed");
  // Spelled-out numbers count as figures.
  expectError(good({ body: "Reply by the end of the tenth business day." }), /states the figure 10/);
  expectError(good({ body: "Reply within ten days." }), /states the figure 10/);
  assert.deepEqual(lint(good({ body: "On your first day, bring the form." })), [], "an ordinal that is not a deadline is not a figure");
});

test("fixture: each header fact must anchor its figures in the template, not just a citation", () => {
  // The figure line is gone, but the bare citation in the notes would still satisfy check-facts.mjs.
  const noFigure = good().replace("Please return the form within 15 calendar days.", "Please return the form on time.");
  expectError(noFigure, /`fixture-15-days` must match this template through a match string that holds its figure 15/);
  // A deadline stated as an ordinal: changing "third" to "tenth" must fail.
  const file = "templates/missouri-letter.md";
  const ledger = fixtureLedger([FILE, file]);
  ledger.facts[2] = { ...ledger.facts[2], claim: "Under RSMo 610.023.3 respond by the end of the third business day.", match: ["RSMo 610.023.3", "no later than the end of the third business day"] };
  const opts = { file, ledger };
  const mo = (when) => good({ facts: "`fixture-15-days`, `fixture-mo`", mo: "Yes", title: "Missouri Example", body: `Missouri only: we respond no later than the end of the ${when} business day (Missouri, RSMo 610.023.3).` });
  assert.deepEqual(lint(mo("third"), opts), []);
  expectError(mo("tenth"), /states the figure 10/, opts);
  expectError(mo("tenth"), /`fixture-mo` must match this template through a match string that holds its figure 3/, opts);
});

test("fixture: header fact ids must exist and list the template, both ways", () => {
  expectError(good({ facts: "`fixture-15-days`, `no-such-fact`" }), /`no-such-fact` does not exist/);
  expectError(good(), /does not list templates\/example-letter.md/, { ledger: fixtureLedger(["references/leave-absence.md"]) });
  const ledger = fixtureLedger();
  ledger.facts[1].files.push(FILE);
  expectError(good(), /`fixture-phone` lists this file, but its header doesn't name it/, { ledger });
  expectError(good({ facts: "fixture-15-days" }), /backticked fact ids/);
});

test("fixture: no [VERIFY] in a template, no [CHECK LOCALLY] inside a letter", () => {
  expectError(good({ body: "Your plan [VERIFY: rule — agency] applies." }), /unconfirmed \[VERIFY\] marker/);
  assert.equal(lint(good({ body: "Your plan [VERIFY: rule — agency] applies." })).filter((e) => /unconfirmed \[VERIFY\] marker/.test(e)).length, 1, "a [VERIFY] inside a letter is reported once");
  expectError(good({ notes: "- Rule still open [VERIFY: rule — agency]" }), /unconfirmed \[VERIFY\] marker/);
  expectError(good({ body: "Your plan [CHECK LOCALLY] applies." }), /\[CHECK LOCALLY\] marker inside a letter/);
  assert.ok(!lint(good({ notes: "- Run-out period: [CHECK LOCALLY] in the plan document" })).some((e) => /CHECK LOCALLY/.test(e)), "[CHECK LOCALLY] in the HR notes is allowed");
  const ref = (body) => `# Ref\n\n\`\`\`letter\n${BANNER}. Remove this line before sending.\n\n${body}\n\`\`\`\n`;
  const errs = (body) => lintReferenceBlocks({ file: "references/x.md", text: ref(body), ledger: fixtureLedger() });
  assert.ok(errs("Dear [RECIPIENT NAME]: [VERIFY]").some((e) => /unconfirmed \[VERIFY\] marker/.test(e)));
  assert.ok(errs("Dear [RECIPIENT NAME]: [CHECK LOCALLY]").some((e) => /\[CHECK LOCALLY\] marker inside a letter/.test(e)));
});

test("fixture: letter blocks in references are linted too", () => {
  const ledger = fixtureLedger();
  const ref = (body) => `# Ref\n\nText with [lowercase placeholders] outside a letter is fine.\n\n\`\`\`letter\n${body}\n\`\`\`\n\n\`\`\`\nNot a letter: {curly} is fine here.\n\`\`\`\n`;
  const okBody = `${BANNER}. Remove this line before sending.\n\nDear [RECIPIENT NAME]:\n\n[DETAILS]`;
  assert.deepEqual(lintReferenceBlocks({ file: "references/x.md", text: ref(okBody), ledger }), []);
  const errs = (body) => lintReferenceBlocks({ file: "references/x.md", text: ref(body), ledger });
  assert.ok(errs("Dear [RECIPIENT NAME]:").some((e) => /must carry the banner/.test(e)));
  assert.ok(errs(`${BANNER}.\n\nDear [RECIPIENT NAME]:`).some((e) => /Remove this line before sending/.test(e)));
  assert.ok(errs(`${okBody}\n{name}`).some((e) => /not \{name\}/.test(e)));
  assert.ok(errs(`${okBody}\nThis suspension starts [DATE].`).some((e) => /counsel-review line/.test(e)));
  assert.ok(errs(`${okBody}\nWithin 10 business days.`).some((e) => /states the figure 10/.test(e)));
  assert.ok(errs(`${okBody}\nUnder the Sunshine Law.`).some((e) => /without a Missouri label/.test(e)));
  assert.equal(letterBlocks(ref(okBody)).length, 1, "only ```letter fences count");
});

// Job-aid fixtures.
const AID_FILE = "templates/job-aids/example-aid.md";
const AID_DOCS = "| Approve time off (manager) | Team > My Team > [employee] > Time Off |";
const aid = ({ mo = "No", facts = "none", body = "", title = "Job Aid: Approve Time Off", path = "`Team > My Team > [EMPLOYEE] > Time Off`", notes = "" } = {}) => `# ${title}

> **${BANNER}.** Check the path in your tenant before printing.

| Field | Value |
|---|---|
| Purpose | Approve a time-off request. |
| Who uses it | Managers |
| Workday path | ${path} |
| Missouri only | ${mo} |
| Ledger facts | ${facts} |

## Job aid

**${PATH_LINE}:** ${path}

1. Open the request.
2. Approve or send back.
${body}

**Who to call**

| For | Who | Phone or email |
|---|---|---|
| Questions | [HR CONTACT ROLE] | [PHONE OR EMAIL] |

${AID_NOTE} Reviewed by [HR ROLE] on [DATE].

## Notes for HR

- Check the path and the approval chain in the tenant.
${notes}`;
const lintAid = (text, opts = {}) => lintJobAid({ file: opts.file ?? AID_FILE, text, ledger: opts.ledger ?? fixtureLedger(), docs: opts.docs ?? AID_DOCS });
const expectAidError = (text, re, opts) => {
  const errs = lintAid(text, opts);
  assert.ok(errs.some((e) => re.test(e)), `expected an error matching ${re}, got:\n${errs.join("\n") || "(none)"}`);
};

test("fixture: a well-formed job aid is clean", () => {
  assert.deepEqual(lintAid(aid()), []);
  assert.deepEqual(lintAid(aid({ path: PATH_VARIES })), [], "an undocumented path may say it varies by tenant");
});

test("fixture: a job aid needs its header, path line, who-to-call box and note", () => {
  expectAidError(aid().replace("| Who uses it | Managers |\n", ""), /missing "who uses it"/);
  expectAidError(aid().replaceAll(BANNER, "Draft"), /missing the banner/);
  expectAidError(aid({ title: "Approve Time Off" }), /must start with "# Job Aid:"/);
  expectAidError(aid().replace("## Job aid", "## Steps"), /missing the ## Job aid section/);
  expectAidError(aid().replace(`**${PATH_LINE}:**`, "**Path:**"), /must carry the line/);
  expectAidError(aid().replace("**Who to call**", "**Contacts**"), /"\*\*Who to call\*\*" box/);
  expectAidError(aid().replace(AID_NOTE, ""), /must carry the note/);
  expectAidError(aid({ body: Array.from({ length: 60 }, (_, i) => `- Step ${i}`).join("\n") }), /longer than one printed page/);
});

test("fixture: a job aid never invents a Workday path", () => {
  expectAidError(aid({ path: "`Team > Approvals > Time Off`" }), /Workday path `Team > Approvals > Time Off` is not in SKILL.md/);
  expectAidError(aid({ path: "Team approvals page" }), /gives a documented path in `backticks` or says/);
  expectAidError(aid({ path: "`Team > My Team`" }), /Workday path `Team > My Team` is not in SKILL.md/, "a truncated path is not a documented path");
  expectAidError(aid({ path: "`My Team > [EMPLOYEE] > Time Off`" }), /is not in SKILL.md/, "nor is the tail of one");
  expectAidError(aid({ body: "3. Or go to Team > My Team > Time Off." }), /menu path ".*Team > My Team > Time Off" in the job aid must be in `backticks`/);
  assert.ok(documentsPath("Path: `Me > Time > Enter Time`.", "Me > Time > Enter Time"));
  assert.ok(documentsPath("| Enter time | Me > Time > Enter Time |", "me > time > enter time"));
});

test("fixture: a job aid has no markers, and labels Missouri law", () => {
  expectAidError(aid({ body: "3. Ask HR. [CHECK LOCALLY: who approves]" }), /\[CHECK LOCALLY\] marker inside a letter/);
  expectAidError(aid({ body: "3. Confirm the rule. [VERIFY: the deadline]" }), /\[VERIFY\] marker/);
  expectAidError(aid({ body: "3. Follow RSMo 287.380." }), /RSMo without a Missouri label inside the job aid/);
  expectAidError(aid({ body: "3. Missouri only: follow RSMo 610.023.3." }), /must say "Missouri only \| Yes"/);
  expectAidError(aid({ mo: "Yes" }), /must say Missouri in its title/);
  expectAidError(aid({ body: "3. Approve within 10 business days." }), /states the figure 10/);
  expectAidError(aid({ body: "3. Copy Ms. Alvarez." }), /looks like a real name/);
});

// ---------------------------------------------------------------------------
// The real files.

const ledger = JSON.parse(read("facts/ledger.json"));
const categories = recordsCategories(read("references/records-management.md"));
const templateFiles = existsSync(new URL("templates/", root))
  ? readdirSync(new URL("templates/", root)).filter((f) => f.endsWith(".md") && f !== "README.md").sort()
  : [];

test("records-management.md lists the document categories templates use", () => {
  for (const c of ["General HR", "Confidential — Medical", "Disciplinary", "Recruiting"]) assert.ok(categories.includes(c), `missing category ${c}`);
});

// Non-Markdown data templates and the test that lints each one.
export const DATA_TEMPLATES = { "kpi-dictionary.csv": "scripts/test/kpi-dictionary.test.mjs" };

test("every file in templates/ is the README, a .md template or a data template with its own lint", () => {
  const files = readdirSync(new URL("templates/", root), { withFileTypes: true }).filter((d) => d.isFile() && !d.name.startsWith(".")).map((d) => d.name);
  const readme = read("templates/README.md");
  for (const f of files.filter((n) => !n.endsWith(".md"))) {
    assert.ok(Object.hasOwn(DATA_TEMPLATES, f), `templates/${f} is not Markdown and has no lint; add it to DATA_TEMPLATES with the test that checks it`);
  }
  for (const [f, lint] of Object.entries(DATA_TEMPLATES)) {
    assert.ok(files.includes(f), `DATA_TEMPLATES lists templates/${f}, which does not exist`);
    assert.ok(existsSync(new URL(lint, root)), `templates/${f} names ${lint}, which does not exist`);
    assert.ok(read(lint).includes(`templates/${f}`), `${lint} must lint templates/${f}`);
    assert.ok(readme.includes(`templates/${f}`), `templates/README.md does not list templates/${f}`);
  }
});

test("templates/ has a README and at least four templates, each listed in the README", () => {
  const readme = read("templates/README.md");
  assert.ok(readme.includes(BANNER), "templates/README.md must show the banner");
  assert.ok(readme.includes(COUNSEL_LINE), "templates/README.md must define the counsel-review line");
  assert.ok(templateFiles.length >= 4, `expected at least 4 templates, found ${templateFiles.length}`);
  for (const f of templateFiles) assert.ok(readme.includes(`templates/${f}`), `templates/README.md does not list templates/${f}`);
});

for (const f of templateFiles) {
  test(`template ${f} passes the lint`, () => {
    const errs = lintTemplate({ file: `templates/${f}`, text: read(`templates/${f}`), ledger, categories });
    assert.deepEqual(errs, []);
  });
}

test("letter blocks in references/ pass the lint (and at least one exists)", () => {
  const refs = readdirSync(new URL("references/", root)).filter((f) => f.endsWith(".md")).sort();
  let blocks = 0;
  const errs = [];
  for (const f of refs) {
    const text = read(`references/${f}`);
    blocks += letterBlocks(text).length;
    errs.push(...lintReferenceBlocks({ file: `references/${f}`, text, ledger }));
  }
  assert.ok(blocks >= 1, "expected the letter skeleton in references/response-templates.md to be a ```letter block");
  assert.deepEqual(errs, []);
});

// Job aids: every .md under templates/ is the README, a top-level template or a
// job aid in templates/job-aids/, so a new subfolder cannot skip the lint.
const jobAidFiles = existsSync(new URL(JOB_AID_DIR, root))
  ? readdirSync(new URL(JOB_AID_DIR, root)).filter((f) => f.endsWith(".md")).sort()
  : [];
const docs = [read("SKILL.md"), ...readdirSync(new URL("references/", root)).filter((f) => f.endsWith(".md")).map((f) => read(`references/${f}`))].join("\n");

test("templates/ holds no subfolder other than job-aids/, and job-aids/ holds only job aids", () => {
  const dirs = readdirSync(new URL("templates/", root), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  assert.deepEqual(dirs.filter((d) => d !== "job-aids"), [], "a new templates/ subfolder needs its own lint here before it is added");
  const other = readdirSync(new URL(JOB_AID_DIR, root), { withFileTypes: true }).filter((d) => !d.isFile() || !d.name.endsWith(".md"));
  assert.deepEqual(other.map((d) => d.name), [], "templates/job-aids/ holds only .md job aids");
});

test("templates/README.md documents the job-aid header and lists every job aid", () => {
  const readme = read("templates/README.md");
  for (const s of [PATH_LINE, PATH_VARIES, AID_NOTE, "## Job aid", "Who uses it"]) assert.ok(readme.includes(s), `templates/README.md must describe "${s}"`);
  assert.ok(jobAidFiles.length >= 6, `expected at least 6 job aids, found ${jobAidFiles.length}`);
  for (const f of jobAidFiles) assert.ok(readme.includes(`${JOB_AID_DIR}${f}`), `templates/README.md does not list ${JOB_AID_DIR}${f}`);
});

for (const f of jobAidFiles) {
  test(`job aid ${f} passes the lint`, () => {
    assert.deepEqual(lintJobAid({ file: `${JOB_AID_DIR}${f}`, text: read(`${JOB_AID_DIR}${f}`), ledger, docs }), []);
  });
}
