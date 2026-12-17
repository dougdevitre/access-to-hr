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
| Retail/service exemption | Retail or service businesses with annual gross income under $500,000 are not required to pay the state minimum | MO DOLIR 2026 minimum wage page |

**What this means for a county:** pay rates for seasonal, part-time, election-worker,
youth and temporary positions must meet $15.00 per hour. Audit every pay grade step and hourly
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

Statute: RSMo 290.110. Its text applies to "any person, firm or corporation doing business in this state".

Per MO DOLIR:
- **Discharge:** "Wages are due at the time of termination."
- If not paid, the former employee may send a written request by certified mail; the employer
  then has **seven days** to respond. An employer that does not pay can be liable for
  additional wages for up to **60 days**.
- **Resignation:** Missouri law has no specific deadline; wages not paid by the next regular
  payday can be pursued through legal action.
- The state does not collect wages for individuals; claims go through private action
  (small claims under $5,000).

**Public employers:** neither RSMo 290.110 nor MO DOLIR's final-wage page says whether the
statute reaches counties; its text speaks of persons, firms and corporations "doing business".
Ask the county counselor for the county's position, and record it in the separation procedure.
Best practice either way: pay final wages on or before the next regular payday, and pay on
the separation date for involuntary terminations when payroll timing allows.

See references/offboarding-separation.md for the Workday steps.

---

## Missouri — Service Letter (RSMo 290.140)

Per RSMo 290.140, an employee of a **corporation doing business in Missouri** with **seven or
more employees**, who served **at least 90 days**, may ask in writing **by certified mail**, within
**one year** of leaving, for a letter stating the nature and length of their service and the true
cause, if any, of the discharge or resignation. The employer must issue the letter **within 45 days**
of receiving the request. Failing to issue it can lead to damages, including punitive damages.

- The statute's text is written for corporations. Whether it reaches a county is a question for
  the county counselor; the statute does not address it.
- If a request arrives, route it to the HR Director and county counselor the same day and
  calendar the 45-day date.

---

## Missouri — Human Rights Act (MHRA, RSMo Chapter 213)

| Item | Rule | Status |
|---|---|---|
| Deadline to file with the Missouri Commission on Human Rights (MCHR) | 180 days from the alleged discrimination | Verified (MCHR) |
| Federal comparison | 300 days to file with EEOC where a state agency enforces a similar law | Verified (EEOC) |
| Employer size | 6 or more employees for each working day in 20 or more calendar weeks in the current or preceding year; expressly includes "any political or civil subdivision" of the state | Verified (RSMo 213.010(8)) |
| Damage caps by employer size (2017 amendments) | Actual plus punitive damages, per complaining party, on top of back pay and interest: 6–100 employees $50,000; 101–200 $100,000; 201–500 $200,000; more than 500 $500,000. Whether punitive damages are available against a county at all is a separate question for counsel. | Verified (RSMo 213.111.4) |
| Civil action timing after right-to-sue | Employee may request a right-to-sue letter after 180 days; suit must be filed within 90 days of the letter and no later than 2 years after the alleged act or its reasonable discovery | Verified (RSMo 213.111.1) |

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
- Anyone who completes a W-4 must be reported.
- Most Workday tenants send this through a payroll or state-reporting integration. Check the
  integration's error log monthly.

---

## Missouri — Leave Laws

These Missouri leave rules commonly affect counties. Summaries of the statute text; MOUs and
county policy can give more, not less.

| Leave | Rule | Statute |
|---|---|---|
| Military leave for public employees | County employees in the National Guard or a reserve component get leave **without loss of pay, leave or other benefits**: no limit for state duty called by the governor, and up to **160 hours per federal fiscal year** for federal duty under orders. Charge only hours the employee would have worked (minimum charge 1 hour). Employee files the official military order before pay. Amended in 2026 (HB 2593, effective Aug. 28, 2026): recheck county policy against the current text. | RSMo 105.270 |
| Jury service | No termination, discipline, threats or adverse action for responding to a jury summons. Employer may not require or request use of annual, vacation, personal or sick leave for jury time. A discharged employee may sue within 90 days for lost wages, reinstatement and attorney's fees. | RSMo 494.460 |
| Time off to vote | **3 hours** off between poll opening and closing, without pay deduction if the employee votes. Employee must ask before election day; the employer may choose which 3 hours. Not required if the employee has 3 consecutive off-duty hours while polls are open. | RSMo 115.639 |
| Crime victim / witness | An employer may not discharge or discipline a witness, victim or victim's immediate family member for honoring a subpoena to testify in, attending, or helping prepare for a criminal proceeding, or require them to use vacation, personal or sick leave for it. | RSMo 595.209.1(14) |
| Domestic and sexual violence leave (VESSA) | Covers the state and political subdivisions. Unpaid leave: **2 workweeks** per 12 months at employers with 50+ employees; **1 workweek** at 20–49. May be intermittent. 48 hours' notice unless not practicable; employer may require certification (a sworn statement plus documentation). Group health coverage continues during leave. Keep all information strictly confidential. Employers must also make reasonable safety accommodations unless they cause undue hardship (RSMo 285.650). | RSMo 285.625–285.670 |

Route disputes, or any question about how these interact with an MOU, to county counsel.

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
- Membership: each employer chooses which departments to cover (at minimum a general department)
  and an annual-hours requirement of 1,000, 1,250 or 1,500 hours. Vesting is 5 years (60 months)
  of credited service (LAGERS, Eligibility).
- Statutory baseline (RSMo 70.600, 70.645, 70.670): normal retirement at the **minimum service
  retirement age** (60, or 55 for police, fire and public safety personnel) with **5 or more years**
  of credited service, or the "rule of 80" if the county elected it (RSMo 70.646); early retirement
  within 5 years of that age, reduced by 0.5% per month early. Confirm the county's elections
  with LAGERS.

---

## Missouri — E-Verify for Public Employers

Missouri law requires it: "All public employers shall enroll and actively participate in a
federal work authorization program" (RSMo 285.530.3). A "public employer" includes every
instrumentality of a political subdivision (RSMo 285.525), so counties are covered. Contractors
on county contracts or grants over $5,000 must also give an annual affidavit of E-Verify
enrollment (RSMo 285.530.2). Section 285.530 was amended in 2026 (HB 2366 & 2511), so recheck
the current text. E-Verify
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
| New hire report | 20 days (federal floor) | 20 calendar days |
| Public records | — | Sunshine Law; 3 business days |
| OSHA for county employees | Not covered in non-State-Plan states | No State Plan |

---

## Sources

Checked 2026-10-23.

Missouri statute sections cited in this file were re-read on revisor.mo.gov on 2026-12-17.

- MO DOLIR, "Minimum Wage Increases to $15.00 per Hour for 2026": https://labor.mo.gov/news/press-releases/minimum-wage-increases-1500-hour-2026
- MO DOLIR, 2026 Minimum Wage: https://labor.mo.gov/node/21616
- MO DOLIR, Termination / Final Wages: https://labor.mo.gov/dls/general/termination-final-wages
- MO DOLIR, Wages, Hours & Dismissal Rights FAQ (HB 567 sick time; service letter): https://labor.mo.gov/wages-hours-dismissal-rights
- Missouri Commission on Human Rights, File a Complaint: https://labor.mo.gov/mohumanrights/file-complaint
- EEOC, Time Limits for Filing a Charge: https://www.eeoc.gov/time-limits-filing-charge
- Missouri Attorney General, Sunshine Law booklet (Chapter 610 text): https://oa.mo.gov/sites/default/files/missourisunshinelaw2020.pdf
- Missouri DSS, New Hire Reporting: https://missouriemployer.dss.mo.gov/NewHireInfo.aspx
- OSHA, State Plans: https://www.osha.gov/stateplans
- RSMo 213.010 (MHRA definitions): https://revisor.mo.gov/main/OneSection.aspx?section=213.010
- RSMo 213.111 (MHRA civil action, damage caps): https://revisor.mo.gov/main/OneSection.aspx?section=213.111
- RSMo 290.110 (final pay): https://revisor.mo.gov/main/OneSection.aspx?section=290.110
- RSMo 290.140 (service letter): https://revisor.mo.gov/main/OneSection.aspx?section=290.140
- RSMo 105.270 (military leave, public employees): https://revisor.mo.gov/main/OneSection.aspx?section=105.270
- RSMo 494.460 (jury service): https://revisor.mo.gov/main/OneSection.aspx?section=494.460
- RSMo 115.639 (time off to vote): https://revisor.mo.gov/main/OneSection.aspx?section=115.639
- RSMo 595.209 (rights of victims and witnesses): https://revisor.mo.gov/main/OneSection.aspx?section=595.209
- RSMo 285.625–285.670 (VESSA): https://revisor.mo.gov/main/OneSection.aspx?section=285.630
- RSMo 285.525–285.530 (E-Verify): https://revisor.mo.gov/main/OneSection.aspx?section=285.530
- RSMo 70.600, 70.645, 70.670 (LAGERS): https://revisor.mo.gov/main/OneSection.aspx?section=70.645

- LAGERS, Eligibility, read 2026-12-17: https://www.molagers.org/members/eligibility/
