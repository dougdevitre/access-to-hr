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

| Audience | Show | Frequency |
|---|---|---|
| Board / commission | Headcount, vacancy rate, turnover, overtime cost, key risks | Quarterly — see references/hr-director-playbook.md |
| Department heads | Their vacancies, time to fill, turnover, overtime, leave usage | Monthly |
| HR Director | All core metrics + compliance metrics + operations metrics | Monthly |
| HR team | Business processes past due, open cases, data errors | Weekly |

### Dashboard Rules

- One page; trend lines over single numbers
- Show the definition under each chart
- Suppress groups under 5 people to protect privacy (rule SC-1 in references/report-catalog.md)
- **Missouri:** dashboards shared with the board may become public records — the Sunshine Law defines a public record as any record, written or electronic, retained by or of a public governmental body (RSMo 610.010(6)); include only aggregate data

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
| Definitions | One shared KPI dictionary, owned by HR analytics or HRIS |
| Changes | Version the definition; note the date it changed on every chart |
| Data quality | Monthly check of missing job profiles, EEO categories, termination reasons |
| Review | HR Director reviews targets annually |

---

## Sources

- 29 CFR 825.300 (FMLA employer notices), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/825?sectionnum=300&year=mostrecent
- Missouri RSMo 610.010 (Sunshine Law definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=610.010
- BLS, how to compute a firm's incidence rate (200,000-hour base): https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm (verified 2026-12-17 per facts/ledger.json `osha-incidence-rate`)
