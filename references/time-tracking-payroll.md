# Time Tracking, FLSA, Comp Time & Payroll — Workday County HR Reference

## Overview

Wage-and-hour errors are the most common source of back-pay liability for counties, and they
are usually configuration errors, not bad intent: the wrong FLSA status on a job profile, a
comp time cap missing from a time-off plan, or a 7(k) work period set up as a 7-day week.
Workday calculates what it is told to calculate. HR's job is to make sure it is told the
right thing.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. FLSA status and overtime
  questions depend on actual duties and pay. Check with your state labor agency or an
  employment attorney — for a county, usually the county counselor — before reclassifying
  a position as exempt or changing overtime practice.

---

## FLSA Basics for Counties

| Item | Rule | Source |
|---|---|---|
| Coverage | FLSA covers state and local government employees | DOL Fact Sheet #7 |
| Overtime | 1.5× regular rate (cash, or comp time at 1.5 hours per overtime hour under FLSA 7(o) for public employers; caps of 240 hours, or 480 for public safety, emergency response and seasonal employees) for hours over 40 in a workweek (non-exempt), unless a 7(k) (fire/law enforcement) or 7(j) (hospital/residential care 8-and-80) work period applies | DOL Fact Sheet #7, #8 |
| White-collar exemption salary level | $684 per week ($35,568 per year) | DOL Salary Levels page |
| Highly compensated employee level | $107,432 per year, including at least $684 per week | DOL Salary Levels page |
| Duties test | Salary alone is not enough; the job must meet an executive, administrative or professional duties test | DOL Fact Sheet #17A |
| Federal minimum wage | Applies with the higher state rate | DOL |

**Missouri:** the state minimum wage is $15.00 per hour for 2026, and public employers are
now subject to it. See references/missouri-specific.md.

---

## Compensatory Time (Public Agencies Only)

Per DOL Fact Sheet #7, public agencies may give comp time instead of cash overtime under
certain conditions:

| Rule | Detail |
|---|---|
| Rate | At least 1.5 hours of comp time per overtime hour worked |
| Cap — public safety, emergency response, seasonal | Up to 480 hours |
| Cap — all other employees | Up to 240 hours |
| Use | Employees must be allowed to use comp time within a reasonable period after requesting it (DOL Fact Sheet #8: on the date requested) unless doing so would unduly disrupt agency operations; mere inconvenience is not enough to deny (29 U.S.C. 207(o)(5); 29 CFR 553.25(d)) |
| Agreement | Comp time must be agreed to in advance, before the work is performed: through the CBA/MOU or other agreement with the employees' representative where there is one; otherwise with each employee individually (29 CFR 553.23) |
| Payout at separation | Unused comp time is paid at no less than the higher of the employee's average regular rate over the last 3 years of employment or their final regular rate (29 CFR 553.27(b)). Payouts during employment are at the regular rate at the time of payment (29 CFR 553.27(a)) |

### Workday Configuration

- Build a Comp Time Earned time code that credits 1.5 hours per OT hour
- Set the plan maximum to 240 or 480 by eligibility group, and stop accrual (pay cash) once at cap
- Report: comp time balances by employee, monthly, flagged at 90% of cap
- Map each comp time group to the MOU that authorizes it

---

## FLSA § 7(k) — Law Enforcement and Fire

Per DOL Fact Sheet #8:
- A work period may be 7 to 28 consecutive days
- 28-day thresholds: **212 hours** (fire protection), **171 hours** (law enforcement)
- Shorter periods are prorated — for example, 14 days = **106 hours** (fire) or **86 hours** (law enforcement)
- Agencies with fewer than 5 employees in law enforcement, or fewer than 5 in fire protection (each activity counted separately, workweek by workweek, counting part-time staff and staff on leave but not volunteers or elected officials), are exempt from overtime for those employees (Section 13(b)(20))

Who qualifies for 7(k), including correctional security staff and the civilian dispatcher trap:
references/public-safety-hr.md, "Who Qualifies for 7(k)". Full configuration guidance is in the same file.

---

## Hours Worked — Common County Problem Areas

| Situation | Risk | Practice |
|---|---|---|
| Unpaid pre-shift briefings, equipment checks | Unpaid hours worked | Pay it; build a shift start that includes it |
| Mandatory training outside shift | Unpaid hours worked | Code as hours worked |
| On-call with tight response restrictions | May be hours worked | Review restrictions with counsel |
| Employees "volunteering" in their own job | Not a valid volunteer arrangement | Pay as hours worked. Employees cannot volunteer for the same type of services they are employed to perform for the same public agency (29 CFR 553.102(a)) |
| Meal breaks interrupted by calls | Break may be compensable: a bona fide meal period (ordinarily 30 minutes or more) is not worktime only if the employee is completely relieved from duty (29 CFR 785.19(a)); rest periods of about 5 to 20 minutes must be counted as hours worked (29 CFR 785.18) | Track interruptions in Workday |
| Exempt employee docked for partial day | May lose exemption | Review salary-basis rules before any deduction |

---

## Payroll Calendar Essentials

| Task | Timing | Source |
|---|---|---|
| Form W-2 to employees | By January 31 (next business day if a weekend or holiday; February 1, 2027 for tax-year 2026 forms); Form 8809 does not extend this (that needs Form 15397) | IRS |
| Form W-2/W-3 to SSA | By January 31 (next business day if a weekend or holiday; February 1, 2027 for tax-year 2026 forms); Form 8809 extension is not automatic | IRS |
| Missouri new hire report | Within 20 calendar days of hire, or two monthly electronic transmissions 12–16 days apart | RSMo 285.300.1; Missouri DSS |
| ACA Forms 1094-C/1095-C | 2026 forms: furnish to full-time employees by March 2, 2027; file with the IRS by March 1, 2027 on paper or March 31, 2027 electronically (electronic filing is required at 10 or more information returns in total). Recheck each year | IRS Instructions for Forms 1094-C and 1095-C |
| Missouri LAGERS monthly wage report and contributions | Contributions due by the 12th of the month following the reporting month; wages reported for the month paid | LAGERS, Your guide to LAGERS reporting; Missouri reconciliation in references/lagers-reporting-retirement.md |
| FLSA payroll records retention | At least 3 years | DOL Fact Sheet #21 |
| Time cards and wage-rate tables retention | 2 years | DOL Fact Sheet #21 |

> Payroll tax calculation and actual payroll processing are out of scope for this skill.
  Route to the payroll lead or Finance.

---

## Pay Frequency and Payment Method

| Item | Rule | Source |
|---|---|---|
| Payroll cards (federal) | Regulation E: no financial institution "or other person may require a consumer to establish an account for receipt of electronic fund transfers with a particular institution as a condition of employment" (12 CFR 1005.10(e)(2)); "person" includes a government agency (12 CFR 1005.2(j)). Making a card from one institution the only way to be paid raises a problem under this rule; have the county counselor review any card program, its fees and the other payment options offered before launch | 12 CFR 1005.10(e)(2) |
| Pay frequency (Missouri) | Missouri pay frequency for corporations is set by RSMo 290.080; whether it reaches a county is a question for the county counselor. MOUs often set pay frequency and payment method too. See references/missouri-specific.md | RSMo 290.080 |

---

## Timesheet Approval in Workday

1. Employee submits time: Me > Time > Enter Time
2. Manager approves: Team > My Team > Time > Review
3. Payroll locks the period after the approval deadline
4. Late changes go through a time correction with a reason code

**Watch-outs:**
- Approvers on leave: set up delegation so approvals do not stall
- Retroactive time changes after payroll: generate a correction, never edit the paid record
- Mixed exempt/non-exempt departments: confirm each job profile's FLSA status flag

---

## FLSA Status Audit (Annually)

1. Report all job profiles with FLSA status = Exempt
2. Confirm each salary is at or above $684/week
3. Spot-check duties against the job description and actual work
4. Flag any exempt employee whose pay was reduced for partial-day absences
5. Document findings and corrections; review with county counsel

---

## Time & Payroll KPIs

| KPI | Target | Source |
|---|---|---|
| Timesheets approved by deadline | >98% | Workday time report |
| Payroll corrections per pay period | Track trend; aim downward | Payroll log |
| Exempt job profiles audited | 100% annually | FLSA audit log |
| Comp time balances over 90% of cap | 0 without a plan | Workday absence report |
| Retroactive time corrections | Track trend | Workday audit report |

---

## Sources

Checked 2026-10-23.

- DOL, Fact Sheet #7, State and Local Governments under the FLSA: https://www.dol.gov/agencies/whd/fact-sheets/7-flsa-state-local-government
- DOL, Fact Sheet #8, Law Enforcement and Fire Protection under the FLSA: https://www.dol.gov/agencies/whd/fact-sheets/8-flsa-police-firefighters
- DOL, Overtime Salary Levels: https://www.dol.gov/agencies/whd/overtime/salary-levels
- DOL, Fact Sheet #17A, Exemptions for Executive, Administrative and Professional Employees: https://dol.gov/agencies/whd/fact-sheets/17a-overtime
- DOL, Fact Sheet #21, Recordkeeping under the FLSA: https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping?lang=en
- IRS, January 31 wage statement deadline reminder: https://www.irs.gov/newsroom/january-31-wage-statement-deadline-reminder-for-employers
- Missouri DSS, New Hire Reporting: https://missouriemployer.dss.mo.gov/NewHireInfo.aspx
- MO DOLIR, "Minimum Wage Increases to $15.00 per Hour for 2026": https://labor.mo.gov/news/press-releases/minimum-wage-increases-1500-hour-2026
- 29 CFR 553.23 (comp time agreements), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=23&year=mostrecent
- 29 CFR 553.27 (comp time payout), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=27&year=mostrecent
- 29 CFR 553.25 (comp time use: reasonable period, unduly disrupt), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol3/xml/CFR-2025-title29-vol3-sec553-25.xml
- 29 CFR 553.102 (volunteers, same agency), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=102&year=mostrecent
- IRS, Instructions for Forms 1094-C and 1095-C (2026), read 2026-12-17: https://www.irs.gov/instructions/i109495c
- RSMo 285.300 (Missouri new hire reporting), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.300
- 12 CFR 1005.2 and 1005.10 (Regulation E, definitions; compulsory use), annual edition 2026-01-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/12/1005?sectionnum=10&year=mostrecent
- 29 CFR 785.18 (rest periods), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/785?sectionnum=18&year=mostrecent
- 29 CFR 785.19 (meal periods), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/785?sectionnum=19&year=mostrecent
- Missouri RSMo 290.080 (Employees paid semimonthly), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=290.080
