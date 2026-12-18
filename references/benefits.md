# Benefits, COBRA, ACA & Open Enrollment — Workday County HR Reference

## Overview

County benefits usually combine a group health plan (insured, self-funded or a pool), a
defined benefit retirement plan (in Missouri, often LAGERS), an optional deferred
compensation plan, and life and disability coverage. Workday holds eligibility and elections
and feeds carriers through integrations. Most benefits errors are eligibility errors or
integration errors.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. Plan documents control
  benefits. Government plans follow different federal rules than private plans in some areas
  (for example, COBRA for state and local government plans is administered by CMS, not DOL).
  Check with your benefits counsel, your state labor agency or an employment attorney — for a
  county, usually the county counselor — on any eligibility dispute.

---

## Government Plans — What Is Different

| Topic | Private employer | County government |
|---|---|---|
| ERISA | Usually applies | Governmental plans are generally exempt (29 U.S.C. 1003(b)(1)): ERISA Title I does not cover plans a county maintains for its employees ("governmental plan" defined at 29 U.S.C. 1002(32)) |
| COBRA | DOL / ERISA | Public Health Service Act; CMS has jurisdiction for state and local government employers |
| Retirement | 401(k) common | Defined benefit plan (e.g., LAGERS in Missouri) plus 457(b) deferred comp common |
| Plan changes | Employer decision | Often needs board or commission approval and budget action |
| Union contracts | Sometimes | Premium share and plan design may be bargained |

---

## COBRA (State and Local Government Plans)

Per the CMS COBRA fact sheet:

| Item | Rule |
|---|---|
| Covered employers | Group health plans of employers with 20 or more employees in the prior year; CMS administers COBRA for state and local government employers |
| Initial qualifying event | Covered employee's termination or reduction of hours |
| Other qualifying events | Death, divorce or legal separation, Medicare entitlement, dependent child losing eligibility |
| Duration | Up to 18 months after termination or reduction of hours (29 months if a qualified beneficiary is SSA-determined disabled during the first 60 days and notice is given before the 18 months end; 36 months from the original event if a second qualifying event occurs within the 18 months); up to 36 months for death, divorce or legal separation, Medicare entitlement, or a dependent child losing eligibility |
| Premium | Up to 102% of plan cost; up to 150% during the disability extension months |
| Employer → plan administrator notice | Within 30 days of the qualifying event (for example, employee's death) |
| Administrator → beneficiaries | Within 14 days after the administrator receives notice |
| Beneficiary notice of divorce or similar event | Within 60 days |
| First premium | Within 45 days after the COBRA election |
| Election period | At least 60 days, ending no earlier than 60 days after the later of loss of coverage or the date of the election notice (42 U.S.C. 300bb-5(a)(1)); not stated on the CMS fact sheet |
| State continuation (Missouri) | Missouri RSMo 376.428 requires COBRA-style continuation in a group health insurance policy issued in Missouri, but only for people who are not subject to the continuation provisions of ERISA or Title XXII of the Public Health Service Act (RSMo 376.428.4). A county plan covered by the PHSA follows the PHSA; RSMo 376.428 can matter for an insured plan of a county with fewer than 20 employees. Ask benefits counsel how it applies to each county plan, insured or self-insured |

### COBRA in Workday

- The termination or reduction-in-hours event should start the COBRA event in Workday or in
  the COBRA vendor feed. Check the integration log weekly.
- When the county is both employer and plan administrator, the combined notice timeline is
  44 days from the qualifying event (or loss of coverage) under the DOL ERISA rule
  (29 CFR 2590.606-4(b)(2)); for a county plan this equals the PHSA's 30 + 14 days above
  (42 U.S.C. 300bb-6). The PHSA itself states the 30-day employer notice and the administrator's
  duty to notify but does not set a combined deadline, and the DOL rule does not govern county
  plans directly. Safe practice: send the election notice within 44 days of the qualifying event,
  and confirm the county's timeline with benefits counsel or the COBRA vendor.
- Keep proof of mailing for every COBRA notice.

---

## ACA Employer Requirements

| Item | Rule | Source |
|---|---|---|
| Applicable large employer (ALE) | At least 50 full-time employees, including full-time equivalents, on average in the prior year | IRS ALE Information Center |
| Full-time employee | Averages at least 30 hours/week or 130 hours/month | 26 CFR 54.4980H-1(a)(21) (an average of at least 30 hours of service per week in a calendar month; 130 hours of service in a month is treated as the monthly equivalent) |
| Reporting | Form 1094-C (transmittal) and Form 1095-C (per employee) | IRS ALE Information Center |
| Due dates | For calendar year 2026 coverage: furnish Form 1095-C to full-time employees by March 2, 2027 (automatically extended from January 31; no further extension). File with the IRS by March 1, 2027 on paper or March 31, 2027 electronically; electronic filing is required at 10 or more information returns in total. The instructions also describe an alternative: a website notice plus furnishing on request. Check the instructions for which individuals it covers. Recheck the dates each year | IRS Instructions for Forms 1094-C and 1095-C (2026) |
| Affordability percentage | The required contribution percentage used to decide whether employer coverage is affordable: 9.96% of household income for plan years beginning in 2026 (IRS Rev. Proc. 2025-25); 10.22% for plan years beginning in 2027 (IRS Rev. Proc. 2026-26). Updated every year: check the next Revenue Procedure before open enrollment. Ask the benefits advisor which affordability safe harbor the county uses | IRS Rev. Proc. 2025-25; Rev. Proc. 2026-26 |

Variable-hour, seasonal and temporary employees: see references/seasonal-temp-workforce.md
for measurement periods.

### Workday ACA Setup Checks

- Every worker has an ACA status (full-time, variable-hour, seasonal)
- Measurement, administrative and stability periods match the county's written method
- 1095-C codes reconcile to actual offers of coverage before forms go out
- Run a test 1095-C file before year-end

---

## Open Enrollment

Plan design, rates, eligibility rules, employer contributions and default elections are the
county's decisions (the governing body, the plan documents, the MOU and the carriers). This
section helps HR test, run and reconcile them in Workday; it never sets them. Every rate in a
test comes from the approved rate sheet, never from memory or an estimate.

### Timeline (Typical)

| Weeks before OE | Task |
|---|---|
| 16–12 | Renewal from carriers; board approval of rates and plan changes |
| 10–8 | Configure new plan year in Workday (sandbox first); update rates and eligibility rules. Pre-launch checks: "OE Launch and Close Runbook" below |
| 6 | Test elections for sample employees in each eligibility group: build and run the "OE Test Matrix (Sandbox)" below and get it signed before launch |
| 4 | Communications launch (see references/hr-communications.md) |
| 0 | OE opens: Benefits > Open Enrollment event. Launch steps and headcount check: "OE Launch and Close Runbook" |
| +2–3 | OE closes; non-completers default per plan rules. While OE is open, the benefits team sends private reminders from `RPT-10` (open enrollment non-completers; spec in references/report-catalog.md). Close and post-close steps: "OE Launch and Close Runbook" |
| +4 | Send carrier files; reconcile; confirm deductions for first pay period of new plan year. Reconcile before the first file goes out: "Carrier File Reconciliation (Before the First File)" |

### Common OE Errors

| Error | Effect | Prevention |
|---|---|---|
| Rates entered for wrong coverage tier | Wrong deductions | Two-person rate review (in the test matrix below) |
| Eligibility rule excludes a bargaining unit | Employees can't enroll | Test one employee per unit (a matrix row per unit) |
| Dependent verification not required | Ineligible dependents on plan | Require documents for new dependents (checked in the reconciliation below) |
| Carrier file sent before corrections | Coverage mismatches | Reconcile before first file ("Carrier File Reconciliation" below) |

### OE Test Matrix (Sandbox)

Run the matrix in the sandbox after the new plan year is configured and before the event is
launched in production (references/system-administration.md, "Releases and Sandbox"). Use test
workers only (for example "Test Worker A"), never a real person's data, and no real Social
Security numbers: a sample record uses `[SSN]` or the test value the HRIS administrator assigns.
Test data and results stay with the benefits team and HRIS (references/privacy-and-redaction.md).

**How to build it.** One test worker per combination the county actually has. Not every
combination exists; drop the ones the plan documents rule out and note why.

- Each eligibility group (benefit group) in the plan documents
- Each bargaining unit, and non-represented staff (premium share and plan design may be bargained)
- Each coverage tier the plans offer (for example employee only, employee plus spouse, employee
  plus children, family) `[CHECK LOCALLY: the tiers in the county's plans]`
- Full-time and part-time, and each ACA status the county uses (full-time, variable-hour,
  seasonal; see "ACA Employer Requirements" above and references/seasonal-temp-workforce.md)
- A new hire still in the waiting period, if the plan has one `[CHECK LOCALLY: waiting period in the plan documents]`
- An employee on leave (paid and unpaid), so the event reaches them and the deduction rule for
  leave is right
- An employee with a mid-year life event pending when OE launches ("Life Events" below)
- A retiree or COBRA participant, only if the county administers their coverage in Workday
- An employee in a waiver or opt-out cash design, only if the county offers one `[CHECK LOCALLY: whether the county offers a waiver or opt-out cash design]`

**Table template.** Fill one row per test worker. The expected figures come from the approved
rate sheet and the plan documents, entered before the test is run.

| Test ID | Profile (group, unit, tier, status) | Expected eligible plans | Expected tier choices | Expected employee deduction per pay period (approved rate sheet) | Expected employer cost | Result (pass or fail, and what differed) | Tester | Date |
|---|---|---|---|---|---|---|---|---|
| OE-01 | [ELIGIBILITY GROUP], [UNIT], [TIER], [FULL-TIME OR PART-TIME], [ACA STATUS] | [PLANS] | [TIERS] | [AMOUNT FROM RATE SHEET] | [AMOUNT FROM RATE SHEET] | [PASS OR FAIL] | [TESTER ROLE] | [DATE] |
| OE-02 | [NEW HIRE IN WAITING PERIOD] | [PLANS] | [TIERS] | [AMOUNT FROM RATE SHEET] | [AMOUNT FROM RATE SHEET] | [PASS OR FAIL] | [TESTER ROLE] | [DATE] |
| OE-03 | [EMPLOYEE ON LEAVE] | [PLANS] | [TIERS] | [AMOUNT FROM RATE SHEET] | [AMOUNT FROM RATE SHEET] | [PASS OR FAIL] | [TESTER ROLE] | [DATE] |

**For each test worker, check:** the event reaches the worker (or correctly does not); only the
eligible plans and tiers appear; the employee deduction per pay period and the employer cost
match the rate sheet for that tier; a waived election produces no deduction; a default lands
where the plan rules say; and a dependent added in the test asks for verification documents.

**Pass rule and sign-off.**

1. A row passes only when every expected item matches the approved rate sheet and the plan
   documents. Any difference is a fail, however small.
2. Two-person rate review: one person enters the rates, a second person checks every tier of
   every plan against the rate sheet and initials it.
3. After any fix, rerun the failed row and every row that uses the same plan, rate table or
   eligibility rule.
4. Sign-off: the benefits lead and payroll sign and date the matrix before launch. Keep it with
   the release regression script (references/system-administration.md).

### OE Launch and Close Runbook

Owners are roles; the county assigns them `[CHECK LOCALLY: who fills each role]`. Dates for
the event and the enrollment window come from the county's calendar `[CHECK LOCALLY: OE event dates and enrollment window on the county's calendar]`.

**Pre-launch**

1. Benefits lead and payroll: test matrix signed ("OE Test Matrix (Sandbox)" above).
2. Benefits lead: plan year configured in production as tested, and the approved rates loaded
   (same two-person review as the matrix).
3. HRIS: eligibility rules match the plan documents and the MOU for each group and unit.
4. HRIS: event dates, enrollment window, coverage begin date and the default rule for each plan
   set: which plans carry over (passive) and which must be elected again (active), as the plan
   documents say `[CHECK LOCALLY: passive or active enrollment, and the default, for each plan]`.
5. Communications lead: campaign ready (references/hr-communications.md, "Open Enrollment
   Communication Campaign"), including how employees ask for help.
6. Benefits lead: help desk staffed, with a script for common questions and a way to reach
   employees without regular computer access.
7. HRIS: security roles checked, so only the benefits team and HRIS can see elections
   (references/system-administration.md, "Sensitive Data to Restrict").

**Launch**

8. HRIS: launch the Open Enrollment event (Benefits > Open Enrollment event) for the eligible
   population.
9. HRIS and benefits lead: compare the count of workers who received the event with the
   eligible headcount by group and unit; explain every difference before announcing.
10. Benefits lead: spot-check a few real events against the matrix (plans, tiers, costs shown).

**During**

11. Benefits team: private reminders to non-completers from `RPT-10`; department heads get
    counts only (references/report-catalog.md).
12. HRIS: monitor business process errors and integration events daily, and fix the source
    data in Workday (references/system-administration.md, "Integration Error Routine").
13. Benefits team: help employees who need it, including accommodations (alternate formats,
    an interpreter, sit-down help) and employees on leave, who may need mailed materials.

**Close**

14. HRIS: close the enrollment window on the set date.
15. Benefits lead: process defaults for non-completers per each plan's rules.
16. Benefits lead: review exceptions (errors, incomplete events, unverified dependents).
17. Benefits lead: accept late requests only as the plan rules allow, and record why; a
    mid-year change follows "Life Events" below.

**Post-close**

18. Benefits team: run an election audit report (counts by plan and tier, waivers, defaults;
    report spec `RPT-13` in references/report-catalog.md) and review outliers.
19. Benefits team: follow up on dependent verification and on evidence of insurability (EOI)
    still pending; pending EOI coverage stays pending until the carrier approves it.
20. Benefits lead: reconcile before the first carrier file ("Carrier File Reconciliation"
    below).
21. Payroll and benefits: check deductions on the first payroll of the new plan year against
    the elections and rate sheet (references/time-tracking-payroll.md, "Payroll Calendar
    Essentials").
22. Benefits lead: confirm new offers of coverage are coded for the next Form 1095-C ("Workday
    ACA Setup Checks" above).

### Carrier File Reconciliation (Before the First File)

Run this before the first carrier file after OE goes out, and again whenever a file is rejected.
Carrier files go through the benefits carrier integrations (references/vendor-hr-technology.md,
"HR Technology Stack Map", and references/system-administration.md, "Integrations").

| Check | Compare | What to look for |
|---|---|---|
| Counts by plan and tier | Workday elections (`RPT-13` counts) vs the carrier file vs payroll deductions | The same number of enrollees in each plan and tier in all three |
| Terminations | Separated workers and dependents who aged out or lost eligibility | Coverage end dates match the plan rules; COBRA events started (see "COBRA" above) |
| New dependents | Dependents added at OE | Verification status; unverified dependents handled as the plan rules say |
| Waived | Workers who waived | Not on the carrier file; no deduction |
| COBRA population | COBRA participants, if the county or its vendor sends them | On the right file with the right coverage |
| EOI pending | Elections waiting on evidence of insurability | Not sent as approved; sent at the prior or guaranteed amount, or flagged as pending, as the carrier's rules say |
| Rejects and errors | The carrier's error or reject report | Each reject logged, fixed in Workday, and resent; no hand edits to the file |

**Rules**

- **Zero unexplained differences.** Every count difference is explained and fixed, or
  documented with the reason, before the file goes out.
- **Fix in Workday, not in the file.** A correction made only in the carrier file is lost on the
  next run and leaves Workday wrong.
- **No ad hoc corrections.** Send corrections through the integration or the carrier's agreed
  process, not by email.
- **Sign-off.** The benefits lead signs the reconciliation, with payroll for the deduction
  counts, before the first file goes out.
- **File security.** Carrier files hold health plan enrollment and dependent data: send them
  only by encrypted transfer, with only the fields the carrier needs, under a contract or
  data-sharing agreement (and a business associate agreement where
  references/vendor-hr-technology.md says one is needed). Never email a carrier file
  (references/privacy-and-redaction.md, "Sharing Workday Output Safely").
- **Ongoing.** After the first file, reconcile each file or on a set schedule
  `[CHECK LOCALLY: reconciliation cadence agreed with each carrier]` (typical integration
  schedule: references/system-administration.md, "Integrations").

---

## Life Events

Common events: marriage, divorce, birth or adoption, loss of other coverage, change in
employment status. Employees request changes in Workday (Me > Benefits > Change Benefits).

- Enforce the plan's life-event window `[CHECK LOCALLY: window length in your Section 125 plan document — commonly 30 days]`. The 30 days is plan-design practice, not a DOL figure. For group health coverage, HIPAA special enrollment sets a floor: the plan must allow at least 30 days to request coverage after a marriage, birth, adoption or placement for adoption, or loss of other coverage, and at least 60 days after losing Medicaid or CHIP eligibility or becoming eligible for state premium assistance (DOL EBSA, FAQs on HIPAA Portability, Q8-Q10). The FAQ is written for private employer plans; confirm with the plan administrator how the county's governmental plan applies these windows
- Require documentation (marriage certificate, birth certificate)
- Divorce: ex-spouse loses eligibility and is a COBRA qualified beneficiary

---

## Retirement Plans

### Missouri — LAGERS

- Coordinate eligibility on hire: positions that meet the county's LAGERS membership rule must
  be flagged in Workday (the county elects a minimum of 1,500, 1,250 or 1,000 service hours
  per year for membership eligibility). Per LAGERS, a position that requires work above the
  county's annual-hours election in a covered department must be covered; use the county's own
  election. Vesting is 5 years (60 months) of credited service.
- Report covered wages accurately each period; check the LAGERS integration for errors. The
  monthly pre-submission checklist, earning-code map, Workday-to-LAGERS reconciliation and error
  log are in references/lagers-reporting-retirement.md (Missouri only)
- Do not quote benefit estimates; refer employees to LAGERS
- Retirement timing affects final pay and leave payout — see references/offboarding-separation.md
  and the Missouri LAGERS retirement timeline in references/lagers-reporting-retirement.md

### Deferred Compensation (457(b))

- Annual contribution limits change each year; the IRS usually announces the next year's figures in the fall. Update Workday deduction limits each January. Governmental 457(b) elective deferral limit: $24,500 for 2026 and $25,500 for 2027. Age-50+ catch-up: $8,000 for 2026 and $8,500 for 2027. Ages 60–63 catch-up, if the plan allows it: $11,250 for 2026 and $11,750 for 2027, in place of the age-50 amount (IRS IR-2025-111 / Notice 2025-67; IR-2026-136 / Notice 2026-66). With the age-50+ catch-up, the 2026 total is $32,500
- Special 457(b) catch-up: in the last 3 taxable years before the plan's normal retirement age, a participant may defer up to the lesser of twice the annual limit or the unused limit from prior years. A participant cannot use both this and the age-50 catch-up in the same year; a governmental plan applies whichever gives the larger amount (IRS 457(b) catch-up issue snapshot)
- Vendor handles investments; HR handles payroll deduction setup and eligibility

---

## Benefits Data Privacy

- Health plan enrollment and dependent information is confidential
- Self-funded health plans may bring HIPAA privacy obligations for the plan `[CHECK LOCALLY: county plan's HIPAA status with benefits counsel]`
- **Missouri:** personnel records may be closed under the Sunshine Law (RSMo 610.021(13));
  coordinate any request for benefits data with county counsel

---

## Benefits KPIs

| KPI | Target | Source |
|---|---|---|
| OE completion rate | >95% of eligible workers submitted their OE event | OE report (`RPT-10`; `KPI-18`) |
| Carrier file errors per cycle | 0 unresolved after 5 days | Integration log |
| COBRA notices issued on time | 100% | COBRA vendor report |
| New hire benefits enrollment within window | >98% | Workday benefits report |
| 1095-C corrections after furnishing | Track trend; aim for 0 | ACA vendor log |
| Benefits cost per employee | Track trend | Finance |

---

## Sources

Checked 2026-10-23.

- CMS, COBRA Continuation Coverage fact sheet: https://www.cms.gov/cciio/programs-and-initiatives/other-insurance-protections/cobra_fact_sheet
- IRS, ACA Information Center for Applicable Large Employers: https://www.irs.gov/affordable-care-act/employers/aca-information-center-for-applicable-large-employers-ales
- Missouri RSMo 610.021 (closed records; (13) personnel records), current version effective 2025-08-28, read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=610.021

- 29 U.S.C. 1003 (ERISA coverage exceptions), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/1003
- 29 U.S.C. 1002(32) (governmental plan), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/1002
- 42 U.S.C. 300bb-1, 300bb-5, 300bb-6 (PHSA continuation coverage for state and local plans), read 2026-12-17: https://www.govinfo.gov/link/uscode/42/300bb-1
- Missouri RSMo 376.428 (Federal COBRA provisions to apply to group health insurance policies), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=376.428
- 29 CFR 2590.606-4 (DOL COBRA election notice rule, ERISA plans), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/2590?sectionnum=606-4&year=mostrecent
- DOL EBSA, FAQs on HIPAA Portability and Nondiscrimination Requirements for Employers and Advisers (Q8-Q10, special enrollment periods), read 2026-12-18: https://www.dol.gov/sites/dolgov/files/EBSA/about-ebsa/our-activities/resource-center/faqs/hipaa-compliance-faqs.pdf
- 26 CFR 54.4980H-1 (ACA definitions), annual edition 2025-04-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/26/54?sectionnum=4980H-1&year=mostrecent

- IRS, Instructions for Forms 1094-C and 1095-C (2026), read 2026-12-17: https://www.irs.gov/instructions/i109495c
- IRS, Rev. Proc. 2025-25 (2026 required contribution percentage), read 2026-12-17: https://www.irs.gov/pub/irs-drop/rp-25-25.pdf
- IRS, 2026 retirement plan limits news release, read 2026-12-17: https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500
- Missouri LAGERS, Eligibility, read 2026-12-17: https://www.molagers.org/members/eligibility/
