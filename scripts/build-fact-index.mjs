#!/usr/bin/env node
// build-fact-index.mjs — a generated fact index inside the skill (backlog #78).
//
// facts/ledger.json holds the primary source and the verified date of every
// legal number, deadline, citation and phone number the skill states, but the
// ledger is not packaged: Claude never sees it. This script writes
// references/fact-index.md, a Markdown index of every ledger fact (id, value,
// source URL, verified date) that the skill loads only when the user asks for
// a source, a citation or an "as of" date.
//
// Layout (deterministic, from the ledger's own data only, no timestamps, so
// --check is reproducible on any machine and any day):
//   - one section per jurisdiction, in a fixed order: "Missouri (MO) facts",
//     "Federal (US) facts", "Practice facts". Missouri comes first because it
//     is the skill's default state, and every Missouri heading, table header
//     and summary line says "Missouri (MO)" so scripts/check-mo-labels.mjs
//     passes on it legitimately. A jurisdiction the ledger defines but this
//     script has no section for is an error: add a section here first.
//   - inside a section, one sub-section per topic. Facts have no topic field,
//     so the topic is the fact's PRIMARY FILE, the first entry of its `files`
//     (the file the fact was ledgered for), shown with a readable name from
//     TOPIC_NAMES (or the file name, humanised, for a file not listed there).
//     Topics are sorted by name, facts inside a topic by id (code-point order,
//     not locale order, so every machine sorts the same way).
//   - every fact appears exactly once.
// Table cells collapse whitespace and escape "|" as "\|", so a value that
// quotes a table row cannot break the index table.
//
// Size trade-off: the index is the largest reference file (about 110 KB, most
// of it source URLs), so SKILL.md loads it only for a source, citation or
// as-of question; ordinary answers never pay for it. The ledger's `claim`
// column is left out on purpose: the claims would more than double the file.
// The value column is the ledger's `match` text, which can be a fragment
// (e.g. "(RSMo Chapter 287)"); read it together with the fact id. If the size
// becomes a problem, split the index by jurisdiction (one file per section)
// and have SKILL.md load only the relevant one.
//
// The index repeats every ledger value on purpose. It is derived from the
// ledger, so every number in it is ledgered by construction, and
// scripts/scan-unledgered.mjs skips it (INDEX_PATH) rather than listing it in
// every fact's `files`. check-mo-labels.mjs and check-skill-references.py read
// it like any reference file.
//
// Usage:
//   node scripts/build-fact-index.mjs                # (re)write references/fact-index.md
//   node scripts/build-fact-index.mjs --check        # exit 1 if it is missing or out of date (CI)
//   node scripts/build-fact-index.mjs --root <dir>   # another tree (tests)
//
// No dependencies. The pure functions (`buildIndex`, `groupFacts`, `topicOf`,
// `escapeCell`, ...) are exported and tested in scripts/test/fact-index.test.mjs;
// main() does the IO.

import { readFile, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

export const INDEX_PATH = "references/fact-index.md";
export const LEDGER_PATH = "facts/ledger.json";

// Section order and headings. Each heading of the Missouri section says
// "Missouri (MO)" so the Missouri-label lint counts every row as labelled.
export const SECTIONS = [
  {
    jurisdiction: "MO",
    heading: "Missouri (MO) facts",
    intro: "Missouri law or a Missouri body. Missouri only: do not apply these to a county in another state.",
    topicPrefix: "Missouri (MO): ",
    idHeader: "Missouri (MO) fact",
  },
  {
    jurisdiction: "US",
    heading: "Federal (US) facts",
    intro: "Federal law or a federal body. These apply in every state, subject to the coverage limits the reference files explain.",
    topicPrefix: "Federal (US): ",
    idHeader: "Federal (US) fact",
  },
  {
    jurisdiction: "practice",
    heading: "Practice facts (not a rule of any government)",
    intro: "Industry practice, plan design, vendor facts and nonprofit hotlines.",
    topicPrefix: "Practice: ",
    idHeader: "Practice fact",
  },
];

// Readable topic names for primary files. A file not listed here is named
// after its file name. Names must not use a Missouri-only term (RSMo, LAGERS,
// MHRA, MCHR, Sunshine Law, POST): the same topic heading appears in the
// federal and practice sections, which are not labelled Missouri.
export const TOPIC_NAMES = {
  "SKILL.md": "Core skill instructions",
  "references/benefits.md": "Benefits, COBRA, ACA",
  "references/change-management-adoption.md": "Change management and adoption",
  "references/compensation.md": "Compensation and pay equity",
  "references/compliance.md": "Compliance calendar, EEO, I-9, OSHA",
  "references/death-in-service.md": "Death of an employee in service",
  "references/dei-pay-equity.md": "DEI, pay equity analysis, EEO-4",
  "references/emergency-management-hr.md": "Emergency management and disaster HR",
  "references/employee-relations.md": "Employee relations, investigations, ADA",
  "references/hr-budget-finance.md": "HR budget and finance",
  "references/hr-communications.md": "HR communications",
  "references/hr-director-playbook.md": "HR Director playbook",
  "references/hr-kpi-baseline.md": "HR KPIs and metrics",
  "references/i9-everify.md": "Form I-9 and E-Verify",
  "references/implementation-optimization.md": "Workday optimization",
  "references/job-classification.md": "Job classification and reclassification",
  "references/labor-relations.md": "Labor relations and collective bargaining",
  "references/lagers-reporting-retirement.md": "Retirement reporting and timeline",
  "references/learning-development.md": "Learning, development, certifications",
  "references/leave-absence.md": "Leave management, FMLA, accruals",
  "references/leave-triage.md": "Absence intake and leave triage",
  "references/mandated-reporters.md": "Mandated reporters",
  "references/offboarding-separation.md": "Offboarding, separation, final pay",
  "references/onboarding.md": "Onboarding",
  "references/open-records-requests.md": "Open records requests",
  "references/performance.md": "Performance management and discipline",
  "references/privacy-and-redaction.md": "Privacy and redaction",
  "references/public-safety-hr.md": "Public safety HR (law enforcement, fire, EMS)",
  "references/records-management.md": "Records management and retention",
  "references/recruiting.md": "Recruiting and position management",
  "references/response-templates.md": "Response templates",
  "references/seasonal-temp-workforce.md": "Seasonal, temporary and contract workforce",
  "references/system-administration.md": "Workday system administration",
  "references/time-tracking-payroll.md": "Time tracking, FLSA, payroll",
  "references/vendor-hr-technology.md": "Vendor management and HR technology",
  "references/workers-compensation.md": "Workers' compensation and OSHA",
  "references/workforce-planning.md": "Workforce planning and succession",
  "states/missouri.md": "State law file",
  "states/kansas.md": "Kansas state file (comparisons)",
};

// "templates/board-memo-new-position.md" -> "Board memo new position".
export function humanise(path) {
  const base = String(path).split("/").pop().replace(/\.md$/i, "").replace(/[-_]+/g, " ").trim();
  return base ? base[0].toUpperCase() + base.slice(1) : String(path);
}

// The topic of a fact: its primary file (first `files` entry) and a readable name.
export function topicOf(fact) {
  const file = Array.isArray(fact.files) && typeof fact.files[0] === "string" && fact.files[0] ? fact.files[0] : "(no file)";
  return { file, name: TOPIC_NAMES[file] ?? humanise(file) };
}

// One table cell: whitespace collapsed, backslash and pipe escaped.
export function escapeCell(s) {
  return String(s ?? "")
    .replace(/[\s\u00a0]+/g, " ")
    .trim()
    .replace(/\\/g, "\\\\")
    .replace(/\|/g, "\\|");
}

const byCodePoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// facts -> [{ section, topics: [{ file, name, facts: [...] }] }] in output order.
// Throws on a fact whose jurisdiction has no section, so no fact is dropped.
export function groupFacts(facts, sections = SECTIONS) {
  const known = new Map(sections.map((s) => [s.jurisdiction, s]));
  const buckets = new Map(sections.map((s) => [s.jurisdiction, new Map()]));
  for (const f of facts) {
    if (!known.has(f.jurisdiction)) {
      throw new Error(`fact ${f.id}: jurisdiction ${JSON.stringify(f.jurisdiction)} has no section in build-fact-index.mjs (SECTIONS)`);
    }
    const t = topicOf(f);
    const topics = buckets.get(f.jurisdiction);
    if (!topics.has(t.file)) topics.set(t.file, { ...t, facts: [] });
    topics.get(t.file).facts.push(f);
  }
  return sections.map((section) => {
    const topics = [...buckets.get(section.jurisdiction).values()];
    for (const t of topics) t.facts.sort((a, b) => byCodePoint(a.id, b.id));
    topics.sort((a, b) => byCodePoint(a.name, b.name) || byCodePoint(a.file, b.file));
    return { section, topics };
  });
}

export const BANNER = [
  "<!-- Generated from facts/ledger.json by scripts/build-fact-index.mjs — do not edit by hand. Run `node scripts/build-fact-index.mjs` after editing the ledger. -->",
  "",
  "# Fact index: sources and verified dates",
  "",
  "> Generated from facts/ledger.json by scripts/build-fact-index.mjs — do not edit by hand.",
  ">",
  "> Educational information only, not legal advice. Each row is a figure, deadline, citation or",
  "> phone number as the skill states it, with the primary source it was checked against and the",
  "> date it was last verified. Laws and figures change: say \"as of\" the verified date, and",
  "> confirm the current figure at the source (or with the county counselor) before relying on it.",
];

// The whole index as a string. Depends only on the ledger object.
export function buildIndex(ledger, sections = SECTIONS) {
  const facts = Array.isArray(ledger?.facts) ? ledger.facts : [];
  const ids = new Set();
  for (const f of facts) {
    if (ids.has(f.id)) throw new Error(`duplicate fact id ${f.id}`);
    ids.add(f.id);
  }
  const groups = groupFacts(facts, sections);
  const count = (j) => facts.filter((f) => f.jurisdiction === j).length;
  const out = [...BANNER, ""];
  out.push("Load this file only when the user asks for the source, citation or as-of date of a figure. Find the fact by its value or topic and give its source URL and verified date. The reference and state files give the rule in context.");
  out.push("");
  out.push(
    `${facts.length} facts: ` + sections.map((s) => `${count(s.jurisdiction)} ${s.heading.replace(/ facts\b.*$/, "")}`).join(", ") + ". Grouped by jurisdiction, then by the file each fact was recorded for.",
  );
  for (const { section, topics } of groups) {
    out.push("", `## ${section.heading}`, "", section.intro);
    for (const t of topics) {
      out.push("", `### ${section.topicPrefix}${t.name} (${t.file})`, "");
      out.push(`| ${section.idHeader} | Value | Source | Verified |`, "|---|---|---|---|");
      for (const f of t.facts) {
        out.push(`| ${escapeCell(f.id)} | ${escapeCell(f.value)} | ${escapeCell(f.source)} | ${escapeCell(f.verified_on)} |`);
      }
    }
  }
  return out.join("\n") + "\n";
}

// Rows per section, for reports and tests.
export function stats(ledger, sections = SECTIONS) {
  return groupFacts(ledger.facts ?? [], sections).map(({ section, topics }) => ({
    section: section.heading,
    topics: topics.length,
    rows: topics.reduce((n, t) => n + t.facts.length, 0),
  }));
}

export function parseArgs(argv) {
  const opts = { check: false, root: undefined };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check") opts.check = true;
    else if (a === "--root") {
      opts.root = argv[++i];
      if (!opts.root) throw new Error("--root needs a value");
    } else if (a === "--help" || a === "-h") opts.help = true;
    else throw new Error(`unknown argument: ${a}`);
  }
  return opts;
}

export async function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  if (opts.help) {
    console.log("usage: build-fact-index.mjs [--check] [--root <dir>]");
    return 0;
  }
  const root = opts.root ? resolve(opts.root) : resolve(new URL("..", import.meta.url).pathname);
  const ledger = JSON.parse(await readFile(join(root, LEDGER_PATH), "utf8"));
  const next = buildIndex(ledger);
  const target = join(root, INDEX_PATH);
  const summary = stats(ledger).map((s) => `${s.rows} ${s.section}`).join(", ");
  if (opts.check) {
    const current = await readFile(target, "utf8").catch((e) => {
      if (e.code === "ENOENT") return null;
      throw e;
    });
    if (current !== next) {
      console.error(
        `build-fact-index: ${INDEX_PATH} is ${current === null ? "missing" : "out of date with " + LEDGER_PATH}. ` +
          "Run `node scripts/build-fact-index.mjs` and commit the result. Do not edit the index by hand.",
      );
      return 1;
    }
    console.log(`build-fact-index: ${INDEX_PATH} is up to date (${summary}).`);
    return 0;
  }
  await writeFile(target, next);
  console.log(`build-fact-index: wrote ${INDEX_PATH} (${summary}).`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = await main();
}
