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
| Offer letter issued and accepted | HR | Contingencies stated (background check, license, drug test if required for the job) |
| Background check | HR | Use a consumer reporting agency. Before ordering: a stand-alone written disclosure and the applicant's written authorization (15 U.S.C. 1681b(b)(2)). Before denying based on the report, provide a pre-adverse action notice with a copy of the report and the Summary of Rights (15 U.S.C. 1681b(b)(3)); after deciding, provide an adverse action notice (15 U.S.C. 1681m(a); see references/vendor-hr-technology.md) |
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

---

## The First 90 Days

| When | What |
|---|---|
| Day 1 | Welcome, workspace, introductions, safety orientation, systems login |
| Week 1 | Job expectations, schedule, timekeeping (Me > Time > Enter Time), who to ask |
| Day 30 | Manager check-in: what's working, what's unclear |
| Day 60 | Manager check-in; training progress |
| Day 90 | Structured check-in; early performance feedback; HR pulse survey |
| End of probation | Decision documented before the end date — see references/performance.md |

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
- Internal transfer: Change Job business process, not a new hire; check whether the new position changes FLSA status, union unit or LAGERS eligibility (Missouri). Pay placement, FLSA, bargaining unit and equity checks for transfers, promotions, demotions and acting pay: references/compensation.md, "Promotions, Transfers, Demotions and Acting Pay", and its Placement Worksheet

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
- USCIS, Form I-9 instructions: https://www.uscis.gov/sites/default/files/document/forms/i-9instr.pdf
- USCIS I-9 Central, Completing Supplement B (reverification and rehires): https://www.uscis.gov/i-9-central/complete-correct-form-i-9/completing-supplement-b-reverification-and-rehires-formerly-section-3
- E-Verify User Manual 2.2, Create a Case: https://www.e-verify.gov/e-verify-user-manual-20-initial-verification/22-create-a-case
- U.S. Office of Special Counsel, Hatch Act for state and local employees, read 2026-12-17: https://osc.gov/services/hatch-act/statelocal/
