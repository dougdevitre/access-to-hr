# Workers' Compensation — Deep Dive — Workday County HR Reference

## Overview

Workers' compensation (WC) is a no-fault insurance system that provides medical benefits and
wage replacement for employees injured in the course and scope of employment. County government
HR plays a central coordination role — between the injured employee, department supervisor,
WC carrier or self-insurance pool, and return-to-work programs. Workday tracks the absence
and leave side; WC is managed externally.

> ⚠️ LEGAL NOTE: Workers' compensation claims are governed by Missouri RSMo Chapter 287 and
  administered by the Missouri Division of Workers' Compensation. All decisions about claim
  acceptance, medical causation, and benefits are made by the WC carrier or self-insured
  administrator — not HR. HR's role is coordination and documentation.

---

## Missouri Workers' Compensation — Key Rules

### Coverage

- All county employees are covered (full-time, part-time, seasonal, temporary)
- Volunteer firefighters and EMS: may be covered under Missouri WC depending on their status as "employees" (RSMo 287.020, 287.090, 287.243); confirm with your carrier or pool
- Elected officials: generally covered; RSMo 287.020.1 defines "employee" to include persons serving "under any appointment or election"

### Employer Options

County governments typically use one of:
- **Self-insurance pool** (most common): Missouri Association of Counties (MAC) risk pool or similar
- **Commercial insurance**: traditional WC carrier
- **Individual self-insurance**: very large counties only; requires DWC approval

### Statute of Limitations

- Employee must give the employer written notice of the injury within **30 days**
- Employee must file a WC claim with the Division within **2 years** of injury (some exceptions extend this; verify with an attorney)

---

## Injury Response Protocol

### Immediate Response (Day of Injury)

**Supervisor responsibilities:**
1. Ensure employee receives immediate medical attention (send to ER if serious; urgent care for non-emergency)
2. Notify HR same day
3. Complete First Report of Injury form (FROI) — Missouri Report of Injury, Form WC-1-EDI (filed electronically with DWC via IAIABC EDI, usually by your carrier/pool/TPA within 30 days of knowledge, RSMo 287.380); report the injury to your carrier/TPA within 5 days
4. Preserve the scene; document what happened

**HR responsibilities:**
1. Notify WC carrier or self-insurance administrator within **24 hours** (carriers prefer same-day)
2. Tell the employee which authorized provider to see (the employer or insurer selects the treating physician)
3. Determine whether FMLA runs concurrently (if serious health condition — see FMLA note below)
4. Notify employee of WC rights in writing

### Directing Medical Care

Missouri law (RSMo § 287.140) allows the employer to direct medical care: the employer (or its
insurer) selects the treating physician; Missouri has no physician-panel requirement. The
employee may choose their own physician at any time, but at their own expense unless the
employer/insurer authorizes the care (the employer may be liable for reasonable care if it
fails or refuses to provide treatment after notice).

**Keep a current list of authorized providers** (from your carrier or pool) so injured employees know where to go for authorized care.

### First Report of Injury (FROI)

Employers must report every injury to their WC carrier or third-party administrator within **5 days** (from the injury or from the employee's report to the employer, whichever is later), and the
First Report of Injury must be filed with the Division of Workers' Compensation within **30 days** of knowledge
of a work-related injury or death.

Fields required:
- Employee name, DOB, SSN, hire date
- Date, time, and location of injury
- Description of how injury occurred
- Body part injured
- Medical treatment provided
- Employer information

> File via the Missouri Division of Workers' Compensation online portal or designated fax number.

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
   - WC pays wage replacement (typically 66.67% of average weekly wage in Missouri)
   - County policy may allow employee to supplement WC pay with accrued sick/vacation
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

- All necessary and reasonable medical treatment is covered
- No copays or deductibles for the employee
- Mileage reimbursement for medical travel: necessary and reasonable travel expenses when treatment or an exam is outside the local/metropolitan area of the employee's principal place of employment (up to 250 miles each way; the statute sets no per-mile rate, though insurers commonly use the IRS rate)
- Prescription drugs covered
- Durable medical equipment covered

### Wage Replacement (Temporary Total Disability — TTD)

- Rate: **66.67% of employee's average weekly wage (AWW)**
- AWW for hourly/daily/piece-rate workers is calculated from the last 13 calendar weeks before the injury week; salaried workers use the weekly salary, monthly salary × 12 / 52, or annual salary / 52 (RSMo 287.250)
- TTD begins on the 4th day of disability (3-day waiting period); if disability exceeds 14 days, the first 3 days are also paid retroactively
- TTD maximum is 105% of the state average weekly wage (RSMo 287.170), with a $40/week minimum; DWC publishes the resulting dollar maximum annually, and the rate in effect on the date of injury applies

### Permanent Partial Disability (PPD)

When the employee reaches maximum medical improvement (MMI) but has a permanent impairment:
- Rated by treating physician as a % impairment
- PPD benefits calculated as percentage of disability × weeks for that body part in the RSMo 287.190 schedule of losses (unscheduled injuries are rated against the body as a whole, max 400 weeks) × the PPD weekly rate (capped; maximum reset each July 1)

### Permanent Total Disability (PTD)

If the employee is unable to perform any work:
- Weekly benefits for life (or until able to return to work)
- Second Injury Fund may contribute

### Death Benefits

- Burial expenses up to $5,000
- Weekly benefits to surviving spouse and dependent children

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

Federal OSHA does not cover state and local government employees in states without an OSHA-approved State Plan.

### Missouri OSHA Coverage

Missouri has **no OSHA-approved State Plan**, so federal OSHA standards and recordkeeping rules do not legally cover county government employees in Missouri. Many counties keep OSHA-style logs as a best practice; confirm your obligations with county counsel.

### Recordable Injuries (OSHA 300 Log)

A work-related injury or illness is OSHA recordable if it results in:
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
| OSHA 300A | Summary posted Feb 1 – Apr 30 annually | 5 years |
| OSHA 301 | Incident report for each recordable injury | 5 years |

HR maintains these records; WC carrier often provides the data.

### Severe Injury Reporting

**Fatality**: Report to OSHA within **8 hours**
**Inpatient hospitalization, amputation, eye loss**: Report within **24 hours**

Contact OSHA via 1-800-321-OSHA.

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
| Injury reported to carrier/TPA within 5 days (carrier/TPA then files the FROI with DWC within 30 days) | 100% | WC carrier log |
| OSHA recordable rate (per 100 FTEs) | <3.0 | OSHA 300 log |
| Lost time injury rate (per 100 FTEs) | <1.5 | WC carrier report |
| Average days away per lost-time claim | Track trend | WC carrier report |
| WC cost per $100 of payroll | Track trend | WC carrier report |
| Modified duty program utilization | >80% of eligible claims | WC carrier + HR tracking |
| Return-to-work within 30 days | >70% of claims | WC carrier report |
| OSHA recordables with accurate OSHA 300 log | 100% | Annual OSHA 300 audit |
| Severe injury OSHA reporting compliance | 100% | HR log |
