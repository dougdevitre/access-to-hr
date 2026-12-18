# HR KPIs, Metrics & Dashboards — Workday County HR Reference

## Overview

A KPI is useful only if it is defined the same way every time, pulled from the same source,
and reviewed by someone who can act on it. This file defines the core county HR metrics,
how to calculate each one from Workday, and how to set a baseline before setting a target.

**KPI ids:** each metric below has a stable id (`KPI-01` to `KPI-27`). This file is the
canonical home for the ids, names and formulas; dashboards, board packets and change requests
cite the id. The report that supplies each KPI's numbers (business object, fields, prompts,
schedule, audience, PII flag and small-cell rule) is specified in references/report-catalog.md
("KPI Source Specs"), with the action reports `RPT-01` to `RPT-12`. Ids are never reused or
renumbered; a new metric takes the next unused id.

**Benchmarks:** this file does not publish industry benchmark numbers. Public-sector
benchmarks vary by source, year and county size. Set targets from your own baseline (one to
four quarters of data), then compare with peer counties or a published survey you can cite.

---

## Setting a Baseline

1. Pick the metric and write its definition (numerator, denominator, time period, exclusions)
2. Build or select the Workday report from its spec in references/report-catalog.md; save it with the KPI id and definition in the description
3. Pull at least 4 quarters of history if available
4. Note anything unusual (a layoff, a hiring freeze, a system change)
5. Set a target only after the baseline is stable; record who approved it

---

## Core Workforce Metrics

| Id | Metric | Formula | Workday source |
|---|---|---|---|
| KPI-01 | Headcount | Active workers on the last day of period | Reports > Headcount by Organization |
| KPI-02 | FTE | Sum of FTE for active workers | Headcount report with FTE field |
| KPI-03 | Vacancy rate | Vacant funded positions ÷ total funded positions | Position report reconciled to Finance (RPT-09) |
| KPI-04 | Turnover rate (annual) | Separations in 12 months ÷ average headcount | Terminations report + headcount |
| KPI-05 | Voluntary turnover rate | Voluntary separations ÷ average headcount | Terminations report by reason |
| KPI-06 | First-year turnover | Separations within 12 months of hire ÷ hires in the period | Terminations by length of service |
| KPI-07 | Retirement eligibility (next 5 years) | Workers eligible to retire within 5 years ÷ headcount | Requires retirement eligibility data — see references/workforce-planning.md |
| KPI-08 | Average tenure | Mean years of service | Worker report |

## Talent Acquisition Metrics

| Id | Metric | Formula | Workday source |
|---|---|---|---|
| KPI-09 | Time to fill | Requisition approved → offer accepted (days) | Recruiting report |
| KPI-10 | Time to hire | Application → offer accepted (days) | Recruiting report |
| KPI-11 | Offer acceptance rate | Offers accepted ÷ offers extended | Offer report |
| KPI-12 | Applicants per posting | Applications ÷ postings | Recruiting report |
| KPI-13 | Hiring manager satisfaction | Survey score | Survey tool |

## Compensation & Benefits Metrics

| Id | Metric | Formula | Workday source |
|---|---|---|---|
| KPI-14 | Average compa-ratio | Pay ÷ range midpoint | Compensation report |
| KPI-15 | Range penetration | (Pay − min) ÷ (max − min) | Compensation report |
| KPI-16 | Overtime as % of payroll | OT pay ÷ total pay | Payroll results |
| KPI-17 | Benefits cost per employee | Total employer benefits cost ÷ headcount | Finance + Workday |
| KPI-18 | Open enrollment completion | Open enrollment events submitted ÷ eligible workers (plan year) | OE report (RPT-10) |

## Compliance & Risk Metrics

| Id | Metric | Formula | Workday source |
|---|---|---|---|
| KPI-19 | I-9 timeliness | Section 2 on time ÷ hires | I-9 system |
| KPI-20 | FMLA notice timeliness | Notices within 5 business days ÷ notices due (eligibility and designation notices are due within 5 business days, absent extenuating circumstances; 29 CFR 825.300(b)(1), (d)(1)) | HR leave log (RPT-04) |
| KPI-21 | Terminated users with active access | Count | Security audit report (RPT-07) |
| KPI-22 | Grievances filed | Count by unit and topic | Labor relations log (RPT-11) |
| KPI-23 | WC lost-time rate (per 100 FTE) | Lost-time claims × 200,000 ÷ hours worked (OSHA/BLS incidence-rate formula; 200,000 = 100 full-time workers × 2,000 hours) | WC carrier report |

## HR Operations Metrics

| Id | Metric | Formula | Workday source |
|---|---|---|---|
| KPI-24 | Self-service rate | Transactions started by employee/manager ÷ all transactions | Business process report by initiator |
| KPI-25 | Business processes past due | Count in progress beyond SLA | Monitor > Business Process > In Progress |
| KPI-26 | Review completion | Completed reviews ÷ eligible workers | Review cycle report |
| KPI-27 | HR staff ratio | HR FTE ÷ county FTE (per 100) | Headcount by org |

---

## Dashboards by Audience

Each audience gets one dashboard, specified below with a stable id (`DSH-01` to `DSH-04`).
A dashboard shows KPIs by their `KPI-xx` id and action lists by their `RPT-xx` id
(references/report-catalog.md); it never defines a metric of its own. The definitions live in
the KPI dictionary, `templates/kpi-dictionary.csv`, one row per KPI id in this file. Dashboard
ids follow the same rule as KPI and report ids: never reused or renumbered.

| Id | Audience | Show | Refresh | PII flag |
|---|---|---|---|---|
| DSH-01 | Board / commission | Headcount, vacancy rate, turnover, overtime cost, key risks | Quarterly — see references/hr-director-playbook.md | PII-0 only |
| DSH-02 | Department heads | Their vacancies, time to fill, turnover, overtime, review completion | Monthly | PII-0, own organization |
| DSH-03 | HR Director | All core metrics + compliance metrics + operations metrics | Monthly | PII-0; drill-down to PII-1 and PII-2 action lists |
| DSH-04 | HR team | Business processes past due, action lists, open cases, data errors | Weekly | PII-1 and PII-2 action lists |

### Building a Dashboard Spec

Each spec below gives the worklets, KPI ids, refresh, security group and suppression rule.
The worklet names are generic on purpose:

| Generic worklet | What it shows |
|---|---|
| KPI worklet | One KPI's current value, the prior period and the definition from the KPI dictionary |
| Trend worklet | One KPI over at least four periods (a trend line, not a single number) |
| Breakout worklet | One KPI split by organization, job family or unit, with SC-1 applied |
| Report worklet | A row-level action list from an `RPT-xx` spec, for its named audience only (SC-2) |
| Text worklet | Definitions, the as-of date, suppression notes and the HR Director's narrative |

> **Tenant variance.** Workday tenants differ in which dashboard and worklet types they have,
> what they are called and who can build them. Map each generic worklet to what the tenant
> offers `[CHECK LOCALLY: the tenant's dashboard and worklet types, and who may create and share them; confirm with the HRIS administrator]`.
> Every data source and field name comes from the KPI's source spec in
> references/report-catalog.md and is `[CHECK LOCALLY]` there. Do not invent worklet or
> data-source names.

### DSH-01 — Board / commission workforce dashboard

**Purpose:** a one-page quarterly view of the workforce for the governing body.
**Audience and security group:** HR Director prepares; the HR Director and the county
administrator or presiding commissioner approve before it goes in the board packet
`[CHECK LOCALLY: who approves board packet items]`. Build and edit access: a role-based
HR analytics or HRIS security group only `[CHECK LOCALLY: the tenant's role-based security group for dashboard authors]`.
Board members receive the published page, not tenant access.
**Refresh:** quarterly, as of the last day of the quarter; frozen once published (a later
correction is a new version, noted on the page).
**PII flag:** PII-0 only. No report worklet, no drill-down to rows, no names or employee IDs.
**Scope:** this dashboard is the core subset. The written quarterly board report in
references/hr-director-playbook.md may carry more aggregate KPIs (for example time to fill,
offer acceptance, compliance and self-service); each still needs a KPI id and SC-1.

| Worklet | KPI ids | Breakout |
|---|---|---|
| KPI worklet + trend worklet: headcount and FTE | KPI-01, KPI-02 | County total; by department only where every cell passes SC-1 |
| KPI worklet + trend worklet: vacancy rate | KPI-03 | By department (SC-1) |
| KPI worklet + trend worklet: turnover and voluntary turnover | KPI-04, KPI-05 | County total; department breakout only where SC-1 allows |
| KPI worklet + trend worklet: overtime as % of payroll | KPI-16 | By department (SC-1 for the counts behind it) |
| KPI worklet: benefits cost per employee (annual, when available) | KPI-17 | County total |
| Text worklet: key risks | None (narrative) | No person, case or claim is described |

**Suppression:** SC-1 on every count and rate, including the complementary cell that would let
a reader work out a hidden one. Never show leave, grievance, discipline, workers'
compensation or immigration detail by department: a small department can point to one person.
**Records:** **Missouri:** a board dashboard is retained by the county, so it may be requested
under the Sunshine Law (RSMo 610.010(6)); publish only PII-0 aggregates, and keep the
version that went to the board. The custodian and the county counselor decide any closure. Other
states: check your state's public records law before the dashboard leaves HR.

### DSH-02 — Department head dashboard

**Purpose:** each department head sees their own organization's staffing and workload.
**Audience and security group:** department heads, each scoped to their own supervisory
organization through a role-based security group `[CHECK LOCALLY: the tenant's role-based group and organization scoping for department heads]`.
Never a person-based group and never all managers.
**Refresh:** monthly, as of the last day of the month.
**PII flag:** PII-0, own organization only.

| Worklet | KPI ids | Breakout |
|---|---|---|
| KPI worklet: headcount and vacancy rate | KPI-01, KPI-03 | Own organization |
| Trend worklet: time to fill | KPI-09 | Own organization |
| KPI worklet + trend worklet: turnover and voluntary turnover | KPI-04, KPI-05 | Own organization (SC-1) |
| Trend worklet: overtime as % of payroll | KPI-16 | Own organization |
| KPI worklet: review completion (during the review cycle) | KPI-26 | Own organization |
| Text worklet: definitions and as-of date | None | |

**Suppression:** SC-1 for every count and rate; in a small organization, show the county total
next to a suppressed value rather than the value. **Leave usage is not on this dashboard:** there
is no KPI id for it, and leave counts by department can point to a person (RPT-03 is PII-2).
If the county wants a leave-usage measure, give it the next unused KPI id here and in the KPI
dictionary, an aggregate source spec in references/report-catalog.md and SC-1 before adding it.
Action lists (RPT-01, RPT-02, RPT-06 and RPT-12 rows, and the RPT-10 count) reach department
heads through their own report schedules, filtered to their organization, not through this
dashboard.

### DSH-03 — HR Director dashboard

**Purpose:** the full monthly view for HR leadership: every KPI in this file.
**Audience and security group:** the HR Director and a role-based HR leadership group
`[CHECK LOCALLY: the tenant's role-based group for HR leadership]`.
**Refresh:** monthly; KPIs with an annual or quarterly schedule in their source spec show
their latest value with its as-of date.
**PII flag:** the KPI worklets are PII-0. A drill-down to a row list is a report worklet
that inherits the `RPT-xx` flag and audience; drill-downs that reach PII-2 rows (RPT-03, RPT-04,
RPT-05, RPT-07, RPT-11) are shown only if the HR Director is in that report's named audience.

| Worklet | KPI ids |
|---|---|
| KPI worklets + trend worklets: core workforce | KPI-01, KPI-02, KPI-03, KPI-04, KPI-05, KPI-06, KPI-07, KPI-08 |
| KPI worklets + trend worklets: talent acquisition | KPI-09, KPI-10, KPI-11, KPI-12, KPI-13 |
| KPI worklets + trend worklets: compensation and benefits | KPI-14, KPI-15, KPI-16, KPI-17, KPI-18 |
| KPI worklets + trend worklets: compliance and risk | KPI-19, KPI-20, KPI-21, KPI-22, KPI-23 |
| KPI worklets + trend worklets: HR operations | KPI-24, KPI-25, KPI-26, KPI-27 |
| Breakout worklets by department | Any KPI above except KPI-07, KPI-19, KPI-20 and KPI-21, under SC-1 |
| Report worklets (drill-down) | The action list behind a KPI, under its `RPT-xx` audience |

**Suppression:** SC-1 on every breakout. KPI-07 stays aggregate and is never used in a
decision about a person. KPI-19 and KPI-20 are county-wide rates only, and KPI-21 is a single
county-wide count (from RPT-07).

### DSH-04 — HR team operations dashboard

**Purpose:** the weekly work queue: what is overdue and who in HR acts on it.
**Audience and security group:** HR staff, each report worklet limited to the audience its
`RPT-xx` spec names (for example, RPT-03 and RPT-04 to the HR leave/ADA group only)
`[CHECK LOCALLY: the tenant's role-based HR security groups]`.
**Refresh:** weekly; a report worklet whose spec runs daily (RPT-04, RPT-07, RPT-10 during open
enrollment) refreshes on that schedule.
**PII flag:** PII-1 and PII-2 report worklets; each keeps its spec's flag.

| Worklet | KPI or report ids |
|---|---|
| KPI worklet: business processes past due | KPI-25 |
| KPI worklet: terminated users with active access | KPI-21 (from RPT-07) |
| Report worklets: action lists | RPT-01, RPT-02, RPT-03, RPT-04, RPT-05, RPT-06, RPT-07, RPT-10 (during open enrollment), RPT-12 |
| Report worklet: open HR cases | None yet `[CHECK LOCALLY: the case system and whether it can feed a worklet]` |
| Report worklet: data errors | None yet: spec the data quality check (see KPI Governance) as the next unused `RPT-xx` id before building it |

**Suppression:** SC-2: rows go only to the named audience and are never summarized for anyone
else except through SC-1. Report worklets show what HR needs to act, not a finding about the
person; follow-up notices are private and neutral (references/report-catalog.md, rule 6).

### Dashboard Rules

- One page; trend lines over single numbers
- Show the definition under each chart, taken from the KPI dictionary with its version
- Suppress groups under 5 people to protect privacy (rule SC-1 in references/report-catalog.md)
- A KPI on a dashboard is named by its id; a new metric gets a KPI id here and a row in
  the KPI dictionary first
- **Missouri:** dashboards shared with the board may become public records — the Sunshine Law defines a public record as any record, written or electronically stored, retained by or of a public governmental body (RSMo 610.010(6)); include only aggregate data

---

## Scheduling Reports

Schedule the top monthly reports to run automatically (report > Related Actions > Schedule
Report). Send to a restricted distribution, not to all managers, when a report contains PII.
The schedule and audience for each report are in its spec in references/report-catalog.md.

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

---

## KPI Governance

| Item | Practice |
|---|---|
| Definitions | One shared KPI dictionary (`templates/kpi-dictionary.csv`: numerator, denominator, period, exclusions, source, owner, version; targets blank until approved), owned by HR analytics or HRIS |
| Changes | Version the definition; note the date it changed on every chart |
| Data quality | Monthly check of missing job profiles, EEO categories, termination reasons |
| Review | HR Director reviews targets annually |

---

## Sources

- 29 CFR 825.300 (FMLA employer notices), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/825?sectionnum=300&year=mostrecent
- Missouri RSMo 610.010 (Sunshine Law definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=610.010
- BLS, how to compute a firm's incidence rate (200,000-hour base): https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm (verified 2026-12-17 per facts/ledger.json `osha-incidence-rate`)

Checked 2026-12-18.
