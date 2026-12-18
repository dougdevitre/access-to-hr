# Records Management & Audit Readiness — Workday County HR Reference

## Overview

County government HR records are subject to the Missouri Sunshine Law (public disclosure, RSMo
Chapter 610), the State and Local Records Law (retention and disposal, RSMo 109.200 to 109.310),
federal employment law retention requirements, civil service appeal rights, union grievance
discovery, and EEOC/litigation hold obligations. Workday stores transactional data, but
HR must also manage documents outside Workday — and ensure both are defensible in any audit
or legal proceeding.

---

## Records Retention Schedule — County HR

### Federal Minimum Requirements

These are federal floors, plus one Missouri statutory floor: payroll and related records must be kept at least three calendar years for the Division of Employment Security (RSMo 288.130.1). The Missouri local records schedule (below) may require longer; keep whichever period is longest.

| Record Type | Retention Period | Authority |
|---|---|---|
| Personnel files (general) | No single federal period; depends on record type (e.g., for state and local governments, 2 years from the record or personnel action, whichever is later, or 2 years from termination for involuntarily terminated employees, under 29 CFR 1602.31; 3 years for FLSA payroll under 29 CFR 516.5). Many employers keep files 3+ years after separation as best practice; the Missouri local-records schedule may require longer | Various |
| Personnel and employment records (hiring, promotion, demotion, transfer, layoff, termination, pay, training selection, accommodation requests); EEO records / applicant data | 2 years from the date the record was made or the personnel action, whichever is later (state and local governments); 2 years from termination for an involuntarily terminated employee; if a charge or lawsuit is filed, keep all related records until final disposition | Title VII / EEOC (29 CFR 1602.31) |
| Payroll records (from the last date of entry) | At least 3 years | FLSA, 29 CFR 516.5(a) |
| Time cards / daily start-stop time records, wage rate tables | At least 2 years | FLSA, 29 CFR 516.6(a) |
| FMLA records | No less than 3 years | FMLA regulations (29 CFR 825.500(b)) |
| I-9 forms | Longer of: 3 years from hire OR 1 year after separation | IRCA; 8 CFR 274a.2(b)(2)(i)(A) |
| EEO-4 report (copy of the most recently filed report) | 3 years, at the central office | 29 CFR 1602.32 |
| OSHA 300/300A/301 | 5 years | OSHA |
| ACA records (hours of service, offers of coverage, 1094-C/1095-C) | 6 years recommended. The regulation sets no fixed number of years: records must be kept "so long as the contents thereof may become material in the administration of any internal revenue law" (26 CFR 1.6001-1(e)). Confirm the period with the county counselor, taking into account the IRS assessment period (26 U.S.C. 6501) | IRS / ACA (26 CFR 1.6001-1(e)) |
| Benefit plan documents | 6 years after filing (recommended; county plans exempt from ERISA) | ERISA 29 U.S.C. 1027 as a benchmark only: county plans are "governmental plans" (29 U.S.C. 1002(32)), and ERISA Title I does not apply to them (29 U.S.C. 1003(b)(1)). `[VERIFY: retention period for county benefit plan records — Missouri local records schedule; plan documents]` |
| COBRA notices | 6 years (recommended) | Best practice (mirrors ERISA 29 U.S.C. 1027; county plans exempt from ERISA; PHSA COBRA sets no retention period). County group health plans offer continuation coverage under the Public Health Service Act (42 U.S.C. 300bb-1(a); exceptions in 300bb-1(b)), not ERISA. `[VERIFY: retention period for continuation-coverage notices — Missouri local records schedule]` |
| Workers' comp records | 10 years (county practice, not a federal rule) `[VERIFY: Missouri local records schedule period]` | Practice + litigation risk |
| Pension / retirement records | Permanent (follow the Missouri Secretary of State local records retention schedule; LAGERS keeps the plan's own records) | Missouri local records schedule / plan documents (ERISA 29 U.S.C. 1027 does not apply to governmental plans such as LAGERS — 29 U.S.C. 1003(b)(1)) `[VERIFY: LAGERS and Missouri local records schedule]` |
| Union grievance records | 6 years | Best practice |
| Investigation records | 5 years after resolution | Best practice |

> **OSHA logs are a practice reference only.** The 5 years run from the end of the calendar year the
  records cover (29 CFR 1904.33), but federal OSHA does not cover counties (the OSH Act's "employer"
  excludes "any State or political subdivision of a State," 29 U.S.C. 652(5)); see
  references/compliance.md for State Plan status. Many counties keep these logs as a practice.

> ⚠️ Missouri local records law (RSMo ch. 109; Secretary of State local records retention schedules) may impose longer retention for some public records.
  The Sunshine Law governs public **access** to records, not how long they are kept. Retention and
  destruction are governed by the State and Local Records Law: records made or received by local
  officials "shall not be mutilated, destroyed, transferred, removed or otherwise damaged or disposed
  of ... except as provided by law" (RSMo 109.270). County charter or ordinance may add requirements.
  Consult the county counselor and records management officer.

> **Missouri Sunshine Law and personnel records.** A public governmental body may close "individually
  identifiable personnel records, performance ratings or records pertaining to employees or
  applicants for employment," but not "the names, positions, salaries and lengths of service" of
  employees (RSMo 610.021(13)). Requests must be acted on no later than the end of the third
  business day after the custodian receives them, with a detailed explanation if access is delayed
  (RSMo 610.023.3).

### Missouri-Specific Retention

The Missouri Secretary of State's Local Records program (RSMo 109.200-109.310) publishes retention
schedules for local governments, including counties. Look up the HR and personnel series in the
current county or general local-records schedule at sos.mo.gov. Do not rely on a series prefix
without checking it. A local records board advises on what local records are kept or disposed of,
and the records director, with the board's advice, issues directives to guide local officials on
destroying local records (RSMo 109.255).

---

## Workday as a Records System

### What Workday Stores

Workday maintains:
- **Worker history**: all job actions, pay changes, status changes (permanent; no deletion)
- **Time and payroll**: all approved timesheets and payroll runs
- **Benefits**: enrollment elections and coverage history
- **Leave**: all leave requests and approvals
- **Performance**: completed review cycles, goals, ratings
- **Documents**: HR-attached PDFs (disciplinary letters, offer letters, certifications)
- **Audit trail**: every transaction with user ID, timestamp, and reason code

### What Workday Does NOT Store

- I-9 forms (unless Workday's I-9 module is specifically configured)
- OSHA 300 log (external document)
- Workers' comp claim files (managed by carrier)
- Grievance files (maintain separately)
- Investigation case files (maintain in restricted folder; attach summary to Workday)
- Personnel files (Workday stores data; the formal personnel file may be physical or separate DMS)

---

## Document Management in Workday

### Document Categories Setup

Navigate: Documents > Document Categories > Create/Edit

Establish these categories with appropriate security:

| Category | Who Can View | Contents |
|---|---|---|
| General HR | HR Partners + Manager (limited) | Offer letters, performance reviews, general correspondence |
| Confidential — Medical | HR Director + Legal only | Medical certifications, accommodation documentation |
| Confidential — Investigation | HR Director + Legal only | Investigation reports, Skelly notices, IA findings |
| Disciplinary | HR Partner + Manager (limited) | Written warnings, suspension notices |
| Recruiting | Recruiting team | Application, interview notes, background check summary |
| Benefits | Benefits Admin + Employee | Benefits enrollment confirmations |
| Certifications | HR + Manager | Professional licenses, POST certs, training records |
| Payroll | Payroll team | Tax documents, direct deposit authorizations |

### Document Upload Best Practices

1. Use descriptive file names: `[LastName]_[FirstName]_[DocType]_[YYYYMMDD].pdf`
   - Example: `Smith_John_WrittenWarning_20250315.pdf`
2. Always upload as PDF (not Word — PDFs can't be edited)
3. Add a note to the document record with date, type, and brief description
4. Select the correct security category (don't put medical records in General HR)
5. Never upload a document that contains SSN, DOB, or financial account numbers unless in a restricted-access category

---

## Personnel File Management

### What Goes in the Personnel File

| Included | Not Included |
|---|---|
| Job application | I-9 (keep separate) |
| Offer letter | Medical records / doctor's notes (keep separate) |
| Performance reviews | Workers' comp claim files |
| Disciplinary letters | Background check investigative report |
| Commendations / awards | Payroll deduction records |
| Training records | EEOC charge and investigation records |
| Classification / reclassification notices | Union grievance files |
| Separation documentation | Polygraph records (if applicable) |

### Physical vs. Electronic Personnel Files

Many counties maintain both:
- **Workday**: transactional data + attached PDFs (primary system)
- **Physical file**: original signed documents, I-9 (required to be available for inspection)

Best practice: move to electronic-only where legally permissible. Missouri allows local
governments to keep personnel records electronically, with conditions:
- The head of a county department may transfer records to "photographic, video, or electronic
  processes," provided the reproduction meets standards set by the state records commission
  (Missouri, RSMo 109.120). A reproduction is "deemed to be an original record for all purposes" if it is
  equal in resolution to microfilm or electronic process produced under the standards in subsection 4 of RSMo 109.241, and it is admissible in evidence in all courts or administrative agencies (Missouri, RSMo 109.130)
- Before destroying scanned paper originals, the custodian must certify to the Secretary of State's
  records director that the electronic records will be preserved, retrievable and reproducible for
  their full retention period (Missouri, RSMo 109.241(4)), following SOS local-records standards
- Paper originals with a remaining retention period should not be destroyed until that certification
  is made, and then only as the local records schedule allows `[VERIFY: Missouri local records schedule / Secretary of State imaging standards — sos.mo.gov]`
- Federal rules, such as those for Form I-9, add their own requirements

In practice:
- Originals are scanned to PDF (to the state standards)
- System has access controls and audit trail
- Records can be produced on demand

---

## I-9 Compliance and Audit Readiness

### I-9 Storage Requirements

I-9 forms must be:
- Section 1 completed by the employee "at the time of hire" (no later than the first day of employment); Section 2 completed by the employer
  "within three business days of the hire" — within 3 business days after the first day of employment (e.g., Monday start → due Thursday) (8 CFR 274a.2(b)(1)(i)(A), (b)(1)(ii)(B))
- Retained for: 3 years from hire date OR 1 year after separation (whichever is later) (8 CFR 274a.2(b)(2)(i)(A))
- Available for inspection by ICE, DHS, or DOL within **3 business days** of a request: the employer gets "at least three business
  days notice" before an inspection (8 CFR 274a.2(b)(2)(ii))
- Kept **separate from the personnel file** (USCIS-recommended best practice, not a legal mandate; ICE inspectors see I-9s only — not the rest of the personnel file)

### I-9 Storage Options

| Method | Notes |
|---|---|
| Paper binder (alphabetical or by date) | Simple; hard to search; risk of physical loss |
| Electronic I-9 system (e.g., I9Advantage, Tracker I-9) | Best practice; audit trail; expiration alerts |
| Workday I-9 module (if configured) | Integrated; available in some Workday configurations |
| E-Verify (supplements but doesn't replace I-9) | Missouri: "All public employers shall enroll and actively participate in a federal work authorization program" (RSMo 285.530.3); "public employer" includes political subdivisions (RSMo 285.525(9)). Verify every employee hired after enrollment and "retain a copy of the dated verification report" (RSMo 285.530.4, as amended eff. Aug. 28, 2026). Federal contracts: the FAR E-Verify clause (48 CFR 52.222-54) goes in federal contracts over $150,000, with exceptions such as work only outside the U.S., performance under 120 days, or only commercially available off-the-shelf items (48 CFR 22.1803). A state or local government contractor may choose to verify only employees assigned to the contract (48 CFR 52.222-54). |

Reverification rules and a Workday expiration tickler: references/i9-everify.md.

### I-9 Self-Audit

Conduct annually or before any anticipated inspection:

1. Pull complete list of active employees (Workday headcount report)
2. Match against I-9 file — every active employee must have an I-9
3. Review each I-9 for:
   - Section 1 completed by employee at the time of hire (signed and dated on or before Day 1)
   - Section 2 completed by employer within 3 business days after the first day of employment
   - Documents are acceptable per List A/B/C
   - Reverification dates are tracked for temporary work authorization
4. Correct technical errors using proper correction procedures (strike-through + initials)
5. Never backdate or white out — it may increase liability under federal immigration law, and a knowingly false date can be criminal fraud

### Common I-9 Errors

| Error | Risk | Fix |
|---|---|---|
| Section 2 not completed within 3 business days | Violation; penalty per form | Train HR; automate a Day 3 (business day) reminder |
| Unacceptable documents accepted | Violation | Retrain on acceptable document lists |
| Reverification missed | Violation; employee may not be work-authorized | Set expiration alerts |
| Missing I-9 entirely | Violation | Conduct self-audit; complete I-9 if employee still active (cannot backdate) |
| White-out used | Increased liability (concealed correction) | Never use white-out; use strike-through and initials |

---

## Audit Response Playbook

When a government agency (EEOC, DOL, ICE, DWC, IRS) contacts the county:

### Step 1: Receipt and Routing (Day 1)
- All audit/investigative correspondence goes to HR Director AND county counselor immediately
- Do not respond without county counselor involvement
- Note the response deadline on the cover letter

### Step 2: Litigation Hold (If Investigation or Lawsuit)
- County counselor issues a legal hold notice
- HR freezes deletion of all relevant Workday records
- Notify IT: no routine data purging of affected records
- Preserve: emails, Workday data, physical files, relevant to the matter

### Step 3: Records Pull from Workday
- Work with IT/HRIS to pull requested data
- Common EEOC records request: all personnel records for charging party + comparators in same job classification
- Common DOL records request: payroll, timesheets, FMLA records (FLSA payroll and FMLA records are kept at least 3 years; time cards at least 2 — 29 CFR 516.5, 516.6, 825.500)
- Common ICE I-9 inspection: all I-9 forms for current employees + terminated employees within retention window

### Step 4: Review Before Producing
- County counselor reviews all records before producing to the agency
- Remove any attorney-client privileged communications
- Verify no over-production (producing records outside the scope of the request)

### Step 5: Document Your Response
- Keep a log of everything produced: date, to whom, what records, quantity
- Confirm receipt from the agency

---

## Workday Audit Trail Features

Workday maintains a complete transaction history that is valuable in audits and litigation:

### Accessing the Audit Trail

**Worker History**: Worker Profile > Actions > Worker History
- Shows every job action, pay change, leave, with date, time, and user who made the change
- Cannot be altered or deleted

**Business Process History**: Monitor > Business Process > All Business Processes
- Shows all transactions, approvals, and who approved what and when

**Audit Report**: Reports > System > Audit Trail
- Searchable by user, date range, and type of action
- Shows login history, data access, and changes

> In litigation, Workday's audit trail has been used to prove that a termination decision was
  made before (or after) an employee's protected activity. Preserve this data carefully.

---

## Records Management KPIs

| KPI | Target | Source |
|---|---|---|
| I-9 completion rate (active employees) | 100% | I-9 self-audit |
| I-9 accuracy rate (no uncorrected errors) | >98% | I-9 self-audit |
| Documents uploaded with correct security category | 100% (spot check quarterly) | Workday document audit |
| Records retention schedule reviewed | Annually | HR admin log |
| Response to EEOC charge within deadline | 100% | HR/Legal log |
| Litigation hold compliance | 100% when issued | Legal hold log |
| Personnel file completeness (required documents present) | >98% | Annual file audit |

---

## Sources

Checked 2026-12-17.

- 29 CFR 1602.31 (records retention, political jurisdictions), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1602?sectionnum=31&year=mostrecent
- 29 CFR 1602.32 (EEO-4 filing and copy retention), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1602?sectionnum=32&year=mostrecent
- 29 CFR 516.5 (FLSA records kept 3 years), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/516?sectionnum=5&year=mostrecent
- 29 CFR 516.6 (FLSA records kept 2 years), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/516?sectionnum=6&year=mostrecent
- 29 CFR 825.500 (FMLA recordkeeping), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/825?sectionnum=500&year=mostrecent
- 8 CFR 274a.2 (Form I-9 rules), annual edition 2025-01-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/8/274a?sectionnum=2&year=mostrecent
- 29 CFR 1904.33 (OSHA log retention), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1904?sectionnum=33&year=mostrecent
- 29 U.S.C. 652 (OSH Act definitions), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/652?link-type=html
- 29 U.S.C. 1002 (ERISA definitions, governmental plan), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/1002?link-type=html
- 29 U.S.C. 1003 (ERISA coverage exceptions), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/1003?link-type=html
- 42 U.S.C. 300bb-1 (continuation coverage, state and local government plans), read 2026-12-17: https://www.govinfo.gov/link/uscode/42/300bb-1?link-type=html
- Missouri RSMo 610.021 (closed records), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=610.021
- Missouri RSMo 610.023 (custodian; response time), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=610.023
- Missouri RSMo 109.120 (records reproduced electronically), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=109.120
- Missouri RSMo 109.130 (reproduced records deemed original), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=109.130
- Missouri RSMo 109.200 (State and Local Records Law), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=109.200
- Missouri RSMo 109.255 (local records board; destruction directives), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=109.255
- Missouri RSMo 109.270 (records not to be destroyed except as provided by law), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=109.270
- Missouri RSMo 285.525 (E-Verify definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.525
- Missouri RSMo 285.530 (E-Verify, public employers), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.530
- Missouri RSMo 109.241 (Local agency head, duties of), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=109.241
- Missouri RSMo 288.130 (Employer records), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=288.130
- 48 CFR 22.1803 (E-Verify clause prescription), read 2026-12-17: https://www.govinfo.gov/link/cfr/48/22?sectionnum=1803&year=mostrecent
- 48 CFR 52.222-54 (Employment Eligibility Verification clause), read 2026-12-17: https://www.govinfo.gov/link/cfr/48/52?sectionnum=222-54&year=mostrecent
- Missouri RSMo 109.310 (Records, how destroyed — rules and regulations to supersede existing law and regulations), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=109.310
