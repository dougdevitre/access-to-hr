# Public Safety HR — Law Enforcement & Fire — Workday County HR Reference

## Overview

Public safety HR is the most specialized area of county government HR. Law enforcement and
fire departments operate under distinct FLSA rules, state POST certification requirements (Missouri POST for Missouri counties), pension
systems, use-of-force documentation obligations, and mental health considerations that require
dedicated Workday configuration and HR practices.

> ⚠️ LEGAL NOTE: Public safety discipline, terminations, and use-of-force investigations
  involve significant legal exposure and civil service protections. Always partner with county
  counsel and the department's legal advisor on any adverse action.

---

## FLSA § 7(k) — Public Safety Overtime

Public safety employers may use a **work period** (7–28 days) instead of a standard 40-hour
workweek for overtime calculation (29 U.S.C. 207(k)); the period must be 7 to 28 consecutive days (29 CFR 553.224(a)). This is one of the most consequential Workday configurations
for law enforcement and fire.

### Who Qualifies for 7(k)

7(k) is a partial overtime exemption for employees "in fire protection activities" or "in law
enforcement activities" (29 U.S.C. 207(k)). It turns on each employee's actual duties and
authority, not the department, the job title or the pay group. These are federal tests and apply
in every state. Everyone who does not meet them is on the standard 40-hour workweek.

| Group | The test, in the regulation's words or close to them | Source |
|---|---|---|
| Fire protection | "an employee, including a firefighter, paramedic, emergency medical technician, rescue worker, ambulance personnel, or hazardous materials worker", who is trained in fire suppression, has the legal authority and responsibility to engage in fire suppression, and is employed by a fire department of a municipality, county, fire district, or State; and is engaged in the prevention, control, and extinguishment of fires or response to emergency situations where life, property, or the environment is at risk | 29 U.S.C. 203(y); 29 CFR 553.210(a) |
| Law enforcement | All three tests: a uniformed or plainclothed member of a body of officers empowered by State statute or local ordinance to enforce laws, prevent and detect crimes, and protect life and property; has the power to arrest; and has undergone, is undergoing or will undergo law enforcement training. Sheriffs, under sheriffs and deputy sheriffs "who are regularly employed and paid as such" are typical examples. Rank and trainee or probationary status do not matter | 29 CFR 553.211(a)–(c) |
| Correctional security | "security personnel in correctional institutions", including county jails: employees "who have responsibility for controlling and maintaining custody of inmates and of safeguarding them from other inmates or for supervising such functions", regardless of rank or status. They count as law enforcement for 7(k) | 29 CFR 553.211(f) |
| Rescue and ambulance staff of a law enforcement agency | Included only "if such personnel form an integral part of the public agency's law enforcement activities" | 29 CFR 553.211(b) |

**Nonexempt-work limit (law enforcement only).** A law enforcement employee may do some nonexempt
work that is not incidental to law enforcement, but if it exceeds 20 percent of total hours
worked in the workweek or work period, the employee is not engaged in law enforcement activities
for that period (29 CFR 553.212(a)). Fire protection has no such limit: "There is no limit on the
amount of nonexempt work that an employee employed in fire protection activities may perform" (DOL
Fact Sheet #8), so long as the employee meets the 203(y) definition. 553.212 was amended in 2011
and now applies the 20 percent limit only to law enforcement.

**Who does not qualify:**
- Civilian support staff of law enforcement agencies and correctional institutions, "such as
  those performed by dispatcher, radio operators, apparatus and equipment maintenance and repair
  workers, janitors, clerks and stenographers" (29 CFR 553.211(g))
- In jails and other correctional institutions: employees in building repair and maintenance,
  culinary services, teaching, or psychological, medical and paramedical services, "even though
  such employees may, when assigned to correctional institutions, come into regular contact with
  the inmates" (29 CFR 553.211(g))
- Civilian fire department staff "such as those performed by dispatchers, alarm operators,
  apparatus and equipment repair and maintenance workers, camp cooks, clerks, stenographers"
  (29 CFR 553.210(b))
- Employees who normally would not meet the law enforcement tests, such as building inspectors,
  health inspectors, animal control personnel, civilian parking checkers and building guards whose
  primary duty is protecting a building (29 CFR 553.211(e))
- EMS staff outside a fire department: the 203(y) definition requires fire-suppression training
  and authority and employment by a fire department, so paramedics and EMTs of a separate county
  ambulance service do not meet it as written. Have counsel review before putting them on 7(k)

> ⚠️ **The dispatcher trap.** Civilian dispatchers and 911 telecommunicators are named as excluded
  support staff in both 553.210(b) and 553.211(g), even when they work in the sheriff's office or
  the fire department, work the same rotation as deputies or firefighters, or sit in the same pay
  group. Put on a 7(k) work period, they are paid overtime too late: they are owed overtime after
  40 hours in each workweek. A sworn deputy who meets all three law enforcement tests stays in law
  enforcement activities when assigned to support work such as dispatch, for training or because
  of illness or injury (29 CFR 553.211(b)); a civilian in the same seat does not.

Elected officials: some sheriffs are not covered by the FLSA at all if they are elected and not
subject to civil service laws (29 CFR 553.211(d)). Ask counsel before treating any position as
outside the FLSA.

**In Workday:** record the 7(k) basis (fire protection, law enforcement, correctional security, or
none) on each job profile, assign the 7(k) time calculation rules only to job profiles with a
basis, and review the basis whenever duties change. Classifying a county's positions is a legal
judgment: review each 7(k) job profile with the county counselor, and the U.S. Department of
Labor Wage and Hour Division can answer general questions. See references/time-tracking-payroll.md
for the 13(b)(20) small-agency exemption.

### Overtime Thresholds by Work Period

Overtime is owed for hours worked **over** these maximums (29 CFR 553.230(c), which lists every length from 7 to 28 days):

| Work Period | Law Enforcement OT Threshold | Fire OT Threshold |
|---|---|---|
| 7 days | 43 hours | 53 hours |
| 14 days | 86 hours | 106 hours |
| 21 days | 128 hours | 159 hours |
| 28 days | 171 hours | 212 hours |

The law enforcement column includes security personnel in correctional institutions (29 CFR 553.230(b)).

### Adopting § 7(k)

Requirements:
- Established work period — must be a fixed, regularly recurring 7–28 day period; document it in a written policy or MOU (best practice and key evidence, not an express regulatory requirement). The regulation's term is an "established and regularly recurring period of work" (29 CFR 553.224(a))
- Consistent application — cannot switch work periods to avoid overtime: the start and end may be changed only if the change is intended to be permanent and is not designed to evade overtime (29 CFR 553.224(a))
- Documentation — payroll records must note each employee's work period, its length, and its starting time (29 CFR 553.51)

### Configuring in Workday

1. Navigate: Time & Attendance > Time Calculation Rules > FLSA Work Period
2. Set work period length (14 or 28 days most common)
3. Set OT threshold matching the work period and employee type
4. Apply to the correct pay group (Law Enforcement, Fire — separately)
5. Test against a sample pay period before going live

> ⚠️ CRITICAL: Misconfiguring FLSA § 7(k) means employees are either underpaid (litigation
  risk) or overpaid (budget impact). Have Payroll and legal review the configuration before
  activating.

### 7(k) Configuration Test Script

Step 5 above ("Test against a sample pay period") in more detail. Run it in a non-production
(sandbox) tenant before go-live, and again after any change to a work period, a threshold, a
work schedule or an MOU overtime rule. Payroll runs it; the county counselor reviews the
7(k) basis and the results before the configuration is activated. This is educational, not
legal advice.

**What the county decides, not this skill:** whether it adopts 7(k) at all, the work period
length and its start day and time, the MOU overtime terms (often richer than the FLSA), and the
call-back, holdover, Kelly day and leave rules
`[CHECK LOCALLY: the adopted work period, its start day and time, and the MOU overtime, call-back, holdover and Kelly day terms — the written policy or MOU, payroll and the county counselor]`.

**The formula.** For each test worker:

> expected FLSA overtime hours = hours worked in the work period − the threshold for that
> work period length and group, or zero if the result is below zero

Take the threshold from "Overtime Thresholds by Work Period" above (law enforcement, including
correctional security, or fire), never from memory. For a length that is not in that table,
read the figure from 29 CFR 553.230(c). The expected results below are the FLSA floor only;
MOU overtime is layered on afterwards (step 6).

**Steps**

1. **Write down the inputs.** The adopted work period length and its start day and time, the
   group (law enforcement or fire) of each job profile with a 7(k) basis, and the threshold
   from the table above. Use the county's adopted period in every test; the other lengths in
   the sample table only show how results change.
2. **Set up test workers in the sandbox,** one per pattern, on the 7(k) time calculation rules
   and the Workday work schedule for that pattern. Add one civilian dispatcher on the same
   rotation, on the 40-hour workweek (see "The dispatcher trap" above).
3. **Enter the sample timecards** below. Each pattern has a base case (scheduled hours only)
   and a variant (a holdover or an extra shift).
4. **Compare** Workday's calculated FLSA overtime with the expected column. Any difference
   stops go-live until payroll finds the cause.
5. **Run the edge cases** listed after the table.
6. **Layer the MOU on top.** Re-run the same timecards with the MOU overtime rules switched
   on, and write the expected result from the MOU text
   `[CHECK LOCALLY: the MOU overtime trigger (after the scheduled shift, after a daily total, or only after the work period threshold) and its rate]`.
   Workday must never pay less than the FLSA column. Example of the layering, not a rule: if
   the MOU pays overtime for every hour past the scheduled shift, test T2's 4-hour holdover is
   all MOU overtime even though only 1 hour of it is FLSA overtime. How MOU overtime premiums
   are credited against FLSA overtime is a payroll and county counselor question
   `[CHECK LOCALLY: crediting of MOU overtime premiums against FLSA overtime — payroll and the county counselor]`.
7. **Sign off and keep the evidence.** Save the test timecards, the expected and actual
   results, and the payroll and county counselor sign-off with the configuration change
   record.

Running the other work period lengths is for comparison only. The county cannot switch work
periods to avoid overtime: the start and end may be changed only if the change is intended to
be permanent and is not designed to evade overtime (29 CFR 553.224(a)).

**Sample timecards.** Hours are illustrative shift totals, every hour is treated as hours
worked, Pitman 2-2-3 here is the 14-day cycle 2 on, 2 off, 3 on, 2 off, 2 on, 3 off, and each period is assumed to start on the first day of the pattern unless the row
says otherwise. Thresholds are the ones in the table above; the last column is the formula.

| Test | Pattern and group | Work period tested | Hours worked in the period | Threshold | Expected FLSA overtime hours |
|---|---|---|---|---|---|
| T1 | 5/8, law enforcement | 7-day | 5 shifts × 8 = 40 | 43 | 0 |
| T2 | 5/8 plus one 4-hour holdover | 7-day | 40 + 4 = 44 | 43 | 44 − 43 = 1 |
| T3 | 5/8 for four weeks, with the T2 holdover | 28-day | 160 + 4 = 164 | 171 | 0 |
| T4 | 4/10, law enforcement | 14-day | 8 shifts × 10 = 80 | 86 | 0 |
| T5 | 4/10 plus one extra 10-hour shift | 14-day | 80 + 10 = 90 | 86 | 90 − 86 = 4 |
| T6 | 3/12, law enforcement | 7-day | 3 shifts × 12 = 36 | 43 | 0 |
| T7 | 3/12 plus a fourth 12-hour shift | 7-day | 36 + 12 = 48 | 43 | 48 − 43 = 5 |
| T8 | Pitman 2-2-3 on 12-hour shifts, law enforcement | 14-day | 7 shifts × 12 = 84 | 86 | 0 |
| T9 | Pitman, same cycle, week one starting on the cycle's third day | 7-day, two periods | 3 shifts = 36, then 4 shifts = 48 | 43 each | 0, then 48 − 43 = 5 |
| T10 | Pitman, law enforcement | 28-day | 14 shifts × 12 = 168 | 171 | 0 |
| T11 | Pitman plus one 4-hour holdover | 28-day | 168 + 4 = 172 | 171 | 172 − 171 = 1 |
| T12 | Civilian dispatcher on the Pitman rotation (not 7(k)) | 40-hour workweek | 5 shifts × 12 = 60 in the heavy week | 40 | 60 − 40 = 20 |
| T13 | 24/48, fire, period holding 9 shifts, no Kelly day | 28-day | 9 shifts × 24 = 216 | 212 | 216 − 212 = 4 |
| T14 | 24/48, fire, 9 shifts with one Kelly day off | 28-day | 8 shifts × 24 = 192 | 212 | 0 |
| T15 | 24/48, fire, period holding 10 shifts with one Kelly day off | 28-day | 9 shifts × 24 = 216 | 212 | 216 − 212 = 4 |
| T16 | 24/48, fire, period holding 5 shifts with one Kelly day off | 14-day | 4 shifts × 24 = 96 | 106 | 0 |
| T17 | 24/48, fire, week holding 3 shifts | 7-day | 3 shifts × 24 = 72 | 53 | 72 − 53 = 19 |

What the table shows:
- **The work period changes the answer.** The same 4-hour holdover is 1 hour of FLSA
  overtime in a 7-day period (T2) and none in a 28-day period (T3). Under Pitman, a 7-day
  period produces overtime every other week (T9), a 14-day or 28-day period does not (T8,
  T10). Where the 7-day period starts matters too: starting on the cycle's first day splits
  the Pitman weeks into 5 shifts (60 hours, 60 − 43 = 17) and 2 shifts (24 hours, 0). Test
  with the county's actual start day.
- **Kelly days do not guarantee zero overtime.** A 24/48 rotation puts 9 or 10 shifts in a
  28-day period depending on where the period falls; one Kelly day brings a 9-shift period
  under 212 (T14) but leaves a 10-shift period over it (T15). See "Kelly Days" below.
- **Civilians on the same rotation are not 7(k).** T12 must calculate on the 40-hour workweek.

**Edge cases to test** (each is a county or MOU rule unless a source is given):
- **Paid leave, holidays and Kelly days.** Enter one scheduled shift as paid leave and one as a
  holiday. Confirm Workday counts each toward the FLSA threshold and toward MOU overtime
  exactly as payroll and the county counselor decided
  `[CHECK LOCALLY: whether paid leave, holidays and Kelly days count toward the FLSA threshold and toward MOU overtime — payroll, the MOU and the county counselor]`.
- **Comp time.** If the county gives comp time instead of cash under an agreement made in
  advance, confirm overtime hours accrue comp time at the rate in references/time-tracking-payroll.md,
  "Compensatory Time", that accrual stops at the 480-hour cap for public safety employees, and
  that RPT-06 picks up the balance.
- **Sleep and meal time on 24-hour shifts.** The sample rows count all 24 hours. If the county
  excludes sleep or meal time, the hours worked and the expected results change
  `[CHECK LOCALLY: whether the county excludes sleep or meal time from 24-hour shifts, and the agreement it relies on — the county counselor]`.
- **Training.** Required training time is generally hours worked for non-exempt employees
  (references/learning-development.md). Enter a training shift on a scheduled day off and
  confirm it counts toward the work period.
- **Call-back and holdover.** Enter one of each (see "Call-Back and Holdover Entry" below) and
  confirm the hours actually worked land in the right work period.
- **A shift that crosses the work period start time.** Confirm Workday splits the hours at the
  start time, as payroll configured `[CHECK LOCALLY: how the tenant splits a shift that crosses the work period boundary]`.
- **Pay period and work period out of step.** With a 28-day work period and a shorter pay
  period, confirm in which pay period the FLSA overtime is paid
  `[CHECK LOCALLY: the pay period in which 7(k) overtime is paid — payroll]`.

### Call-Back and Holdover Entry

A **call-back** is work after the employee has left at the end of a shift and is called back
in. A **holdover** is work past the end of the scheduled shift (a late call, relief that does
not arrive, reports, a court appearance that runs over). Both are entered as time actually
worked.

1. **Enter the actual start and end times** on the date worked, with the tenant's time type
   for a call-back or a holdover
   `[CHECK LOCALLY: the tenant's time entry codes or time types for call-back, holdover and any MOU minimum — HRIS administrator and payroll]`.
   Do not round beyond the county's rounding rule, and do not move the time into another
   period.
2. **Hours actually worked count toward the work period.** Time actually spent on a callout is
   entered as hours worked (references/time-tracking-payroll.md, "Hours Worked — Common County
   Problem Areas"), so it counts toward the 7(k) threshold for the period it falls in. Travel
   on a callout follows the county rule set with counsel in that same row.
3. **Pay any MOU minimum separately.** If the MOU guarantees a minimum payment for a call-back
   `[CHECK LOCALLY: the MOU call-back minimum and how it is paid]`, enter it (or let the time
   calculation add it) as its own time type or pay component, so the hours actually worked stay
   visible. How the guaranteed but unworked part is treated in the FLSA hours count and the
   regular rate is a payroll and county counselor question
   `[CHECK LOCALLY: FLSA treatment of the unworked part of a call-back minimum — payroll and the county counselor]`.
4. **Holdover overtime may start earlier under the MOU.** Many MOUs pay overtime for time past
   the scheduled shift whether or not the FLSA threshold is reached
   `[CHECK LOCALLY: the MOU holdover rule]`; see step 6 of the test script.
5. **The supervisor approves** the entry in the timesheet approval step
   (references/time-tracking-payroll.md, "Timesheet Approval in Workday"); corrections go
   through a timesheet correction, never off the clock.
6. **On-call or standby time** is a different question: see the on-call row in
   references/time-tracking-payroll.md. The labor relations MOU checklist includes
   "Standby/callback pay minimums match MOU" (references/labor-relations.md).

Example: a deputy is called back and works 45 minutes overnight. Enter the actual start and
end times with the call-back time type; the 0.75 hours worked count toward the deputy's 7(k)
work period. Any MOU minimum is added as its own line, in the amount the MOU sets.

---

## POST Certification Management (Missouri)

A Peace Officer Standards and Training (POST) peace officer license is required for nearly all
commissioned peace officers in Missouri, with narrow statutory exceptions (RSMo 590.020.3).
Missouri uses a **license**: "No person shall hold a commission as a peace officer without a valid
peace officer license" (RSMo 590.020.1). Other states use certification systems.

### Missouri POST Requirements

- Initial licensure: complete POST-approved basic training (at least 600 hours for the standard class) and pass the state licensing exam; meet the director's age, citizenship and high school/GED requirements. The POST commission sets the basic-training minimum at no lower than 600 hours, with exceptions such as reserve-officer licenses (RSMo 590.040.1); basic training must include at least 30 hours on domestic and family violence (590.040.3) and, for officers first licensed on or after August 28, 2027, 6 hours of racial profiling, implicit bias and de-escalation training (590.040.4). The director sets the age, citizenship and education requirements and may require a qualifying score on a certification exam (RSMo 590.030.2)
- Continuing education: a condition of licensure, under rules set by the POST commission (RSMo 590.030.5(1), 590.050.1). Section 590.050.1 does not itself set the annual hour total. For the most recent period POST has published (January 1 to December 31, 2026), Missouri POST requires 24 hours of Continuing Law Enforcement Education (CLEE) for officers licensed before January 1, 2026, including at least 8 hours from an approved provider, 2 hours each in legal studies, technical studies, interpersonal perspectives and firearms skill development, and 1 hour each of racial profiling, implicit bias and de-escalation within the 24; officers first licensed in 2026 start CLEE in 2027, and officers who have not shown 2026 compliance by March 15, 2027 may, at the discretion of the Director of Public Safety, have their license made inactive (Missouri POST, CLEE training page). Before applying these figures to 2027 or later, check the POST CLEE page for the current period. Statute adds 3 hours of racial-profiling training each three-year reporting period for officers who make traffic stops, and, from January 1, 2027 through December 31, 2031, 2 hours of sex and human trafficking training each one-year period (RSMo 590.050.1); the trafficking hours are new with the 2027 period, so confirm how POST counts them
- Fingerprinting and Rap Back enrollment at each commissioning agency (RSMo 590.030.5(3), .7)
- A license automatically expires after five consecutive years without a peace officer commission (RSMo 590.030.6)
- Specialized certifications: taser, firearms instructor, K-9, accident reconstruction, etc.
- Discipline: criminal offenses (felony or misdemeanor; no conviction required), moral turpitude/dishonesty,
  misrepresentation, gross misconduct and similar conduct are grounds for POST discipline (RSMo 590.080). The
  statutory list spells these out, including reckless disregard for public safety, misrepresenting a material fact to obtain or
  retain a commission or license, a positive controlled-substance test without a valid prescription, and gross
  misconduct indicating inability to function as a peace officer (RSMo 590.080.2)
- Reporting: the agency's chief executive officer (e.g., sheriff), typically with HR support, must notify
  Missouri POST within 30 days of any commissioning and any separation (stating circumstances), and must
  report suspected 590.080 misconduct (RSMo 590.070). The misconduct report is due whenever the chief has
  reasonable grounds to believe a commissioned officer is subject to discipline (RSMo 590.070.3); HR supports the chief with records. For a departure during an investigation, see "Missouri: POST Notice When an Officer Leaves" below

### Missouri: POST Notice When an Officer Leaves, Including During an Investigation

Missouri only. Every departure of a licensed peace officer is reported to the Missouri POST
director, whether it is a resignation, retirement, termination or any other loss of commission.
A resignation does not end the duty. The notice must specify whether any listed condition applies,
which can include an investigation for violating law or for gross violations of agency regulations
(Missouri, RSMo 590.070.2(4)); the sheriff and county counselor decide which conditions apply.

- **Who files:** the chief executive officer of the law enforcement agency (for a sheriff's office,
  the sheriff). HR supplies dates and records; HR does not decide what the notice says.
- **When:** "within thirty days after any licensed peace officer departs from employment or
  otherwise ceases to be commissioned", on the director's form (Missouri, RSMo 590.070.2). The
  statute sets no separate or shorter deadline for a departure during an investigation; count the
  30 days from the departure.
- **What it says:** the notice "shall state the circumstances surrounding the departure from
  employment or loss of commission" and specify any that apply: the officer failed to meet the
  minimum qualifications for commission; violated municipal, state or federal law; violated the
  agency's regulations; or "was under investigation for violating municipal, state or federal law,
  or for gross violations of the law enforcement agency regulations" (RSMo 590.070.2(1)–(4))
- **Misconduct report:** separately, whenever the chief executive officer has reasonable grounds
  to believe a commissioned officer is subject to discipline under RSMo 590.080, the chief
  executive officer "shall report such knowledge to the director" (RSMo 590.070.3). The statute
  gives this report no day count; do not invent one
- **Immunity:** the chief executive officer "has absolute immunity from suit for compliance with
  this section, unless the chief executive officer presented false information to the director
  with the intention of causing reputational harm to the peace officer" (RSMo 590.070.4). A
  person who submits information to the director in good faith and without negligence is immune
  from criminal and civil liability for it (RSMo 590.180.4)
- **Confidentiality:** records compiled in a RSMo 590.502 administrative investigation are
  confidential and not subject to disclosure under chapter 610, except by lawful subpoena or court
  order, by release the officer approves, "or as provided in section 590.070" (RSMo 590.502.2(14)), so the notice to
  POST is a permitted use. At POST, an officer's name, licensure status and agency are open; the
  director's other records on the officer are confidential, with listed exceptions (RSMo 590.180.2).
  See references/open-records-requests.md for Missouri Sunshine Law requests

HR's part, with the sheriff and the county counselor:
1. Calendar the 30-day POST deadline from the last day of employment or loss of commission
2. Preserve the personnel file, the investigation file and related emails and Workday records;
   ask the county counselor whether a litigation hold applies. Do not purge or "clean up" the file
   because the officer left
3. Process the separation in Workday with a neutral reason code; keep the POST notice and the
   investigation file in a restricted document category, not the general personnel file
4. Whether to finish the investigation after a resignation, and how the notice describes the
   circumstances, are decisions for the sheriff with the county counselor. If possible criminal
   conduct is involved, the prosecuting attorney decides any criminal matter
5. Describe the departure only in the words the sheriff and counsel approve, in the notice and in
   any reference or records response. Do not characterize the officer or the allegations

### Tracking in Workday

Navigate: Worker Profile > Skills & Experience > Certifications

For each officer, track:
- POST basic certification number and date (Missouri POST, or your state's equivalent)
- Academy completion date
- Firearms qualification dates (typically annual)
- Continuing education hours completed / remaining in cycle
- Specialized certifications with expiration dates

Report spec: `RPT-12` (Certification expirations) in references/report-catalog.md, run with
the job profile group prompt set to sworn law enforcement profiles. Its spec sends the sworn
view monthly to HR and the agency's chief executive (sheriff or chief). Process:
- Record each certification, its expiration date and continuing education hours as they are earned
- Each month, contact the officer and supervisor privately about any license or hours due
  within the window, and schedule the training
- If a license has lapsed, tell HR leadership and the county counselor the same day (see the
  warning below); labor relations joins for represented officers. Leadership decides the next step

> ⚠️ A lapsed Missouri POST license means the officer (unless a statutory exception applies) cannot legally function as a peace officer.
> Without a valid license, a person may not hold a commission as a peace officer (RSMo 590.020.1).
> An officer working without valid certification creates enormous liability. Track this obsessively.

---

## Firefighter Certification Management

### National/State Certifications

| Certification | Issuing Body | Renewal |
|---|---|---|
| Firefighter I / II | Missouri Division of Fire Safety runs a voluntary training and certification program "based upon nationally recognized standards" (RSMo 320.202.1(5)); its certification programs are accredited by IFSAC (since 1996) and the Pro Board (since 2011) (Division of Fire Safety, Training and Certification page) | Recertification fee set by rule (RSMo 320.202.1(5)) |
| EMT / Paramedic | State EMS office | MO license: 5-year term (RSMo 190.142); NREMT certification: 2-year recertification cycle. In Missouri (DHSS), relicensure effective after March 31, 2027 requires a one-time four-hour sex and human trafficking course (RSMo 190.142.2(5), expires December 31, 2032) |
| Hazmat Operations / Technician | Missouri Division of Fire Safety (voluntary certification; its Training and Certification Unit covers hazardous-materials responders) | Renewal training required |
| NFPA 1580 Physical (formerly NFPA 1582) [VERIFY: NFPA 1580 consolidation and edition — NFPA] | Physician | Annual [VERIFY: NFPA frequency] |
| Incident Command (ICS 100/200/300/400) | FEMA/NIMS | [VERIFY: expiration policy — FEMA] |
| Driver/Operator | State or department | Annual driver evaluation |

### Annual Physical Requirements

Many fire departments require annual physicals per NFPA medical standards [VERIFY: NFPA 1580 as successor to NFPA 1582 and its year — NFPA]. HR should:
- Track due dates in Workday certifications
- Coordinate with department for scheduling
- Flag any officer who fails the physical — triggers accommodation / light duty / disability retirement review

---

## Law Enforcement Staffing Models in Workday

### Position Types

| Type | Description | Configuration |
|---|---|---|
| Sworn Officer (full-time) | Budgeted, classified position | Full position in position management |
| Reserve / Part-Time Officer | Variable hours; may hold a POST license (reserve classes allowed — Missouri RSMo 590.020.2, 590.040.1(2)) | Part-time position; track certification separately |
| Detention Officer | Often non-sworn but specialized | Separate job profile; check if POST required. For 7(k), custody of inmates can qualify as correctional security (29 CFR 553.211(f)); see Who Qualifies for 7(k) |
| Civilian Support | Dispatch, records, evidence | Standard HCM position; not 7(k), 40-hour workweek (29 CFR 553.211(g)) |
| School Resource Officer (SRO) | Full-time assignment to school district | Track interagency agreement; may be funded by school |

### Patrol Schedule Configurations

Law enforcement runs complex rotating schedules. Common patterns:

| Schedule | Description | FLSA Period |
|---|---|---|
| 5/8 (traditional) | 5 days × 8 hours | 7-day; OT at 43 hrs |
| 4/10 | 4 days × 10 hours | 7-day; OT at 43 hrs |
| 3/12 (compressed) | 3 days × 12 hours | 14-day; OT at 86 hrs |
| Pitman (rotating) | 2–3 day cycles rotating | 14-day; configure carefully |
| Southern rotation | 4 on / 2 off / 4 on / 2 off | 28-day; OT at 171 hrs |

Configure each schedule as a separate Workday work schedule and assign to the correct
officers during shift bidding season (see "Shift Bid Season Runbook" below).

---

## Fire Department Scheduling

Fire departments typically use 24-hour shift schedules:

| Pattern | Description | Common Usage |
|---|---|---|
| 24/48 | 24 hours on, 48 hours off | Most common; Kelly day variations |
| 24/72 | 24 hours on, 72 hours off (4-platoon) | Larger departments |
| 48/96 | 2 days on, 4 days off | Less common |
| 10/14 | 10-hr day / 14-hr night shifts | Smaller departments |

### Kelly Days

Many fire MOUs include "Kelly days" — scheduled days off that reduce the average work week
below the 212-hour/28-day FLSA threshold (29 CFR 553.230). Configure Kelly days as:
- Scheduled days off in the work schedule, or
- Automatically-generated comp time offsets

> Get payroll and legal to verify Kelly day configuration before going live — errors here
  affect every firefighter's pay every cycle. Use tests T13 to T17 in "7(k) Configuration Test
  Script" above.

---

## Shift Bid Season Runbook

Shift bidding assigns officers, deputies, detention staff or firefighters to the published
schedules, usually in seniority order. The bid rules are the MOU's and the department's, not
this skill's: bid frequency, who may bid, how seniority is counted, how ties are broken, and the
posting and bid windows
`[CHECK LOCALLY: the MOU bid article — bid frequency, eligibility, seniority definition, tie-break order, posting and bid windows]`.
The Workday steps reuse "Patrol Schedule Configurations" above and "Kelly Days" for fire.

| Step | What happens | Owner |
|---|---|---|
| 1. Set the calendar | Pick the bid date (the date new schedules take effect) and work back to the posting and bid windows the MOU sets. Ask payroll to place the bid date on the first day of a 7(k) work period, so no work period mixes two schedules | HR with the department and payroll |
| 2. Publish the schedules | Post the schedule slots: pattern (5/8, 4/10, 3/12, Pitman, 24/48 with Kelly days), unit, shift times, days off and the number of slots by rank. Each pattern must already exist as a Workday work schedule and pass the 7(k) Configuration Test Script above | Department, with HR |
| 3. Run the seniority report | Report spec: `RPT-15` (Seniority and shift bid list) in references/report-catalog.md. Post the list for review before bidding opens; correct errors only from a documented source (hire or rank date in the record), and rerun | HR, with labor relations |
| 4. Collect bids | Take bids in the order and method the MOU sets, and record each bid with its date and time. An employee on leave (FMLA, military, workers' compensation) gets the same chance to bid that the MOU gives anyone who is away; ask HR before treating leave as a reason to skip a bidder `[CHECK LOCALLY: how the MOU handles bids by employees on leave — proxy, later bid, or held slot]` | Department scheduling lead |
| 5. Resolve ties | Apply the MOU tie-break order and write down which rule decided each tie | HR, with labor relations |
| 6. Handle accommodation and religious requests | An approved accommodation (ADA, PWFA or religious) can limit which schedule an employee works. Run it through the interactive process in references/employee-relations.md; religious accommodation often means schedule swaps. Religious requests are not medical: take the practice and the change needed in the employee's words. Keep medical and accommodation details out of the bid list; the assignment record says only that HR assigned the slot. How an accommodation interacts with seniority under the MOU goes to labor relations and the county counselor | HR (accommodation staff), county counselor |
| 7. Approve | The department head (sheriff, chief) approves the final assignment list after labor relations checks it against the MOU and minimum staffing by rank | Department head |
| 8. Assign Workday work schedules | Configure each schedule as a separate Workday work schedule and assign it to each employee effective on the bid date, using the tenant's assignment process `[CHECK LOCALLY: the business process or task the tenant uses to assign a work schedule, and whether it can be loaded in bulk — HRIS administrator]`. Confirm each employee keeps the right 7(k) time calculation rules and pay group (references/time-tracking-payroll.md), and that shift differentials follow the new shift `[CHECK LOCALLY: MOU shift differential rules]` | HRIS, with payroll |
| 9. Communicate | Tell each employee the assigned schedule and the effective date privately or by the posting the MOU requires, and remind supervisors of time entry for call-back and holdover (above) | Department, HR |
| 10. Audit the first pay period | After the first pay period (and the first full work period) on the new schedules, compare scheduled with worked hours, check overtime against the expected results in the 7(k) test script, check shift differentials, and list anyone without a schedule. Fix errors through payroll corrections | Payroll, HR |

Keep the posted schedules, the seniority list as run, the bids, the tie-break notes and the
approvals with the bid season's records; they are the evidence if an assignment is grieved
(references/labor-relations.md). Keep them for the county's retention period
`[CHECK LOCALLY: retention period for shift bid records — county records retention schedule]`.

---

## Use-of-Force Documentation

County HR is not the primary owner of use-of-force reports, but HR must:

- Ensure use-of-force incidents that result in injury, complaint, or investigation are
  documented in the employee's Workday worker profile (as a confidential note or attachment)
- Track any administrative leave or light duty tied to an ongoing investigation
- Know that a substantiated use-of-force finding may trigger discipline workflow in Workday

### Workday Documentation

- Attach investigation outcomes (from law enforcement IA unit) to worker profile: Worker Profile > Documents > Confidential — Investigation
- Log any discipline resulting from the investigation per the standard discipline workflow
- Coordinate with the department — HR should not receive raw investigation materials directly

### Missouri Officer Investigation Rights (RSMo 590.502)

RSMo 590.502 sets conditions for administrative investigations or questioning that a "law enforcement officer" reasonably believes could lead to discipline, demotion, dismissal, transfer or a status causing economic loss. The term covers commissioned peace officers with arrest power employed by any county (but not the agency's highest-ranking officer). Among the conditions: written notice of the alleged violation and a copy of the complaint at least 24 hours before an interview; complaints supported by a written statement that identifies the complainant; questioning by up to two investigators, generally on duty; a Garrity advisement before the interview; and the right to an attorney or representative, with questioning suspended up to 24 hours if the officer asks for one (RSMo 590.502.1–.2). The agency has 90 days from receipt of a citizen complaint to finish the investigation and decide on discipline, with extensions only from the administering authority (590.502.2(11)). The officer must get written findings within 5 days of the conclusion (590.502.2(12)). After the investigation, the officer or the officer's representative gets a copy of the entire record, including audio, video and transcribed statements, within five business days of a written request; the agency may ask for a protective order to redact witnesses' personal identifying information (Missouri, RSMo 590.502.2(13)). Investigation records are confidential and not open under chapter 610 (590.502.2(14)). A court must void action taken in violation of the section (590.502.10). Read the full section with county counsel before an investigation starts; it continues with due-process hearing, indemnification and remedy provisions. Officers may give a written response to any adverse material placed in their personnel file, and the response is permanently attached to that material (Missouri, RSMo 590.502.5).

### Missouri Deputy Sheriff Dismissal Hearing (RSMo 57.275)

Missouri: a full-time deputy sheriff who is dismissed must be given written notice of the grounds for the dismissal, and may then request a hearing in writing to the sheriff within three working days of receipt of the grounds (RSMo 57.275.1). The sheriff schedules a closed hearing before a hearing board the sheriff appoints, within thirty days after the written request was received; the board sends the sheriff a written report of the facts, and the sheriff "has the final decision-making authority" (RSMo 57.275.1). An agency complies if it has published dismissal policies, gives the deputy the written grounds, allows the deputy to request and have a hearing, and gives the deputy the written results (RSMo 57.275.1(1)-(4)). Witnesses may attend to testify; the deputy's attorney, and the sheriff and the sheriff's attorney, may attend only as observers (RSMo 57.015(2)). The section creates no new substantive due process rights, and it says nothing in chapter 57 gives deputies an employment status other than at-will (RSMo 57.275.2). Here "deputy sheriff" means a full-time deputy certified under chapter 590; it excludes an officer serving in probationary status or one year after initial employment, whichever is longer, and deputies ranked lieutenant and above, chief deputies, under sheriffs and command staff (RSMo 57.015(1)). Who appoints deputies depends on the Missouri county class: in first class counties without a charter, the sheriff appoints them and sets their pay within the county commission's allocations (RSMo 57.201.1); in third and fourth class counties, the sheriff appoints them with the approval of a majority of the circuit judges, whose order fixes their number and pay (RSMo 57.250); in second class counties, the sheriff appoints them, no appointment takes effect until approved by a majority of the circuit judges, and the judges fix their salaries by agreement with the sheriff (RSMo 57.220). A charter, merit system, ordinance or agreement can add steps, so ask the county counselor who acts and which process applies before the dismissal notice goes out. Whether the deputy also has a property interest that calls for pre-termination *Loudermill* steps, and whether the 590.502 investigation rights apply, are separate questions for the county counselor.

---

### Missouri Deputy Sheriff Salary Supplementation Fund (RSMo 57.278)

Missouri: this skill has found no Missouri statute that sets a statewide minimum salary for deputy sheriffs; deputy pay is set by county class as described above (RSMo 57.201, 57.220, 57.250), and the Missouri minimum wage still sets the floor for every hourly rate. Ask the county counselor to confirm for your county. Missouri does have a state fund that helps pay deputies: RSMo 57.278 creates the Deputy Sheriff Salary Supplementation Fund in the state treasury, built from an added charge sheriffs collect for serving a summons, writ, subpoena or other court order (RSMo 57.280.4), and its money "shall be used solely to supplement the salaries, and employee benefits resulting from such salary increases, of county deputy sheriffs" (RSMo 57.278.1). The Missouri Sheriff Methamphetamine Relief Taskforce (MoSMART) administers the fund, and the Missouri Department of Public Safety (DPS Grants) takes applications through its WebGrants system for a July 1 to June 30 state fiscal year. The Missouri SFY 2027 notice of funding opportunity limits it to full-time deputies who are licensed peace officers commissioned by the agency (or deputies appointed under RSMo 57.530) and says "Supplanting is not allowable": the county can't reduce its own funding for deputy pay because state money is available. The SFY 2027 Missouri application deadline was May 13, 2026, and the funding amounts change each year, so read the current notice on the DPS DSSSF page. The notice lists a county sheriff's office as an eligible applicant; ask the sheriff and Finance whether the county takes part, keep the award terms in the pay plan notes, and send questions about conditions to the county counselor.

## Brady/Giglio: Officer Impeachment Information

This section is educational. It is not legal advice, and it does not describe any particular
officer or case.

Officers testify as witnesses, so records about them can matter in criminal cases. In *Brady v.
Maryland*, 373 U.S. 83 (1963), the Supreme Court held "that the suppression by the prosecution of
evidence favorable to an accused upon request violates due process where the evidence is material
either to guilt or to punishment, irrespective of the good faith or bad faith of the prosecution"
(373 U.S. at 87). *Giglio v. United States*, 405 U.S. 150 (1972), applied that rule to evidence
affecting a witness's credibility: when the "reliability of a given witness may well be
determinative of guilt or innocence," nondisclosure of evidence affecting credibility falls within
it (405 U.S. at 154). Information that may bear on an officer's credibility is often called
potential impeachment information.

**The prosecutor decides, not HR.** Whether something must be disclosed in a case, and how, is
the prosecuting attorney's decision (in federal cases, the U.S. Attorney's). HR and the sheriff's
office do not decide what is or is not Brady or Giglio material, and HR does not decide whether an
officer can testify.

HR's role:
- **Preserve records** under the county's retention schedule and any litigation hold. Do not
  destroy, alter or "clean up" disciplinary or investigation records because a prosecutor asked
  about them or an officer left
- **Route requests through counsel.** Send a prosecutor's request for an officer's personnel or
  disciplinary records to the county counselor and the sheriff (or department head) before anything
  is released, and get the request in writing. Release investigation records only as the law
  allows. In Missouri, RSMo 590.502 investigation records are confidential and not subject to
  disclosure under chapter 610 except by lawful subpoena or court order, by release the officer
  approves, or as provided in RSMo 590.070 (RSMo 590.502.2(14)); how this applies to a
  prosecutor's request is for the county counselor
- **Protect confidentiality.** Personnel records stay confidential outside that process (in
  Missouri, the Sunshine Law lets the county close personnel records, RSMo 610.021(13); see
  references/open-records-requests.md)
- **Handle every request the same way**, through one documented process, whoever the officer is
- **No informal lists.** Do not keep spreadsheets, notes or Workday tags about officers'
  credibility or "Brady status" unless the county counselor sets up the process. Record facts
  (discipline imposed, findings made) in the normal places, not opinions
- **Tell the officer** about a request or a release only as the county counselor advises

Missouri: whether Missouri law or the local prosecuting attorney sets a procedure for a
potential impeachment list (sometimes called a Brady or Giglio list), and what the agency must
send, is a question for the prosecuting attorney and the county counselor; this skill does not
state one. Other states: the same Supreme Court cases apply; state disclosure rules and any state
list procedures vary.

---

## Law Enforcement Background & Pre-Employment

Sworn officers require the most extensive pre-employment screening of any county role:

| Check | Requirement | Notes |
|---|---|---|
| Criminal history | Any criminal offense (felony or misdemeanor) or prior license revocation/surrender is cause for denial; director may deny or grant on probation; applicant may appeal to the AHC within 30 days (RSMo 590.100). An offense counts whether or not it was charged (RSMo 590.080.2(2)); the revocation/surrender ground took effect August 28, 2026 (RSMo 590.100.2), so ask lateral applicants about license history in every state | Missouri POST standards + county policy; officers are fingerprinted for Rap Back at commissioning (RSMo 590.030.5(3)) |
| Psychological evaluation | Missouri: no section of RSMo chapter 590 requires a pre-hire psychological evaluation for a peace officer license, and Missouri POST's licensing eligibility list (age 21, U.S. citizen, high school diploma or equivalent, basic training graduate, passed the license exam, no disqualifying criminal history) does not include one. Unless the POST rules require one, whether to require it is a department policy decision. Separately, every peace officer and first responder must have a mental health check-in with a Critical Incident Stress Management program service provider once every three to five years, or take part in a qualifying department behavioral or mental health program (RSMo 590.192.2). For this rule, "first responder" has the Missouri RSMo 190.1010 meaning: a 911 dispatcher, paramedic, emergency medical technician, or volunteer or full-time paid firefighter (RSMo 590.192.1), so it reaches civilian dispatchers, not only peace officers. [VERIFY: whether the Missouri POST rules in 11 CSR 75 require a psychological evaluation; the rule text was not read] | Licensed psychologist; confidential |
| Polygraph | Optional; many departments use; a department policy decision | Federal: the federal Employee Polygraph Protection Act does not apply to state or local government employers (29 U.S.C. 2006(a)), so it does not stop a county agency from using a polygraph to screen applicants. Missouri: a full-text search of RSMo for "polygraph" (revisor.mo.gov, 2026-12-18) found no statute on an employer's use of polygraphs on applicants or employees and none licensing polygraph examiners, and no section of RSMo chapter 590 mentions polygraphs; the one section limiting law enforcement use bars requiring certain crime victims to take one (Missouri, RSMo 595.223), which is about victims, not applicants. Other states may regulate employer polygraphs or examiners. Whether results may be used in court or in an appeal, how much weight to give them in a hiring decision, and any state or local rule beyond the sources read are questions for the county counselor. Records: keep results out of the personnel file (references/records-management.md, "What Goes in the Personnel File"), in a restricted folder like psychological and medical results, and destroy them on the county's records retention schedule `[CHECK LOCALLY: retention period for applicant polygraph records — county records retention schedule]`; whether they are closed records is the county counselor's call |
| Physical fitness test | Department standard at hire | POPAT or department-specific |
| Medical examination | Department standard | NFPA 1580 (formerly NFPA 1582) [VERIFY: NFPA] or department physical standards |
| Background investigation | Department standard; set the employment/residential history lookback period in county or department policy. Missouri: RSMo chapter 590 sets no lookback period; it requires a fingerprint-based state and FBI criminal history check and Rap Back enrollment each time an officer is commissioned with a different law enforcement agency (RSMo 590.030.5(3)) | Investigator interviews; weeks-long process |
| Drug testing | Department policy; random ongoing | Federal DOT testing (49 CFR Part 382) applies to drivers required to hold a CDL, not to drivers a State waives or exempts from CDL rules, such as certain firefighters and emergency-vehicle operators (49 CFR 382.103) |
| Credit check | Optional; some departments | FCRA compliance required: written stand-alone disclosure and written authorization before obtaining the report (15 U.S.C. 1681b(b)(2)) |

### Workday Process

- Track each pre-employment step in the candidate record
- Do not initiate a hire action until all clearances are received
- Store psychological, medical and polygraph results in a restricted document folder (not general personnel file)
- Background investigation results: attach summary only; retain full report per county records retention policy
- If a report from a consumer reporting agency (including a credit check) may lead the agency not to hire, follow references/recruiting.md, "Background Check Adverse-Action Workflow (FCRA)". A background investigation the department runs itself may fall outside the FCRA `[CHECK LOCALLY: ask the county counselor which notice steps apply]`, and a Missouri POST licensing decision is a separate process (see the criminal history row above)

### CDL Drivers After a DOT Drug or Alcohol Violation (federal)

These steps apply to any county driver covered by 49 CFR Part 382, including road and bridge crews, not only public safety. The Designated Employer Representative (DER) and the testing provider run them; confirm each step with them.
- **Off safety-sensitive duty:** no employer may let a driver perform safety-sensitive functions, including driving a commercial motor vehicle, once the employer has determined the driver violated the rule (49 CFR 382.501(b))
- **SAP list:** give the employee a list of substance abuse professionals (SAPs) readily available to the employee and acceptable to the employer, with names, addresses and telephone numbers, and charge no fee for it (49 CFR 40.287)
- **Return to duty:** the driver may not perform safety-sensitive functions again until the return-to-duty requirements of 49 CFR Part 40, subpart O are met (49 CFR 382.503(a)). The employer does not have to provide a SAP evaluation or treatment, but if it offers a return to safety-sensitive duty, the employee must first be evaluated by a SAP and successfully comply with the SAP's recommendations; who pays is for the employer and employee, or the labor agreement, to decide (49 CFR 40.289). Whether to offer a return at all is a county policy, MOU and discipline decision for HR leadership and the county counselor
- **Clearinghouse:** the medical review officer (MRO) reports a verified positive drug test to the FMCSA Drug and Alcohol Clearinghouse within 2 business days (49 CFR 382.705(a)(1)). The employer reports, among other things, an alcohol confirmation result of 0.04 or greater, a refusal to test that the employer determines, a negative return-to-duty test and completion of follow-up testing, by the close of the third business day after it obtains the information (49 CFR 382.705(b)(1))
- **Employee copies (federal):** a driver is entitled, upon written request, to copies of any records about his or her alcohol or controlled substances use, including test records, and the employer must provide them promptly (49 CFR 382.405(b)). Otherwise the employer may not release a driver's testing records except as required by law or as 382.405 expressly allows (49 CFR 382.405(a)), and a blanket release is not valid consent (49 CFR 40.321(b)). Keep the records in a secure location with controlled access (49 CFR 382.401(a)). Route any other release request to the DER and the county counselor
- **Retention (federal):** verified positive drug results, alcohol results of 0.02 or greater and refusals: at least 5 years; collection-process records: at least 2 years; negative and canceled drug results and alcohol results below 0.02: at least 1 year (49 CFR 382.401(b)). A litigation hold or a longer county retention schedule still applies

---

## Law Enforcement Mental Health & Wellness

County HR has a growing role in supporting officer mental health:

### Critical Incident Stress Management (CISM)

Following a traumatic incident (officer-involved shooting, line-of-duty death, mass casualty):
- HR coordinates with CISM team or EAP for debriefing
- Officers should not be required to return to duty before clearance
- Document administrative leave or modified duty in Workday (neutral leave type — not disciplinary)
- After a line-of-duty death, follow the owner-per-step checklist in references/death-in-service.md (family liaison, benefits referrals, Missouri line-of-duty compensation and the POST question)

### Peer Support Programs

- Many MOUs now recognize peer support programs
- Track peer support coordinator role in Workday (if assigned as a secondary role or duty)
- Peer support contacts are confidential — HR does not receive the content of peer support conversations

### EAP Referrals

- HR can refer officers to EAP; EAP sessions are confidential
- HR tracks only whether the referral was made and whether mandatory EAP (post-incident or fitness-for-duty) was completed
- Do not document EAP utilization content in Workday

---

## Disability Retirement — Public Safety

Law enforcement officers and firefighters injured on duty or who develop qualifying disabilities
may be eligible for disability retirement through LAGERS (Missouri) or the county pension system.

Under the Missouri LAGERS statute, a member who is totally and permanently incapacitated may be retired by the
LAGERS board on a written application filed by or on behalf of the member, after a three-physician
medical committee reports to the board. Non-duty disability requires a member in service with five or more years of credited
service who has not yet met the normal-retirement age and service requirements of section 70.645; duty disability (arising out of and in the course of actual performance of duty) has no such
service minimum in the statute. In both cases the three-physician committee reports by majority opinion in writing (RSMo 70.680.1, .3).

### HR Process

1. Employee or supervisor notifies HR of disability/injury claim
2. HR coordinates with Workers' Comp and pension system
3. HR initiates FMLA concurrently if injury qualifies (WC absence can count as FMLA leave — 29 CFR 825.207(e))
4. The member (or someone on their behalf) files the written disability retirement application with the pension board (Missouri, RSMo 70.680 for LAGERS)
5. HR processes Workday leave while application is pending
6. Upon approval: process retirement in Workday (reason: Disability Retirement)
7. Coordinate COBRA notification (for county group health plans, the Public Health Service Act version of COBRA — 42 U.S.C. 300bb-1) + any service-connected health benefits

> Public safety disability retirements are governed by the pension plan documents, not just
  HR policy. Engage LAGERS in Missouri (or the applicable pension) early.

---

## Public Safety HR KPIs

| KPI | Target | Source |
|---|---|---|
| POST certification compliance | 100% of sworn officers current | Certification report (RPT-12, references/report-catalog.md) |
| Firearms qualification compliance | 100% annually | Certification report (RPT-12) |
| Vacancy rate (sworn positions) | <8% | Position Fill Report (sworn filter) |
| Academy pipeline (recruits in training) | Track against projected vacancy | HR + Academy records |
| Overtime as % of total hours | <15% (flag if higher) | Time & Attendance Reports |
| Workers' comp incidents per 100 officers | Track and trend | WC carrier data |
| Turnover — sworn officers | <8% annually | Turnover Report (sworn filter) |
| Psychological clearance turnaround | <30 days from conditional offer | HR case tracking |
| Use-of-force incidents requiring discipline | Track per department policy | IA + HR records |
| EAP utilization rate | Track (no target; trend matters) | EAP vendor report |

---

## Sources

Checked 2026-12-17.

- Missouri POST, Continuing Law Enforcement Education (CLEE) training and reporting requirements, read 2026-12-18: https://dps.mo.gov/dir/programs/post/clee-training.php
- Missouri POST, Licensing Information (eligibility for licensing), read 2026-12-17: https://dps.mo.gov/dir/programs/post/licensing.php
- Missouri Division of Fire Safety, Training and Certification, read 2026-12-17: https://dfs.dps.mo.gov/programs/training/
- 29 U.S.C. 207 (FLSA overtime, including 7(k)), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/207?link-type=html
- 29 U.S.C. 203 (FLSA definitions, including 3(y) employee in fire protection activities), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/203?link-type=html
- 29 CFR 553.210 (fire protection activities), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=210&year=mostrecent
- 29 CFR 553.211 (law enforcement activities, including correctional security and excluded civilian support), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=211&year=mostrecent
- 29 CFR 553.212 (twenty percent limitation on nonexempt work, law enforcement), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=212&year=mostrecent
- U.S. Department of Labor, Fact Sheet #8: Law Enforcement and Fire Protection Employees Under the FLSA (revised March 2011), read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/8-flsa-police-firefighters
- 29 CFR 553.224 (work period defined), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=224&year=mostrecent
- 29 CFR 553.230 (7(k) maximum hours standards), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=230&year=mostrecent
- 29 CFR 553.51 (7(k) recordkeeping), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=51&year=mostrecent
- Missouri RSMo 590.020 (peace officer license required; classes), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.020
- Missouri RSMo 590.030 (licensure conditions, Rap Back, expiration), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.030
- Missouri RSMo 590.040 (minimum basic training hours), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.040
- Missouri RSMo 590.050 (continuing education), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.050
- Missouri RSMo 590.070 (agency notice of commissioning and departure), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.070
- Missouri RSMo 590.080 (grounds for discipline), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.080
- Missouri RSMo 590.100 (denial of license application), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.100
- Missouri RSMo 590.192 (Critical Incident Stress Management Program; mental health check-in), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.192
- Missouri RSMo 190.1010 (first responder defined: 911 dispatcher, paramedic, EMT, firefighter), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=190.1010
- Missouri RSMo chapter 590 (all sections linked from the chapter index, searched for psychological-evaluation requirements), read 2026-12-17: https://revisor.mo.gov/main/OneChapter.aspx?chapter=590
- Missouri RSMo 590.180 (POST records: open and confidential; good-faith immunity), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.180
- Missouri RSMo 590.502 (administrative investigation of law enforcement officers), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.502
- Missouri RSMo 57.275 (Dismissal of deputies, procedure), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=57.275
- Missouri RSMo 57.015 (Definitions for section 57.275), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=57.015
- Missouri RSMo 57.201 (Deputies, appointment, certain first class counties), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=57.201
- Missouri RSMo 57.250 (Appointment of deputies, third and fourth class counties), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=57.250
- Missouri RSMo 57.220 (Appointment of deputies, second class counties), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=57.220
- Missouri RSMo 57.278 (Deputy sheriff salary supplementation fund), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=57.278
- Missouri RSMo 57.280 (Sheriff's charges for service; deposits to the deputy sheriff salary supplementation fund), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=57.280
- Missouri DPS, Deputy Sheriff Salary Supplementation Fund (DSSSF) page and SFY 2027 notice of funding opportunity, read 2026-12-18: https://dps.mo.gov/dir/programs/dpsgrants/dsssf.php
- 49 CFR 382.501 (removal from safety-sensitive function), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title49-vol5/xml/CFR-2025-title49-vol5-sec382-501.xml
- 49 CFR 382.503 (required evaluation and testing before return), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title49-vol5/xml/CFR-2025-title49-vol5-sec382-503.xml
- 49 CFR 382.705 (reporting to the Clearinghouse), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title49-vol5/xml/CFR-2025-title49-vol5-sec382-705.xml
- 49 CFR 382.401 (retention of records), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/49/382?sectionnum=401&year=mostrecent
- 49 CFR 382.405 (access to facilities and records; driver copies), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/49/382?sectionnum=405&year=mostrecent
- 49 CFR 40.321 (general confidentiality rule; no blanket releases), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/49/40?sectionnum=321&year=mostrecent
- 49 CFR 40.287 (SAP list for an employee who violates a DOT rule), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title49-vol1/xml/CFR-2025-title49-vol1-sec40-287.xml
- 49 CFR 40.289 (employer not required to provide SAP or treatment services), annual edition 2025-10-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title49-vol1/xml/CFR-2025-title49-vol1-sec40-289.xml
- Missouri RSMo 320.202 (Division of Fire Safety; voluntary certification), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=320.202
- Missouri RSMo 190.142 (EMT licensure, five-year license), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=190.142
- Missouri RSMo 70.680 (LAGERS disability retirement), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.680
- 29 U.S.C. 2006 (EPPA exemptions), U.S. Code 2024 edition, read 2026-12-18: https://www.govinfo.gov/content/pkg/USCODE-2024-title29/html/USCODE-2024-title29-chap22-sec2006.htm
- Missouri RSMo 595.223 (polygraph tests not permitted for certain crime victims), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=595.223
- Missouri Revised Statutes full-text search for "polygraph" (three sections matched: 324.1136, 595.223, 632.505; none on employment screening or examiner licensing), read 2026-12-18: https://revisor.mo.gov/main/PageSearch.aspx?tb1=polygraph&op=and&tb2=&idx=2
- 15 U.S.C. 1681b (FCRA permissible purposes; employment disclosures), read 2026-12-17: https://www.govinfo.gov/link/uscode/15/1681b?link-type=html
- 49 CFR 382.103 (DOT drug and alcohol testing applicability), annual edition 2025-10-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/49/382?sectionnum=103&year=mostrecent
- 29 CFR 825.207 (FMLA and workers' compensation), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/825?sectionnum=207&year=mostrecent
- 42 U.S.C. 300bb-1 (continuation coverage, state and local plans), read 2026-12-17: https://www.govinfo.gov/link/uscode/42/300bb-1?link-type=html
- Brady v. Maryland, 373 U.S. 83 (1963), U.S. Reports volume 373, read 2026-12-17: https://www.govinfo.gov/content/pkg/USREPORTS-373/pdf/USREPORTS-373-83.pdf
- Giglio v. United States, 405 U.S. 150 (1972), U.S. Reports volume 405, read 2026-12-17: https://www.govinfo.gov/content/pkg/USREPORTS-405/pdf/USREPORTS-405-150.pdf
