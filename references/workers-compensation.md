# Workers' Compensation — Deep Dive — Workday County HR Reference

## Overview

Workers' compensation (WC) is a no-fault insurance system that provides medical benefits and
wage replacement for employees injured in the course and scope of employment (in Missouri the
employer is liable "irrespective of negligence" — RSMo 287.120.1). County government
HR plays a central coordination role — between the injured employee, department supervisor,
WC carrier or self-insurance pool, and return-to-work programs. Workday tracks the absence
and leave side; WC is managed externally.

> ⚠️ LEGAL NOTE: Workers' compensation claims are governed by Missouri RSMo Chapter 287 and
  administered by the Missouri Division of Workers' Compensation. Initial decisions about claim
  acceptance, medical causation, and benefits are made by the WC carrier or self-insured
  administrator — not HR; disputed matters are decided by the Division of Workers' Compensation
  (administrative law judges) and the Labor and Industrial Relations Commission. HR's role is coordination and documentation.

---

## Missouri Workers' Compensation — Key Rules

### Coverage

- Counties are "employers" under Chapter 287 (RSMo 287.030.1(2)); like other listed employers they must have five or more employees to be covered (287.030.1(3)), a threshold any county will meet
- All county employees are covered (full-time, part-time, seasonal, temporary): "employee" means every person in the service of an employer "under any contract of hire ... or under any appointment or election" (RSMo 287.020.1), and the statute does not distinguish full-time, part-time, seasonal or temporary workers
- Exclusions that can matter to counties: inmate labor performed exclusively for the county that holds the inmate (RSMo 287.090.1(3)); unpaid volunteers of 501(c)(3)/(c)(19) organizations (RSMo 287.090.1(4))
- Volunteer firefighters and EMS: may be covered under Missouri WC depending on their status as "employees" (RSMo 287.020, 287.090, 287.243); confirm with your carrier or pool
- Line-of-duty deaths: the Line of Duty Compensation Act (RSMo 287.243, as amended 2025) pays survivors $100,000, subject to appropriation, when a "public safety officer" is killed in the line of duty. This includes county law enforcement officers, firefighters ("including a volunteer firefighter") and EMTs. Survivors must file with the Division within 2 years of the death (287.243.3). The payment is in addition to other death benefits (287.243.6), and the program sunsets December 31, 2031 unless reauthorized (287.243.9)
- Elected officials: generally covered; RSMo 287.020.1 defines "employee" to include persons serving "under any appointment or election". Confirm how this applies to a specific officeholder with the county counselor

### Vehicle Crashes and Other Drivers (Missouri)

- Commute in a county vehicle (Missouri): "Injuries sustained in company-owned or subsidized automobiles in accidents that occur while traveling from the employee's home to the employer's principal place of business or from the employer's principal place of business to the employee's home are not compensable" (RSMo 287.020.5). Whether another trip, such as driving to a training or between work sites, is in the course of employment is for the carrier, pool or TPA (and the Division if disputed). Report every vehicle injury; don't screen it out
- Another driver at fault (Missouri): "Where a third person is liable to the employee or to the dependents, for the injury or death, the employer shall be subrogated to the right of the employee or to the dependents against such third person" (RSMo 287.150.1). When the employee recovers from the third person, the employer pays, from its share of the recovery, a proportionate share of the expenses of the recovery, including a reasonable attorney fee, and the balance is apportioned between employer and employee (RSMo 287.150.3). HR doesn't advise the employee about suing or settling: send the third-party question to the carrier, pool or TPA and the county counselor, and preserve the crash report, photos and witness names

### Recreational Activities and Employee Events (Missouri)

- Recreational activity (Missouri): where the employee's participation in a recreational activity or program is the prevailing cause of the injury, benefits for death or disability are forfeited, even if the employer promoted, sponsored or supported the activity (RSMo 287.120.7)
- Exceptions (Missouri): the forfeiture does not apply when the employee was directly ordered by the employer to participate, was paid wages or travel expenses while participating, or was hurt on the employer's premises due to an unsafe condition, where the employer knew of the unsafe condition and of the employee's participation and failed to curtail the activity or cure the condition (RSMo 287.120.7(1)-(3))
- For HR (Missouri): report an injury at a county picnic, softball game or other employee event to the carrier, pool or TPA like any other injury, with neutral facts: who sponsored it, whether a supervisor ordered attendance, whether the employee was on paid time or had travel paid, and where it happened. Whether the forfeiture applies is for the carrier, pool or TPA (and the Division if disputed), with the county counselor; don't tell the employee it is or isn't covered

### Safety Rules, Alcohol and Drugs (Missouri)

- Safety rules (Missouri): where the injury is caused by the employee's failure to use safety devices the employer provided, or to obey a reasonable safety rule the employer adopted, compensation is "reduced at least twenty-five but not more than fifty percent", but only if the employee had actual knowledge of the rule and the employer had, before the injury, made a reasonable effort to get employees to use the devices and follow the rule (RSMo 287.120.5)
- Alcohol or drugs (Missouri): where the employee fails to obey an employer rule or policy on a drug-free workplace or on alcohol or nonprescribed controlled drugs in the workplace, compensation is "reduced fifty percent if the injury was sustained in conjunction with the use of alcohol or nonprescribed controlled drugs"; if that use in violation of the rule or policy "is the proximate cause of the injury", benefits for death or disability are forfeited (RSMo 287.120.6(1)-(2))
- Alcohol tests and refusals (Missouri): a blood alcohol level that is legal intoxication under Missouri law creates a rebuttable presumption that the alcohol was the proximate cause of the injury, which can be rebutted by a preponderance of the evidence. Refusing an alcohol or drug test at the employer's request forfeits benefits if the employer had sufficient cause to suspect use or its policy clearly authorizes post-injury testing (RSMo 287.120.6(3))
- Drug tests (Missouri): a positive test for a nonprescribed controlled drug creates a rebuttable presumption that the drug was in the employee's system at the time and that the injury was sustained in conjunction with its use only if the initial test was given within 24 hours of the accident or injury, the employee got notice of the results within 14 calendar days of the insurer or group self-insurer receiving actual notice of the confirmatory test results, the employee had a chance at a second test on the original sample, and the result was confirmed by mass spectrometry (RSMo 287.120.6(4))
- For HR (Missouri): these reductions turn on the county's written policy, what employees were told, and how the test was done. Report the injury on time anyway (RSMo 287.380.1), give the policy, the employee's acknowledgment and the testing records to the carrier, pool or TPA and the county counselor only, and keep test results out of Workday comments and the general personnel file. Whether a reduction or forfeiture applies is for the carrier, pool or TPA (and the Division if disputed), with the county counselor; don't tell the employee benefits are cut. Any discipline is a separate decision for the appointing authority and HR leadership with the county counselor

### Employer Options

Every employer subject to Chapter 287 must insure its entire WC liability — through an authorized carrier, by self-insuring after satisfying the Division of its ability to do so, or as part of a group of employers that pool their liabilities (RSMo 287.280.1). Three or more political subdivisions may also form a joint entity to provide insurance (RSMo 537.620). County governments typically use one of:
- **Public entity pool / group self-insurance**: e.g., a county risk pool; the Missouri Association of Counties lists a "MAC Trust" program on its website (mocounties.com) [CHECK LOCALLY: whether the county belongs to the MAC Trust or another pool, and what it covers]
- **Commercial insurance**: traditional WC carrier
- **Individual self-insurance**: requires Division approval (RSMo 287.280.1)

### Statute of Limitations

- Employee must give the employer written notice of the time, place and nature of the injury and the injured person's name and address no later than **30 days** after the accident (for occupational disease or repetitive trauma, 30 days after diagnosis), unless the employer was not prejudiced; for occupational disease/repetitive trauma the employee must prove lack of prejudice (RSMo 287.420)
- Employee must file a claim with the Division within **2 years** after the injury, death, or last payment of compensation; **3 years** if the employer did not file the report required by 287.380 (RSMo 287.430). Second Injury Fund claims have their own deadline (same section)

### Mental Injury and PTSD (Missouri)

- Work-related stress (Missouri): "Mental injury resulting from work-related stress does not arise out of and in the course of the employment, unless it is demonstrated that the stress is work related and was extraordinary and unusual", and work stress is measured "by objective standards and actual events" (RSMo 287.120.8). A mental injury resulting from a disciplinary action, work evaluation, job transfer, layoff, demotion, termination or similar action taken in good faith by the employer does not qualify (RSMo 287.120.9)
- PTSD in first responders (Missouri): PTSD, as described in the DSM-5, is a compensable occupational disease when diagnosed in a "first responder" as defined in RSMo 67.145 (RSMo 287.067.9(1)(a)). That definition names "telecommunicator first responders", police officers, sheriffs, deputy sheriffs, firefighters, emergency medical technicians, registered nurses and physicians, among others (RSMo 67.145.2). Benefits don't require a physical injury, but the PTSD must be shown by clear and convincing evidence to result from the course and scope of employment, and diagnosed by an authorized treating physician, due to one of the qualifying events the statute lists, such as "Seeing for oneself a deceased minor" or "Witnessing directly the death of a minor" (RSMo 287.067.9(1)(b)-(c))
- PTSD notice (Missouri): notice time runs from exposure to a qualifying stressor or the diagnosis, whichever is later, and a claim must be "properly noticed within fifty-two weeks after the qualifying exposure, or the diagnosis of the disorder, whichever is later" (RSMo 287.067.9(2))
- For HR: report a mental-injury or PTSD claim to the carrier, pool or TPA like any other injury, and let the carrier decide compensability. Whether a particular exposure (for example, a dispatcher hearing a call rather than seeing the scene) is a qualifying event is for the carrier and the county counselor, not HR
- Separate from WC (Missouri): the Critical Incident Stress Management mental health check-in in RSMo 590.192 covers peace officers and first responders, and for that section "first responder" has the RSMo 190.1010 meaning, which names a 911 dispatcher (RSMo 590.192.1). See references/public-safety-hr.md

---

## Injury Response Protocol

### Immediate Response (Day of Injury)

**Supervisor responsibilities:**
1. Ensure employee receives immediate medical attention (send to ER if serious; urgent care for non-emergency)
2. Notify HR same day
3. Complete First Report of Injury form (FROI) — Missouri Report of Injury, Form WC-1-EDI (filed electronically with DWC via IAIABC EDI, usually by your carrier/pool/TPA within 30 days of knowledge, RSMo 287.380); report the injury to your carrier/TPA within 5 days. In practice the supervisor completes the county's internal incident report and the carrier/TPA uses it for the FROI (see below)
4. Preserve the scene; document what happened

**HR responsibilities:**
1. Notify WC carrier or self-insurance administrator within **24 hours** (carriers prefer same-day). This is an internal standard; the law allows **5 days** (Missouri, RSMo 287.380.1)
2. Direct the employee to the county's designated treating provider (see below)
3. Determine whether FMLA runs concurrently (if serious health condition — 29 CFR 825.207(e)); the order of the other leave questions (PWFA, ADA, military) is in references/leave-triage.md
4. Make sure the required WC notice is posted, and give it in writing to employees who would not reasonably see the posting (Missouri, RSMo 287.127.1)

### Directing Medical Care

Missouri law (RSMo § 287.140) allows the employer to direct medical care: the employer (or its
insurer) selects the treating physician; Missouri has no physician-panel requirement. The
employee may choose their own physician at any time, but at their own expense unless the
employer/insurer authorizes the care. The statute gives the employer "the right
to select the licensed treating physician, surgeon, chiropractic physician, or other health care
provider" (RSMo 287.140.10), and an employee who wants a different provider may select one "at
his own expense" (RSMo 287.140.1). The same subsection says the employer "shall provide" the
treatment "as may reasonably be required after the injury or disability, to cure and relieve
from the effects of the injury" (RSMo 287.140.1).

If the care is being furnished so that there is "reasonable ground for believing that the life,
health, or recovery of the employee is endangered thereby", the Division or the Labor and
Industrial Relations Commission "may order a change in the physician, surgeon, hospital or other
requirement" (Missouri, RSMo 287.140.2). In practice, an employee who wants a different authorized
provider asks the carrier, pool or TPA first; if his concern is that the care is endangering his
recovery, the Division or the Commission decides whether to order a change. HR doesn't decide it.

The Missouri Revisor of Statutes' case note to RSMo 287.140 reports one case where the employer
was held liable for providers the employee chose: "Employer is liable for medical expenses
incurred by claimant even though claimant selected her own medical providers and employer was
not notified of need for medical treatment until expenses had been incurred where claimant did
not know she had suffered a compensable injury until after physician advised by letter that
employment was suspected of causing medical condition." Sheehan v. Springfield Seed and Floral,
733 S.W.2d 795 (Mo. App.) (1987). That case turned on the employee not knowing the injury was
work-related, and it was decided before later amendments to the statute; it is not a general
rule. [VERIFY: whether a Missouri employer that fails or refuses to provide care after notice
must pay for care the employee arranges; neither the statute text nor the Revisor's case note
says so — ask the county counselor / carrier]

**Keep a current list of authorized providers** (from your carrier or pool) and give it to every injured employee.

### First Report of Injury (FROI)

Employers must report every injury to their WC carrier or third-party administrator within **5 days** of the
injury or of the employee's report, whichever is later. The employer or insurer must file a report with the
Division of Workers' Compensation within **30 days** after knowledge of the injury, for every injury other
than immediate first aid with no further treatment or lost time. When the employer reports to its insurer or
TPA, the insurer or TPA files the Division report (Missouri, RSMo 287.380.1).

The statute requires the report to include (Missouri, RSMo 287.380.1):
- Employee name, address, date of birth, and wages
- Time and cause of the accident
- Nature and extent of the injury
- Attorneys of record, if any
- Medical cost incurred and lost work time
- Other information the Division requires (see the Division's EDI Missouri Data Dictionary for required FROI data elements)

> The FROI is filed electronically with the Division (EDI vendor, SFTP, or web-based filing; a signed Trading
> Partner Agreement is required first). Knowingly failing to report is a misdemeanor (Missouri, RSMo 287.380.4).

---

## Workday — WC Leave Tracking

Workday does not manage WC claims, but HR uses Workday to track the absence.

### How to Process in Workday

1. **Create a Leave of Absence**: Absence > Leave of Absence > Create
   - Leave Type: Workers' Compensation Leave
   - Enter anticipated end date (update as treatment progresses)

2. **Run FMLA concurrently** (if qualifying serious health condition):
   - Create a second leave record: FMLA Leave (concurrently with WC)
   - Notify employee in writing that FMLA is running

3. **Track pay during WC leave**:
   - WC pays wage replacement (66 2/3% of average weekly earnings, subject to a cap — Missouri RSMo 287.170.1)
   - County policy may allow employee to supplement WC pay with accrued sick/vacation (FMLA rules allow this by agreement where state law permits — 29 CFR 825.207(e))
   - The employer may allow or require use of accrued paid leave for medical treatment, rehab, or evaluations during work time (Missouri, RSMo 287.140.14)
   - Configure time rules accordingly

4. **Process return to work** in Workday when employee returns:
   - Absence > Return from Leave
   - Do **not** type work restrictions, diagnoses or doctor's notes into worker profile
     notes, Workday comments or the general personnel file. Attach the physician's
     documentation through Worker Profile > Documents > Add Document (Confidential — Medical
     category; access as set in references/records-management.md), and tell the supervisor only the functional
     restrictions and how long they last (ADA medical confidentiality, 29 CFR 1630.14)

---

## Missouri WC Benefits

### Medical Benefits

- The employer provides medical, surgical, chiropractic, and hospital treatment, including nursing, ambulance and medicines, "as may reasonably be required ... to cure and relieve from the effects of the injury" (RSMo 287.140.1)
- No copays or deductibles for the employee: once a provider (other than one the employee chose at his own expense) has written notice of the work injury from the employee, employer or insurer, it may not bill or try to collect from the employee. If the injury is later found noncompensable, the provider may pursue the employee for unpaid authorized charges (RSMo 287.140.13(1), (3))
- Mileage reimbursement for medical travel: necessary and reasonable travel expenses when treatment or an exam is outside the local/metropolitan area of the employee's principal place of employment, up to 250 miles each way (RSMo 287.140.1). The statute sets no per-mile rate; the Division publishes one: **69.5 cents/mile for July 1, 2026 – June 30, 2027** (DWC Form WC-110)
- Artificial limbs, eyes, and braces may be ordered when needed (RSMo 287.140.8)

### Wage Replacement (Temporary Total Disability — TTD)

- Rate: **66.67% of employee's average weekly wage (AWW)** — by statute, 66 2/3% of average weekly earnings as of the date of injury (RSMo 287.170.1(4)), for up to 400 weeks
- AWW for hourly/daily/piece-rate workers is calculated from the last 13 calendar weeks before the injury week; salaried workers use the weekly salary, monthly salary × 12 / 52, or annual salary / 52 (RSMo 287.250). An hourly employee who worked fewer than 13 weeks is averaged over the weeks actually employed (287.250.1). For part-time employees, PPD, PTD and death benefits are based on a comparable full-time employee's wage, never less than 30 hours/week (RSMo 287.250.3)
- TTD begins on the 4th day of disability (3-day waiting period): no compensation for the first three days or less of disability (days the employer is open for business); if disability exceeds 14 days, the first 3 days are also paid retroactively (RSMo 287.160.1)
- No credit for wages (Missouri): "The employer shall not be entitled to credit for wages or such pay benefits paid to the employee or his dependents on account of the injury or death except as provided in section 287.270" (RSMo 287.160.5). Before payroll offsets salary or leave against TTD, or tries to recover pay paid during a WC absence, confirm the plan with the carrier and the county counselor
- TTD maximum is 105% of the state average weekly wage (RSMo 287.170), with a $40/week minimum; DWC publishes the resulting dollar maximum annually, and the rate in effect on the date of injury applies: **$1,294.71/week for injuries July 1, 2026 – June 30, 2027** (DWC Form WC-110)

### Permanent Partial Disability (PPD)

When the employee reaches maximum medical improvement (MMI) but has a permanent impairment:
- PPD must be demonstrated and certified by a physician (RSMo 287.190.6(2))
- PPD benefits calculated as percentage of disability × weeks for that body part in the RSMo 287.190 schedule of losses (unscheduled injuries are rated against the body as a whole, max 400 weeks) × the PPD weekly rate (capped; maximum reset each July 1)
- PPD maximum: 55% of the state average weekly wage — **$678.18/week for injuries July 1, 2026 – June 30, 2027** (DWC Form WC-110)

### Permanent Total Disability (PTD)

If the employee is unable to return to any employment (RSMo 287.020.6):
- Weekly benefits from MMI for the employee's lifetime, during the continuance of the disability (RSMo 287.200.1)
- The Second Injury Fund may pay part of PTD when a qualifying preexisting disability combines with the work injury (RSMo 287.220)

### Death Benefits

- Burial expenses up to $5,000 (RSMo 287.240(1))
- Weekly benefits to dependents, including a spouse and children under 18 (or older in listed cases) (RSMo 287.240(2)–(3))
- For the full death-in-service checklist (family liaison, Workday, benefits, survivor referrals) and the family information letter, see references/death-in-service.md

---

## Return to Work (RTW) Program

A strong RTW program reduces WC costs and supports employee recovery.

### Why RTW Matters

- Every day an employee is off work increases claim cost
- Modified/light duty can return an employee to productivity while they recover
- Employees who return to work sooner have better outcomes than those who remain off work

### County RTW Protocol

**Step 1: Medical clearance**
- When treating physician authorizes return (full or modified duty), notify HR same day
- Get written work restrictions from physician

**Step 2: Assess modified duty availability**
- HR and department determine if restrictions can be accommodated
- Modified duty examples: desk assignment for a field worker; no lifting for a maintenance worker; seated work for someone with foot injury
- Why it matters for benefits: an employee offered suitable light duty may not be eligible for TTD; light duty at less than full pay brings temporary partial disability benefits instead (DWC, Benefits Available; RSMo 287.180). TTD/TPD also stop if the employee voluntarily quits while compliant work was available, or is fired for post-injury misconduct (Missouri, RSMo 287.170.4–.5)
- FMLA side: if the WC absence runs as FMLA leave and the county offers a light-duty position, the employee is permitted but not required to accept the position; the employee may no longer qualify for WC payments (the carrier decides), but is entitled to continue on unpaid FMLA leave until able to return to the same or an equivalent job or until the 12-week FMLA leave entitlement is exhausted (29 CFR 825.702(d)(2)). Route a refusal to the carrier and the county counselor; don't pressure the employee to accept.

**Step 3: Document in Workday**
- Update leave of absence end date
- Attach the physician's restriction note through Worker Profile > Documents > Add Document
  (Confidential — Medical category), not as a worker profile note or Workday comment
- Give the supervisor only the functional restrictions (e.g., "no lifting over 20 lb")
  and their duration, never the diagnosis
- Track the restriction review date (typically 30-day intervals) in a restricted
  return-to-work tracker that only HR and the WC coordinator can see. The tracker holds
  dates and functional restrictions only, never diagnoses or the physician's note

**Step 4: Ongoing monitoring**
- Regular check-ins with employee and supervisor
- HR coordinates with WC carrier on treatment progress
- Schedule medical re-evaluation as restrictions approach expiration

**Step 5: Full return**
- Physician releases employee without restrictions
- Update Workday leave return date
- Close WC claim coordination

### When Modified Duty Isn't Available

If no modified duty is available:
- Employee remains on WC leave with TTD benefits
- County should document good-faith efforts to accommodate
- If no modified duty for 6+ months, evaluate long-term disability or disability retirement

---

## OSHA Recordkeeping (County Government)

The OSH Act's definition of "employer" excludes "any State or political subdivision of a State" (29 U.S.C. 652(5)). State and local government workers are covered only through an OSHA-approved State Plan.

### Missouri OSHA Coverage

Missouri has **no OSHA-approved State Plan** — it is not listed among the approved plans in 29 CFR Part 1952 (2025-07-01 edition) — so federal OSHA standards and recordkeeping rules do not legally cover county government employees in Missouri. Many counties keep OSHA-style logs as a best practice; confirm your obligations with county counsel. The rules below (29 CFR Part 1904) describe the federal model if you follow it voluntarily.

### Recordable Injuries (OSHA 300 Log)

A work-related injury or illness is OSHA recordable if it results in (29 CFR 1904.7(a)):
- Death
- Days away from work
- Restricted work or job transfer
- Medical treatment beyond first aid
- Loss of consciousness
- A significant injury or illness diagnosed by a physician or other licensed health care professional

### OSHA 300, 300A, and 301

| Form | Purpose | Retention |
|---|---|---|
| OSHA 300 | Log of work-related injuries and illnesses | 5 years |
| OSHA 300A | Summary posted Feb 1 – Apr 30 annually (29 CFR 1904.32) | 5 years |
| OSHA 301 | Incident report for each recordable injury | 5 years |

Retention is five years following the end of the calendar year the records cover (29 CFR 1904.33). HR maintains these records; WC carrier often provides the data.

### Severe Injury Reporting

For covered employers (29 CFR 1904.39(a)):

**Fatality**: Report to OSHA within **8 hours**
**Inpatient hospitalization, amputation, eye loss**: Report within **24 hours**

Report by phone or in person to the nearest OSHA Area Office, via 1-800-321-OSHA (1-800-321-6742), or online at osha.gov.

---

## Fraud Prevention

WC fraud costs county governments significant money. HR's role:

- Review patterns: same employee, repeated claims; same supervisor's department has high claim rate
- Coordinate with WC carrier on surveillance or investigation if fraud suspected
- Never confront employee directly — route through WC carrier and county counsel
- Document all return-to-work violations (employee observed doing restricted activities)

---

## WC KPIs

| KPI | Target | Source |
|---|---|---|
| Injury reported to carrier/TPA within 5 days (Missouri, RSMo 287.380.1; carrier/TPA then files the FROI with DWC within 30 days) | 100% | WC carrier log |
| OSHA recordable rate (per 100 FTEs) | <3.0 | OSHA 300 log |
| Lost time injury rate (per 100 FTEs) | <1.5 | WC carrier report |
| Average days away per lost-time claim | Track trend | WC carrier report |
| WC cost per $100 of payroll | Track trend | WC carrier report |
| Modified duty program utilization | >80% of eligible claims | WC carrier + HR tracking |
| Return-to-work within 30 days | >70% of claims | WC carrier report |
| OSHA recordables with accurate OSHA 300 log | 100% | Annual OSHA 300 audit |
| Severe injury OSHA reporting compliance | 100% | HR log |

---

## Sources

Checked 2026-12-17.

- Missouri Association of Counties (lists the MAC Trust), read 2026-12-17: https://www.mocounties.com/
- Missouri RSMo 287.020 (definitions: employee, total disability), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.020
- Missouri RSMo 287.030 (employer defined; counties), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.030
- Missouri RSMo 287.090 (exempt employment), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.090
- Missouri RSMo 287.120 (employer liability), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.120
- Missouri RSMo 287.150 (Subrogation to rights of employee or dependents against third person), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=287.150
- Missouri RSMo 287.067 (occupational disease; PTSD in first responders), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=287.067
- Missouri RSMo 67.145 (first responder defined), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=67.145
- Missouri RSMo 590.192 (Critical Incident Stress Management Program; first responder per 190.1010), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=590.192
- Missouri RSMo 190.1010 (first responder defined for peer support; includes a 911 dispatcher), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=190.1010
- Missouri RSMo 287.127 (required employer notice), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.127
- Missouri RSMo 287.140 (medical treatment, employer selects provider; Revisor's case note on Sheehan v. Springfield Seed and Floral), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.140
- Missouri RSMo 287.160 (waiting period), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.160
- Missouri RSMo 287.270 (benefits from other sources no bar to compensation), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=287.270
- Missouri RSMo 287.170 (temporary total disability), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.170
- Missouri RSMo 287.180 (temporary partial disability), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.180
- Missouri RSMo 287.190 (permanent partial disability), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.190
- Missouri RSMo 287.200 (permanent total disability), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.200
- Missouri RSMo 287.220 (Second Injury Fund), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.220
- Missouri RSMo 287.240 (death and burial benefits), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.240
- Missouri RSMo 287.243 (Line of Duty Compensation Act), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.243
- Missouri RSMo 287.250 (average weekly wage), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.250
- Missouri RSMo 287.280 (insurance and self-insurance), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.280
- Missouri RSMo 287.380 (employer reports of injury), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.380
- Missouri RSMo 287.420 (30-day written notice), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.420
- Missouri RSMo 287.430 (claim filing limits), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=287.430
- Missouri RSMo 537.620 (political subdivision insurance pools), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=537.620
- Missouri DWC, Injury Reporting Responsibilities, read 2026-12-17: https://labor.mo.gov/dwc/employers/reporting-responsibilities
- Missouri DWC, Benefits Available, read 2026-12-17: https://labor.mo.gov/dwc/injured-workers/benefits-available
- Missouri DWC, Form WC-110 Disability Schedule and Benefit Limits (rev. 06-26), read 2026-12-17: https://labor.mo.gov/sites/labor/files/media/pdf/2026/06/WC-110-AI.pdf
- 29 U.S.C. 652 (OSH Act definitions), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/652?link-type=html
- 29 CFR Part 1952 (approved State Plans), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1952?year=mostrecent&link-type=xml
- 29 CFR 1904.7, 1904.32, 1904.33, 1904.39 (OSHA recordkeeping and reporting), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1904?sectionnum=7&year=mostrecent
- 29 CFR 825.207 (FMLA and workers' compensation), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/825?sectionnum=207&year=mostrecent
- 29 CFR 825.702 (FMLA and light duty after a WC injury), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/29/825?sectionnum=702&year=mostrecent
