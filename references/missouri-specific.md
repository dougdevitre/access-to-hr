# Missouri-Specific Law & Rules — Workday County HR Reference

## Overview

This file collects the Missouri rules that most often change the answer for a Missouri
county. Federal law sets the floor; Missouri law, county ordinance, civil service rules and
MOUs/CBAs can add to it. When two rules apply, follow the one that gives the employee more.

Everything in this file is labeled **Missouri**. Figures marked `[VERIFY: ...]` could not be
confirmed against an official source when this file was drafted; confirm them before relying
on them.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. Missouri statutes change
  most years (new laws usually take effect August 28). Check with your state labor agency
  (Missouri Department of Labor and Industrial Relations) or an employment attorney — for a
  county, usually the county counselor — before acting on any rule here.

---

## Missouri — Minimum Wage

| Item | Rule | Source |
|---|---|---|
| 2026 minimum wage | $15.00 per hour, effective January 1, 2026 | MO DOLIR press release |
| Annual CPI adjustment | Ended — HB 567 (2025) removed the annual Consumer Price Index adjustment | MO DOLIR press release |
| Public employers | "Public employers previously exempted are now subject to the Missouri minimum wage law" | MO DOLIR press release |
| Tipped employees | At least half the minimum wage ($7.50/hour) plus tips; employer makes up any shortfall to $15.00 | MO DOLIR 2026 minimum wage page |
| Retail/service exemption | Retail or service businesses with annual gross sales or business done under $500,000 are not required to pay the state minimum | MO DOLIR 2026 minimum wage page |

**What this means for a county:** pay rates for seasonal, part-time, election-worker,
youth and temporary positions generally must meet $15.00 per hour (limited exceptions: learners under 20,
volunteers, and other RSMo 290.500(3) exclusions). Audit every pay grade step and hourly
rate in Workday (Compensation > Compensation Plans) against the current rate each January.

> Federal minimum wage still applies too. Where Missouri's rate is higher, pay the higher rate.

---

## Missouri — Earned Paid Sick Time (Repealed)

- Proposition A (2024) created a state earned paid sick time requirement.
- HB 567 (2025) repealed it. Per MO DOLIR: employers "are no longer required to do so beginning
  Aug. 28, 2025," and "may continue to offer employees earned paid sick time."
- **County action:** sick leave now follows county policy, ordinance and MOUs. If your county
  built a separate Prop A accrual plan in Workday, decide (with counsel and any unions) whether
  to keep, merge or retire it, and document the decision.

---

## Missouri — Final Pay

Statute: RSMo 290.110 (revisor.mo.gov)

Per MO DOLIR:
- **Discharge:** "Wages are due at the time of termination."
- If not paid, the former employee may send a written request by certified mail; the employer
  then has **seven days** to respond. An employer that does not pay can be liable for
  additional wages for up to **60 days**.
- **Resignation:** Missouri law has no specific deadline; wages not paid by the next regular
  payday can be pursued through legal action.
- The state does not collect wages for individuals; claims go through private action
  (small claims up to $5,000, exclusive of interest and costs).

**Public employers:** MO DOLIR's final-wage page does not say whether RSMo 290.110 reaches
counties. `[VERIFY: whether the final-pay statute applies to Missouri counties — ask county counselor]`
Best practice either way: pay final wages on or before the next regular payday, and pay on
the separation date for involuntary terminations when payroll timing allows.

See references/offboarding-separation.md for the Workday steps.

---

## Missouri — Service Letter (RSMo 290.140)

Per MO DOLIR, an employee who worked **at least 90 days** for a **corporation** with **seven
or more employees** may request, by certified mail, a letter stating the type of work, length
of employment and the true reason for discharge.

- The statute is written for corporations. Whether it reaches a county is
  `[VERIFY: RSMo 290.140 application to counties]`.
- If a request arrives, route it to HR Director and county counselor the same day; the
  statute gives the employer **45 days** after receipt to respond (RSMo 290.140).

---

## Missouri — Human Rights Act (MHRA, RSMo Chapter 213)

| Item | Rule | Status |
|---|---|---|
| Deadline to file with the Missouri Commission on Human Rights (MCHR) | 180 days from the alleged discrimination | Verified (MCHR) |
| Federal comparison | 300 days to file with EEOC where a state agency enforces a similar law | Verified (EEOC) |
| Employer size | Expressly includes the state and its political subdivisions, such as counties; other employers at 6 or more employees in Missouri for 20+ calendar weeks (this year or last) | Verified (RSMo 213.010(8)) |
| Damage caps by employer size (2017 amendments) | Actual damages (including emotional distress and other nonpecuniary losses) plus punitive damages are capped per complaining party at back pay and interest on back pay, plus: $50,000 (6–100 employees); $100,000 (101–200); $200,000 (201–500); $500,000 (more than 500). Employees are counted in each of 20 or more calendar weeks in the current or preceding calendar year. Ask county counsel whether punitive damages can be awarded against a county | Verified (RSMo 213.111.4) |
| Civil action timing after right-to-sue | Within 90 days of the MCHR right-to-sue letter, and no later than 2 years after the alleged violation (or its reasonable discovery) | Verified (RSMo 213.111.1) |

**HR actions:**
- Any MCHR or EEOC charge goes to HR Director and county counselor the day it arrives.
- Issue a litigation hold (see references/records-management.md).
- Calendar the position-statement deadline on the notice.

---

## Missouri — Sunshine Law (RSMo Chapter 610)

From the Missouri Attorney General's Sunshine Law booklet (text of Chapter 610):

| Rule | What it says |
|---|---|
| § 610.021(13) | Individually identifiable personnel records, performance ratings and records pertaining to employees and applicants **may be closed** — but **not** the names, positions, salaries and lengths of service of officers and employees |
| § 610.021(3) | Meetings may be closed for hiring, firing, disciplining or promoting particular employees when personal information is discussed; any final vote must be made public within **72 hours** with how each member voted |
| § 610.023.3 | Respond as soon as possible, no later than the **end of the third business day** after the custodian receives the request; if not immediate, explain the delay and give the earliest available date and time |

**HR checklist for a records request:**
1. Log date and time received; identify the custodian of record.
2. Pull only what was requested.
3. Separate open fields (name, position, salary, length of service) from closable records.
4. Redact SSN, medical information and other information closed by law.
5. Have county counselor review closures before release.
6. Respond (or explain the delay) by end of the third business day.

Workday report outputs (headcount, salary lists) are often requested. Build a "Sunshine
salary list" report that contains only the open fields, so staff never export extra data by
accident.

---

## Missouri — New Hire Reporting

- Report newly hired employees **within 20 calendar days** of the hire date (Missouri DSS
  employer site, citing RSMo 285.300–285.308 and 42 U.S.C. 653a).
- Every newly hired employee (each must complete a W-4 or equivalent form) must be reported.
- Most Workday tenants send this through a payroll or state-reporting integration. Check the
  integration's error log monthly.

---

## Missouri — Leave Laws to Confirm

These Missouri leave rules commonly affect counties. Each needs confirmation of the current
statute text before it is used in policy or an answer.

| Leave | Status |
|---|---|
| Military leave for public employees | RSMo 105.270: 160 hours per federal fiscal year paid for federal military duty (as amended by 2026 H.B. 2593, effective Aug. 28, 2026; previously 120); state duty ordered by the governor or adjutant general is paid without a time limit |
| Jury service — protection from discipline | RSMo 494.460: an employer may not terminate, discipline, threaten or take adverse action against an employee because the employee received or responded to a jury summons. The employer may not require or request that the employee use annual, vacation, personal or sick leave for time spent responding to the summons, in jury selection or serving on a jury. A discharged employee may sue within 90 days of discharge for lost wages, other damages and reinstatement, with a reasonable attorney's fee if the employee prevails. The statute does not require jury time to be paid; follow county policy |
| Time off to vote | RSMo 115.639: three hours off while the polls are open on election day. The employee must request the leave before election day. It does not apply if the employee has 3 successive hours while the polls are open when not working for the employer. The employer may choose which 3 hours. The absence is not a reason for discharge, and an employee who votes may not be disciplined or have pay deducted for it. A violation is a class four election offense |
| Crime victim / witness leave | RSMo 595.209.1(14): an employer may not discharge or discipline a witness, a victim or a member of a victim's immediate family for honoring a subpoena to testify in a criminal proceeding, attending a criminal proceeding or taking part in preparing one, and may not require them to use vacation, personal or sick leave for it. These rights apply automatically to victims of specified serious crimes (including dangerous felonies, chapter 566 sexual offenses and domestic assault) and, on written request, to victims of other crimes and to witnesses. The section does not define "employer" and names no exemption for counties. `[VERIFY with county counsel: whether it applies to the county, and what remedy is available]` Missouri VESSA (next row) separately covers domestic violence leave |
| Domestic violence leave (Missouri VESSA) | RSMo 285.630: unpaid leave; employers with 20–49 employees, 1 workweek of leave; employers with 50 or more employees, 2 workweeks, during any 12-month period |

Crime victim / witness leave still has an open question (whether it reaches the county, and
the remedy). Until county counsel answers it, handle those requests under the county's written
policy and MOU, and route statutory questions in any of these areas to county counsel.

---

## Missouri — Workers' Compensation

Covered in detail in references/workers-compensation.md (RSMo Chapter 287). Missouri has no
OSHA-approved State Plan; per OSHA, "State and local government workers are not covered by
federal OSHA" in Missouri.

---

## Missouri — Retirement (LAGERS)

Many Missouri counties participate in the Missouri Local Government Employees Retirement
System (LAGERS). Contribution rates, vesting and eligibility depend on the benefit program the
county elected.

- Treat LAGERS plan documents and LAGERS staff as the authority; do not restate benefit
  formulas from memory.
- Workday tasks: correct eligibility flags on hire, accurate reporting of covered wages, and a
  monitored integration. See references/benefits.md.
- Current LAGERS minimum service hours for membership eligibility: the employer's election of 1,500, 1,250 or 1,000 hours per year.

---

## Missouri — E-Verify for Public Employers

Missouri law requires public employers, including counties, to enroll and participate in a
federal work authorization program (RSMo 285.530). E-Verify
supplements Form I-9; it does not replace it. See references/compliance.md.

---

## Missouri — Peace Officers (POST)

Missouri POST licensing and continuing education are covered in references/public-safety-hr.md.

---

## Quick Reference — Missouri vs. Federal

| Topic | Federal | Missouri |
|---|---|---|
| Minimum wage | FLSA floor | $15.00/hour (2026); public employers now covered |
| Discrimination charge deadline | 180 days, extended to 300 with a state agency (EEOC) | 180 days to MCHR |
| Paid sick leave | None required | State requirement repealed Aug. 28, 2025 |
| New hire report | 20 days (federal maximum; 42 U.S.C. 653a(b)(2)(A)) | 20 calendar days |
| Public records | — | Sunshine Law; 3 business days |
| OSHA for county employees | Not covered in non-State-Plan states | No State Plan |

---

## Sources

Checked 2026-10-23.

- MO DOLIR, "Minimum Wage Increases to $15.00 per Hour for 2026": https://labor.mo.gov/news/press-releases/minimum-wage-increases-1500-hour-2026
- MO DOLIR, 2026 Minimum Wage: https://labor.mo.gov/node/21616
- MO DOLIR, Termination / Final Wages: https://labor.mo.gov/dls/general/termination-final-wages
- MO DOLIR, Wages, Hours & Dismissal Rights FAQ (HB 567 sick time; service letter): https://labor.mo.gov/wages-hours-dismissal-rights
- Missouri Commission on Human Rights, File a Complaint: https://labor.mo.gov/mohumanrights/file-complaint
- EEOC, Time Limits for Filing a Charge: https://www.eeoc.gov/time-limits-filing-charge
- Missouri Attorney General, Sunshine Law booklet (Chapter 610 text): https://oa.mo.gov/sites/default/files/missourisunshinelaw2020.pdf
- Missouri DSS, New Hire Reporting: https://missouriemployer.dss.mo.gov/NewHireInfo.aspx
- OSHA, State Plans: https://www.osha.gov/stateplans
