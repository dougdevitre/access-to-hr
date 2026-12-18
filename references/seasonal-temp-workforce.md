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
- Run `RPT-02` (workers with expected end dates; spec in references/report-catalog.md) weekly, with the look-ahead windows the county sets
- Plan for extensions or replacements
- Ensure automatic benefits eligibility review at ACA measurement period
- Prevent workers from continuing on payroll past their intended end date

### Bulk Hire with an EIB (Seasonal and Election Workers)

Workday's Enterprise Interface Builder (EIB) loads a spreadsheet of hires through the hire
business process in one batch instead of one hire at a time. It suits a large seasonal or
election-worker roster. This section describes the load generically: the column names below are
illustrative, and the spreadsheet template generated in the county's own tenant governs
`[CHECK LOCALLY: the tenant's hire EIB template, its required fields and the security to launch it — HRIS administrator]`.

**When to use it.** When the roster is large enough that keying each hire would delay Day 1 or
invite errors. The volume at which the county switches to a load is a county choice
`[CHECK LOCALLY: the roster size at which the county uses an EIB instead of individual hires]`.
A handful of hires goes through the normal hire business process.

**Who owns it.** HRIS builds, tests and runs the load. HR supplies and approves the roster and
checks rehires; payroll checks pay rates, tax setup and cost centers before production. The
department supplies the roster, not the load file.

**Column spec** (one row per worker; illustrative names):

| Column | Required? | Source | Validation |
|---|---|---|---|
| Legal name | Yes | Approved roster; the worker's own entry | Matches the name the worker gives for Form I-9 and payroll |
| Address | Yes | Worker | Complete mailing address; used for tax and the W-2 |
| SSN | Yes | Worker, collected securely | Never typed into email, chat or a shared drive; see "Data security" below |
| Date of birth | Yes | Worker | Flags anyone under 18 for the youth rules check ("Youth Employment (Under 18)" above) before the hire date |
| Hire date | Yes | Roster | The first day the worker actually works or trains |
| Worker type / employment type | Yes | HR | Temporary or seasonal per "Employment Types in Workday" above |
| Position or job profile | Yes | HR position control | An existing temporary or evergreen seasonal position; no new positions created by the load |
| Expected end date | Yes | Roster (season or election end) | Set for every row; see "Setting End Dates" above |
| Cost center / fund | Yes | Finance or the department budget | A valid, open cost center or fund for the program (for example the election fund) |
| Pay rate | Yes | The approved rate sheet for the season or election | Matches the rate sheet; never typed from memory. Missouri counties: at or above the Missouri minimum wage (states/missouri.md, "Missouri — Minimum Wage") |
| FLSA status | Yes | Job profile | Usually non-exempt for hourly seasonal work; confirm on the job profile |
| Time type | Yes | HR | Part-time or full-time as the position defines it; seasonal flag where the tenant has one |
| Location | Yes | Roster | A valid work location (park, polling place group, garage) |
| Supervisor / supervisory organization | Yes | Department | A real supervisory organization with a manager in it |
| ACA status / measurement classification | Yes | Benefits | Variable-hour or seasonal measurement group per "Workday ACA Configuration for Seasonal/Temp" and "Measurement Periods for Variable-Hour Employees" below |
| Rehire flag | Yes | HR check against existing workers | Yes if the person already has a worker record; those rows leave the new-hire load (see step 3) |

**Steps**

1. **Template from the tenant.** HRIS generates the current hire template from the tenant; do not
   reuse last year's file, because fields change with releases.
2. **Populate from the approved roster.** Use only the roster the department head and HR
   approved, with the rate sheet and cost centers Finance confirmed.
3. **Validate.** Check for duplicates against existing workers (name plus date of birth or the
   last digits the tenant's duplicate check uses). A match is a rehire, not a new hire: move it
   to the "Returning Seasonal Rehire Checklist" below, because loading a new hire for someone who
   already has a worker record creates a duplicate worker. Check every required column, every
   end date and every cost center.
4. **Sandbox load.** Load the whole file into the sandbox first and read the results.
5. **Pilot batch.** Load a small batch into production (a few rows, including one of each worker
   type) and have HR, payroll and the department confirm the records, positions and pay.
6. **Production load.** Load the remainder.
7. **Error report fix loop.** Read the load's error report, fix the source data (in the roster or
   in Workday, not by forcing the load), and reload only the failed rows. Repeat until no errors
   remain.
8. **Reconcile.** Count the workers loaded against the approved roster; every roster row is
   either loaded, moved to the rehire track, or listed with a reason. Payroll reconciles again
   after the first pay run.
9. **Onboarding and Form I-9 still happen per person.** The load creates worker records; it does
   not verify anyone's identity or work authorization. Form I-9 is required for every new hire, including temporary, seasonal and part-time employees. Each worker completes Section 1 no later than the first day of employment, and the county completes Section 2 within 3 business days of the first day of employment (by the first day if the job lasts less than 3 business days), in person or by the method references/i9-everify.md allows. Missouri counties also run E-Verify for each new hire (references/i9-everify.md, "Missouri — E-Verify for public employers"). Bulk loading never substitutes for Form I-9.
10. **Delete the file.** When the reconcile is signed off, delete the load file and any copies
    (downloads, email drafts, the sandbox upload, and the copy attached to the load's
    integration event in the sandbox and production tenants, under the tenant's retention or
    purge setting `[CHECK LOCALLY: who can view integration event attachments and how long the
    tenant keeps them — HRIS administrator]`) and record the deletion date with the load log.

**Data security.** The load file holds SSNs and dates of birth, data references/system-administration.md
("Sensitive Data to Restrict") limits to HR, payroll and benefits admins. Keep it in a restricted
folder that only the HRIS staff running the load can open, encrypted at rest, and never send it by
email or put it on a shared drive. Limit who can view the load's integration events in Workday,
which keep a copy of the file, to the same HRIS staff. Collect SSNs from workers through a secure channel, not a
spreadsheet passed between departments. Follow references/privacy-and-redaction.md ("Sharing
Workday Output Safely") for any error report that holds the same fields.

### Returning Seasonal Rehire Checklist

A returning seasonal worker (a lifeguard back for another summer, a poll worker from the last
election) already has a worker record. Rehire them through the hire business process with the
rehire reason on that existing record, not a new worker record and not by "reactivating" the old
job `[CHECK LOCALLY: the tenant's rehire reason and how the rehire business process finds the prior worker record]`.
Onboarding row 17 (references/onboarding.md) is the same check in the onboarding spec.

| # | Check | Owner | Rule or source |
|---|---|---|---|
| R1 | Eligible for rehire: the prior termination record says yes, and the reason is recorded | HR | references/offboarding-separation.md, "Workday — Terminate Employee" (Eligible for rehire field) |
| R2 | Form I-9 path | HR | Complete a new I-9, or, for a rehire within 3 years of the date the original Form I-9 was completed, use Supplement B of the prior I-9 to record the rehire date instead; reverify if the employee's work authorization has expired (8 CFR 274a.2(c)(1)). Do not skip the I-9 by default. A returning seasonal worker is "continuing in his or her employment" (no new I-9) only if the county can show "the individual expected to resume employment at all times and that the individual's expectation is reasonable" (8 CFR 274a.2(b)(1)(viii)(A)(8), (B)); that call is HR's with the county counselor, and is unlikely when the worker was terminated in Workday at season end. Otherwise one of the two paths above is completed and filed (references/i9-everify.md, "Rehires") |
| R3 | E-Verify | HR | Per the county's E-Verify MOU and practice for rehires (references/i9-everify.md) `[CHECK LOCALLY: whether the county creates a new E-Verify case for a returning seasonal worker — county counselor]` |
| R4 | ACA status: new or continuing employee after the break between seasons | Benefits | The county's ACA measurement setup decides whether the worker returns as a new or continuing employee (this reference does not state the rehire rule; see "Measurement Periods for Variable-Hour Employees" below for the look-back method); the benefits broker applies it `[CHECK LOCALLY: the county's break-in-service rule for rehires in its ACA measurement setup — benefits broker]` |
| R5 | Missouri: LAGERS coverage | Benefits | Missouri counties: the "temporary" label alone does not decide LAGERS coverage; the hours the position requires do. Compare the worker's expected annual hours with the county's LAGERS hours election and ask LAGERS about a borderline case (references/lagers-reporting-retirement.md). A rehired LAGERS retiree goes through onboarding row 18 |
| R6 | Pay rate | HR and payroll | The current season's approved rate sheet, not last year's rate on the old record |
| R7 | Background check | HR | Only if the job category requires one (references/recruiting.md) |
| R8 | Missouri: new hire report | Payroll or HRIS | Missouri DSS: a rehired or recalled employee who is required to submit a W-4 must be reported again as a new hire (Missouri DSS new hire FAQ; states/missouri.md, "Missouri — New Hire Reporting") |
| R9 | Expected end date, position, cost center and youth rules | HR | As for a new seasonal hire ("Bulk Hire with an EIB" above) |

Returning workers can be rehired in a batch only if the tenant's load supports the rehire
business process; otherwise rehire them one at a time while the new hires go through the EIB
`[CHECK LOCALLY: whether the tenant's EIB template supports rehires]`.

### End-Date Termination Report and Procedure

Report spec: `RPT-14` in references/report-catalog.md (end-date exceptions: expected end date
inside the county's look-ahead window, end date passed but still active, and end date extended
without a recorded approval). `RPT-02` remains the full list of workers with expected end dates.

> Whether Workday terminates a worker automatically when the expected end date passes depends on
> the tenant's configuration `[CHECK LOCALLY: whether the tenant auto-terminates at the expected end date or only reports it — HRIS administrator]`.
> Do not assume it does. Until HRIS confirms otherwise, treat the expected end date as a reminder
> and process each termination.

**Procedure**

1. **Weekly review.** HR runs `RPT-14` each week and works every row.
2. **Confirm with the supervisor.** Ask whether the worker's last day is still the expected end
   date, or whether the assignment is ending early or needs to continue.
3. **Extend only with approval.** An extension needs the department head's approval (and
   Finance's, if it changes the budget) before HR updates the date (Worker Profile > Actions >
   Change Job > Update Expected End Date, under "Setting End Dates" above). Record the approval;
   a date moved without it appears on `RPT-14` as an exception.
4. **Process the termination.** Terminate through the termination business process and work the
   "End of Temporary or Seasonal Appointment" checklist in references/offboarding-separation.md
   (E1 to E4, including rehire eligibility for the next season).
5. **Final pay.** Follow references/offboarding-separation.md, "Final Pay" (Missouri counties:
   the Missouri section there, and the county counselor's position on whether the final-pay
   statute reaches counties) and the payroll calendar in references/time-tracking-payroll.md.
6. **Unemployment.** Follow references/offboarding-separation.md, "Unemployment" (posting and
   claim-response duties). Do not tell a seasonal worker whether they can collect.
7. **ACA impact.** Benefits checks the measurement and stability period effects before the
   termination is final (checklist item E2), including any coverage the worker was offered.

---

## ACA and the Temporary/Seasonal Workforce

This is the most complex compliance issue for temp/seasonal workers.

### ACA Employer Mandate (Applicable Large Employers)

A county is an **applicable large employer** (ALE) for a calendar year if it employed an average of
at least 50 full-time employees (including full-time equivalent employees) on business days during
the preceding calendar year (26 CFR 54.4980H-1(a)(4)). Counties that are ALEs (50+ full-time employees, including full-time equivalents) must offer
minimum essential coverage to at least 95% of full-time employees (those averaging ≥30 hours/week)
and their dependents, or risk an IRS employer shared responsibility payment. This applies to temp and seasonal workers too.
The payment is imposed by 26 U.S.C. 4980H(a); the regulation treats coverage as offered if it goes
to all but 5% (or, if greater, five) of full-time employees (26 CFR 54.4980H-4(a)). A full-time
employee is one employed "an average of at least 30 hours of service per week" (26 CFR
54.4980H-1(a)(21)); the definition does not carve out temp or seasonal workers, and the rules below
control how their hours are measured.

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
- Overtime for non-exempt workers: 1.5× regular rate for hours over 40 in a workweek (cash, or comp time at 1.5 hours per overtime hour under FLSA 7(o) for public employers; caps of 240 hours, or 480 for public safety, emergency response and seasonal employees), unless a 7(k) (fire/law enforcement) or 7(j) (hospital/residential care 8-and-80) work period applies (29 U.S.C. 207(a)(1), (j), (k), (o))
- No general seasonal-worker exemption under FLSA (but section 13(a)(3) can exempt staff of seasonal amusement or recreational establishments, such as a county pool or park open 7 months or less a year)
  — 29 U.S.C. 213(a)(3) covers an "amusement or recreational establishment, organized camp, or
  religious or non-profit educational conference center" that operates no more than seven months a
  year or meets a receipts test. The statute's text does not mention public agencies (its only carve-back
  is for employees of private contractors in national parks, national forests and wildlife
  refuges) and does not say whether a particular county parks or pool operation qualifies — ask
  the county counselor before relying on it.
  — Missouri: for employees of an amusement or recreation business that meets the 213(a)(3) criteria, Missouri RSMo 290.505.2 requires overtime after 52 hours in a week. RSMo 290.502.4 brings public employers under "the provisions of this section" (the Missouri minimum wage section). The Missouri overtime section, RSMo 290.505, has no such clause; it is to be "interpreted in accordance with the Fair Labor Standards Act" (RSMo 290.505.4), and the RSMo 290.500(4) and (8) definitions of "employer" and "person" do not name counties. Whether RSMo 290.505 reaches a county is a question for the county counselor.

### Youth Employment (Under 18)

For summer youth programs and parks/rec:

| Age | Work Hours (federal) | Restrictions |
|---|---|---|
| 14–15 | Outside school hours only; Max 8 hrs/day; 40 hrs/week when school not in session; max 3 hrs/day and 18 hrs/week when school is in session; between 7 a.m. and 7 p.m. (9 p.m. from June 1 through Labor Day) (29 CFR 570.35(a)) | Only permitted occupations (29 CFR 570 subpart C); no hazardous occupations |
| 16–17 | No hour restrictions under federal law (the 570.35 limits apply to ages 14–15) | No hazardous occupations (FLSA Hazardous Occupation Orders, 29 CFR 570 subpart E) — 18 is the minimum age for those (29 CFR 570.2(a)(1)(ii)) |
| Under 14 | Very limited; effectively not employed in most county roles (16 is the general FLSA minimum, with 14–15 allowed under subpart C; 29 CFR 570.2) | Generally prohibited (limited agricultural and statutory exemptions such as newspaper delivery, performing, and parental employment; Missouri, RSMo 294.021) |

**Lifeguards (federal):** 15-year-olds (but not 14-year-olds) may perform permitted lifeguard duties at traditional swimming pools and water amusement parks when they have been trained and certified by the American Red Cross, or a similar certifying organization, in aquatics and water safety (29 CFR 570.34(l)(1)). Fifteen-year-old lifeguards may not enter or work in any mechanical room or chemical storage area, and may not operate or tend power-driven equipment (29 CFR 570.34(l)(2)). Check certification and age before scheduling a lifeguard under 16.

**Driving and cutting equipment at 16–17 (federal):** driving a motor vehicle on any public road is a hazardous occupation for minors 16 and 17 (Hazardous Occupations Order 2, 29 CFR 570.52(a)), with one exception for 17-year-olds. A 17-year-old may drive an automobile or truck on public roads only when every condition in 29 CFR 570.52(b) is met. Among them: the vehicle does not exceed 6,000 pounds gross vehicle weight and has seat belts the employer has told the minor to use; daylight hours only; a state license valid for the driving, with no moving violations at hire; a completed State-approved driver education course; no towing, route deliveries, urgent time-sensitive deliveries, or more than three passengers at a time; driving within a 30-mile radius of the place of employment; and driving that is only occasional and incidental, meaning no more than one-third of worktime in a workday and no more than 20 percent of worktime in a workweek (29 CFR 570.52(b), (c)(5)). Chain saws, wood chippers, circular saws and similar cutting equipment fall under a separate order (Order 14, 29 CFR 570.65). Whether a particular mower or other machine falls under any order is a question for DOL Fact Sheet #43 and the county counselor. The county's vehicle-use policy and insurance pool can set stricter rules.

**Missouri (RSMo Chapter 294)** adds its own rules for a "child" (under 16, RSMo 294.011):
- No child under 14 may be employed except as the chapter provides (Missouri, RSMo 294.021)
- Hours: no more than 3 hours on a school day, 8 hours on a nonschool day, 6 days or 40 hours a
  week; not before 7 a.m. or after 7 p.m. (9 p.m. from June 1 to Labor Day) (Missouri, RSMo 294.030)
- Work certificates are required for 14–15 year olds (RSMo 294.024; separate school-term and summer certificates).
  The statute itself requires a certificate or permit to employ a child during the regular school
  term (RSMo 294.024); Missouri DOLIR also directs employers to a separate non-school-term (summer)
  certificate. Certificates are issued by school officials (RSMo 294.045)
- Missouri employer paperwork: before a certificate is issued, the employer signs a statement of intention to employ giving the specific job and the exact hours and days the child will work (Missouri, RSMo 294.051). Keep the certificate on file, post a list of all employed children under 16 in a conspicuous place, and send the certificate back to the issuing officer as soon as the job ends (Missouri, RSMo 294.060). Keep the certificate and a record of each child's name, address, age and daily hours worked on the premises for at least 2 years (Missouri, RSMo 294.090).
- A child under 16 may not work with power-driven machinery, ladders or scaffolding, or operate a
  motor vehicle, among other listed occupations (Missouri, RSMo 294.040) — relevant to parks and road crews
- Missouri RSMo 294.040 is phrased as applying to "any person, firm, or corporation", and the
  penalty section to "Any person, firm or corporation violating the provisions of this chapter"
  (RSMo 294.110). The Missouri definitions section (RSMo 294.011) defines "child" and "employ"
  but not "employer", and no section read here says whether Chapter 294 reaches a county as
  employer. Apply the stricter rule and confirm with the county counselor.

### Subminimum Wage Certificate Programs

Some counties run work programs that pay individuals with disabilities less than the minimum wage
(29 U.S.C. 214(c)) under FLSA § 14(c) (requires a WHD certificate; the Dec 2024 phase-out proposal was withdrawn July 2025). These programs depend on
subminimum wage certificates. This is specialized and controversial — consult county counsel
and the Missouri Division of Developmental Disabilities before establishing.

---

## Summer Youth Programs

Many counties run summer employment programs for youth (typically ages 14–24 if WIOA-funded: in-school 14–21, out-of-school 16–24), often funded through
WIOA Youth Formula funds or county general fund. WIOA's in-school age range can run older for some
students with disabilities, and each group has further eligibility criteria (29 U.S.C. 3164(a)(1)).

### HR Processing in Workday

1. Create seasonal positions for the program (can be evergreen or individual)
2. Hire participants as temporary workers
3. Assign to youth-specific employment type
4. Configure youth labor law restrictions (no hazardous work; hour limits)
5. Set position end dates at program end
6. Process all terminations at program conclusion

### Payroll Considerations

- Youth workers are employees — full payroll processing, W-2 issuance
- FICA applies (unless a specific exception applies, e.g., coverage under a qualifying public retirement/FICA-replacement plan; check the county's Section 218 agreement — consult payroll/tax advisor)
- Workers' comp: youth workers are covered employees. Missouri's definition of "employee" includes "minors who work for an employer, whether or not such minors are employed in violation of law" (RSMo 287.020.1)

---

## Internship Programs

### Paid vs. Unpaid Internships

Under FLSA, unpaid internships with for-profit employers are judged by the courts' "primary
beneficiary" test (DOL Fact Sheet #71). For government:
- Public agency internships can generally be unpaid if the intern volunteers without expectation of compensation and is not already employed by the agency to do the same type of work (FLSA public-agency volunteer rule, 29 U.S.C. 203(e)(4); DOL Fact Sheet #71, fn. 1). Academic credit helps but is not required.
- The volunteer rule also requires that the person receive no compensation (or only expenses,
  reasonable benefits, or a nominal fee) (29 U.S.C. 203(e)(4)(A); 29 CFR 553.101)
- **Best practice**: Pay interns at least minimum wage; it removes the volunteer question and improves candidate quality

### Workday Processing for Interns

- Hire as temporary workers (employment type: Intern)
- Assign to an internship position (can be evergreen if recurring)
- Track department, supervisor, and program dates
- Process termination at internship end

### Intern Benefits Eligibility

- Paid interns working <30 hours/week on average: not full-time under the ACA definition (26 CFR 54.4980H-1(a)(21))
- Interns in MOU-covered positions: check union contract for applicability
- Retirement (Missouri LAGERS): typically excluded from LAGERS when the position does not meet the employer's elected annual hours threshold (confirm with LAGERS; the 'temporary' label alone does not decide it).
  LAGERS covers a person "regularly employed" by the political subdivision (RSMo 70.600(10)).
  Each employer elects the annual hours an employee must work to be covered, and "any employee who is
  working the annual hours elected must be enrolled" (LAGERS, *Quick Guide to LAGERS Reporting*, read
  2026-12-17). Compare each intern's expected annual hours with the county's election (shown in
  ECLIPSE under Agency Details > Profile) and ask LAGERS about any borderline case — the LAGERS board
  decides any question of membership status (RSMo 70.630.2)

---

## Election Workers

### Special FICA (Tax) Status

This is a FICA (tax) status, not an FLSA status. Election workers (poll workers, precinct
election judges) paid less than the annual indexed threshold ($2,500 for 2026; $2,700 for 2027)
are generally not subject to Social Security and Medicare (FICA) taxes, unless Missouri's
Section 218 Agreement sets a lower threshold or covers them.

The IRS says election workers "are common-law employees" (IRS, Election workers: reporting and
withholding):
- If the workers are covered by the state's Section 218 Agreement with SSA, the agreement decides
  whether their pay is subject to Social Security and Medicare
- Without a Section 218 Agreement, pay below the threshold in a calendar year is not subject to
  mandatory Social Security and Medicare (26 U.S.C. 3121(b)(7)(F)(iv) for Social Security;
  3121(u)(2)(B)(ii)(V) for Medicare). The IRS states the
  threshold as "$2,000 from January 1, 2021, to present, adjusted for inflation"; the adjusted
  amounts above are from IRS Pub. 15 (2026 and 2027 editions). Once a worker reaches the threshold,
  FICA applies from the first dollar
- Missouri's Section 218 Agreement coverage of election workers:
  `[VERIFY: SSA "Section 218 Agreements – Election Worker FICA Coverage" page for Missouri]`

### IRS Reporting

- Report election worker pay on Form W-2, never Form 1099-MISC. A W-2 is required for any amount if FICA or income tax was withheld; if nothing was withheld, once pay reaches the threshold ($2,000 for 2026, $2,100 for 2027; P.L. 119-21, indexed; $600 through 2025). The IRS election worker page may still show the old $600 figure; confirm with the payroll/tax advisor
- Election worker pay is not subject to federal income tax withholding, though a worker may request
  voluntary withholding with a Form W-4 (IRS election worker page)
- Further guidance: IRS Publication 963, *Federal-State Reference Guide* (Rev. 5-2025), at
  https://www.irs.gov/pub/irs-pdf/p963.pdf
- Missouri: state withholding applies to "wages" as defined in IRC 3401(a) (RSMo 143.191.2). The IRS says election worker pay isn't subject to income tax withholding "under IRC Section 3401(a)" (IRS election worker page); ask DOR or the tax advisor how that interacts with the Missouri rule. Missouri DOR's withholding pages give no separate rule for election workers, so confirm the state treatment with DOR or the county's tax advisor before setting up the pay component

### Unemployment Insurance (Missouri)

- Missouri RSMo 288.034.7 makes service for a political subdivision "employment" under the Missouri unemployment law when it is excluded from employment under the Federal Unemployment Tax Act by Section 3306(c)(7) of that act and is not excluded by RSMo 288.034.9. The government-service exclusions in Missouri RSMo 288.034.9(3) are: an elected official; a member of a legislative body or of the judiciary; a member of the state National Guard or Air National Guard; an employee serving on a temporary basis in case of fire, storm, snow, earthquake, flood or similar emergency; and certain policy-making or advisory positions. That list names no exclusion for election workers.
- Whether a poll worker's pay counts toward a claim, and whether the worker is eligible, is decided by the Missouri Division of Employment Security (DES). Don't tell poll workers they can't file. Posting duties and claim-response deadlines are in references/offboarding-separation.md.

### Workday Options for Election Workers

Given the special tax treatment and volume (often low in smaller counties), many counties process election workers
outside Workday's regular payroll:
- Because the IRS treats election workers as common-law employees, paying them as independent
  contractors through Accounts Payable on a Form 1099 is not consistent with the IRS guidance above
- Options are a separate election-worker pay run or hiring as temporary workers in Workday with a
  special tax designation

> Get explicit guidance from your county auditor/tax advisor on election worker classification
  before processing in Workday.

### Election Worker Decision Guide

This guide routes the decisions; it does not make them. Worker classification and the tax
treatment of election workers are decided by the county auditor, treasurer or payroll with the
county's tax advisor and the county counselor. HR's part is to bring them the questions below,
record their written answers, and set up Workday to match. Educational information, not legal or
tax advice.

| # | Question | Who decides | What the references hold |
|---|---|---|---|
| D1 | Are poll workers and election judges employees of the county, and paid through payroll on a W-2? | Auditor or payroll with the tax advisor and county counselor | The IRS says election workers "are common-law employees" ("Special FICA (Tax) Status" above); paying them as independent contractors on a Form 1099 is not consistent with that guidance |
| D2 | Section 218: are the county's employees, or its election workers specifically, covered under Missouri's Section 218 Agreement? | Payroll with the tax advisor | Check whether your county participates in Social Security (via a Section 218 agreement, or mandatory coverage since July 2, 1991 for employees not in a qualifying public retirement system). If the workers are covered by the agreement, the agreement decides whether their pay is subject to Social Security and Medicare `[CHECK LOCALLY: the county's Section 218 coverage and any election-worker threshold in Missouri's agreement — payroll and tax advisor]` |
| D3 | Without Section 218 coverage, is the worker's pay for the calendar year under the FICA threshold? | Payroll applies the tax advisor's answer | Election workers paid less than the annual indexed threshold ($2,500 for 2026; $2,700 for 2027) are generally not subject to Social Security and Medicare, per IRS Pub. 15 (see "Special FICA (Tax) Status" above for the IRS source and the first-dollar rule). Use the figure for the calendar year paid, and recheck it each year in the current IRS Pub. 15 |
| D4 | Which form, and when is a W-2 required? | Payroll | Report election worker pay on Form W-2, never Form 1099-MISC. A W-2 is required for any amount if FICA or income tax was withheld; if nothing was withheld, once pay reaches the threshold ($2,000 for 2026, $2,100 for 2027; P.L. 119-21, indexed; $600 through 2025). See "IRS Reporting" above, including the note on the IRS election worker page |
| D5 | Missouri: unemployment | The Missouri Division of Employment Security (DES) decides claims | Missouri: see "Unemployment Insurance (Missouri)" above; the Missouri government-service exclusion list there names no exclusion for election workers. Whether a poll worker's pay counts toward a claim, and whether the worker is eligible, is decided by the Missouri Division of Employment Security (DES). Don't tell poll workers they can't file |
| D6 | Missouri: state withholding | Payroll with the tax advisor or Missouri DOR | Missouri: see the state withholding item under "IRS Reporting" above; confirm the state treatment before setting up the pay component |
| D7 | Which Workday option? | HR, HRIS and payroll, after D1 to D6 are answered in writing | Choose one of the existing options under "Workday Options for Election Workers" above (a separate election-worker pay run, or hiring as temporary workers in Workday with a special tax designation). The tax designation follows the D2 to D4 answers |
| D8 | How are they hired? | HRIS with HR | If D7 hires them as workers in Workday, a large roster goes through "Bulk Hire with an EIB (Seasonal and Election Workers)" above; whichever option is chosen, each worker's Form I-9 is still completed individually; returning poll workers go through the "Returning Seasonal Rehire Checklist" |

Record the D1 to D6 answers, who gave them and the date, with the election's payroll setup, and
revisit them each election year and whenever the IRS threshold changes.

---

## Independent Contractor vs. Employee Test

### IRS Common-Law Test (Key Factors)

The IRS now groups factors into behavioral control, financial control, and relationship of the parties; this replaced the 20 factors of Rev. Rul. 87-41 as the IRS's framing.
The IRS says there is no "magic" or set number of factors; look at the entire relationship (IRS,
Independent contractor (self-employed) or employee?). The table shows typical indicators.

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
| Workers with end dates tracked in Workday | 100% | End date report (`RPT-02`) |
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
- 26 CFR 54.4980H-4 (assessable payment under 4980H(a); offer to all but 5% of full-time employees), annual edition 2025-04-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/26/54?sectionnum=4980H-4&year=mostrecent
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
- 29 CFR 570.34 (occupations permitted for minors 14 and 15; lifeguards, paragraph (l)), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/570?sectionnum=34&year=mostrecent
- 29 CFR 570.52 (Hazardous Occupations Order 2, motor-vehicle driver; 17-year-old exemption), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/570?sectionnum=52&year=mostrecent
- 29 CFR 570.65 (Hazardous Occupations Order 14, saws, chain saws, wood chippers), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/570?sectionnum=65&year=mostrecent
- 29 CFR 795.105 and 795.110 (employee or independent contractor), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/795?sectionnum=110&year=mostrecent
- DOL WHD, Misclassification of Employees as Independent Contractors (final rule published 2026-11-23, effective 2027-01-22), read 2026-12-17: https://www.dol.gov/agencies/whd/flsa/misclassification
- DOL WHD, Fact Sheet #71: Internship Programs Under the FLSA, read 2026-12-17: https://www.dol.gov/agencies/whd/fact-sheets/71-flsa-internships
- IRS, Election workers: reporting and withholding, read 2026-12-17: https://www.irs.gov/government-entities/federal-state-local-governments/election-workers-reporting-and-withholding
- IRS, Independent contractor (self-employed) or employee?, read 2026-12-17: https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee
- Missouri RSMo 70.600 (LAGERS definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.600
- Missouri RSMo 70.630 (LAGERS membership; board decides status questions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.630
- Missouri DOLIR, Work Certificates and Work Permits (school-term and non-school-term certificates for ages 14 and 15), read 2026-12-17: https://labor.mo.gov/dls/youth-employment/work-certificates-permits
- DOL WHD, Employment of Workers with Disabilities (Section 14(c); December 23, 2024 proposed rule, withdrawn by Federal Register notice of July 7, 2025), read 2026-12-18: https://www.dol.gov/agencies/whd/workers-with-disabilities
- Missouri RSMo 287.020 (workers' compensation definitions; minors), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.020
- Missouri RSMo 288.034 (unemployment law: employment defined; government-service exclusions), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=288.034
- IRS Publication 15 (2027), election workers and W-2 threshold: https://www.irs.gov/publications/p15
- IRS Publication 15 (2026): https://www.irs.gov/pub/irs-prior/p15--2026.pdf
- Missouri RSMo 294.011 (child labor definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.011
- Missouri RSMo 294.021 (minors under fourteen), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.021
- Missouri RSMo 294.024 (work certificate required), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.024
- Missouri RSMo 294.030 (hours of work for minors), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.030
- Missouri RSMo 294.040 (occupations prohibited under sixteen), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.040
- Missouri RSMo 294.045 (who issues work certificates), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=294.045
- Missouri RSMo 294.051 (Work certificate issued, when — evidence required for issuance), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=294.051
- Missouri RSMo 294.060 (Work certificates or work permits transmitted to employer, return to officer, reissue, record), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=294.060
- Missouri RSMo 294.090 (Director of division of labor standards to enforce — record keeping required), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=294.090
- Missouri RSMo 290.505 (Overtime compensation, applicable number of hours, exceptions), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=290.505
- Missouri RSMo 290.502 (Minimum wage rate; public employers), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=290.502
