# Seasonal, Temporary & Contract Workforce — Workday County HR Reference

## Overview

County governments employ significant numbers of seasonal, temporary, and contract workers —
summer parks staff, election workers, seasonal road crews, interns, temporary administrative
support, and contracted service workers. This population creates distinct HR, benefits, FLSA,
and Workday configuration challenges that are often handled inconsistently or incorrectly.

---

## Workforce Categories

| Category | Definition | Typical County Uses |
|---|---|---|
| **Seasonal** | Hired for a specific season or time-limited program; may return year over year | Parks/rec staff, seasonal road crew, lifeguards, summer youth workers |
| **Temporary** | Limited-duration hire to fill a vacancy or backlog | Maternity leave coverage, vacancy coverage pending recruitment |
| **Intermittent / As-Needed** | Works irregular hours with no guaranteed schedule | Election workers, jury summons escorts, event staff |
| **Intern** | Student or recent grad; educational component | County internship programs; sometimes paid, sometimes unpaid |
| **Contracted (Staffing Agency)** | Placed by a staffing agency; agency is the employer of record | IT temp, administrative temp, professional temp |
| **Independent Contractor** | Self-employed; 1099 relationship; not a county employee | Consultants, specialists, certain professional services |

> ⚠️ CRITICAL DISTINCTION: Contracted (staffing agency) workers and independent contractors
  are NOT county employees. Do not process them through Workday as workers. Do not issue
  them county benefits. Misclassifying contractors as employees (or vice versa) creates
  significant tax and liability exposure. Consult county counsel before engaging contractors.

---

## Workday Configuration for Temp/Seasonal

### Employment Types in Workday

Configure distinct employment types:

| Workday Employment Type | Who It Applies To |
|---|---|
| Regular | Full-time and part-time permanent employees |
| Temporary | Temp and seasonal employees |
| Intern | County interns |
| On Leave | Employees on extended leave |

Temporary/seasonal employees should be hired into:
- A **temporary position** (or evergreen position for recurring seasonal roles)
- The correct employment type (Temporary)
- With an **expected end date** (set at hire; visible in Workday)

### Setting End Dates

Navigate: Worker Profile > Actions > Change Job > Update Expected End Date

Benefits of tracking end dates:
- Run a report of workers with end dates in the next 30/60/90 days
- Plan for extensions or replacements
- Ensure automatic benefits eligibility review at ACA measurement period
- Prevent workers from continuing on payroll past their intended end date

---

## ACA and the Temporary/Seasonal Workforce

This is the most complex compliance issue for temp/seasonal workers.

### ACA Employer Mandate (Applicable Large Employers)

A county is an **applicable large employer** for a calendar year if it employed an average of at
least 50 full-time employees (including full-time equivalent employees) on business days during the
preceding calendar year (26 CFR 54.4980H-1(a)(4)). An applicable large employer that fails to offer
its full-time employees (and their dependents) the opportunity to enroll in minimum essential
coverage can owe an assessable payment (26 U.S.C. 4980H(a)). A full-time employee is one employed
"an average of at least 30 hours of service per week" (26 CFR 54.4980H-1(a)(21)). The definition
does not carve out temp or seasonal workers; the rules below control how their hours are measured.

### Measurement Periods for Variable-Hour Employees

Because temp/seasonal hours vary, the ACA allows employers to use **measurement periods**
to determine full-time status:

| Period | Definition |
|---|---|
| Standard Measurement Period | At least 3 but not more than 12 consecutive months to measure average hours (26 CFR 54.4980H-1(a)(46)) |
| Administrative Period | Optional; no longer than 90 days after the measurement period; determine eligibility; enroll (26 CFR 54.4980H-1(a)(1); 54.4980H-3(d)) |
| Stability Period | Period during which the employee's status (full-time or not) holds regardless of hours worked in it; must be at least 6 consecutive calendar months and no shorter than the standard measurement period (26 CFR 54.4980H-3(d)) |

A **seasonal employee** for these rules is one "hired into a position for which the customary annual
employment is six months or less" (26 CFR 54.4980H-1(a)(38)).

**Most common setup:** 12-month standard measurement period with 90-day administrative period
and 12-month stability period.

### Workday ACA Configuration for Seasonal/Temp

1. Assign seasonal/temp employees to a variable-hour ACA measurement group
2. Navigate: Benefits > ACA > Manage ACA Measurement Periods
3. Track hours during the measurement period
4. Run ACA Eligibility Report at end of each measurement period
5. Offer coverage to any seasonal employee who averaged ≥30 hours/week

> ⚠️ Seasonal workers are easy to miss. Whether a seasonal employee who works full-time for part
  of the year averages 30+ hours depends on the measurement period the county chose — the same
  hours can fall above 30/week over a short measurement period and below it over a 12-month one.
  Get your benefits broker involved in the configuration.

### Seasonal Worker ACA Exception

The ACA provides a **seasonal worker exception** to applicable-large-employer status: if the
county's full-time employees plus FTEs exceeded 50 for 120 days or less during the preceding
calendar year, and the employees in excess of 50 during that period were seasonal workers, the
county is not an applicable large employer for the current year (26 CFR 54.4980H-2(b)(2)). Note
that "seasonal worker" here (54.4980H-1(a)(39)) is a different definition from "seasonal employee"
in the measurement rules. Most counties large enough to run Workday will exceed 50 year-round, so
this rarely applies; document it if it does.

---

## FLSA and Seasonal/Temp Workers

### Minimum Wage and Overtime

Seasonal, temp, and intermittent workers are generally covered by FLSA:
- Minimum wage applies
- Overtime: hours over 40 in a workweek at not less than 1.5 times the regular rate for non-exempt
  workers (29 U.S.C. 207(a)(1)); a public agency may give compensatory time off at 1.5 hours per
  overtime hour instead, under the conditions in 29 U.S.C. 207(o)
- Seasonal status by itself is not an exemption. FLSA 13(a)(3) (29 U.S.C. 213(a)(3)) does exempt
  employees of an "amusement or recreational establishment, organized camp, or religious or
  non-profit educational conference center" that operates no more than seven months a year or meets
  a receipts test. The statute's text does not say whether a county parks or pool operation
  qualifies — ask the county counselor before relying on it.

### Youth Employment (Under 18)

For summer youth programs and parks/rec:

| Age | Work Hours (federal) | Restrictions |
|---|---|---|
| 14–15 | Outside school hours only; max 8 hrs/day and 40 hrs/week when school is not in session; max 3 hrs/day and 18 hrs/week when school is in session; between 7 a.m. and 7 p.m. (9 p.m. from June 1 through Labor Day) (29 CFR 570.35(a)) | Only permitted occupations (29 CFR 570 subpart C); no hazardous occupations |
| 16–17 | No federal hours limits (the 570.35 limits apply to ages 14–15) | No occupations declared hazardous — 18 is the minimum age for those (29 CFR 570.2(a)(1)(ii); subpart E Hazardous Occupations Orders) |
| Under 14 | Generally not permitted outside agriculture; 16 is the general FLSA minimum, with 14–15 allowed under subpart C (29 CFR 570.2) | Narrow exceptions (e.g., agriculture, employment by a parent) — not relevant to most county roles |

**Missouri (RSMo Chapter 294)** adds its own rules for a "child" (under 16, RSMo 294.011):
- No child under 14 may be employed except as the chapter provides (RSMo 294.021)
- Hours: no more than 3 hours on a school day, 8 hours on a nonschool day, 6 days or 40 hours a
  week; not before 7 a.m. or after 7 p.m. (9 p.m. from June 1 to Labor Day) (RSMo 294.030)
- A work certificate or permit is required to employ a child during the regular school term
  (RSMo 294.024); certificates are issued by school officials (RSMo 294.045)
- A child under 16 may not work with power-driven machinery, ladders or scaffolding, or operate a
  motor vehicle, among other listed occupations (RSMo 294.040) — relevant to parks and road crews
- RSMo 294.040 is phrased as applying to "any person, firm, or corporation"; the sections read here
  do not say expressly whether Chapter 294 reaches a county as employer. Apply the stricter rule and
  confirm with the county counselor.

### Subminimum Wage Certificate Programs

Some counties operate work programs for individuals with disabilities under FLSA § 14(c)
(29 U.S.C. 214(c)) subminimum wage certificates. This is specialized and controversial — consult county counsel
and the Missouri Division of Developmental Disabilities before establishing.

---

## Summer Youth Programs

Many counties run summer employment programs for youth, often funded through WIOA Youth Formula
funds or county general fund. WIOA defines in-school youth as ages 14 to 21 (older for some
students with disabilities) and out-of-school youth as ages 16 to 24, each with further eligibility
criteria (29 U.S.C. 3164(a)(1)).

### HR Processing in Workday

1. Create seasonal positions for the program (can be evergreen or individual)
2. Hire participants as temporary workers
3. Assign to youth-specific employment type
4. Configure youth labor law restrictions (no hazardous work; hour limits)
5. Set position end dates at program end
6. Process all terminations at program conclusion

### Payroll Considerations

- Youth workers are employees — full payroll processing, W-2 issuance
- FICA applies (unless a specific exception applies — consult payroll/tax advisor)
- Workers' comp: youth workers are covered employees. Missouri's definition of "employee" includes "minors who work for an employer, whether or not such minors are employed in violation of law" (RSMo 287.020.1)

---

## Internship Programs

### Paid vs. Unpaid Internships

Under FLSA, unpaid internships with for-profit employers are judged by the courts' "primary
beneficiary" test (DOL Fact Sheet #71). For government:
- DOL Fact Sheet #71 says unpaid internships "for public sector and non-profit charitable
  organizations, where the intern volunteers without expectation of compensation, are generally
  permissible"
- The FLSA volunteer rule for public agencies requires that the person receive no compensation
  (or only expenses, reasonable benefits, or a nominal fee) and not perform the same type of
  services the person is employed to perform for that agency (29 U.S.C. 203(e)(4)(A);
  29 CFR 553.101). Academic credit alone does not decide the question
- **Best practice**: Pay interns at least minimum wage; it removes the volunteer question and improves candidate quality

### Workday Processing for Interns

- Hire as temporary workers (employment type: Intern)
- Assign to an internship position (can be evergreen if recurring)
- Track department, supervisor, and program dates
- Process termination at internship end

### Intern Benefits Eligibility

- Paid interns working <30 hours/week on average: not full-time under the ACA definition (26 CFR 54.4980H-1(a)(21))
- Interns in MOU-covered positions: check union contract for applicability
- Retirement: LAGERS covers a person "regularly employed" by the political subdivision (RSMo 70.600(10)).
  Each employer elects the annual hours an employee must work to be covered, and "any employee who is
  working the annual hours elected must be enrolled" (LAGERS, *Quick Guide to LAGERS Reporting*, read
  2026-12-17). The guide does not carve out temporary or seasonal titles, so compare each intern's
  expected annual hours with the county's election (shown in ECLIPSE under Agency Details > Profile)
  and ask LAGERS about any borderline case — the LAGERS board decides any question of membership status (RSMo 70.630.2)

---

## Election Workers

### Special Tax Status

The IRS says election workers (poll workers, precinct election judges) "are common-law employees,"
with special FICA rules (IRS, Election workers: reporting and withholding):
- If the workers are covered by the state's Section 218 Agreement with SSA, the agreement decides
  whether their pay is subject to Social Security and Medicare
- Without a Section 218 Agreement, pay below the federal threshold in a calendar year is not subject
  to mandatory Social Security and Medicare (26 U.S.C. 3121(b)(7)(F)(iv)). The IRS states the
  threshold as "$2,000 from January 1, 2021, to present, adjusted for inflation"; the adjusted amount is $2,500 for 2026 and $2,700 for 2027 (IRS Pub. 15, 2026 and 2027 editions). Once a worker reaches the threshold,
  FICA applies from the first dollar
- Missouri's Section 218 Agreement coverage of election workers:
  `[VERIFY: SSA "Section 218 Agreements – Election Worker FICA Coverage" page for Missouri]`

### IRS Reporting

- Election worker pay is not subject to federal income tax withholding, though a worker may request
  voluntary withholding with a Form W-4 (IRS election worker page)
- Issue a Form W-2 (not Form 1099) for election workers whose pay reaches the wage-reporting threshold, even if no FICA or income tax was withheld: $2,000 for 2026 and $2,100 for 2027 under P.L. 119-21 (IRS Pub. 15). The IRS election worker page still shows the old $600 figure; confirm with the payroll/tax advisor. If pay is subject to FICA, a W-2 is required regardless of amount (IRS election worker page)
- Further guidance: IRS Publication 963, *Federal-State Reference Guide* (Rev. 5-2025), at
  https://www.irs.gov/pub/irs-pdf/p963.pdf
- Missouri: state withholding applies to "wages" as defined in IRC 3401(a) (RSMo 143.191.2). Missouri DOR's withholding pages give no separate rule for election workers, so confirm the state treatment with DOR or the county's tax advisor before setting up the pay component

### Workday Options for Election Workers

Given the special tax treatment and low volume, many counties process election workers
outside Workday's regular payroll:
- Because the IRS treats election workers as common-law employees, paying them as independent
  contractors through Accounts Payable on a Form 1099 is not consistent with the IRS guidance above
- Options are a separate election-worker pay run or hiring as temporary workers in Workday with a
  special tax designation

> Get explicit guidance from your county auditor/tax advisor on election worker classification
  before processing in Workday.

---

## Independent Contractor vs. Employee Test

### IRS Common-Law Test (Key Factors)

The IRS groups the evidence into three categories — behavioral control, financial control, and type
of relationship — and says there is no "magic" or set number of factors; look at the entire
relationship (IRS, Independent contractor (self-employed) or employee?). The table shows typical
indicators.

| Factor | Indicates Employee | Indicates IC |
|---|---|---|
| Instructions | County controls HOW work is done | Worker controls their own methods |
| Training | County trains the worker | Worker uses their own methods |
| Integration | Work is integral to county operations | Work is separate/specialized |
| Hours | County sets hours | Worker sets their own hours |
| Location | Works at county facility | Works from their own location |
| Tools | County provides equipment | Worker provides own tools |
| Multiple clients | Works only for county | Works for multiple clients |
| Termination | Can be terminated at will | Termination may require breach |

### DOL Economic Reality Test (FLSA)

The DOL uses an "economic reality" test focused on whether the worker is economically dependent on
the county for work or in business for themself (29 CFR 795.105(b)). The rule is changing:
- **Through January 21, 2027**: the current CFR text (2025-07-01 edition) lists six factors as a
  totality-of-the-circumstances guide — opportunity for profit or loss, investments by the worker
  and the potential employer, permanence of the relationship, nature and degree of control, whether
  the work is integral to the employer's business, and skill and initiative (29 CFR 795.110)
- **From January 22, 2027**: DOL published a final rule on November 23, 2026, with two "core"
  factors (nature and degree of control; opportunity for profit or loss) and three other factors
  (skill required; permanence; whether the work is part of an integrated unit of production)
  (DOL WHD, Misclassification of Employees as Independent Contractors)

> ⚠️ Both the IRS and DOL can review worker classification. The default should be: if in doubt,
  it's an employee. Consult county counsel before engaging any long-term IC arrangement.

---

## Contractor / Staffing Agency Management

### What HR Tracks

When using a staffing agency:
- The agency worker is NOT in Workday (they are not a county employee)
- HR maintains a **contractor roster** (spreadsheet or vendor management tool) showing:
  - Worker name and agency
  - Department and supervisor
  - Assignment start and end dates
  - Hourly bill rate
  - Position or project they're filling

### Workday Touchpoints

- If a contract worker is later converted to a regular employee: standard new hire process in Workday
- Track the vendor contract in Finance (not HR)
- Ensure county liability insurance covers contract workers in county facilities

---

## Temp/Seasonal Workforce KPIs

| KPI | Target | Source |
|---|---|---|
| ACA compliance rate for variable-hour employees | 100% measured and offered if eligible | ACA Eligibility Report |
| Workers with end dates tracked in Workday | 100% | End Date Report |
| Youth workers in hazardous occupations | 0 | Supervisor compliance; HR spot check |
| Seasonal workers rehired year-over-year | Track (high % = program quality) | Year-over-year hire report |
| Contractor conversion rate (temp-to-perm) | Track | HR tracking |
| IC misclassification findings | 0 | Legal / audit |
| Election worker tax compliance issues | 0 | Auditor / tax advisor report |

---

## Sources

Checked 2026-12-17.

- RSMo 143.191 (Missouri withholding; "wages" as defined in IRC 3401(a)), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=143.191
- 26 CFR 54.4980H-1 (ACA definitions), annual edition 2025-04-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/26/54?sectionnum=4980H-1&year=mostrecent
- 26 CFR 54.4980H-2 (applicable large employer status; seasonal worker exception), annual edition 2025-04-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/26/54?sectionnum=4980H-2&year=mostrecent
- 26 CFR 54.4980H-3 (look-back measurement method), annual edition 2025-04-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/26/54?sectionnum=4980H-3&year=mostrecent
- 26 U.S.C. 4980H (employer shared responsibility), read 2026-12-17: https://www.govinfo.gov/link/uscode/26/4980H?link-type=html
- 26 U.S.C. 3121 (FICA definitions; election worker exclusion), read 2026-12-17: https://www.govinfo.gov/link/uscode/26/3121?link-type=html
- 29 U.S.C. 203 (FLSA definitions; public agency volunteers), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/203?link-type=html
- 29 U.S.C. 207 (FLSA overtime; public agency comp time), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/207?link-type=html
- 29 U.S.C. 213 (FLSA exemptions), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/213?link-type=html
- 29 U.S.C. 214 (FLSA special certificates), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/214?link-type=html
- 29 U.S.C. 3164 (WIOA youth eligibility), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/3164?link-type=html
- 29 CFR 553.101 (volunteer defined, public agencies), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=101&year=mostrecent
- 29 CFR 570.2 (child labor minimum ages), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/570?sectionnum=2&year=mostrecent
- 29 CFR 570.35 (hours for minors 14 and 15), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/570?sectionnum=35&year=mostrecent
- 29 CFR 795.105 and 795.110 (employee or independent contractor), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/795?sectionnum=110&year=mostrecent
- DOL WHD, Misclassification of Employees as Independent Contractors (final rule published 2026-11-23, effective 2027-01-22), read 2026-12-17: https://www.dol.gov/agencies/whd/flsa/misclassification
- DOL WHD, Fact Sheet #71: Internship Programs Under the FLSA, read 2026-12-17: https://www.dol.gov/agencies/whd/fact-sheets/71-flsa-internships
- IRS, Election workers: reporting and withholding, read 2026-12-17: https://www.irs.gov/government-entities/federal-state-local-governments/election-workers-reporting-and-withholding
- IRS, Independent contractor (self-employed) or employee?, read 2026-12-17: https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee
- RSMo 70.600 (LAGERS definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.600
- RSMo 70.630 (LAGERS membership; board decides status questions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.630
- RSMo 287.020 (workers' compensation definitions; minors), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.020
- IRS Publication 15 (2027), election workers and W-2 threshold: https://www.irs.gov/publications/p15
- IRS Publication 15 (2026): https://www.irs.gov/pub/irs-prior/p15--2026.pdf
- RSMo 294.011 (child labor definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.011
- RSMo 294.021 (minors under fourteen), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.021
- RSMo 294.024 (work certificate required), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.024
- RSMo 294.030 (hours of work for minors), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.030
- RSMo 294.040 (occupations prohibited under sixteen), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.040
- RSMo 294.045 (who issues work certificates), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.045
