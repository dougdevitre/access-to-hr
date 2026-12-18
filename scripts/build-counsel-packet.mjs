#!/usr/bin/env node
// build-counsel-packet.mjs — the counsel review packet.
//
// The skill is educational, not legal advice, and it says so where it is not
// sure: a `[VERIFY: ...]` marker is a figure or rule not yet confirmed against
// a primary source, a `[CHECK LOCALLY: ...]` marker is something the county's
// own documents decide (policy, MOU, plan document, Workday tenant), and some
// sentences say outright that a rule is unsettled or is the county
// counselor's call. This script collects all of them into one packet a county
// counselor (or HR, for the county-policy items) can work through and sign
// off:
//   - counsel-review/items.csv   one row per item (RFC 4180, CRLF line ends);
//                                reviewers fill in decision, decided_by,
//                                decided_on and notes
//   - counsel-review/README.md   the review memo: counts, review order, how to
//                                record a decision, and the items grouped by
//                                type, jurisdiction and topic
//   - counsel-review/SIGNOFF.md  the sign-off table; written once if missing
//                                and never overwritten (it is hand-edited)
//   - counsel-review/archive.csv rows a reviewer filled in whose marker has
//                                since gone from the skill (resolved or
//                                reworded); appended to, never trimmed, so a
//                                decision is not lost on regeneration
//
// What it scans: SKILL.md, references/**/*.md, states/**/*.md and
// templates/**/*.md, except references/fact-index.md (generated from the
// ledger). Two kinds of item:
//   1. Markers: `[VERIFY: text]` and `[CHECK LOCALLY: text]`. The text runs to
//      the matching closing bracket, counting nested brackets and Markdown
//      links, and may wrap onto the following lines of the same paragraph (at
//      most MAX_MARKER_LINES lines). Several markers on one line are separate
//      items. Not items: a marker whose text is "..." (the skill describing
//      its own syntax; see SYNTAX_EXAMPLES), a fragment such as "`[VERIFY` anywhere" with no colon
//      or closing bracket, and a bare `[VERIFY]` / `[CHECK LOCALLY]` in running
//      text (a status label or a pointer to another marker). A bare marker on
//      a heading line is an item: it marks the whole section.
//   2. Open legal questions: a sentence (outside code fences and outside any
//      marker) that matches one of OPEN_QUESTION_PHRASES, a short,
//      conservative list tuned against the actual text for precision rather
//      than recall. A sentence that matches several phrases is one item; the
//      README reports how many sentences each phrase matched.
//
// Each item gets: id (a type letter, Q / V / L, then "-" and the first 10 hex
// digits of sha256 of type, file and text, e.g. "V-3fa09c1b2d"; the letter
// keeps a spreadsheet from reading an all-digit or "12e34..." id as a number
// and mangling it; a repeat of the same text in the same file gets "-2",
// "-3", ... in file order, so ids survive line moves), type (OPEN QUESTION | VERIFY |
// CHECK LOCALLY), jurisdiction (inferJurisdiction), topic (file topic and
// section), file, line (first line of the item), section (nearest preceding
// heading), text (whitespace collapsed, at most MAX_TEXT chars) and
// suggested_owner.
//
// Determinism: output depends only on the scanned files, the date and the
// reviewer columns already in items.csv. Items are sorted in review order
// (REVIEW_ORDER), then file, line and id. The only date is the one on the
// "Generated" line: --date YYYY-MM-DD, else the HEAD commit date
// (git log -1 --format=%cs HEAD), else today (UTC). --check reuses the date
// already in README.md when --date is not given, so committing the packet on
// a later day does not make it stale.
//
// Regeneration keeps reviewer work: decision, decided_by, decided_on and notes
// are copied from the existing items.csv by id. If the existing items.csv
// cannot be read that way (no id column or a reviewer column missing, for
// example after a spreadsheet saved it with ";" separators), the script stops
// with exit 1 instead of overwriting it. Without --date, a rerun that changes
// nothing but the date keeps the date already in README.md.
//
// Usage:
//   node scripts/build-counsel-packet.mjs                    # (re)write counsel-review/
//   node scripts/build-counsel-packet.mjs --check            # exit 1 if README.md or items.csv is stale
//   node scripts/build-counsel-packet.mjs --date 2026-12-17  # fix the date on the Generated line
//   node scripts/build-counsel-packet.mjs --out-dir <dir>    # write elsewhere (tests)
//   node scripts/build-counsel-packet.mjs --root <dir>       # scan another tree (tests)
// Exit codes: 0 ok; 1 --check found the packet missing or stale, or the
// existing items.csv is unreadable (see above); 2 usage error (including a
// --root with no SKILL.md).
//
// counsel-review/ is not part of the skill: scripts/build-skill-zip.sh only
// packages SKILL.md, references/, states/, templates/, schemas/ and the
// license files, and the fact and label checkers only scan those folders.
//
// No dependencies. The pure functions (extractMarkers, extractOpenQuestions,
// inferJurisdiction, makeIds, toCsv, parseCsv, buildPacket, ...) are exported
// and tested in scripts/test/build-counsel-packet.test.mjs; main() does the IO.

import { readFile, writeFile, readdir, mkdir, access } from "node:fs/promises";
import { resolve, join, relative } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";

export const OUT_DIR = "counsel-review";
export const SCAN_DIRS = ["references", "states", "templates"];
export const SKIP_FILES = new Set(["references/fact-index.md"]);
export const MAX_MARKER_LINES = 8;
export const MAX_TEXT = 400;

export const TYPES = { VERIFY: "VERIFY", CHECK: "CHECK LOCALLY", OPEN: "OPEN QUESTION" };

export const OWNERS = {
  [TYPES.VERIFY]: "Counsel or HR (source check)",
  [TYPES.CHECK]: "County HR / policy owner",
  [TYPES.OPEN]: "County counselor",
};

export const CSV_COLUMNS = ["id", "type", "jurisdiction", "topic", "file", "line", "section", "text", "suggested_owner", "decision", "decided_by", "decided_on", "notes"];
export const REVIEWER_COLUMNS = ["decision", "decided_by", "decided_on", "notes"];

// Open legal questions. Each phrase is matched case-insensitively against one
// sentence with markers removed. Kept short and specific on purpose: generic
// "ask the county counselor" sentences (the skill says that about many
// things) are routing advice, not open questions, so they are not listed.
// Tuned against the skill text; see the phrase-hit table in the README.
export const OPEN_QUESTION_PHRASES = [
  { id: "not-settled", label: "is not settled / isn't settled / not (yet) settled", re: /\b(?:is not|isn['’]t|not yet|not) settled\b/i },
  { id: "unsettled", label: "unsettled", re: /\bunsettled\b/i },
  { id: "unclear", label: "unclear whether / the text (statute, law) is unclear", re: /\bunclear whether\b|\b(?:text|statute|law|rule|wording) (?:is|remains) unclear\b/i },
  { id: "does-not-say", label: "does not say (expressly) whether / does not expressly address", re: /\b(?:does not|doesn['’]t|do not|don['’]t) (?:say|state|address)(?: expressly| explicitly)? whether\b|\b(?:does not|doesn['’]t) (?:expressly|explicitly) (?:say|address|state)\b/i },
  { id: "open-question", label: "open (legal) question", re: /\bopen (?:legal )?question\b/i },
  { id: "counselor-decides", label: "(county) counselor decides / counsel decides", re: /\b(?:county )?counsel(?:or)? decides\b/i },
  { id: "counselor-call", label: "the county counselor's call / position / view", re: /\bcounty counselor['’]s (?:call|position|view|decision)\b/i },
  { id: "ask-whether", label: "ask (or confirm with) the county counselor whether", re: /\b(?:ask|confirm with|check with) the county counselor whether\b/i },
  { id: "question-for-counselor", label: "a question (questions) for the county counselor / county counsel", re: /\b(?:legal )?questions? for (?:the )?county counsel(?:or)?\b/i },
];

// Sentences that match a phrase but are procedure, not an open legal
// question (found while tuning): asking counsel whether to start a
// litigation hold is a routine step.
export const OPEN_QUESTION_EXCLUDE = [/\blitigation hold\b/i];

// Review order: Missouri open questions first, then Missouri VERIFY, then
// federal, then Kansas and unclear, then the county-policy CHECK LOCALLY items.
export const REVIEW_ORDER = [
  ["MO", TYPES.OPEN],
  ["MO", TYPES.VERIFY],
  ["US", TYPES.OPEN],
  ["US", TYPES.VERIFY],
  ["KS", TYPES.OPEN],
  ["KS", TYPES.VERIFY],
  ["unclear", TYPES.OPEN],
  ["unclear", TYPES.VERIFY],
  ["county", TYPES.CHECK],
];
const TYPE_ORDER = [TYPES.OPEN, TYPES.VERIFY, TYPES.CHECK];
const JUR_ORDER = ["MO", "US", "KS", "county", "unclear"];
export const JUR_NAMES = { MO: "Missouri (MO)", US: "Federal (US)", KS: "Kansas (KS)", county: "County policy", unclear: "Jurisdiction unclear" };

const MO_RE = /\bMissouri\b|\bRSMo\b|\b\d+\s*CSR\b|\bCSR\s+\d|\bMo\. Rev\. Stat|\bLAGERS\b|\bMCHR\b|\bMHRA\b|\bSunshine Law\b|\bMO\b|\bmo\.gov\b|molagers\.org/;
const KS_RE = /\bKansas\b|\bK\.S\.A\.|\bK\.A\.R\.|\bKPERS\b|\bKORA\b|\bKAAD\b/;
const US_RE = /\bC\.F\.R\.|\bCFR\b|\bU\.S\.C\.|\b[Ff]ederal\b|\bFMLA\b|\bFLSA\b|\bADA\b|\bCOBRA\b|\bUSCIS\b|\bI-9\b|\bE-Verify\b|\bIRS\b|\bEEOC\b|\bOSHA\b|\bERISA\b|\bHIPAA\b|\bPSOB\b|\bDHS\b|\bFEMA\b|fema\.gov|\bDOL\b|uscis\.gov|e-verify\.gov|\.gov\/(?:irs|dol)/;

// Readable names for the files that carry items; others are humanised.
export const FILE_TOPICS = {
  "SKILL.md": "Skill rules",
  "states/missouri.md": "Missouri (MO) state file",
  "states/kansas.md": "Kansas (KS) state file",
  "states/README.md": "State files",
  "references/leave-absence.md": "Leave",
  "references/leave-triage.md": "Leave triage",
  "references/benefits.md": "Benefits",
  "references/compensation.md": "Compensation",
  "references/compliance.md": "Compliance",
  "references/i9-everify.md": "I-9 and E-Verify",
  "references/lagers-reporting-retirement.md": "LAGERS and retirement",
  "references/open-records-requests.md": "Open records",
  "references/workers-compensation.md": "Workers' compensation",
  "references/public-safety-hr.md": "Public safety HR",
  "references/death-in-service.md": "Death in service",
  "references/mandated-reporters.md": "Mandated reporters",
  "references/offboarding-separation.md": "Offboarding and separation",
  "references/time-tracking-payroll.md": "Time and payroll",
  "references/labor-relations.md": "Labor relations",
  "references/employee-relations.md": "Employee relations",
  "references/records-management.md": "Records management",
  "references/privacy-and-redaction.md": "Privacy and redaction",
  "references/hr-budget-finance.md": "HR budget and finance",
  "references/hr-director-playbook.md": "HR director playbook",
  "references/system-administration.md": "Workday system administration",
  "references/dei-pay-equity.md": "Pay equity",
};

const byCodePoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

export function humanise(file) {
  const base = file.split("/").pop().replace(/\.md$/, "").replace(/[-_]+/g, " ").trim();
  return base.charAt(0).toUpperCase() + base.slice(1);
}

export function fileTopic(file) {
  return FILE_TOPICS[file] ?? humanise(file);
}

// Collapse whitespace and cut to `max` chars on a word boundary.
export function clean(s, max = MAX_TEXT) {
  let t = String(s ?? "").replace(/[\s\u00a0]+/g, " ").trim();
  if (t.length > max) {
    const cut = t.slice(0, max - 1);
    const sp = cut.lastIndexOf(" ");
    t = (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:]+$/, "") + "…";
  }
  return t;
}

// Heading text without the #s, emphasis, code ticks or link targets.
export function headingText(line) {
  return clean(
    line
      .replace(/^\s{0,3}#{1,6}\s+/, "")
      .replace(/\s+#+\s*$/, "")
      .replace(/`?\[(?:VERIFY|CHECK LOCALLY)\]`?/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[`*_]/g, ""),
    200,
  );
}

// Per-line context: heading for each line, whether it is in a code fence or
// the YAML frontmatter, and whether it is a heading.
export function lineInfo(lines) {
  const info = [];
  let section = "(top of file)";
  let fence = null;
  let front = lines[0] === "---";
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (front) {
      info.push({ section, fence: false, front: true, heading: false });
      if (i > 0 && line === "---") front = false;
      continue;
    }
    const f = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (f) {
      if (!fence) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
      info.push({ section, fence: true, front: false, heading: false });
      continue;
    }
    if (!fence && /^\s{0,3}#{1,6}\s/.test(line)) {
      section = headingText(line);
      info.push({ section, fence: false, front: false, heading: true });
      continue;
    }
    info.push({ section, fence: Boolean(fence), front: false, heading: false });
  }
  return info;
}

// Marker texts that only show the syntax (SKILL.md, states/README.md and the
// state template explain how to write a marker); they are not items.
export const SYNTAX_EXAMPLES = new Set(["...", "…", "what to confirm — where"]);

const MARKER_START = /\[(VERIFY|CHECK LOCALLY)(?=[:\]])/g;

// Find the matching ']' for the '[' at `open`, counting nested brackets.
// Returns the index of the closing bracket or -1.
export function matchBracket(s, open) {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (c === "[") depth++;
    else if (c === "]") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

// Every [VERIFY: ...] / [CHECK LOCALLY: ...] marker in a file.
// Returns [{ type, line (1-based), section, text, context, spans }], where
// spans lists [lineIndex, from, to) ranges the marker covers (used to keep
// open-question matching out of markers).
export function extractMarkers(content) {
  const lines = content.split(/\r?\n/);
  const info = lineInfo(lines);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    MARKER_START.lastIndex = 0;
    let m;
    while ((m = MARKER_START.exec(line))) {
      const type = m[1] === "VERIFY" ? TYPES.VERIFY : TYPES.CHECK;
      const at = m.index;
      const bare = line[at + m[0].length] === "]";
      if (bare) {
        if (info[i].heading) {
          out.push({ type, line: i + 1, section: info[i].section, text: `[${m[1]}] (whole section: ${info[i].section})`, context: line, spans: [[i, at, at + m[0].length + 1]] });
        }
        continue;
      }
      // Join this line and the next lines of the same paragraph, then find the
      // closing bracket. Offsets in `joined` map back to (line, column).
      let joined = line;
      const starts = [[0, i, 0]]; // [offsetInJoined, lineIndex, columnOffset]
      let last = i;
      let close = matchBracket(joined, at);
      while (close < 0 && last + 1 < lines.length && last - i + 1 < MAX_MARKER_LINES) {
        const next = lines[last + 1];
        if (!next.trim() || info[last + 1].heading || /^\s{0,3}(`{3,}|~{3,})/.test(next)) break;
        last++;
        const lead = next.length - next.trimStart().length;
        starts.push([joined.length + 1, last, lead]);
        joined += " " + next.trimStart();
        close = matchBracket(joined, at);
      }
      if (close < 0) continue; // unterminated: not a marker we can read
      const body = joined.slice(at + m[0].length + 1, close);
      const text = clean(body);
      const spans = [];
      for (let k = 0; k < starts.length; k++) {
        const [off, li, col] = starts[k];
        const endOff = k + 1 < starts.length ? starts[k + 1][0] - 1 : joined.length;
        const from = Math.max(at, off);
        const to = Math.min(close + 1, endOff);
        if (from < to) spans.push([li, from - off + col, to - off + col]);
      }
      if (text && !SYNTAX_EXAMPLES.has(text)) {
        out.push({ type, line: i + 1, section: info[i].section, text, context: joined, spans });
      }
      if (last === i) MARKER_START.lastIndex = close + 1;
      else break; // the marker ran onto later lines; nothing more on this one
    }
  }
  return out;
}

// Blank out the marker spans in a copy of the lines (same lengths).
export function maskMarkers(lines, markers) {
  const masked = lines.slice();
  for (const mk of markers) {
    for (const [li, from, to] of mk.spans) {
      const l = masked[li];
      masked[li] = l.slice(0, from) + " ".repeat(Math.max(0, to - from)) + l.slice(to);
    }
  }
  return masked;
}

// Units of prose: a paragraph or list item (wrapped lines joined), or one
// table cell. Each unit is { text, map: [[offset, lineIndex]], section }.
function proseUnits(lines, info) {
  const units = [];
  let cur = null;
  const flush = () => {
    if (cur && cur.text.trim()) units.push(cur);
    cur = null;
  };
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const inf = info[i];
    if (inf.front || inf.fence || inf.heading || !raw.trim()) {
      flush();
      continue;
    }
    if (/^\s*\|/.test(raw)) {
      flush();
      if (/^\s*\|[\s:|-]+\|?\s*$/.test(raw)) continue; // separator row
      for (const cell of raw.split(/(?<!\\)\|/)) {
        if (cell.trim()) units.push({ text: cell.trim(), map: [[0, i]], section: inf.section });
      }
      continue;
    }
    const item = raw.match(/^\s*(?:[-*+]|\d+[.)])\s+/);
    const body = raw.replace(/^\s*(?:>\s*)*/, "").replace(/^(?:[-*+]|\d+[.)])\s+/, "");
    if (item) flush();
    if (!cur) cur = { text: "", map: [], section: inf.section };
    if (cur.text) cur.text += " ";
    cur.map.push([cur.text.length, i]);
    cur.text += body.trim();
  }
  flush();
  return units;
}

const lineAt = (map, off) => {
  let li = map[0][1];
  for (const [o, l] of map) if (o <= off) li = l;
  return li;
};

// Split a unit into sentences: [{ text, offset }].
export function splitSentences(text) {
  const out = [];
  // Simple and predictable: break after . ! ? followed by space and a capital
  // (or an opening quote, bracket, code tick or a "—" continuation).
  let start = 0;
  const brk = /[.!?]["”')\]]?\s+(?=[A-Z`*"“(\[—])/g;
  let m;
  while ((m = brk.exec(text))) {
    const end = m.index + m[0].length;
    // "e.g. X", "i.e. X", "U.S. Y", "No. 5", "Mo. Rev." and initials are not sentence ends.
    const before = text.slice(Math.max(0, m.index - 6), m.index + 1);
    if (/(?:\b(?:e\.g|i\.e|etc|vs|No|Mo|Rev|Stat|Sec|U\.S|St|Dr|Mr|Ms|Inc|Co|art|ch)\.|\b[A-Z]\.)$/.test(before)) continue;
    out.push({ text: text.slice(start, end).trim(), offset: start });
    start = end;
  }
  if (text.slice(start).trim()) out.push({ text: text.slice(start).trim(), offset: start });
  return out;
}

// Prose for display: bold/italic markers and empty code spans (left by
// masking) removed.
export function cleanText(t) {
  return String(t ?? "")
    .replace(/\*\*|__/g, "")
    .replace(/`\s*`/g, " ")
    .replace(/[\s\u00a0]+/g, " ")
    .trim();
}

// Sentences that say a rule is unsettled or is the county counselor's call.
// `markers` (from extractMarkers) are masked first so their text is not
// matched twice. Returns [{ type, line, section, text, phrases: [ids] }].
export function extractOpenQuestions(content, markers = extractMarkers(content), phrases = OPEN_QUESTION_PHRASES) {
  const lines = content.split(/\r?\n/);
  const info = lineInfo(lines);
  const masked = maskMarkers(lines, markers);
  const out = [];
  const matchOf = (t) => (OPEN_QUESTION_EXCLUDE.some((re) => re.test(t)) ? [] : phrases.filter((p) => p.re.test(t)).map((p) => p.id));
  for (const unit of proseUnits(masked, info)) {
    for (const s of splitSentences(unit.text)) {
      if (!matchOf(s.text).length) continue;
      // A sentence too long to show whole is cut to its matching clauses
      // (split at semicolons), so the phrase is not lost to truncation.
      let parts = [s];
      if (cleanText(s.text).length > MAX_TEXT) {
        parts = [];
        let off = 0;
        for (const c of s.text.split(/(?<=;)\s+/)) {
          const at = s.text.indexOf(c, off);
          parts.push({ text: c, offset: s.offset + at });
          off = at + c.length;
        }
        parts = parts.filter((c) => matchOf(c.text).length);
        if (!parts.length) parts = [s];
      }
      for (const part of parts) {
        const li = lineAt(unit.map, part.offset);
        out.push({ type: TYPES.OPEN, line: li + 1, section: info[li].section, text: clean(cleanText(part.text)), context: unit.text, phrases: matchOf(part.text) });
      }
    }
  }
  return out;
}

// MO / KS / US / county / unclear.
// Looks at the item text, then its context (the paragraph, list item or table
// row it sits in), then the section heading, then the file name.
export function inferJurisdiction({ type, file, text, context = "", section = "" }) {
  if (type === TYPES.CHECK) return "county";
  if (file === "states/missouri.md") return "MO";
  if (file === "states/kansas.md") return "KS";
  for (const s of [text, context, section]) {
    if (MO_RE.test(s)) return "MO";
    if (KS_RE.test(s)) return "KS";
    if (US_RE.test(s)) return "US";
  }
  if (/missouri/i.test(file)) return "MO";
  if (/kansas/i.test(file)) return "KS";
  return "unclear";
}

export function topicOf(file, section) {
  const sec = clean(String(section ?? "").replace(/^\(top of file\)$/, ""), 70);
  return sec ? `${fileTopic(file)} — ${sec}` : fileTopic(file);
}

export const ID_PREFIX = { [TYPES.OPEN]: "Q", [TYPES.VERIFY]: "V", [TYPES.CHECK]: "L" };

export function hashId(type, file, text) {
  const hex = createHash("sha256").update(`${type}\u0000${file}\u0000${text}`).digest("hex").slice(0, 10);
  return `${ID_PREFIX[type] ?? "X"}-${hex}`;
}

// Stable ids: hash of type, file and text; repeats in a file get -2, -3, ...
// in line order. Mutates and returns the items.
export function makeIds(items) {
  const seen = new Map();
  const ordered = items.slice().sort((a, b) => byCodePoint(a.file, b.file) || a.line - b.line);
  for (const it of ordered) {
    const base = hashId(it.type, it.file, it.text);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    it.id = n === 1 ? base : `${base}-${n}`;
  }
  return items;
}

const orderIndex = (it) => {
  const k = REVIEW_ORDER.findIndex(([j, t]) => j === it.jurisdiction && t === it.type);
  return k < 0 ? REVIEW_ORDER.length : k;
};

export function sortItems(items) {
  return items.sort((a, b) => orderIndex(a) - orderIndex(b) || byCodePoint(a.file, b.file) || a.line - b.line || byCodePoint(a.id, b.id));
}

// All items from { file: content }.
export function collectItems(files, phrases = OPEN_QUESTION_PHRASES) {
  const items = [];
  for (const file of Object.keys(files).sort(byCodePoint)) {
    const content = files[file];
    const markers = extractMarkers(content);
    const opens = extractOpenQuestions(content, markers, phrases);
    for (const it of [...markers, ...opens]) {
      const item = { type: it.type, file, line: it.line, section: it.section, text: it.text };
      if (it.phrases) item.phrases = it.phrases;
      item.jurisdiction = inferJurisdiction({ ...item, context: it.context });
      item.topic = topicOf(file, it.section);
      item.suggested_owner = OWNERS[it.type];
      items.push(item);
    }
  }
  makeIds(items);
  return sortItems(items);
}

// RFC 4180: quote a field holding a comma, quote, CR or LF; double quotes.
export function csvField(v) {
  const s = String(v ?? "");
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(rows, columns = CSV_COLUMNS) {
  return [columns, ...rows.map((r) => columns.map((c) => r[c]))].map((r) => r.map(csvField).join(",")).join("\r\n") + "\r\n";
}

// RFC 4180 parser -> array of records (arrays of strings).
export function parseCsvRecords(text) {
  const recs = [];
  let rec = [];
  let field = "";
  let q = false;
  let i = 0;
  const s = String(text ?? "").replace(/^\uFEFF/, "");
  while (i < s.length) {
    const c = s[i];
    if (q) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i += 2; continue; }
        q = false; i++; continue;
      }
      field += c; i++; continue;
    }
    if (c === '"') { q = true; i++; continue; }
    if (c === ",") { rec.push(field); field = ""; i++; continue; }
    if (c === "\r" || c === "\n") {
      rec.push(field); field = "";
      recs.push(rec); rec = [];
      i += c === "\r" && s[i + 1] === "\n" ? 2 : 1;
      continue;
    }
    field += c; i++;
  }
  if (field !== "" || rec.length) { rec.push(field); recs.push(rec); }
  return recs;
}

// CSV text -> array of objects keyed by the header row.
export function parseCsv(text) {
  const [header, ...rest] = parseCsvRecords(text);
  if (!header) return [];
  return rest.filter((r) => r.some((f) => f !== "")).map((r) => Object.fromEntries(header.map((h, k) => [h, r[k] ?? ""])));
}

const hasReview = (r) => REVIEWER_COLUMNS.some((c) => String(r[c] ?? "").trim() !== "");

// Copy reviewer columns from previous rows by id. Returns { rows, retired }:
// retired are previous rows with reviewer input whose id is gone.
export function mergeReviewerColumns(items, previous = []) {
  const prev = new Map(previous.map((r) => [r.id, r]));
  const rows = items.map((it) => {
    const p = prev.get(it.id) ?? {};
    const row = { ...it };
    for (const c of REVIEWER_COLUMNS) row[c] = p[c] ?? "";
    return row;
  });
  const ids = new Set(items.map((i) => i.id));
  const retired = previous.filter((r) => r.id && !ids.has(r.id) && hasReview(r));
  return { rows, retired };
}

const countBy = (items, key) => {
  const m = new Map();
  for (const it of items) m.set(key(it), (m.get(key(it)) ?? 0) + 1);
  return m;
};

const mdCell = (s) => String(s ?? "").replace(/\|/g, "\\|");
const mdText = (s) => String(s ?? "").replace(/</g, "&lt;");

export function phraseStats(items, phrases = OPEN_QUESTION_PHRASES) {
  return phrases.map((p) => ({ ...p, hits: items.filter((i) => i.phrases?.includes(p.id)).length }));
}

export const SIGNOFF_TEMPLATE = [
  "# Counsel review sign-off",
  "",
  "Hand-edited. scripts/build-counsel-packet.mjs creates this file once and never overwrites it.",
  "Record each review pass here; record item-level decisions in items.csv (decision, decided_by,",
  "decided_on, notes).",
  "",
  "| Reviewer | Role | Date | Scope (for example: Missouri open questions, items 1–20) | Notes |",
  "|---|---|---|---|---|",
  "|  |  |  |  |  |",
  "",
].join("\n");

// README.md as a string.
export function buildReadme(items, { date, phrases = OPEN_QUESTION_PHRASES } = {}) {
  const out = [];
  const L = (...a) => out.push(...a);
  L(
    `<!-- Generated by scripts/build-counsel-packet.mjs on ${date}; do not edit by hand. Edit SIGNOFF.md and the reviewer columns of items.csv instead. -->`,
    "",
    "# Counsel review packet",
    "",
    `> Generated by scripts/build-counsel-packet.mjs on ${date}; do not edit by hand. Sign-off lives in`,
    "> [SIGNOFF.md](SIGNOFF.md) and item decisions in [items.csv](items.csv); regeneration keeps both.",
    "",
    "## Purpose",
    "",
    "The workday-county-hr skill gives educational HR information to county governments. It is not",
    "legal advice. Where the skill is not sure, it says so: it defers to a source check (`VERIFY`),",
    "to the county's own policy, MOU, plan document or Workday tenant (`CHECK LOCALLY`), or to the",
    "county counselor (open legal questions). This packet lists every one of those places so a",
    "county counselor and HR can review them, decide, and sign off before the skill is relied on in",
    "production. It is a work list, not a legal opinion, and it adds no law of its own.",
    "",
    "## Counts",
    "",
    `${items.length} items.`,
    "",
    "| Type | Items | Suggested owner |",
    "|---|---:|---|",
  );
  const byType = countBy(items, (i) => i.type);
  for (const t of TYPE_ORDER) L(`| ${t} | ${byType.get(t) ?? 0} | ${OWNERS[t]} |`);
  L("", "| Jurisdiction | OPEN QUESTION | VERIFY | CHECK LOCALLY | Total |", "|---|---:|---:|---:|---:|");
  for (const j of JUR_ORDER) {
    const its = items.filter((i) => i.jurisdiction === j);
    if (!its.length) continue;
    const c = (t) => its.filter((i) => i.type === t).length;
    L(`| ${JUR_NAMES[j]} | ${c(TYPES.OPEN)} | ${c(TYPES.VERIFY)} | ${c(TYPES.CHECK)} | ${its.length} |`);
  }
  L("", "| File | OPEN QUESTION | VERIFY | CHECK LOCALLY | Total |", "|---|---:|---:|---:|---:|");
  const files = [...new Set(items.map((i) => i.file))].sort(byCodePoint);
  for (const f of files) {
    const its = items.filter((i) => i.file === f);
    const c = (t) => its.filter((i) => i.type === t).length;
    L(`| [${f}](../${f}) | ${c(TYPES.OPEN)} | ${c(TYPES.VERIFY)} | ${c(TYPES.CHECK)} | ${its.length} |`);
  }
  L(
    "",
    "Open legal questions are found by a short phrase list in the script (OPEN_QUESTION_PHRASES),",
    "chosen for precision: a sentence that merely says \"ask the county counselor\" is routing advice",
    "and is not listed. Sentences each phrase matched (a sentence can match more than one):",
    "",
    "| Phrase | Sentences |",
    "|---|---:|",
  );
  for (const p of phraseStats(items, phrases)) L(`| ${mdCell(p.label)} | ${p.hits} |`);
  L(
    "",
    "## Recommended review order",
    "",
    "1. **Missouri (MO) open questions** — the county counselor's call; these shape what the skill",
    "   tells Missouri counties to do.",
    "2. **Missouri (MO) VERIFY items** — confirm each figure or rule at the primary source named in",
    "   the marker.",
    "3. **Federal (US) items** — open questions, then VERIFY items.",
    "4. **Kansas (KS) and jurisdiction-unclear items**, if the county is in Kansas or the item",
    "   applies generally.",
    "5. **CHECK LOCALLY items** — county policy, MOU, plan document or Workday tenant settings. HR or",
    "   the policy owner can close these without counsel; the skill already tells users to check",
    "   them, so they do not block production use, but recording the county's answer makes the",
    "   skill's guidance concrete for that county.",
    "",
    "items.csv is sorted in this order.",
    "",
    "## How to record a decision",
    "",
    "1. In [items.csv](items.csv), fill in `decision` (for example: confirmed, corrected,",
    "   reword, county policy recorded, out of scope), `decided_by`, `decided_on` (YYYY-MM-DD) and",
    "   `notes` (the source relied on, or the county document and section). Leave the other",
    "   columns alone: the script regenerates them and keeps your four columns by `id`. If you",
    "   edit it in a spreadsheet, save it back as comma-separated CSV with the header row",
    "   unchanged; the script refuses to overwrite an items.csv whose `id` or reviewer columns it",
    "   cannot find, rather than drop your decisions.",
    "2. Apply decisions to the skill in a pull request that resolves or rewords the marker or",
    "   sentence. When a figure, deadline or citation is confirmed, add a fact to",
    "   facts/ledger.json with its primary source and verified date, and run the fact checks.",
    "   Never invent a statute, rule or figure: if no primary source confirms it, the marker stays.",
    "3. Rerun `node scripts/build-counsel-packet.mjs`. A resolved item drops out of items.csv; any",
    "   reviewer notes it carried are moved to archive.csv, so the decision record is kept.",
    "4. Record the review pass in [SIGNOFF.md](SIGNOFF.md) (reviewer, role, date, scope, notes).",
    "",
    "## Items",
    "",
  );
  for (const t of TYPE_ORDER) {
    const ofType = items.filter((i) => i.type === t);
    if (!ofType.length) continue;
    L(`### ${t} (${ofType.length})`, "");
    for (const j of JUR_ORDER) {
      const ofJur = ofType.filter((i) => i.jurisdiction === j);
      if (!ofJur.length) continue;
      L(`#### ${t} — ${JUR_NAMES[j]} (${ofJur.length})`, "");
      const topics = [...new Set(ofJur.map((i) => i.topic))].sort(byCodePoint);
      for (const topic of topics) {
        L(`**${mdText(topic)}**`, "");
        for (const it of ofJur.filter((i) => i.topic === topic).sort((a, b) => byCodePoint(a.file, b.file) || a.line - b.line)) {
          L(`- \`${it.id}\` [${it.file}:${it.line}](../${it.file}#L${it.line}) — ${mdText(it.text)}`);
        }
        L("");
      }
    }
  }
  return out.join("\n").replace(/\n+$/, "\n");
}

// The whole packet: { "README.md": string, "items.csv": string, retired: [...] }.
export function buildPacket(files, { date, previousCsv = "", phrases = OPEN_QUESTION_PHRASES } = {}) {
  const items = collectItems(files, phrases);
  const { rows, retired } = mergeReviewerColumns(items, parseCsv(previousCsv));
  return { items, retired, "README.md": buildReadme(items, { date, phrases }), "items.csv": toCsv(rows) };
}

// Append retired rows to archive CSV text (dedup by id + decision).
export function appendArchive(archiveCsv, retired) {
  const cols = [...CSV_COLUMNS];
  const old = parseCsv(archiveCsv);
  const key = (r) => `${r.id}\u0000${r.decision}\u0000${r.decided_on}\u0000${r.notes}`;
  const have = new Set(old.map(key));
  const add = retired.filter((r) => !have.has(key(r)));
  return { text: toCsv([...old, ...add], cols), added: add.length };
}

async function walk(root, dir) {
  const out = [];
  let ents;
  try {
    ents = await readdir(join(root, dir), { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of ents) {
    if (e.name.startsWith(".")) continue;
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) out.push(...(await walk(root, rel)));
    else if (e.isFile() && e.name.endsWith(".md")) out.push(rel);
  }
  return out;
}

export async function readSources(root) {
  const paths = ["SKILL.md"];
  for (const d of SCAN_DIRS) paths.push(...(await walk(root, d)));
  const files = {};
  for (const p of paths.sort(byCodePoint)) {
    if (SKIP_FILES.has(p)) continue;
    try {
      files[p] = await readFile(join(root, p), "utf8");
    } catch (e) {
      if (p !== "SKILL.md") throw e;
    }
  }
  return files;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function parseArgs(argv) {
  const opts = { check: false, root: null, outDir: null, date: null, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check") opts.check = true;
    else if (a === "--root" || a === "--out-dir" || a === "--date") {
      const v = argv[++i];
      if (v === undefined || v.startsWith("--")) throw new Error(`${a} needs a value`);
      opts[a === "--out-dir" ? "outDir" : a.slice(2)] = v;
    }
    else if (a === "-h" || a === "--help") opts.help = true;
    else throw new Error(`unknown argument ${a}`);
  }
  if (opts.date && !DATE_RE.test(opts.date)) throw new Error(`--date must be YYYY-MM-DD, got ${opts.date}`);
  return opts;
}

function gitDate(root) {
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs", "HEAD"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    return DATE_RE.test(d) ? d : null;
  } catch {
    return null;
  }
}

const readOr = (p, dflt = "") => readFile(p, "utf8").catch(() => dflt);
const exists = (p) => access(p).then(() => true, () => false);

// The header of an existing items.csv must carry id and every reviewer
// column, or merging by id would silently drop reviewer work. Returns the
// missing column names (empty when the file is empty or readable).
export function unreadableCsvColumns(csvText) {
  if (!String(csvText ?? "").trim()) return [];
  const [header = []] = parseCsvRecords(csvText);
  return ["id", ...REVIEWER_COLUMNS].filter((c) => !header.includes(c));
}

export async function main(argv = process.argv.slice(2)) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (e) {
    console.error(`build-counsel-packet: ${e.message}`);
    return 2;
  }
  if (opts.help) {
    console.log("usage: build-counsel-packet.mjs [--check] [--date YYYY-MM-DD] [--out-dir <dir>] [--root <dir>]");
    return 0;
  }
  const root = resolve(opts.root ?? fileURLToPath(new URL("..", import.meta.url)));
  const outDir = resolve(opts.outDir ?? join(root, OUT_DIR));
  if (!(await exists(join(root, "SKILL.md")))) {
    console.error(`build-counsel-packet: no SKILL.md in ${root}; --root must be the skill repository`);
    return 2;
  }
  const files = await readSources(root);
  const readmePath = join(outDir, "README.md");
  const csvPath = join(outDir, "items.csv");
  const oldReadme = await readOr(readmePath, null);
  const oldCsv = await readOr(csvPath, "");
  const shown = relative(process.cwd(), outDir) || ".";
  const missing = unreadableCsvColumns(oldCsv);
  if (missing.length) {
    console.error(`build-counsel-packet: ${shown}/items.csv has no ${missing.join(", ")} column(s) in its header, so reviewer decisions cannot be kept by id. Restore it as a comma-separated CSV with the original header (git checkout, or re-save from the spreadsheet as CSV) and rerun.`);
    return 1;
  }
  const kept = oldReadme?.match(/Generated by scripts\/build-counsel-packet\.mjs on (\d{4}-\d{2}-\d{2})/)?.[1];
  let date = opts.date ?? (opts.check && kept ? kept : null) ?? gitDate(root) ?? new Date().toISOString().slice(0, 10);
  let packet = buildPacket(files, { date, previousCsv: oldCsv });
  if (!opts.date && !opts.check && kept && kept !== date) {
    // Nothing but the date would change: keep the old date (no churn).
    const same = buildPacket(files, { date: kept, previousCsv: oldCsv });
    if (same["README.md"] === oldReadme && same["items.csv"] === oldCsv) {
      date = kept;
      packet = same;
    }
  }

  if (opts.check) {
    const stale = [];
    if (oldReadme !== packet["README.md"]) stale.push("README.md");
    if (oldCsv !== packet["items.csv"]) stale.push("items.csv");
    if (stale.length) {
      console.error(`build-counsel-packet: ${stale.map((f) => `${shown}/${f}`).join(" and ")} ${stale.length > 1 ? "are" : "is"} missing or out of date. Run: node scripts/build-counsel-packet.mjs`);
      return 1;
    }
    console.log(`build-counsel-packet: ${shown} is up to date (${packet.items.length} items).`);
    return 0;
  }

  await mkdir(outDir, { recursive: true });
  // Archive retired reviewer rows before items.csv drops them, so a failed
  // write cannot lose a decision.
  if (packet.retired.length) {
    const archivePath = join(outDir, "archive.csv");
    const { text, added } = appendArchive(await readOr(archivePath, ""), packet.retired);
    await writeFile(archivePath, text);
    if (added) console.log(`build-counsel-packet: moved ${added} reviewed item(s) whose marker is gone to ${shown}/archive.csv`);
  }
  await writeFile(readmePath, packet["README.md"]);
  await writeFile(csvPath, packet["items.csv"]);
  const signoff = join(outDir, "SIGNOFF.md");
  if (!(await exists(signoff))) await writeFile(signoff, SIGNOFF_TEMPLATE);
  const byType = countBy(packet.items, (i) => i.type);
  console.log(`build-counsel-packet: wrote ${shown}/README.md and items.csv: ${packet.items.length} items (${TYPE_ORDER.map((t) => `${byType.get(t) ?? 0} ${t}`).join(", ")}), dated ${date}.`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = await main();
}
