# Offboarding, Separation & Final Pay — Workday County HR Reference

## Overview

A separation touches payroll, benefits, retirement, security access, county property and
public records at once. In county government it can also trigger civil service appeal
rights or a grievance. A clean separation is a checklist, run the same way every time, with
the reason documented accurately.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. Involuntary separations of
  classified or union-represented employees carry due process and contract obligations.
  Check with your state labor agency or an employment attorney — for a county, usually the
  county counselor — before any involuntary termination, and before signing any separation
  or release agreement.

---

## Separation Types

| Type | Key questions before processing |
|---|---|
| Voluntary resignation | Written notice received? Last day confirmed? Rehire-eligible? |
| Retirement | LAGERS in Missouri (or other plan) application timing coordinated? Leave payout rules? Missouri: follow the LAGERS retirement timeline, owners and employee checklist in references/lagers-reporting-retirement.md |
| Involuntary — performance or conduct | Civil service and MOU steps complete? Pre-termination notice and opportunity to respond given? Counsel reviewed? |
| Layoff / reduction in force | Board action? Seniority and bumping rules in MOU or civil service rules? Recall list? |
| End of temporary or seasonal appointment | End date in Workday? Any ACA measurement implications? See references/seasonal-temp-workforce.md |
| Death of employee | Family liaison named? Final pay to estate or beneficiary per policy; life insurance and retirement notifications; COBRA for dependents. Full owner-per-step checklist and family letter: references/death-in-service.md |
| Job abandonment | Policy definition met? Written notice attempts documented? |

> **Government note:** in *Cleveland Board of Education v. Loudermill*, 470 U.S. 532 (1985),
  the Supreme Court held that a tenured public employee "is entitled to oral or written notice
  of the charges against him, an explanation of the employer's evidence, and an opportunity to
  present his side of the story" before termination. Whether a particular employee has that
  property interest depends on civil service rules, ordinance and contract — ask counsel.
  Skipping steps is a common reason a county loses a termination appeal.

---

## Separation Checklist

### Before the Last Day

1. Confirm separation type, last day worked and effective termination date
2. Involuntary: confirm counsel review and that every civil service/MOU step is documented
3. Notify payroll of the date and any leave payout
4. Notify benefits administration (COBRA, retirement, life insurance)
5. Schedule return of county property (keys, badge, laptop, phone, vehicle, uniforms, weapons)
6. Schedule access removal with IT for the end of the last shift

### On the Last Day

1. Collect property; document what was returned
2. IT disables network, email, building and Workday access
3. Deliver final pay or the date it will be paid
4. Provide benefits continuation information
5. Exit interview (voluntary separations) — see "Exit Interviews" below

### After the Last Day

1. Process termination in Workday (below)
2. Confirm final paycheck and leave payout were correct
3. Confirm COBRA notice was issued on time (see references/benefits.md)
4. Report the separation to LAGERS (Missouri) or other retirement plan as required (Missouri: final wages for the month paid, member status change; see references/lagers-reporting-retirement.md)
5. File separation documents in the personnel file
6. Remove from security groups (see references/system-administration.md)
7. Missouri peace officers (deputies and other licensed officers): the sheriff or agency head notifies Missouri POST of every departure, including a resignation during an investigation; see references/public-safety-hr.md, "Missouri: POST Notice When an Officer Leaves"

---

## Workday — Terminate Employee

**Path:** Worker Profile > Actions > Terminate

| Field | Guidance |
|---|---|
| Termination date | Day after last day worked, or last day worked, per your tenant's convention — be consistent |
| Last day of work | The actual last day the person worked |
| Primary reason | Use a reason code that is accurate and defensible; it may be read in an unemployment hearing, a lawsuit or a public records request |
| Regrettable | Used for turnover analytics; set honestly |
| Eligible for rehire | Set per policy; document the reason when "No" |
| Pay through date | Confirm with payroll |
| Close position | Usually **No** — keep the position for backfill unless the board eliminated it |

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

**Watch out:** the termination business process often triggers benefits end dates and COBRA
events automatically. Check the subprocess steps completed.

---

## Final Pay

### Missouri

Per MO DOLIR:
- **Discharge:** wages are due at the time of termination. If not paid, the former employee
  can send a written request by certified mail; the employer has **seven days** to respond, and
  can be liable for additional wages for up to **60 days**.
- **Resignation:** no specific Missouri deadline; per MO DOLIR, wages not paid "by the next regular pay period" can be collected by legal action.
- Whether the final-pay statute (RSMo 290.110) reaches counties is not settled by its text, which
  speaks of persons, firms and corporations "doing business" in Missouri. Missouri's general rule
  that "person" "may extend and be applied to bodies politic and corporate" (RSMo 1.020(12))
  applies unless "plainly repugnant" to the legislature's intent or the context, so it does not
  settle the question. Get the county
  counselor's position and follow it — see states/missouri.md.
- Child-support income withholding: if the employee is under a Family Support Division withholding order, notify the Division within 10 days of the separation, with the last known address and new employer if known (RSMo 454.505.11).
- Discharge and withholding orders (Missouri): an employer may not discharge, refuse to hire or otherwise discipline an employee because of a withholding order. A discharge within 30 days of the date the order takes effect is presumed to result from the order unless the employer shows otherwise by clear, cogent and convincing evidence; a court may order reinstatement, back wages, costs, attorney's fees and a fine of up to $150 (RSMo 454.505.10). Document the reason for the termination and have the county counselor review it before the effective date.
- Deductions from final pay: for a discharge, Missouri RSMo 290.110 makes earned wages due "without abatement or deduction". Federal law counts wages as paid only if paid "free and clear"; requiring an employee to bear the cost of tools the job requires violates the FLSA in any workweek where it cuts into the minimum or overtime wages (29 CFR 531.35). Ask the county counselor before deducting the cost of unreturned property, such as uniforms, from a final check.

### Leave Payout

There is no federal requirement to pay out accrued leave. Payout follows county policy,
ordinance and each MOU. Check:
- Which plans pay out (vacation often does; sick leave often does not, or only at retirement)
- Caps on payout hours
- Comp time balances (public agencies): pay unused comp time at no less than the higher of the
  employee's average regular rate over the last 3 years of employment or the final regular rate
  (29 CFR 553.27(b))

---

## Unemployment

- Separated employees may apply for unemployment. A protest of a claim must be filed within 10 calendar days after the Missouri Division of Employment Security mails the claim notice, and an appeal of a determination within 30 calendar days after the determination is delivered or mailed (MO DOLIR); always check the date on the notice.
- The termination reason code and supporting documents are the record the county will rely on.
- Reimbursing counties (Missouri): a governmental entity that elected to make payments in lieu of contributions pays the Division an amount equal to all regular and extended benefits paid that are attributable to service for it; when the claimant had base period wages from more than one employer, its share is the benefits paid times its share of the base period wages (Missouri, RSMo 288.090.3(4)). The Division bills at the end of each calendar quarter or other period the director sets, and payment is due within 30 days after the bill is mailed or delivered (Missouri, RSMo 288.090.3(2)(a)–(b)). A reimbursing employer is liable for all benefit payments and does not get the charge relief in RSMo 288.100.1(4)(a)–(f) (Missouri, RSMo 288.090.5). The protest deadline above still applies. Ask DES employer services how a specific claim will be billed, and have Finance budget for it.
- No-call/no-show and unemployment (Missouri): for unemployment purposes, "misconduct" includes "A violation of an employer's no-call, no-show policy; chronic absenteeism or tardiness in violation of a known policy of the employer; or two or more unapproved absences following a written reprimand or warning relating to an unapproved absence unless such absences are protected by law" (RSMo 288.030.1(23)(c)). A claimant a deputy finds was discharged for misconduct connected with work is disqualified until the claimant has earned wages as RSMo 288.050.2 prescribes. The Missouri Division of Employment Security decides, not the county: keep the written policy, proof the employee knew it, the absence record and the contact attempts with the separation file, and don't tell the employee whether they will qualify.
- Unemployment notice (Missouri): employers must post statements about unemployment benefit
  rights where workers can readily see them (RSMo 288.130.3). MO DOLIR lists the required poster
  as "Notice to Workers Concerning Unemployment Benefits" (MODES-B-2), in English and Spanish,
  citing 8 CSR 10-3.070, and the Division of Employment Security (DES) employer guide requires
  every employer to post and maintain it where all workers can see it. Workers who cannot see
  the poster should be told they are covered by unemployment insurance. DES mails the
  "Information for Workers" pamphlet (MODES-INF-170-11) to a worker who files a new claim; the
  DES guide names no separate form for the employer to hand out at separation. RSMo 288.130.3
  also requires employers to "supply to workers copies of any printed statements relating to claims for benefits when and as the division may by regulation prescribe." Whether Missouri rule
  8 CSR 10-3.070, titled "Notices to Workers Concerning Unemployment Benefits" (title confirmed in MO DOLIR's 2022 periodic rule review), requires anything more, such
  as a notice handed to each separating employee: `[VERIFY: text of current 8 CSR 10-3.070 (Missouri
  Code of State Regulations, sos.mo.gov)]`. Ask the county counselor before treating the poster as
  the county's whole duty. Giving separating employees the labor.mo.gov unemployment link is good practice.

---

## Separation and Release Agreements

- Draft only with county counsel.
- For employees 40 and older, a release of age discrimination claims has specific timing and
  disclosure requirements under the OWBPA (29 U.S.C. 626(f)), including at least 21 days to
  consider the agreement (45 days for a group exit incentive or termination program) and
  7 days after signing to revoke it (29 U.S.C. 626(f)(1)(F)–(G)). A group program also
  requires written disclosures, including the job titles and ages of those eligible or selected
  and the ages of those in the same job classification or unit who are not (29 U.S.C. 626(f)(1)(H)).
  The group disclosures are given in writing at the start of the 45-day period and also name the
  class, unit or group covered, the eligibility factors and any time limits (29 U.S.C. 626(f)(1)(H)(i)).
  Every age waiver must also, at a minimum, be written in a manner calculated to be understood,
  refer specifically to ADEA rights or claims, not waive claims that arise after signing, be given
  for consideration beyond anything the employee is already entitled to, and advise the employee
  in writing to consult an attorney before signing (29 U.S.C. 626(f)(1)(A)–(E)).
- Board approval may be required for any payment; check county rules.
- Agreements may be public records under the Missouri Sunshine Law.

---

## Exit Interviews

- Offer to every voluntary separation; online survey plus optional conversation
- Ask: reason for leaving, what would have kept you, supervisor relationship, pay, workload
- Report themes quarterly by department (minimum group size of 5 to protect confidentiality)
- Feed into references/workforce-planning.md and references/hr-kpi-baseline.md

---

## Security and Access Removal

| System | Owner | Timing |
|---|---|---|
| Workday account | HRIS | Effective at termination; confirm daily report of terminated users with active accounts (`RPT-07`, references/report-catalog.md) |
| Email / network | IT | End of last shift |
| Building badges, keys | Facilities | Last day |
| Criminal justice systems (law enforcement) | Agency terminal coordinator | Immediately |
| Purchasing cards, fuel cards | Finance | Last day |

See references/system-administration.md for the terminated-user security audit.

---

## Offboarding KPIs

| KPI | Target | Source |
|---|---|---|
| Workday termination processed within 1 business day of last day | >95% | Workday BP report |
| Terminated users with active system access | 0 | Security audit report (`RPT-07`; `KPI-21`) |
| Final pay errors | 0 | Payroll correction log |
| COBRA notices issued on time | 100% | Benefits vendor report |
| Exit survey response rate (voluntary) | >50% | Survey tool |
| County property recovered | 100% | Offboarding checklist |

---

## Sources

Checked 2026-10-23.

- *Cleveland Board of Education v. Loudermill*, 470 U.S. 532 (1985): https://law.cornell.edu/supremecourt/text/470/532
- MO DOLIR, Termination / Final Wages: https://labor.mo.gov/dls/general
- MO DOLIR, Wages, Hours & Dismissal Rights FAQ: https://labor.mo.gov/faq/topic/wages-hours-dismissal-rights
- CMS, COBRA Continuation Coverage fact sheet (state and local government plans): https://www.cms.gov/cciio/programs-and-initiatives/other-insurance-protections/cobra_fact_sheet
- MO DOLIR, Quick Guide for New Employers (unemployment insurance): https://labor.mo.gov/new-employer

- Missouri RSMo 290.110 (final pay), re-read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=290.110

- 29 CFR 553.27 (comp time payout), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=27&year=mostrecent
- 29 U.S.C. 626(f) (OWBPA waivers), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/626
- Missouri RSMo 288.130 (employer posting of unemployment benefit statements), re-read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=288.130
- Missouri RSMo 288.030 (Definitions; misconduct), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=288.030
- Missouri RSMo 288.050 (Benefits denied unemployed workers, when; misconduct), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=288.050
- Missouri RSMo 288.090 (Contributions required, when; payments in lieu of contributions), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=288.090
- MO DOLIR, Required Posters (MODES-B-2), read 2026-12-17: https://labor.mo.gov/posters
- Missouri RSMo 454.505 (Garnishment of wages, when, procedure, limitations), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=454.505
- MO DOLIR, Missouri DES employer guide (MODES-B-2 poster duty; MODES-INF-170-11 pamphlet), read 2026-12-17: https://labor.mo.gov/media/21246/download
- MO DOLIR, Labor Periodic Rule Review 2022 (Missouri 8 CSR 10 rule titles), read 2026-12-17: https://labor.mo.gov/media/pdf/labor-periodic-rule-review-2022
- 29 CFR 531.35 ("free and clear" payment; kickbacks), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/531?sectionnum=35&year=mostrecent
