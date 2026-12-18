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
now subject to it. See states/missouri.md.

---

## Compensatory Time (Public Agencies Only)

Per DOL Fact Sheet #7 and 29 U.S.C. 207(o), public agencies may give comp time instead of cash overtime under
certain conditions:

| Rule | Detail |
|---|---|
| Rate | At least 1.5 hours of comp time per overtime hour worked |
| Cap — public safety, emergency response, seasonal | Up to 480 hours |
| Cap — all other employees | Up to 240 hours |
| Use | Employees must be allowed to use comp time within a reasonable period after requesting it (DOL Fact Sheet #8: on the date requested) unless doing so would unduly disrupt agency operations; mere inconvenience is not enough to deny (29 U.S.C. 207(o)(5); 29 CFR 553.25(d)) |
| Agreement | Comp time must be agreed to in advance, before the work is performed: through the CBA/MOU or other agreement with the employees' representative where there is one; otherwise with each employee individually (29 CFR 553.23) |
| Payout at separation | Unused comp time is paid at no less than the higher of the employee's average regular rate over the last 3 years of employment or their final regular rate (29 CFR 553.27(b)). Payouts during employment are at the regular rate at the time of payment (29 CFR 553.27(a)) |
| Transfer to a 240-hour job | Employees engaged in public safety, emergency response or seasonal activities who transfer to positions subject to the 240-hour limit "may carry over to the new position any accrued compensatory time". The employer is not required to cash out the hours above the lower limit, but must pay cash wages for later overtime hours until the balance falls below the 240-hour limit (29 CFR 553.24(b)). The higher cap follows the work regularly performed, not a title or classification (29 CFR 553.24(a)). The separation payout rule in 553.27(b) applies "Upon termination of employment"; whether county policy or an MOU pays out a balance at an internal transfer anyway is for HR leadership and the county counselor |

### Workday Configuration

- Build a Comp Time Earned time code that credits 1.5 hours per OT hour
- Set the plan maximum to 240 or 480 by eligibility group, and stop accrual (pay cash) once at cap
- Report spec: `RPT-06` (comp time balances at 80% and 95% of cap) in references/report-catalog.md. At the 80% band, the supervisor and employee plan comp time off; at the 95% band, HR confirms a plan is in place so accrual stops at the cap and further overtime is paid in cash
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
| On-call with tight response restrictions | May be hours worked. An employee required to remain on call on the employer's premises, or so close that the time can't be used effectively for personal purposes, is working while on call; one merely required to leave word where they can be reached is not (29 CFR 785.17). DOL: on call at home or within a reasonable distance is in many cases not worktime, "though additional constraints on the employee's freedom could require this time to be compensated" (DOL Fact Sheet #22) | Write down the actual restrictions (response time, location limits, call frequency, discipline for a missed call) and review them with the county counselor. Time actually spent on a callout is entered as hours worked. For travel on a callout: when an employee who has gone home is called out to travel a substantial distance to perform an emergency job, all time spent on that travel is working time; DOL takes no position on travel by an employee called back to the regular place of business (29 CFR 785.36). Have counsel set one county rule |
| Travel to a training or assignment out of town, same-day return | Unpaid hours worked | Normal home-to-work travel is not worktime (29 CFR 785.35). On a special one-day assignment in another city with a same-day return, the travel time is counted as hours worked, but the employer may deduct the part the employee would normally spend commuting to the regular work site (DOL Fact Sheet #22A; 29 CFR 785.37). Travel from job site to job site during the workday, or from a required meeting place to the work place, is hours worked (29 CFR 785.38). Overnight travel follows 29 CFR 785.39. Have the county counselor confirm one county-wide rule |
| Commuting in a county vehicle | Unpaid hours worked if the 29 U.S.C. 254(a) conditions are not met | Using an employer's vehicle to commute, and activities incidental to that use, are not part of the principal activities if the travel is within the normal commuting area and the use is subject to an agreement between the employer and the employee or the employee's representative (29 U.S.C. 254(a)); a contract, custom or practice that makes the time compensable still controls (29 U.S.C. 254(b)). Put take-home vehicle terms in writing or in the MOU, with counsel review |
| Employees "volunteering" in their own job | Not a valid volunteer arrangement | Pay as hours worked. Employees cannot volunteer for the same type of services they are employed to perform for the same public agency (29 CFR 553.102(a)) |
| Volunteers paid a set amount per shift or call | A payment that is not nominal or is tied to productivity can make them employees | Volunteers may receive expenses, reasonable benefits, a nominal fee, or a combination (29 CFR 553.106(a)), including reimbursement of approximate out-of-pocket expenses such as meals and transportation (553.106(b)). A nominal fee is not a substitute for compensation and must not be tied to productivity; the rule does not preclude a nominal amount paid "per call" or on a similar basis to volunteer firefighters (553.106(e)). Factors include the distance traveled and time and effort expended, whether the volunteer is available around the clock or only at set times, and whether service is as needed or year-round. The total of all payments is judged in the context of the economic realities (553.106(f)). Have the county counselor review any flat per-shift payment before launch |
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
| Pay frequency (Missouri) | Missouri pay frequency for corporations is set by RSMo 290.080, which names "corporations doing business in this state" and railroad operators; its text does not name counties, and whether it reaches a county is a question for the county counselor. MOUs often set pay frequency and payment method too. See states/missouri.md | RSMo 290.080 |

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
| Comp time balances at 95% of cap or more | 0 without a plan | `RPT-06` (references/report-catalog.md) |
| Retroactive time corrections | Track trend | Workday audit report |

---

## Wage Garnishments and Support Withholding

Payroll applies these limits; the county counselor answers questions about the order of the writs. Federal limits apply everywhere; rows marked Missouri are Missouri law.

| Item | Rule | Source |
|---|---|---|
| Creditor garnishment cap (federal) | The lesser of 25% of weekly disposable earnings or the amount by which weekly disposable earnings exceed 30 times the federal minimum hourly wage (15 U.S.C. 1673(a)) | 15 U.S.C. 1673 |
| Support order cap (federal) | 50% of weekly disposable earnings if the employee is supporting another spouse or dependent child, 60% if not; 55% and 65% to the extent the order enforces support for a period more than 12 weeks back (15 U.S.C. 1673(b)(2)) | 15 U.S.C. 1673 |
| Creditor garnishment cap (Missouri) | The least of 25% of the week's earnings after legally required withholding, the amount over 30 times the federal minimum hourly wage, or 10% if the employee is the head of a family and a Missouri resident (RSMo 525.030.2(1)). These limits don't apply to support orders, chapter XIII bankruptcy orders or state or federal tax debts (RSMo 525.030.2(2)), and they apply to wages of political subdivision employees (RSMo 525.030.2(4)). Federal law leaves stricter state limits in place (15 U.S.C. 1677) | RSMo 525.030 |
| County as garnishee (Missouri) | A political subdivision served with a garnishment has the same duties as a private employer, and its employees' pay is subject to garnishment to the same extent (RSMo 525.310) | RSMo 525.310 |
| Support order priority (Missouri) | An income withholding order for support issued under Missouri RSMo 454.505.1 "shall have priority over any other legal process pursuant to state law against the same wages"; where the other process is another support withholding order under 454.505 or 452.350, they run concurrently, up to the withholding limits (RSMo 454.505.7). Have the county counselor confirm how this applies to the orders actually served | RSMo 454.505 |
| No discharge for one debt (federal and Missouri) | No employer may discharge an employee because earnings were garnished for any one indebtedness (15 U.S.C. 1674(a); Missouri RSMo 525.030.5). A willful violation is a federal offense (15 U.S.C. 1674(b)) and a Missouri misdemeanor (RSMo 525.030.6). For support withholding orders, see the Missouri discharge rule in references/offboarding-separation.md | 15 U.S.C. 1674; RSMo 525.030 |

Whether the employee is the head of a family, the order in which two creditor garnishments are paid, and the amount to withhold each pay period are for payroll and the county counselor, using each writ's instructions. This skill doesn't calculate withholding.

---

## Sources

Checked 2026-10-23.

- DOL, Fact Sheet #7, State and Local Governments under the FLSA (revised March 2011), read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/7-flsa-state-local-government
- DOL, Fact Sheet #8, Law Enforcement and Fire Protection under the FLSA (revised March 2011), read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/8-flsa-police-firefighters
- DOL, Overtime Salary Levels, read 2026-12-18: https://www.dol.gov/agencies/whd/overtime/salary-levels
- DOL, Fact Sheet #17A, Exemptions for Executive, Administrative and Professional Employees, read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime
- DOL, Fact Sheet #21, Recordkeeping under the FLSA: https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping?lang=en
- IRS, January 31 wage statement deadline reminder: https://www.irs.gov/newsroom/january-31-wage-statement-deadline-reminder-for-employers
- Missouri DSS, New Hire Reporting: https://missouriemployer.dss.mo.gov/NewHireInfo.aspx
- MO DOLIR, "Minimum Wage Increases to $15.00 per Hour for 2026": https://labor.mo.gov/news/press-releases/minimum-wage-increases-1500-hour-2026
- 29 CFR 553.23 (comp time agreements), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=23&year=mostrecent
- 29 CFR 553.27 (comp time payout), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=27&year=mostrecent
- 29 CFR 553.25 (comp time use: reasonable period, unduly disrupt), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol3/xml/CFR-2025-title29-vol3-sec553-25.xml
- 29 CFR 553.24 (comp time caps by work performed; transfer to a 240-hour position), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/553?sectionnum=24&year=mostrecent
- 29 CFR 553.102 (volunteers, same agency), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=102&year=mostrecent
- 29 CFR 553.106 (volunteers: payment of expenses, benefits, or fees), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/553?sectionnum=106&year=mostrecent
- IRS, Instructions for Forms 1094-C and 1095-C (2026), read 2026-12-17: https://www.irs.gov/instructions/i109495c
- RSMo 285.300 (Missouri new hire reporting), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=285.300
- 12 CFR 1005.2 and 1005.10 (Regulation E, definitions; compulsory use), annual edition 2026-01-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/12/1005?sectionnum=10&year=mostrecent
- 29 CFR 785.18 (rest periods), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/785?sectionnum=18&year=mostrecent
- 29 CFR 785.19 (meal periods), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/785?sectionnum=19&year=mostrecent
- 29 CFR 785.17 (on-call time), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/785?sectionnum=17&year=mostrecent
- 29 CFR 785.35-785.39 (travel time, including 785.36 emergency callouts), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/785?sectionnum=37&year=mostrecent
- DOL, Fact Sheet #22, Hours Worked Under the FLSA (on-call time), read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked
- DOL, Fact Sheet #22A, Travel Time, read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/22a-flsa-travel-time
- 29 U.S.C. 254 (Portal-to-Portal Act; employer vehicle commuting), read 2026-12-18: https://www.govinfo.gov/link/uscode/29/254?link-type=html
- Missouri RSMo 290.080 (Employees paid semimonthly), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=290.080
- 15 U.S.C. 1673 (Restriction on garnishment), read 2026-12-18: https://www.govinfo.gov/link/uscode/15/1673?link-type=html
- 15 U.S.C. 1674 (Restriction on discharge from employment by reason of garnishment), read 2026-12-18: https://www.govinfo.gov/link/uscode/15/1674?link-type=html
- 15 U.S.C. 1677 (Effect on State laws), read 2026-12-18: https://www.govinfo.gov/link/uscode/15/1677?link-type=html
- Missouri RSMo 525.030 (Persons exempted from summons as garnishee; amount to be withheld from wages), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=525.030
- Missouri RSMo 525.310 (Compensation of state and municipal employees subject to garnishment), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=525.310
- Missouri RSMo 454.505 (Garnishment of wages, when, procedure, limitations), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=454.505
