# Onboarding — Workday County HR Reference

## Overview

Onboarding runs from offer acceptance through the end of probation. In county government it
starts with position control (the position must be approved and funded), includes
compliance steps with hard deadlines (Form I-9, new hire reporting), and ends when the new
employee is productive and knows their rights and obligations.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. Pre-employment checks
  (background, drug testing, medical exams) carry legal limits. Check with your state labor
  agency or an employment attorney — for a county, usually the county counselor — before
  adding or changing any pre-employment requirement.

---

## Before Day 1

| Step | Owner | Notes |
|---|---|---|
| Confirm position is approved and funded | HR + Finance | Position control — never hire into an unfunded position |
| Offer letter issued and accepted | HR | Contingencies stated (background check, license, drug test if required for the job). Before it goes out: references/recruiting.md, "Offer Checklist (Before the Letter Goes Out)" (pay under the written placement rule, Finance confirmation, probation from the rule, Workday Offer business process fields, approvals), then templates/conditional-offer-letter.md |
| Background check | HR | Use a consumer reporting agency. Before ordering: a stand-alone written disclosure and the applicant's written authorization (15 U.S.C. 1681b(b)(2)). Before denying based on the report, provide a pre-adverse action notice with a copy of the report and the Summary of Rights (15 U.S.C. 1681b(b)(3)); after deciding, provide an adverse action notice (15 U.S.C. 1681m(a); see references/vendor-hr-technology.md). Step-by-step timeline, owners and the two notice letters: references/recruiting.md, "Background Check Adverse-Action Workflow (FCRA)" |
| Medical exam (if job requires) | HR | Only after a conditional offer, and only if required of everyone in the job category (all entering employees in that category); keep results in a separate confidential medical file (29 CFR 1630.14(b)) |
| Hire business process | HR | Staffing > Hire > Select Position > Hire |
| Onboarding tasks assigned | Workday | Personal data, tax forms, direct deposit, policy acknowledgments |
| IT account and equipment | IT | Request at least 5 business days ahead |
| Workspace, keys, badge | Department | Ready on Day 1 |

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

---

## Day 1 to Day 3 — Compliance Deadlines

| Item | Deadline | Source |
|---|---|---|
| Form I-9 Section 1 (employee) | No later than the first day of employment (the rule says "at the time of hire," 8 CFR 274a.2(b)(1)(i)(A)) | USCIS Form I-9 instructions; 8 CFR 274a.2 |
| Form I-9 Section 2 (employer) | Within 3 business days of the first day of employment; first day if the job lasts less than 3 business days | USCIS M-274 |
| E-Verify case (if enrolled) | Create the case no later than the third business day after the employee starts work. The statute says "not later than the end of 3 working days (as specified by the Secretary of Homeland Security) after the date of the hiring" (IIRIRA § 403(a)(3)(A), printed as a note to 8 U.S.C. 1324a); the county's E-Verify MOU sets the operational details | E-Verify User Manual 2.2; IIRIRA § 403(a)(3)(A); E-Verify MOU |
| **Missouri** new hire report | Within 20 calendar days of hire (hire date = earlier of W-4 signing or first day of work) | RSMo 285.300.1; Missouri DSS |
| FMLA general notice | At hire, if not in a handbook | DOL Fact Sheet #28D |
| **Missouri** domestic and sexual violence leave notice (LS-112) | At the start of employment; may be electronic | RSMo 285.665; RSMo 285.625(6) |
| W-4 and Missouri withholding form | Before first payroll | IRS / Missouri DOR |

**Missouri:** public employers must participate in a federal work authorization program
(E-Verify). All public employers, including counties, must enroll and actively participate
(RSMo 285.530.3; "public employer" includes political subdivisions, RSMo 285.525).

Reverification, document choice, E-Verify mismatches and the Workday reverification tickler: references/i9-everify.md.

---

## Workday Onboarding Tasks

Configure the onboarding business process to assign:

1. Personal information and emergency contacts
2. Federal W-4 and state withholding
3. Direct deposit
4. Form I-9 Section 1 (if using Workday I-9) or link to the I-9 system
5. Benefits enrollment event (new hire window) — see references/benefits.md
6. Retirement enrollment (LAGERS in Missouri, or other plan) where the position is eligible
7. Policy acknowledgments: handbook, harassment policy, computer use, Sunshine Law awareness (Missouri), safety
8. Required training assignments — see references/learning-development.md
9. Self-identification forms (voluntary): race/ethnicity, disability, veteran status

**Watch out:** the new hire benefits window is short. Send a reminder at day 10 and day 20.
The full configuration spec, with roles, offsets, conditions and a sandbox test plan, follows.

---

## Onboarding Business Process Configuration Spec

Use this table to set up or audit the Onboarding business process in one pass, so each new hire
sees only the tasks that apply to them. It is a configuration spec, not legal advice: confirm the
legal rows with the county counselor and the policy rows with HR leadership.

**How to read it**

- **Day 0** is the first day of work. Offsets are calendar days unless the row says business days.
- **Type of offset.** *Legal* rows are set by law; the deadline cell quotes the rule and its source.
  *Practice* rows are recommended practice and configurable: change the offset to fit county
  policy, the MOU or the plan document.
- **Roles.** Assign every step to a role (HR Partner, Benefits Partner, Payroll Partner, HRIS,
  Hiring Manager, Department Onboarding Contact), never a named person, so the process survives
  turnover (references/system-administration.md, "Business Process Configuration").
- **Conditions.** Worker-type conditions read fields already on the hire: union or bargaining unit,
  retirement plan eligibility, job profile (sworn law enforcement), worker type or time type
  (seasonal, temporary), and the hire reason (rehire).
- **Tenant variance.** The step names below describe the work. Step types, condition rule names,
  the eligibility fields they read and the hire reasons available differ by tenant
  `[CHECK LOCALLY: the step names, condition rules and hire reasons in your tenant's Onboarding and Hire business process definitions]`.
  Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

### Tasks, roles, offsets and reminders

| # | Task | Assigned role | Due (offset from Day 0) | Type | Reminders | Applies to |
|---|---|---|---|---|---|---|
| 1 | Personal information and emergency contacts | New hire | Day 0 | Practice | Day 2 if open | All |
| 2 | Federal W-4 and state withholding form | New hire | Before first payroll | Practice (collect the W-4 and Missouri withholding form before first payroll; other states use their own form) | Day 2 if open; Payroll Partner sees open items before the payroll cutoff | All |
| 3 | Direct deposit | New hire | Before first payroll | Practice | Day 2 if open | All (paper check if the county allows) |
| 4 | Form I-9 Section 1 | New hire | No later than the first day of employment | Legal (8 CFR 274a.2) | Sent before Day 0 with the offer; HR Partner alerted on Day 0 if open | All new hires, including seasonal and part-time; rehires see row 17 |
| 5 | Form I-9 Section 2 (document review) | HR Partner or I-9 designee | Within 3 business days of the first day of employment; first day if the job lasts less than 3 business days | Legal (USCIS M-274; 8 CFR 274a.2) | Day 1 and the morning of the due date to the HR Partner | All new hires |
| 6 | E-Verify case | HR Partner or E-Verify user | Create the case no later than the third business day after the employee starts work | Legal (E-Verify User Manual; county MOU with DHS). **Missouri:** counties must participate (RSMo 285.530) and the duty has no seasonal exception | With row 5 | All new hires in an enrolled county |
| 7 | New hire report to the state | Payroll Partner or HRIS (integration) | **Missouri:** Within 20 calendar days of hire (hire date = earlier of W-4 signing or first day of work); the clock can start before Day 0 if the W-4 is signed in pre-hire onboarding; electronic filers may use the two-transmission schedule in references/system-administration.md. Other states: the state's own new hire deadline | Legal (RSMo 285.300) | Integration error alert to HRIS the day after each file | All new hires, and rehires as the state defines them |
| 8 | Notices at hire: FMLA general notice (At hire, if not in a handbook) and the **Missouri** domestic and sexual violence leave notice (RSMo 285.665) | HR Partner (sent as a document to acknowledge) | Day 0 | Legal (timing at hire; see "Day 1 to Day 3" above) | Day 3 if not acknowledged | All |
| 9 | Benefits enrollment (new hire event) | New hire; Benefits Partner reviews | End of the plan's new hire window `[CHECK LOCALLY: window length and the date it counts from in the Section 125 plan document]` | Practice reminder dates; window set by the plan | **Day 10 and Day 20** (recommended; move them earlier if the plan window is shorter), plus Benefits Partner alert before the window closes | Benefits-eligible positions; not seasonal or temporary positions unless eligible (see row 15) |
| 10 | Retirement enrollment: **Missouri** LAGERS | Benefits Partner | Enroll in ECLIPSE as soon as possible after hire (LAGERS guidance) | Practice offset; membership itself is not optional: Employees cannot individually opt out of LAGERS coverage. (Members of the governing body have an individual choice; references/lagers-reporting-retirement.md.) | Day 5 if not enrolled | **Missouri:** positions in a covered department that require the county's elected annual hours `[CHECK LOCALLY: hours election in ECLIPSE, Agency Details > Profile]`. Other states: the state or county plan |
| 11 | Track the LAGERS contribution start date (**Missouri**) | Payroll Partner | Set on Day 0. Per LAGERS, employer and employee contributions do not begin until an employee earns six full months of service, or begin immediately if the employee previously completed six or more months of service with another LAGERS employer. | Practice reminder; rule from LAGERS (references/lagers-reporting-retirement.md) | Payroll alert in the month contributions start | Same as row 10 |
| 12 | Policy acknowledgments: handbook, harassment, computer use, Sunshine Law awareness (**Missouri**), safety | New hire | Day 5 | Practice | Day 3 and Day 5 | All |
| 13 | Required training assignments (references/learning-development.md) | HR Partner or training coordinator | Day 30 for general courses | Practice | Day 20 if open | All; add role-based courses by job profile |
| 14 | Self-identification forms (voluntary) | New hire | Day 5 (optional; never required) | Practice | One reminder only | All; the new hire can decline |
| 15 | ACA hours tracking group | Benefits Partner | Day 0 | Practice (rules in references/seasonal-temp-workforce.md) | None | Seasonal, temporary and variable-hour hires |
| 16 | Union information: MOU, union contact, and any notice to the union the MOU requires | HR Partner or labor relations | Per the MOU `[CHECK LOCALLY: the MOU's new hire notice, orientation time and dues authorization terms]` | Practice unless the MOU sets a date | Day 5 if open | Positions in a bargaining unit |
| 17 | Rehire checks: rehire eligibility on the prior termination record; I-9 path | HR Partner | Before Day 0 for eligibility; I-9 deadlines as rows 4–5. Complete a new I-9, or, for a rehire within 3 years of the date the original Form I-9 was completed, use Supplement B of the prior I-9. Returning seasonal workers: references/seasonal-temp-workforce.md, "Returning Seasonal Rehire Checklist" | Legal for the I-9 path (8 CFR 274a.2(c)(1)) | With rows 4–5 | Hire reason = rehire |
| 18 | Rehired retiree check (**Missouri** LAGERS) | Benefits Partner | Before the rehire offer: confirm the position's coverage (department and hours) and call LAGERS (references/lagers-reporting-retirement.md, "Rehire of a retiree"); the onboarding task records that the check was done | Practice offset | Before Day 0 if not recorded | Rehires who draw a LAGERS benefit, from this county or another LAGERS employer |
| 19 | Peace officer license check (**Missouri** POST) | HR Partner with the sheriff's office | Before commissioning. Missouri: "No person shall hold a commission as a peace officer without a valid peace officer license" (RSMo 590.020.1) | Legal | Day −5 counted from the commissioning date (not Day 0), to the HR Partner if not verified | Sworn law enforcement job profiles |
| 20 | Commissioning notice to Missouri POST | Sheriff (chief executive officer), HR supports | The chief executive officer must notify Missouri POST within 30 days after commissioning any peace officer (RSMo 590.070.1). The 30 days run from the commissioning date, which may be after Day 0 (for example after the academy). Trigger the task and reminder from the commissioning event or date field, not Day 0 `[CHECK LOCALLY: the event or field that records commissioning in your tenant]` | Legal | Day 20 after commissioning, to the HR Partner and the sheriff's office | Sworn law enforcement job profiles |
| 21 | Fingerprints and Rap Back enrollment; public safety certifications (EMS, fire, jail) on file | Sheriff's office or department, HR Partner | Before commissioning or before working in the role | Legal for fingerprints and Rap Back enrollment (**Missouri** POST; see references/public-safety-hr.md); other certifications per role and department; practice offset | Day −5 if not on file | Public safety job profiles |
| 22 | Minor work certificate on file (**Missouri**, ages 14–15) | HR Partner | Before Day 0 | Apply the stricter rule: the **Missouri** child labor law's definitions section (RSMo 294.011) does not define "employer", and the law does not say expressly whether it reaches a county as employer; confirm with the county counselor (references/seasonal-temp-workforce.md). Practice offset | Day −3 if not on file | Seasonal or youth hires under 16 |
| 23 | IT account, equipment, workspace, keys, badge | IT; Department Onboarding Contact | Day −5 (business days) | Practice | Day −10 (calendar) to IT and the department | All |
| 24 | Manager check-ins | Hiring Manager | Day 30, Day 60, Day 90 | Practice | On each date | All except seasonal positions shorter than the check-in date |

`[CHECK LOCALLY: union notice terms, benefits window, Missouri LAGERS hours election and any county policy deadlines before you set the offsets in rows 9, 10 and 16]`

### Conditions by worker type

| Worker type | Adds | Removes or changes |
|---|---|---|
| Standard full-time, benefits-eligible | Rows 1–9, 12–14, 23, 24 | — |
| Union (bargaining unit) | Row 16; check the MOU for probation length and any orientation or dues step | Policy acknowledgments must not conflict with MOU terms |
| **Missouri** LAGERS-eligible | Rows 10 and 11 (and 18 on rehire) | Not used outside Missouri; other states map to their plan |
| Public safety (sworn) | Rows 19–21; **Missouri** POST rows apply to sworn job profiles | Probation and training per department rules (references/public-safety-hr.md) |
| Seasonal or temporary | Rows 1–8, 12–15, 23; row 22 for minors; row 24 only if the season outlasts the check-in date | Row 9 only if eligible; row 10 only if the position requires the county's elected annual hours; row 24 shortened |
| Rehire | Row 17; row 18 for retirees | I-9 follows row 17; rehire eligibility checked before the offer |

A worker can match more than one type (for example a seasonal rehire, or a union deputy).
Conditions should add tasks, not replace whole sub-processes, so every matching row runs.

### Sandbox test plan

Run this in the sandbox before moving a change to production, after each Workday release, and
after any change to the Onboarding or Hire business process. Use one sample hire per worker type.
Use test records only (for example "Test Hire A"), never a real person's data.

| Sample hire | Set up | Expect assigned | Expect NOT assigned |
|---|---|---|---|
| A. Standard full-time | General department, benefits-eligible, non-union | Rows 1–9, 12–14, 23, 24 | 10, 11, 15–22 |
| B. Union | As A, in a bargaining unit | As A, plus 16 | 15, 17–22 |
| C. **Missouri** LAGERS-eligible | Covered department, position above the hours election | As A, plus 10 and 11 | 18 unless a rehire |
| D. Public safety (sworn deputy) | Sworn law enforcement job profile | As A, plus 19–21 | 15–18, 22; 10 and 11 unless the position is covered |
| E. Seasonal | Seasonal worker type, part-time, under 16 for one variant | 1–8, 12–15, 23; 22 for the minor variant | 9, 10 and 11 unless eligible |
| F. Rehire | Prior termination record marked eligible for rehire; one variant a LAGERS retiree (**Missouri**) | As the position requires, plus 17; 18 for the retiree variant | A second new I-9 task when the rehire uses Supplement B |

For each sample hire, check and record pass or fail:

1. **Routing:** each step goes to the role in the table, and a person fills each role for the test organization
2. **Due dates:** Workday computes each offset from Day 0, except rows 19–20, which count from commissioning; legal rows show the deadline quoted above
3. **Reminders:** the Day 10 and Day 20 benefits reminders, and the other reminders, fire to the right inbox; set the sandbox date forward to test them
4. **Conditions:** the "Expect NOT assigned" tasks do not appear; a hire that matches two types gets both sets
5. **Security:** the new hire sees only their own tasks; self-identification and I-9 data are visible only to the groups in references/system-administration.md, "Sensitive Data to Restrict"
6. **Integrations:** the new hire appears in the state new hire file and, for sample C, in the retirement file test
7. **Negative tests:** cancel a hire mid-process and rescind a hire; open tasks close and no reminders keep firing
8. **Sign-off:** HRIS, the HR Partner and Benefits record the results with the date, then keep the test results with the release regression script (references/system-administration.md, "Releases and Sandbox")

---

## The First 90 Days

| When | What |
|---|---|
| Day 1 | Welcome, workspace, introductions, safety orientation, systems login |
| Week 1 | Job expectations, schedule, timekeeping (Me > Time > Enter Time), who to ask |
| Day 30 | Manager check-in: what's working, what's unclear |
| Day 60 | Manager check-in; training progress |
| Day 90 | Structured check-in; early performance feedback; HR pulse survey |
| End of probation | Decision recorded before the end date by the manager with HR (and the appointing authority where the rules require it) on templates/probation-outcome-record.md; the end-date reminder and `RPT-01` are in references/performance.md, "Probationary Periods" |

---

## Government-Specific Onboarding Topics

- **Civil service status:** explain probation, permanent status and appeal rights in plain language
- **Union membership:** if the position is in a bargaining unit, give the MOU and union contact information as the MOU requires
- **Public records:** emails and documents on county systems may be public records under the Missouri Sunshine Law
- **Political activity:** county rules may restrict political activity on duty; federally funded positions may be covered by the Hatch Act. It covers county employees whose principal job is connected with an activity financed in whole or part by federal loans or grants (5 U.S.C. 1501(4)). They may not use official authority to affect an election, or coerce political contributions; if their salary is paid entirely by federal funds, they may not be a candidate for elective office. They keep the right to vote and to express political opinions (5 U.S.C. 1502). The U.S. Office of Special Counsel gives advisory opinions (Hatch Act guidance for state and local employees); ask counsel whether a specific position is covered. The candidacy bar does not apply in an election in which no candidate is to be nominated or elected as representing a party whose candidates for presidential elector received votes in the last presidential election (5 U.S.C. 1503), so check whether the race is partisan. If the Merit Systems Protection Board finds that a violation warrants removal and the employee is not removed within 30 days after notice, it orders the federal agency to withhold from its loans or grants to the county an amount equal to 2 years' pay (5 U.S.C. 1506(a)). Missouri: no officer, employee or agent of a political subdivision may make a contribution or expenditure of public funds to advocate, support or oppose a candidate or ballot measure; a purposeful violation is a class four election offense (RSMo 115.646). Ask the county counselor how these apply to a specific employee or race
- **Ethics and gifts:** county ethics ordinance and Missouri ethics rules
- **Mandatory reporting:** positions in social services, health, schools or law enforcement may carry reporting duties. Missouri: the role map, job profile flag and training campaign are in references/mandated-reporters.md

---

## Rehires and Transfers

- Rehire: check rehire eligibility on the prior termination record; complete a new I-9, or, for a rehire within 3 years of the date the original Form I-9 was completed, use Supplement B of the prior I-9 to record the rehire date instead; reverify if the employee's work authorization has expired (8 CFR 274a.2(c)(1); USCIS I-9 Central)
- Internal transfer: Change Job business process, not a new hire; check whether the new position changes FLSA status, union unit or LAGERS eligibility (Missouri). Pay placement, FLSA, bargaining unit and equity checks for transfers, promotions, demotions and acting pay: references/compensation.md, "Promotions, Transfers, Demotions and Acting Pay", and its Placement Worksheet; confirm the approved move to the employee with templates/job-change-confirmation-letter.md

---

## Onboarding KPIs

| KPI | Target | Source |
|---|---|---|
| I-9 Section 2 completed within 3 business days | 100% | I-9 system report |
| Missouri new hire reports within 20 days | 100% | State reporting log |
| Onboarding tasks complete by day 5 | >90% | Workday onboarding report |
| Benefits elections within new hire window | >98% | Workday benefits report |
| 90-day turnover | Track trend | Workday turnover report |
| New hire 90-day survey score | Track trend | Survey tool |

---

## Sources

Checked 2026-12-17.

- USCIS, M-274 section 4.0, Completing Section 2: https://uscis.gov/i-9-central/form-i-9-resources/handbook-for-employers-m-274/40-completing-section-2-employer-review-and-verification
- Missouri DSS, New Hire Reporting: https://missouriemployer.dss.mo.gov/NewHireInfo.aspx
- DOL, Fact Sheet #28D: https://www.dol.gov/agencies/whd/fact-sheets/28d-fmla-employer%20notification
- Missouri Attorney General, Missouri Sunshine Law booklet (April 2026 edition): https://ago.mo.gov/wp-content/uploads/2.0-Missouri-Sunshine-Law-CH.pdf
- Missouri RSMo 285.530 (E-Verify, public employers), re-read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.530
- 15 U.S.C. 1681b(b) (FCRA, employment reports), read 2026-12-17: https://www.govinfo.gov/link/uscode/15/1681b
- 15 U.S.C. 1681m(a) (FCRA adverse action notice), read 2026-12-17: https://www.govinfo.gov/link/uscode/15/1681m
- 29 CFR 1630.14 (ADA permitted exams), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1630?sectionnum=14&year=mostrecent
- 8 CFR 274a.2 (Form I-9 rules), annual edition 2025-01-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/8/274a?sectionnum=2&year=mostrecent
- 5 U.S.C. 1501–1502 (Hatch Act, state and local employees), read 2026-12-17: https://www.govinfo.gov/link/uscode/5/1502
- 5 U.S.C. 1503 (nonpartisan candidacies), read 2026-12-18: https://www.govinfo.gov/link/uscode/5/1503?link-type=html
- 5 U.S.C. 1506 (orders; withholding loans or grants), read 2026-12-18: https://www.govinfo.gov/link/uscode/5/1506?link-type=html
- Missouri RSMo 115.646 (Public funds expenditure by political subdivision officer or employee prohibited), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=115.646
- Missouri RSMo 285.525 (Definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.525
- Missouri RSMo 285.625 (Definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.625
- Missouri RSMo 285.665 (Notice to employees summarizing requirements for leave due to domestic or sexual violence), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.665
- Missouri RSMo 285.300 (new hire reporting; date of hire), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.300
- Missouri RSMo 590.020 (peace officer license required for a commission), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=590.020
- Missouri RSMo 590.070 (notice to the POST director within thirty days after commissioning), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=590.070
- Missouri LAGERS, Your guide to LAGERS reporting (enrollment, no individual opt-out, contribution start), read 2026-12-18: https://www.molagers.org/employers/quick-guide-to-lagers-reporting/
- USCIS, Form I-9 instructions: https://www.uscis.gov/sites/default/files/document/forms/i-9instr.pdf
- USCIS I-9 Central, Completing Supplement B (reverification and rehires): https://www.uscis.gov/i-9-central/complete-correct-form-i-9/completing-supplement-b-reverification-and-rehires-formerly-section-3
- E-Verify User Manual 2.2, Create a Case: https://www.e-verify.gov/e-verify-user-manual-20-initial-verification/22-create-a-case
- U.S. Office of Special Counsel, Hatch Act for state and local employees, read 2026-12-17: https://osc.gov/services/hatch-act/statelocal/
