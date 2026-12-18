// Checks for the KPI dictionary (templates/kpi-dictionary.csv) and the dashboard
// specs (DSH-xx) in references/hr-kpi-baseline.md (backlog #91).
// Run: node --test scripts/test/kpi-dictionary.test.mjs
//
// KPI dictionary:
//   - the file is well-formed CSV (RFC 4180 style): UTF-8 without a byte-order
//     mark, LF line endings, a final newline, no blank lines, one record per line
//     (no line breaks inside a field), every row has the header's column count, and
//     quoting is minimal and canonical: a field is quoted only when it holds a comma
//     or a double quote, and an inner quote is doubled;
//   - the header is exactly HEADER below;
//   - its KPI ids are unique and are exactly the canonical KPI ids in
//     references/hr-kpi-baseline.md (the KPI tables above "Dashboards by Audience"),
//     both ways, with the same metric name; they are also exactly the ids in the
//     "KPI Source Specs" table of references/report-catalog.md;
//   - numerator, denominator, period, exclusions, unit, source, owner and version are
//     filled in; every target, target_approved_by and target_date is blank (a
//     target is set from the county's own baseline and approved locally, never
//     shipped);
//   - it states no legal figure or citation (the extractor from
//     scripts/scan-unledgered.mjs finds no token) and no Missouri-only term, so a
//     legal rule is always read from the ledgered reference file, not the CSV;
//   - every RPT-xx id it names exists in references/report-catalog.md.
// Dashboard specs:
//   - the DSH ids in the "Dashboards by Audience" table each have a "### DSH-xx"
//     spec carrying purpose, audience and security group, refresh, PII flag and
//     suppression, with a worklet table;
//   - every KPI and RPT id a spec names exists; DSH-01 (the board) names no RPT id
//     and is PII-0 only; DSH-03 (HR Director) shows every canonical KPI id;
//   - worklet names are the generic ones the file defines, and the tenant-variance
//     [CHECK LOCALLY] note is present;
//   - every KPI id on DSH-01 (board) and DSH-02 (department heads) has that
//     audience in its KPI Source Spec in references/report-catalog.md, so the two
//     canonical files cannot drift apart.
// The CSV functions are tested on inline fixtures first, so a check that stopped
// matching anything would fail rather than pass vacuously.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tokensInText } from "../scan-unledgered.mjs";
import { TERMS } from "../check-mo-labels.mjs";

const root = new URL("../../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, root), "utf8");

export const CSV_FILE = "templates/kpi-dictionary.csv";
export const HEADER = ["kpi_id", "metric", "category", "numerator", "denominator", "period", "exclusions", "unit", "source_spec", "owner", "version", "version_date", "target", "target_approved_by", "target_date"];
const REQUIRED = ["kpi_id", "metric", "category", "numerator", "denominator", "period", "exclusions", "unit", "source_spec", "owner", "version"];
const BLANK = ["target", "target_approved_by", "target_date"];
const GENERIC_WORKLETS = ["KPI worklet", "Trend worklet", "Breakout worklet", "Report worklet", "Text worklet"];

// Strict CSV parser: returns { rows, errors }. Rejects a stray quote in an
// unquoted field, text after a closing quote, an unterminated quoted field and
// line breaks inside a field (the dictionary keeps one record per line).
export function parseCsv(text) {
  const errors = [];
  const rows = [];
  if (text.charCodeAt(0) === 0xfeff) errors.push("starts with a byte-order mark; save as UTF-8 without BOM");
  if (text.includes("\r")) errors.push("uses CR line endings; use LF only");
  if (!text.endsWith("\n")) errors.push("does not end with a newline");
  const lines = text.replace(/\r/g, "").replace(/\n$/, "").split("\n");
  lines.forEach((line, i) => {
    const at = `line ${i + 1}`;
    if (line.trim() === "") {
      errors.push(`${at}: blank line`);
      return;
    }
    const fields = [];
    let k = 0;
    for (;;) {
      if (line[k] === '"') {
        let val = "";
        k++;
        for (;;) {
          if (k >= line.length) {
            errors.push(`${at}: unterminated quoted field (a field may not hold a line break)`);
            break;
          }
          if (line[k] === '"') {
            if (line[k + 1] === '"') {
              val += '"';
              k += 2;
              continue;
            }
            k++;
            break;
          }
          val += line[k++];
        }
        fields.push({ val, quoted: true });
        if (k < line.length && line[k] !== ",") {
          errors.push(`${at}: text after a closing quote in field ${fields.length}`);
          break;
        }
      } else {
        const end = line.indexOf(",", k);
        const val = end < 0 ? line.slice(k) : line.slice(k, end);
        if (val.includes('"')) errors.push(`${at}: a double quote in unquoted field ${fields.length + 1}; quote the field and double the inner quote`);
        fields.push({ val, quoted: false });
        k = end < 0 ? line.length : end;
      }
      if (k >= line.length) break;
      k++; // the comma
      if (k === line.length) {
        fields.push({ val: "", quoted: false });
        break;
      }
    }
    rows.push({ line: i + 1, fields });
  });
  return { rows, errors };
}

// The canonical (minimal) serialization of one field.
export const csvField = (v) => (/[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

// The canonical KPI ids and names: "| KPI-xx | Name |" rows above "## Dashboards by Audience".
export function canonicalKpis(baselineText) {
  const cut = baselineText.indexOf("## Dashboards by Audience");
  const body = cut >= 0 ? baselineText.slice(0, cut) : baselineText;
  const out = new Map();
  for (const m of body.matchAll(/^\|\s*(KPI-\d{2})\s*\|\s*([^|]+?)\s*\|/gm)) out.set(m[1], m[2]);
  return out;
}

// The KPI ids in report-catalog.md, "KPI Source Specs".
export function catalogKpis(catalogText) {
  const at = catalogText.indexOf("## KPI Source Specs");
  const section = at >= 0 ? catalogText.slice(at).split(/\n## /)[0] : "";
  return new Set([...section.matchAll(/^\|\s*(KPI-\d{2})\s*\|/gm)].map((m) => m[1]));
}

// Lint the dictionary text against the canonical ids. Returns error strings.
export function lintDictionary(text, { kpis, reports }) {
  const { rows, errors } = parseCsv(text);
  if (errors.length || !rows.length) return errors.length ? errors : ["the file is empty"];
  const header = rows[0].fields.map((f) => f.val);
  if (JSON.stringify(header) !== JSON.stringify(HEADER)) errors.push(`header must be exactly: ${HEADER.join(",")}`);
  const col = Object.fromEntries(HEADER.map((h, i) => [h, i]));
  const seen = new Set();
  for (const r of rows) {
    const at = `line ${r.line}`;
    if (r.fields.length !== HEADER.length) {
      errors.push(`${at}: ${r.fields.length} fields, expected ${HEADER.length}`);
      continue;
    }
    for (const [j, f] of r.fields.entries()) {
      const needs = /[",]/.test(f.val);
      if (needs && !f.quoted) errors.push(`${at}: field ${j + 1} holds a comma or quote and must be quoted`);
      if (!needs && f.quoted) errors.push(`${at}: field ${j + 1} is quoted but needs no quotes; use minimal quoting`);
      if (f.val !== f.val.trim()) errors.push(`${at}: field ${j + 1} has leading or trailing spaces`);
    }
    if (r === rows[0]) continue;
    const v = (h) => r.fields[col[h]].val;
    const id = v("kpi_id");
    if (!/^KPI-\d{2}$/.test(id)) errors.push(`${at}: kpi_id "${id}" is not KPI-nn`);
    if (seen.has(id)) errors.push(`${at}: duplicate kpi_id ${id}`);
    seen.add(id);
    if (!kpis.has(id)) errors.push(`${at}: ${id} is not a KPI id in references/hr-kpi-baseline.md`);
    else if (v("metric") !== kpis.get(id)) errors.push(`${at}: ${id} metric "${v("metric")}" must match references/hr-kpi-baseline.md ("${kpis.get(id)}")`);
    for (const h of REQUIRED) if (!v(h)) errors.push(`${at}: ${id} has an empty ${h}`);
    for (const h of BLANK) if (v(h)) errors.push(`${at}: ${id} has a ${h} filled in; ship it blank (the county sets targets from its own baseline)`);
    if (v("version") && !/^\d+\.\d+$/.test(v("version"))) errors.push(`${at}: ${id} version "${v("version")}" must look like 1.0`);
    if (v("version_date") && !/^\d{4}-\d{2}-\d{2}$/.test(v("version_date"))) errors.push(`${at}: ${id} version_date must be YYYY-MM-DD or blank`);
    for (const m of r.fields.map((f) => f.val).join(" ").matchAll(/\bRPT-\d{2}\b/g)) if (!reports.has(m[0])) errors.push(`${at}: ${id} names ${m[0]}, which is not in references/report-catalog.md`);
    const line = r.fields.map((f) => f.val).join(" | ");
    for (const t of tokensInText(line)) errors.push(`${at}: ${id} states "${t.token}"; keep legal figures and citations in the ledgered reference file and point to it`);
    for (const t of TERMS) if (t.re.test(line)) errors.push(`${at}: ${id} uses the Missouri-only term ${t.name}; keep state law in the reference files`);
    if (/\[VERIFY\b/.test(line)) errors.push(`${at}: ${id} carries a [VERIFY] marker`);
  }
  for (const id of kpis.keys()) if (!seen.has(id)) errors.push(`${id} from references/hr-kpi-baseline.md has no row in the dictionary`);
  return errors;
}

// ---------------------------------------------------------------------------
// Fixtures.

const FX_KPIS = new Map([["KPI-01", "Headcount"], ["KPI-02", "Vacancy rate"]]);
const FX_REPORTS = new Set(["RPT-09"]);
const fxRow = (o = {}) => {
  const r = { kpi_id: "KPI-01", metric: "Headcount", category: "Core", numerator: "Active workers", denominator: "n/a (count)", period: "As of period end", exclusions: "None", unit: "count", source_spec: "KPI source spec", owner: "HRIS", version: "1.0", version_date: "", target: "", target_approved_by: "", target_date: "", ...o };
  return HEADER.map((h) => csvField(r[h])).join(",");
};
const fxGood = (rows = [fxRow(), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate", numerator: "Vacant funded positions", denominator: "Total funded positions", exclusions: "Frozen, unfunded positions", source_spec: "RPT-09" })]) =>
  [HEADER.join(","), ...rows].join("\n") + "\n";
const fxLint = (text) => lintDictionary(text, { kpis: FX_KPIS, reports: FX_REPORTS });
const expectErr = (text, re) => {
  const errs = fxLint(text);
  assert.ok(errs.some((e) => re.test(e)), `expected an error matching ${re}, got:\n${errs.join("\n") || "(none)"}`);
};

test("fixture: a well-formed dictionary is clean, and quoted fields parse", () => {
  assert.deepEqual(fxLint(fxGood()), []);
  const { rows } = parseCsv('a,"b, c","say ""hi"""\n');
  assert.deepEqual(rows[0].fields.map((f) => f.val), ["a", "b, c", 'say "hi"']);
  assert.deepEqual(parseCsv("a,,\n").rows[0].fields.map((f) => f.val), ["a", "", ""]);
});

test("fixture: malformed CSV fails (quotes, line endings, blank lines, column count)", () => {
  expectErr(fxGood().replace('"Frozen, unfunded positions"', "Frozen, unfunded positions"), /fields, expected/);
  expectErr(fxGood().replace("Active workers", 'Active "workers"'), /double quote in unquoted field/);
  expectErr(fxGood().replace('"Frozen, unfunded positions"', '"Frozen, unfunded" positions'), /text after a closing quote/);
  expectErr(fxGood().replace('"Frozen, unfunded positions"', '"Frozen, unfunded positions'), /unterminated quoted field/);
  expectErr(fxGood().replace("Active workers", '"Active workers"'), /needs no quotes/);
  expectErr(fxGood().replace(/\n/g, "\r\n"), /CR line endings/);
  expectErr(fxGood().trimEnd(), /does not end with a newline/);
  expectErr(fxGood() + "\n", /blank line/);
  expectErr("\ufeff" + fxGood(), /byte-order mark/);
  expectErr(fxGood().replace("kpi_id,metric", "id,metric"), /header must be exactly/);
});

test("fixture: KPI ids must match the canonical list both ways", () => {
  expectErr(fxGood([fxRow()]), /KPI-02 from references\/hr-kpi-baseline.md has no row/);
  expectErr(fxGood([fxRow(), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" }), fxRow({ kpi_id: "KPI-03", metric: "Made up" })]), /KPI-03 is not a KPI id/);
  expectErr(fxGood([fxRow(), fxRow()]), /duplicate kpi_id KPI-01/);
  expectErr(fxGood([fxRow({ metric: "Head count" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /must match references\/hr-kpi-baseline.md/);
});

test("fixture: targets stay blank and required fields are filled", () => {
  expectErr(fxGood([fxRow({ target: "95%" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /has a target filled in/);
  expectErr(fxGood([fxRow({ owner: "" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /has an empty owner/);
  expectErr(fxGood([fxRow({ version: "v1" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /must look like 1.0/);
});

test("fixture: no legal figures, citations or Missouri-only terms; RPT ids must exist", () => {
  expectErr(fxGood([fxRow({ numerator: "Notices sent within 5 business days" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /keep legal figures/);
  expectErr(fxGood([fxRow({ exclusions: "Records closed under RSMo 610.021" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /keep legal figures|Missouri-only term/);
  expectErr(fxGood([fxRow({ exclusions: "Sunshine Law requests" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /Missouri-only term/);
  expectErr(fxGood([fxRow({ source_spec: "RPT-99" }), fxRow({ kpi_id: "KPI-02", metric: "Vacancy rate" })]), /RPT-99, which is not in/);
});

// ---------------------------------------------------------------------------
// The real files.

const baseline = read("references/hr-kpi-baseline.md");
const catalog = read("references/report-catalog.md");
const kpis = canonicalKpis(baseline);
const reports = new Set([...catalog.matchAll(/^\|\s*(RPT-\d{2})\s*\|/gm)].map((m) => m[1]));

test("the canonical KPI list in hr-kpi-baseline.md matches the report catalog's KPI Source Specs", () => {
  assert.ok(kpis.size >= 20, `expected the KPI tables in references/hr-kpi-baseline.md, found ${kpis.size} ids`);
  assert.deepEqual([...kpis.keys()].sort(), [...catalogKpis(catalog)].sort());
  assert.ok(reports.size >= 10, "expected the Report Index in references/report-catalog.md");
});

test("templates/kpi-dictionary.csv is well-formed and matches the canonical KPI list both ways", () => {
  assert.deepEqual(lintDictionary(read(CSV_FILE), { kpis, reports }), []);
});

// Dashboard specs.
const dashSection = (() => {
  const at = baseline.indexOf("## Dashboards by Audience");
  return at >= 0 ? baseline.slice(at).split(/\n## /)[0] : "";
})();
const dashIds = [...dashSection.matchAll(/^\|\s*(DSH-\d{2})\s*\|/gm)].map((m) => m[1]);
const spec = (id) => {
  const at = dashSection.indexOf(`### ${id} `);
  return at >= 0 ? dashSection.slice(at).split(/\n### /)[0] : "";
};

test("Dashboards by Audience lists DSH ids, each with a buildable spec", () => {
  assert.ok(dashIds.length >= 4, `expected at least 4 dashboards, found ${dashIds.length}`);
  assert.equal(new Set(dashIds).size, dashIds.length, "dashboard ids must be unique");
  for (const id of dashIds) {
    const s = spec(id);
    assert.ok(s, `${id} has no "### ${id} —" spec`);
    for (const field of ["**Purpose:**", "**Audience and security group:**", "**Refresh:**", "**PII flag:**", "**Suppression:**"]) assert.ok(s.includes(field), `${id} spec is missing ${field}`);
    assert.ok(/^\| Worklet \|/m.test(s), `${id} spec needs a worklet table`);
    assert.ok(/\bSC-[12]\b/.test(s), `${id} spec must name its small-cell rule`);
    for (const m of s.matchAll(/\bKPI-\d{2}\b/g)) assert.ok(kpis.has(m[0]), `${id} names ${m[0]}, which is not a canonical KPI id`);
    for (const m of s.matchAll(/\bRPT-\d{2}\b/g)) assert.ok(reports.has(m[0]), `${id} names ${m[0]}, which is not in references/report-catalog.md`);
    for (const row of s.split("\n").filter((l) => /^\|/.test(l) && !/^\|\s*(Worklet|-)/.test(l))) {
      assert.ok(GENERIC_WORKLETS.some((w) => row.toLowerCase().includes(w.toLowerCase())), `${id}: worklet row "${row}" must use a generic worklet name (${GENERIC_WORKLETS.join(", ")})`);
    }
  }
});

test("the board dashboard is aggregate only, and the HR Director dashboard shows every KPI", () => {
  const board = spec("DSH-01");
  assert.ok(/PII-0 only/.test(board), "DSH-01 must be PII-0 only");
  assert.ok(!/\bRPT-\d{2}\b/.test(board), "DSH-01 must not carry a row-level report worklet");
  assert.ok(/\*\*Missouri:\*\*[^\n]*\n?[^\n]*Sunshine Law/.test(board), "DSH-01 must carry the Missouri public-records note");
  const director = spec("DSH-03");
  for (const id of kpis.keys()) assert.ok(director.includes(id), `DSH-03 must show ${id}`);
});

test("worklets are generic and tenant variance is flagged", () => {
  for (const w of GENERIC_WORKLETS) assert.ok(dashSection.includes(`| ${w} |`), `the generic worklet table must define "${w}"`);
  assert.ok(/\*\*Tenant variance\.\*\*[\s\S]*?\[CHECK LOCALLY:/.test(dashSection), "the tenant-variance note must carry a [CHECK LOCALLY] marker");
  assert.ok(dashSection.includes(CSV_FILE), `Dashboards by Audience must point to ${CSV_FILE}`);
});

// The Audience column (the last cell) of each row in the catalog's KPI Source Specs.
export function catalogAudiences(catalogText) {
  const at = catalogText.indexOf("## KPI Source Specs");
  const section = at >= 0 ? catalogText.slice(at).split(/\n## /)[0] : "";
  const out = new Map();
  for (const line of section.split("\n")) {
    const m = line.match(/^\|\s*(KPI-\d{2})\s*\|/);
    if (!m) continue;
    const cells = line.split("|").map((c) => c.trim()).filter((c, i, a) => i > 0 && i < a.length - 1);
    out.set(m[1], cells[cells.length - 1]);
  }
  return out;
}

test("fixture: catalogAudiences reads the last cell of each KPI Source Spec row", () => {
  const fx = "## KPI Source Specs\n\n| KPI id | KPI | Audience |\n|---|---|---|\n| KPI-01 | Headcount | HR Director, board (aggregate, SC-1) |\n\n## Next\n| KPI-02 | x | y |\n";
  assert.deepEqual([...catalogAudiences(fx)], [["KPI-01", "HR Director, board (aggregate, SC-1)"]]);
});

test("every KPI on the board and department head dashboards names that audience in its catalog source spec", () => {
  const aud = catalogAudiences(catalog);
  assert.equal(aud.size, kpis.size, "expected an Audience cell for every KPI id in the catalog");
  for (const [id, who] of [["DSH-01", /\bboard\b/i], ["DSH-02", /\bdepartment heads\b/i]]) {
    const ids = new Set([...spec(id).matchAll(/\bKPI-\d{2}\b/g)].map((m) => m[0]));
    assert.ok(ids.size > 0, `${id} names no KPI id`);
    for (const k of ids) assert.ok(who.test(aud.get(k) || ""), `${id} shows ${k}, but its KPI Source Spec audience in references/report-catalog.md ("${aud.get(k)}") does not include ${who.source.replace(/\\b/g, "")}`);
  }
});
