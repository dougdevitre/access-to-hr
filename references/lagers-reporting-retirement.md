# LAGERS Reporting Reconciliation and Retirement Timeline (Missouri only) — Workday County HR Reference

## Overview

**Missouri only.** This file is for Missouri counties that participate in the Missouri Local
Government Employees Retirement System (LAGERS). It has two parts:

1. A **monthly reporting reconciliation**: what to check before the LAGERS wage report goes in,
   how to tie Workday covered wages to the LAGERS file, and an error log.
2. A **retirement processing timeline**: from the employee's notice to the first LAGERS
   payment, with an owner for each step and an employee checklist.

Counties outside Missouri: skip this file. Kansas counties use KPERS or KP&F
(states/kansas.md). Other states: follow your own retirement system's employer
guide `[CHECK LOCALLY: your state or local retirement system's reporting and retirement rules]`.

> ⚠️ LEGAL NOTE: Educational information only, not legal or financial advice. LAGERS' own
  employer materials, LAGERS staff and the statutes (RSMo 70.600 to 70.755) are the authority
  for Missouri LAGERS. When this file and LAGERS differ, LAGERS wins. **The county never
  estimates a LAGERS benefit.** Employees get estimates from LAGERS (myLAGERS or the LAGERS office).

### Your county's elections `[CHECK LOCALLY]`

Most LAGERS rules depend on choices the county's governing body made. Write these down once,
with the date and source (ECLIPSE agency profile, the annual actuarial valuation, or LAGERS),
and keep the list with the payroll procedures:

- Covered departments (General, Police, Fire, Public Safety) `[CHECK LOCALLY: departments the county covers]`
- Annual hours required for coverage. Current LAGERS minimum service hours for membership eligibility: the employer's election of 1,500, 1,250 or 1,000 hours per year. `[CHECK LOCALLY: the county's election, shown in ECLIPSE under Agency Details > Profile]`
- Benefit program, final average salary period, Rule of 80 `[CHECK LOCALLY: the county's benefit program elections]`
- Member contribution election (see the reconciliation section) `[CHECK LOCALLY: the county's member contribution election]`
- Employer contribution rate for each covered department, for the current fiscal year `[CHECK LOCALLY: rates from the county's annual actuarial valuation]`

---

## Part 1 — Missouri LAGERS Monthly Reporting Reconciliation

### How LAGERS reporting works (Missouri)

- **Monthly wage report.** Employers submit a monthly wage report through LAGERS' online
  system, ECLIPSE. LAGERS e-mails the employer during the third or fourth week of each month
  that the report is ready. Per LAGERS, contributions are due by the 12th of the month following the reporting month (LAGERS, Your guide to LAGERS reporting).
- **Statement of account and payment.** After the wage report, the employer completes a
  statement of account that allocates the payment to contributions, corrections and
  adjustments, then pays (online in ECLIPSE).
- **Month paid, not month earned.** LAGERS: "Wages should be reported for the month in which they were paid, not necessarily earned." A Workday pay period that ends in one month and pays in the next belongs to the month it was paid.
- **Late payment.** Under Missouri law, a political subdivision that fails to make a payment due LAGERS for 60 days after it is due becomes delinquent (RSMo 70.735); the delinquency becomes a lien and state money due the county can be withheld until it is paid.

### Who is reported (Missouri)

- **New members.** Any employee in a covered department whose position requires work above the
  county's elected annual hours must be enrolled. Employees cannot individually opt out of LAGERS coverage. (Members of the governing body have an individual choice; see LAGERS, Eligibility.) Enroll new hires in ECLIPSE as soon as possible.
- **When contributions start.** Per LAGERS, employer and employee contributions do not begin until an employee earns six full months of service, or begin immediately if the employee previously completed six or more months of service with another LAGERS employer. Track the six-month date in Workday so the first contribution month is not missed or reported early.
- **Right department.** Each department (General, Police, Fire, Public Safety) has its own
  contribution rate and retirement age. Enroll each member in the department the county
  elected for that job. A new police officer cannot go into the General department if the
  county has not elected a Police department.
- **Separations.** Record the separation in ECLIPSE following LAGERS' employer instructions, and
  report final wages in the month they are paid.
  Per LAGERS, refunds for terminated members cannot be processed until the employer report showing no wages paid to the member is received.
- **Rehired former member who took a refund (Missouri).** Under Missouri law, a member gets no credit for service before a withdrawal of contributions until the member repays the amount withdrawn, with regular interest from the date of withdrawal to the date of repayment, by a single contribution or an increased contribution rate as the LAGERS board approves (RSMo 70.705.4). LAGERS says a former member who took a refund "may still be eligible to redeposit those funds plus interest to reinstate previous service," and that a non-vested member must re-employ within 10 years of the termination date to receive credited service for the earlier LAGERS employment (LAGERS, Returning to LAGERS Covered Employment). LAGERS decides eligibility and the amount; the county never estimates either. Send the employee to LAGERS, and get in writing what, if anything, LAGERS needs from the county (for example, a payroll deduction for an increased contribution rate).
- **Rehired retirees.** See "Rehire of a retiree" in Part 2. A retiree drawing a LAGERS
  benefit from this county who is rehired into a covered position: the benefit is suspended
  and they become an active member again, so they are reported like any member. A retiree of a
  different LAGERS employer: per LAGERS the benefit is not affected (after a one calendar month
  break in employment). Either way, HR benefits confirms membership and reporting with LAGERS
  before the first paycheck.
- **Temporary and seasonal staff.** The "temporary" label alone does not decide coverage; the
  hours the position requires do (references/seasonal-temp-workforce.md). Ask LAGERS about a
  borderline case.

### Covered compensation: map every Workday earning code (Missouri)

LAGERS benefits are based on months of service and an average monthly salary, so the earnings
you report must match LAGERS' definition. Map **every** Workday earning code to "LAGERS
reportable: Yes / No" in a pay component group, and have payroll and HR benefits sign off on
the map once a year and whenever a new earning code is created.

| LAGERS says reportable (Missouri) | LAGERS says not reportable (Missouri) |
|---|---|
| Salary: gross wages including overtime, recurring bonuses, paid time off (vacation, sick, comp time, etc.) | Employer payments for insurance premiums |
| Recurring lump sum payments (paid in more than one reporting month) | Expenses reimbursed by the employer |
| Fees considered as salary | One-time lump sum payments |
| Employee payments to a deferred compensation plan | Salary or benefits paid for any month the employee is on workers' compensation, military leave or educational leave |
| Regular, recurring allowances | Short-term disability payments administered by the employer or a third party |

Source: LAGERS, Your guide to LAGERS reporting. The statute agrees: in determining
compensation, no consideration is given to "any nonrecurring single sum payment paid by an
employer" or to employer contributions to an employee benefit plan (RSMo 70.600(8), Missouri).

Codes to look at closely:

- **Leave payout at separation.** Paid time off taken as time off is reportable salary. LAGERS
  says "lump sum payouts are only reportable to LAGERS if they are recurring". A payout of unused
  vacation, sick or comp time with the final paycheck "is only reportable if a lump sum payout of
  the same type of leave has been paid in the past" or if the balance is paid out in regular
  payrolls to extend the employee's termination date (LAGERS, Top 5 Employer Reporting Tips,
  2017). LAGERS' 2026 wage report guidance agrees: "Report lump sum payments only if they have
  been paid in the past or will be paid in more than one reporting month". Ask LAGERS employer
  services how the county's payout fits that test, code the payout earning the way LAGERS
  confirms, and record the answer.
- **One-time bonuses, retention or signing payments, stipends.** Recurring (paid in more than
  one reporting month) or one-time? `[CHECK LOCALLY: how each county stipend and bonus code is classified, confirmed with LAGERS]`
- **Deferred compensation.** Employee 457(b) deferrals stay in reportable wages (LAGERS lists
  them as reportable), so build the LAGERS wage base from gross pay, not taxable wages.
- **Allowances** (uniform, vehicle, phone): regular and recurring, or a reimbursement?
  `[CHECK LOCALLY: each allowance code, confirmed with LAGERS]`
- **Paid military leave (Missouri statutory military leave; see states/missouri.md).** LAGERS lists salary or benefits paid for any month the employee is on military leave as not reportable (table above), and its military-leave member status steps describe unpaid leave. Don't assume paid military leave is reported as normal.
  `[CHECK LOCALLY: how to report paid military leave pay, and the rest of that month's wages, confirmed with LAGERS employer services]`

### Leave and member status (Missouri)

| Situation | What LAGERS says to report |
|---|---|
| Paid leave (vacation, sick, donated leave at regular hours and pay) | Report as normal; no member status change |
| Unpaid leave of absence (LWOP) at any time in a calendar month | Member status "Leave of Absence", dated the day unpaid leave began (or the day paid leave ran out). No service credit while unpaid |
| Unpaid military leave of at least one full working day in a month | Member status "military leave", a wage of zero, dated the day unpaid leave began. To get service credit for the time away, the member must return to LAGERS-covered employment within one year of returning from the mission |
| Workers' compensation leave of at least one full working day in a month | Member status "worker's compensation leave", a wage of zero, dated the first day of leave. If the claim is not approved, report as normal |
| Educational leave of at least one full working day in a month | Member status "educational leave", dated the day leave began, a wage of zero. Service credit continues only for an educational leave the employer grants of two years or less, and only if the employee returns to the employer when the leave ends |
| Return to work | Member status "return to work" with the return date. For military, workers' compensation and educational leave, wages are not reported for the return month unless the employee returns on the first of the month |

Source: LAGERS, Your guide to LAGERS reporting (Employee Leave Guidance). In Workday, make the
leave business process (Place Worker on Leave, or your tenant's equivalent) notify payroll when a leave type starts or ends, so the
ECLIPSE member status is changed in the same month.

### Pre-submission checklist — every reporting month (Missouri)

Run it after the last payroll paid in the month and before you finalize the ECLIPSE report.

- [ ] All payrolls **paid** in the month are final, including off-cycle and manual checks
- [ ] New hires in covered departments and positions above the county's hours election are enrolled in ECLIPSE, in the right department
- [ ] Members reaching six months of service this month start contributing; members with prior LAGERS service contribute from the start
- [ ] Separations in the month have a member status change; final wages are in the month they were paid
- [ ] Rehired retirees are flagged (HR benefits confirms with LAGERS before the first paycheck)
- [ ] Every earning code paid this month is on the LAGERS earning-code map; any new code is mapped and signed off
- [ ] LWOP, military, workers' compensation and educational leave starts and returns have the right member status and date
- [ ] Department or job changes that move a member between LAGERS departments are updated
- [ ] Member contribution deductions match the county's election (see below)
- [ ] The reconciliation below balances, or every variance is in the error log
- [ ] Statement of account allocations (contributions, corrections, adjustments) match the report
- [ ] Payment approved by finance in time to meet the due date

### Reconcile Workday to the LAGERS file (Missouri)

Do this every month, before submission, and again after LAGERS posts the report.

1. **Pull the Workday side.** A custom report on pay results for the reporting month (by
   payment date), filtered to the LAGERS-reportable pay component group, one row per member:
   worker ID (not SSN on screen), LAGERS department, reportable wages, member deduction.
   Secure it to payroll and HR benefits roles (references/privacy-and-redaction.md).
   ECLIPSE does not know the Workday worker ID, so keep a secured crosswalk of the Workday
   worker ID to the LAGERS member identifier `[CHECK LOCALLY: the member identifier in the ECLIPSE report]`,
   restricted to the payroll role, so rows can be matched by member. Do not show the full SSN
   in shared reports.
2. **Pull the LAGERS side.** The wage report detail from ECLIPSE (or the outbound integration
   file, if the county sends one) for the same month.
3. **Compare member counts** by department. Every member on one side and not the other is an
   enrollment, separation, leave-status or department problem. Counts should match exactly.
4. **Compare reportable wages by member.** Sort the differences largest first. Common causes:
   an unmapped or mis-mapped earning code, a retro or off-cycle payment in the wrong month, a
   leave month reported with wages, a terminal payout coded inconsistently.
5. **Compare totals by department**: total reportable wages, member contributions, and
   employer contributions (the department's employer rate from the actuarial valuation ×
   reportable wages of members past their contribution start date: six full months of
   service, or immediately with prior LAGERS service). Do not type a rate from memory; use the
   valuation.
6. **Check member contributions.** Per LAGERS, employers may require employees to contribute 0%, 2%, 4% or 6% of gross pay (RSMo 70.705); under Missouri law the default is four percent unless the governing body elected otherwise, and the election can change no more often than once in two years. Member contributions are after-tax. Deduction = the county's elected rate × reportable wages, for members past the six-month start.
7. **Explain every variance** over the county's threshold in the error log, fix it in Workday
   or ECLIPSE, and record who approved the correction. Set the threshold with finance
   `[CHECK LOCALLY: variance threshold, for example any member-count difference and any wage difference above an amount finance sets]`.
8. **Sign off**: payroll prepares, HR benefits reviews membership and status, finance approves
   the payment. Keep the reconciliation with the month's payroll records.

**Employer contribution rate (Missouri).** Each LAGERS employer has its own contribution rate,
with a separate rate for each covered department. LAGERS sends each employer an annual actuarial valuation in July showing the rates for its upcoming fiscal year, and an employer contribution rate cannot increase more than 1% of payroll in a given year unless the employer adopts a benefit enhancement (LAGERS, Employer Rates). Under Missouri law, the LAGERS board certifies each employer's contribution rate every year (RSMo 70.730). The statute states the cap with its own exceptions; see references/hr-budget-finance.md for the statutory wording used in budgeting. Update the Workday or finance rate table when the new fiscal year starts.

### Error log template

Keep one row per issue. No SSNs or medical details; use the Workday worker ID.

| Field | What to record |
|---|---|
| Reporting month | Month the wages were paid |
| Found by / date | Role (payroll, HR benefits, finance) and date |
| Worker ID and LAGERS department | Workday ID only |
| Issue type | Enrollment, separation, leave status, earning code, department, contribution rate, payment, other |
| Workday amount / LAGERS amount / difference | Reportable wages or contributions |
| Root cause | For example, new stipend code not mapped |
| Fix | Workday correction, ECLIPSE correction or adjustment on the statement of account |
| Approved by / date | Role |
| Prevented next time by | Mapping update, business process step, checklist change |

### Contacts by role (Missouri)

| Role | Owns |
|---|---|
| Payroll (preparer) | Pay results, earning-code mapping, the monthly report and reconciliation, member deductions |
| HR benefits | Enrollment, department assignment, member status for leave and separation, rehired retirees, retirement coordination |
| Finance (approver) | Employer rate table from the valuation, payment approval, variance threshold |
| HRIS / Workday administrator | Pay component group, custom report, integration events (references/system-administration.md) |
| LAGERS (employer and member services) | Membership questions, reportable-compensation questions, corrections. LAGERS office: 1-800-447-4334 (molagers.org, Contact Us) |

Keep a current named contact for each role in the payroll procedures, not in this file.

---

## Part 2 — Missouri LAGERS Retirement Processing Timeline

The employee retires with LAGERS; the county's job is to separate them cleanly, report final
wages correctly and point them to LAGERS. **The county does not estimate benefits.** LAGERS
gives free personalized estimates through myLAGERS or the LAGERS office, and recommends one
before retiring.

### Key LAGERS rules for the timeline (Missouri)

- **Eligibility.** The member must be vested and have reached normal, early or Rule of 80
  retirement age (states/missouri.md and references/workforce-planning.md).
  LAGERS confirms eligibility, not the county.
- **Leaving before retirement age (Missouri).** A member with five or more years of credited service who leaves before reaching an age within five years of the minimum service retirement age is entitled to a deferred allowance (RSMo 70.675.1). If the former member withdraws accumulated contributions, service for which member contributions were required is eliminated from credited service for this purpose (RSMo 70.675.1). The allowance starts on the first of the month after the later of reaching that age or LAGERS receiving the written application, which LAGERS may receive no earlier than ninety days before that age (RSMo 70.675.1, .2). A deferred allowance that starts before the minimum service retirement age is reduced by 0.5% for each month younger (RSMo 70.675.4). If the former member returns to LAGERS-covered work before retiring, the deferred allowance ends and the earlier service is reactivated (RSMo 70.635.3). The 30-90 day application window in RSMo 70.645 is written for a member in service. LAGERS also describes a lump-sum option for a vested member who leaves with less than 10 years of service credit and is more than 10 years from normal retirement age; it forfeits the future monthly benefit and any service credit if the member later reemploys in the LAGERS system. Per LAGERS, a refund of accumulated contributions forfeits service credit; a member who reemploys with a LAGERS employer within 10 years may redeposit the refund, plus any applicable interest, to reinstate it (LAGERS, Leaving Covered Employment). Send the former member to LAGERS to confirm their options; HR does not advise on which to choose.
- **Application window.** LAGERS: "You must submit your application for retirement 30-90 days prior to when you want to start receiving your monthly benefit." Missouri law sets the same window: the member files a written application naming a retirement date not less than thirty days nor more than ninety days after filing (RSMo 70.645). The application is on the myLAGERS portal (paper on request), with a copy of the birth certificate.
- **Options packet.** After the application, LAGERS verifies wage and employment information with the employer, then sends a Retirement Options Packet approximately 2-3 weeks before the member's retirement date. The employee returns the payment option election, tax withholding forms and, optionally, direct deposit.
- **First payment.** Per LAGERS, the benefit is paid on the first of the month for that month; in LAGERS' example, a member whose last day of work is December 23rd has a retirement effective date of January 1st. Monthly benefits are paid on the first business day of each month. A member cannot begin receiving benefits while still earning service credit in LAGERS.

### Timeline and owners (Missouri)

| When | Step | Owner |
|---|---|---|
| As early as the employee is thinking about it (several months out is common) | Employee requests a LAGERS benefit estimate (myLAGERS or the LAGERS office). HR gives the LAGERS contact, never a number | Employee; HR points to LAGERS |
| When the employee gives notice | Written notice received; last day and intended LAGERS start month confirmed in writing; retirement checklist sent (below) | Employee; HR |
| Notice received | Start the county's termination business process with its retirement termination reason and the last day; future-dated is fine | HR |
| Notice received | Leave balances reviewed; payout calculated under county policy and the MOU; payout earning code checked against the LAGERS map | Payroll; HR |
| Notice received | Retiree health or other post-retirement benefits, if the county offers any, explained with eligibility and deadlines `[CHECK LOCALLY: county retiree health policy, ordinance or MOU]` | HR benefits |
| In the LAGERS application window: 30-90 days before the desired first payment | Employee files the LAGERS retirement application in myLAGERS | Employee |
| After the application | LAGERS asks the county to verify wages and employment; HR benefits answers promptly and accurately | HR benefits; payroll |
| About 2-3 weeks before the retirement date | Employee receives the LAGERS options packet and returns the election and tax forms to LAGERS | Employee; LAGERS |
| Last day worked | Access removed, property returned, final timesheet approved (references/offboarding-separation.md) | Manager; HR |
| Final pay date | Final wages and any leave payout paid under policy and the MOU, with final-pay timing per county policy (see Final Pay in references/offboarding-separation.md) | Payroll |
| Reporting month(s) in which final pay and payout are paid | Final wages reported to LAGERS for the month paid, with the member status change; payout reported or excluded as LAGERS confirmed | Payroll |
| First of the month after the last day (LAGERS' example) | First LAGERS benefit paid | LAGERS |
| Any time after | Rehire questions go through the rehire-of-a-retiree check below | HR |

### Leave payout and the final report (Missouri)

- The **amount** of any payout is set by county policy, ordinance and the MOU, not LAGERS
  (references/offboarding-separation.md) `[CHECK LOCALLY: payout rules and caps for each plan and bargaining unit]`.
- Whether the payout counts as LAGERS compensation is LAGERS' call. Missouri law excludes
  "any nonrecurring single sum payment" (RSMo 70.600(8)) and LAGERS lists "one-time lump sum
  payments" as not reportable, while paid time off taken in the normal course is reportable.
  LAGERS' employer guidance treats a leave payout with the final paycheck as reportable only if
  it is recurring: a payout of the same type of leave has been paid in the past, or the balance
  is paid out in regular payrolls (see "Covered compensation" above). Confirm the county's case
  with LAGERS employer services.
- Never promise an employee that a payout will raise their LAGERS benefit. Send the question to
  LAGERS.

### Rehire of a retiree (Missouri)

Per LAGERS (Working After Retirement):

- A retiree's benefit is **not** affected by work for a private or non-LAGERS employer, by
  rehire into a **non-covered** position with the employer paying the benefit, or by full-time
  work for a different LAGERS employer after at least a one calendar month break in employment.
  Once re-employed by a different LAGERS employer for 12 consecutive months, the retiree is vested
  and eligible for an additional monthly benefit at the second retirement (Missouri LAGERS).
- If the county rehires its own LAGERS retiree (one drawing a benefit from this county) into a
  **LAGERS-covered position**, the monthly benefit is suspended and the retiree becomes an
  active member again. After 12 consecutive months of re-employment they are vested for an
  additional benefit at the second retirement, and the first benefit is reinstated then.

For workforce planning around rehired retirees, see references/workforce-planning.md
(Strategies to Close Gaps).

Before any rehire offer, HR benefits confirms the position's coverage (department and hours)
and calls LAGERS. LAGERS has no published phased retirement program. Document the check in
the rehire record.

### Employee checklist (Missouri LAGERS retirement)

Give this to the employee with the notice acknowledgment. It is information, not advice.

- [ ] Get a free benefit estimate from LAGERS (myLAGERS portal or the LAGERS office). The county cannot estimate your benefit.
- [ ] Confirm with LAGERS that you are eligible to retire on the date you want.
- [ ] Give HR written notice of your last day.
- [ ] Apply to LAGERS in the window LAGERS sets: 30-90 days before you want your first monthly payment.
- [ ] Have a copy of your birth certificate ready (and, for some payment options, your spouse's birth certificate and your marriage license).
- [ ] When the LAGERS options packet arrives, choose a payment option and return the forms to LAGERS.
- [ ] Ask HR how the county pays out leave under policy or your MOU, and ask LAGERS whether a payout counts toward your benefit.
- [ ] Ask HR about health coverage after you leave: retiree health if the county offers it, or COBRA.
- [ ] Ask your deferred compensation (457(b)) provider about your account options.
- [ ] Update your mailing address with the county and with LAGERS.
- [ ] If you might work again after retiring, ask LAGERS first, especially before working for the county again.

---

## Other Missouri County Retirement Systems (CERF and Prosecuting Attorneys)

Missouri only. Read on revisor.mo.gov on 2026-12-18. Educational information, not legal
advice: each system decides membership, creditable service and benefits. HR passes its answers
along and does not decide them; send questions about how a rule applies to the system or the
county counselor.

### County Employees' Retirement Fund (CERF, Missouri)

- Who is covered (Missouri): CERF covers every county except counties of the first classification with a charter form of government and any city not within a county (RSMo 50.1000(5)). An "employee" is a county elective or appointive officer or employee hired and fired by the county (or, in some first class noncharter counties, by the circuit court), paid directly from county funds, whose position requires at least 1,000 hours of duties per year; county prosecuting attorneys covered by the prosecuting attorneys' system, circuit clerks and deputy circuit clerks in the state retirement system, and sheriffs covered by the sheriffs' system are excluded (RSMo 50.1000(8)). LAGERS members can also be CERF members, with a different contribution and benefit (RSMo 50.1040.2, 50.1060.2), so CERF is not only for non-LAGERS employees.
- Contributions (Missouri): a member who is not a LAGERS member has a payroll deduction of 2% of compensation (RSMo 50.1040.2). For employees hired or rehired on or after February 25, 2002, the county deposits 4% of compensation each payroll period, from county funds or, at the county's election, through an additional payroll deduction of up to 4% (RSMo 50.1020.6, 50.1040.2). The county clerk makes the deductions and the county treasurer sends them to CERF monthly (RSMo 50.1020.5).
- Vesting (Missouri): a member who leaves with less than 8 years of creditable service forfeits all rights in the fund, including accrued creditable service, but may receive a refund of contributions (RSMo 50.1140.1). On written application to the board, a member who leaves before vesting is paid the accumulated contributions in the members' deposit fund (RSMo 50.1140.3). A member who leaves with at least 8 years of creditable service is entitled to an annuity (RSMo 50.1140.2). The LAGERS vesting rule does not apply to CERF.
- For HR (Missouri CERF): ask CERF to confirm the member's creditable service and vested status in writing (Workday hire dates are not creditable service), ask what CERF needs from the county at separation, and point the employee to CERF for the refund application. HR does not advise on taking a refund.

### Prosecuting Attorneys and Circuit Attorneys' Retirement System (Missouri)

- Who is a member (Missouri): "Employee" means "an elected or appointed prosecuting attorney or circuit attorney who is employed by a county or a city not within a county" (RSMo 56.805(8)). The definition does not name assistant prosecuting attorneys. Ask the system, CERF and (if the county is a LAGERS employer) LAGERS which system covers an assistant prosecutor's position, and check what payroll withholds today.
- County payments (Missouri): each county treasurer pays the system a monthly amount from county general revenue, set by county class and adjusted by the system's funding ratio (RSMo 56.807.5). Ask the system for the county's current amount.
- Member contribution (Missouri): members who, on vesting and retiring, are eligible for a normal annuity equal to 50% of final average compensation contribute 4% of gross salary from January 1, 2020; the county treasurer deducts it from the prosecuting attorney's or circuit attorney's gross salary and sends it to the system at least monthly (RSMo 56.807.10). Ask the system whether the county's prosecuting attorney is such a member.
- Vesting (Missouri): employees with at least 12 years of creditable service have vested rights (RSMo 56.840.1). A nonvested member who leaves receives a lump sum equal to the member's total contributions, without interest (RSMo 56.807.11).

---

## Counties Outside Missouri

LAGERS rules, ECLIPSE, the RSMo citations and the LAGERS phone number above do not apply.
Kansas counties: KPERS and KP&F, including the working-after-retirement rules
(states/kansas.md). Other states: the reconciliation steps (member counts,
wages by member, earning-code map, error log) work with any retirement system's file, but
the reportable-pay definition, due dates and retirement application timing come from that
system `[CHECK LOCALLY: your retirement system's employer reporting guide]`.

---

## Sources

Checked 2026-12-17.

- Missouri LAGERS, Your guide to LAGERS reporting, read 2026-12-17: https://www.molagers.org/employers/quick-guide-to-lagers-reporting/
- Missouri LAGERS, Top 5 Employer Reporting Tips (lump sum payouts; posted June 6, 2017), read 2026-12-18: https://www.molagers.org/uncategorized/top-5-employer-reporting-tips/
- Missouri LAGERS, Completing Your Wage Report (posted March 10, 2026), read 2026-12-18: https://www.molagers.org/uncategorized/completing-your-wage-report-what-to-report-and-what-not-to-report-to-lagers/
- Missouri LAGERS, Employer Rates, read 2026-12-17: https://www.molagers.org/employers/employer-rates/
- Missouri LAGERS, Employee Contributions, read 2026-12-17: https://www.molagers.org/members/employee-employer-contributions/
- Missouri LAGERS, Eligibility, read 2026-12-17: https://www.molagers.org/members/eligibility/
- Missouri LAGERS, Retirement Process, read 2026-12-17: https://www.molagers.org/members/nearing-retirement/retirement-process/
- Missouri LAGERS, When is the Best Day to Retire? (LAGERS blog), read 2026-12-17: https://www.molagers.org/uncategorized/back-by-popular-demand-when-is-the-best-day-to-retire/
- Missouri LAGERS, Is There a Best Month to Retire? (LAGERS blog), read 2026-12-17: https://www.molagers.org/uncategorized/is-there-a-best-month-to-retire/
- Missouri LAGERS, Leaving Covered Employment, read 2026-12-17: https://www.molagers.org/members/leaving-covered-employment/
- Missouri LAGERS, Returning to LAGERS Covered Employment, read 2026-12-18: https://www.molagers.org/members/returning-to-work/
- Missouri RSMo 70.675 (Deferred allowance), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=70.675
- Missouri RSMo 70.635 (Member's termination of employment, effect of), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=70.635
- Missouri LAGERS, Working After Retirement, read 2026-12-17: https://www.molagers.org/retirees/working-after-retirement/
- Missouri LAGERS, Contact Us, read 2026-12-17: https://www.molagers.org/about-us/contact-us/
- Missouri RSMo 70.600 (LAGERS definitions, "compensation"), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.600
- Missouri RSMo 70.645 (retirement application), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.645
- Missouri RSMo 70.705 (member contributions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.705
- Missouri RSMo 70.730 (employer contributions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.730
- Missouri RSMo 70.735 (delinquent payments), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.735
- Missouri RSMo 50.1000 (CERF definitions: county, employee), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.1000
- Missouri RSMo 50.1020 (CERF funding, county deposit, payroll deductions), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.1020
- Missouri RSMo 50.1040 (CERF membership, payroll deduction; the version effective 11 Jul 2002), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.1040
- Missouri RSMo 50.1060 (CERF normal annuity), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.1060
- Missouri RSMo 50.1140 (CERF termination of employment, forfeiture, refund, deferred annuity), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.1140
- Missouri RSMo 56.805 (Prosecuting attorneys' retirement system definitions), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=56.805
- Missouri RSMo 56.807 (Prosecuting attorneys' retirement system county payments, member contribution), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=56.807
- Missouri RSMo 56.840 (Prosecuting attorneys' retirement system vesting, creditable service), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=56.840
