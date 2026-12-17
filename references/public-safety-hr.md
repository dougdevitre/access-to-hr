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

---

## POST Certification Management (Missouri)

A Peace Officer Standards and Training (POST) peace officer license is required for nearly all
commissioned peace officers in Missouri, with narrow statutory exceptions (RSMo 590.020.3).
Missouri uses a **license**: "No person shall hold a commission as a peace officer without a valid
peace officer license" (RSMo 590.020.1). Other states use certification systems.

### Missouri POST Requirements

- Initial licensure: complete POST-approved basic training (at least 600 hours for the standard class) and pass the state licensing exam; meet the director's age, citizenship and high school/GED requirements. The POST commission sets the basic-training minimum at no lower than 600 hours, with exceptions such as reserve-officer licenses (RSMo 590.040.1); basic training must include at least 30 hours on domestic and family violence (590.040.3) and, for officers first licensed on or after August 28, 2027, 6 hours of racial profiling, implicit bias and de-escalation training (590.040.4). The director sets the age, citizenship and education requirements and may require a qualifying score on a certification exam (RSMo 590.030.2)
- Continuing education: a condition of licensure, under rules set by the POST commission (RSMo 590.030.5(1), 590.050.1). For the 2026 calendar year, Missouri POST requires 24 hours of Continuing Law Enforcement Education (CLEE) for officers licensed before January 1, 2026, including at least 8 hours from an approved provider, 2 hours each in legal studies, technical studies, interpersonal perspectives and firearms skill development, and 1 hour each of racial profiling, implicit bias and de-escalation within the 24; officers first licensed in 2026 start CLEE in 2027 (Missouri POST, CLEE training page). Check the POST page each year for the current period. Statute adds 3 hours of racial-profiling training each three-year reporting period for officers who make traffic stops, and, from January 1, 2027 through December 31, 2031, 2 hours of sex and human trafficking training each one-year period (RSMo 590.050.1)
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
  reasonable grounds to believe a commissioned officer is subject to discipline (RSMo 590.070.3); HR supports the chief with records

### Tracking in Workday

Navigate: Worker Profile > Skills & Experience > Certifications

For each officer, track:
- POST basic certification number and date (Missouri POST, or your state's equivalent)
- Academy completion date
- Firearms qualification dates (typically annual)
- Continuing education hours completed / remaining in cycle
- Specialized certifications with expiration dates

Build a custom report:
- Business object: Worker
- Filter: Job Profile = [sworn law enforcement profiles]
- Fields: Name, Certification Name, Certification Number, Expiration Date, Hours Completed
- Schedule: Quarterly, to HR and Police Chief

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
| Detention Officer | Often non-sworn but specialized | Separate job profile; check if POST required |
| Civilian Support | Dispatch, records, evidence | Standard HCM position |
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
officers during shift bidding season.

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
  affect every firefighter's pay every cycle.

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

RSMo 590.502 sets conditions for administrative investigations or questioning that a "law enforcement officer" reasonably believes could lead to discipline, demotion, dismissal, transfer or a status causing economic loss. The term covers commissioned peace officers with arrest power employed by any county (but not the agency's highest-ranking officer). Among the conditions: written notice of the alleged violation and a copy of the complaint at least 24 hours before an interview; complaints supported by a written statement that identifies the complainant; questioning by up to two investigators, generally on duty; a Garrity advisement before the interview; and the right to an attorney or representative, with questioning suspended up to 24 hours if the officer asks for one (RSMo 590.502.1–.2). The agency has 90 days from receipt of a citizen complaint to finish the investigation and decide on discipline, with extensions only from the administering authority (590.502.2(11)). The officer must get written findings within 5 days of the conclusion (590.502.2(12)). Investigation records are confidential and not open under chapter 610 (590.502.2(14)). A court must void action taken in violation of the section (590.502.10). Read the full section with county counsel before an investigation starts; it continues with due-process hearing, personnel-file response, indemnification and remedy provisions.

---

## Law Enforcement Background & Pre-Employment

Sworn officers require the most extensive pre-employment screening of any county role:

| Check | Requirement | Notes |
|---|---|---|
| Criminal history | Any criminal offense (felony or misdemeanor) or prior license revocation/surrender is cause for denial; director may deny or grant on probation; applicant may appeal to the AHC within 30 days (RSMo 590.100). An offense counts whether or not it was charged (RSMo 590.080.2(2)); the revocation/surrender ground took effect August 28, 2026 (RSMo 590.100.2), so ask lateral applicants about license history in every state | Missouri POST standards + county policy; officers are fingerprinted for Rap Back at commissioning (RSMo 590.030.5(3)) |
| Psychological evaluation | Missouri: no section of RSMo chapter 590 requires a pre-hire psychological evaluation for a peace officer license, and Missouri POST's licensing eligibility list (age 21, U.S. citizen, high school diploma or equivalent, basic training graduate, passed the license exam, no disqualifying criminal history) does not include one. Unless the POST rules require one, whether to require it is a department policy decision. Separately, every peace officer must have a mental health check-in with a Critical Incident Stress Management program service provider once every three to five years, or take part in a qualifying department behavioral or mental health program (RSMo 590.192.2). [VERIFY: whether the Missouri POST rules in 11 CSR 75 require a psychological evaluation; the rule text was not read] | Licensed psychologist; confidential |
| Polygraph | Optional; many departments use | Usable for employment screening: the federal Employee Polygraph Protection Act does not apply to state or local government employers (29 U.S.C. 2006(a)). [VERIFY: whether polygraph results are admissible in Missouri courts — county counselor] |
| Physical fitness test | Department standard at hire | POPAT or department-specific |
| Medical examination | Department standard | NFPA 1580 (formerly NFPA 1582) [VERIFY: NFPA] or department physical standards |
| Background investigation | Department standard; set the employment/residential history lookback period in county or department policy. Missouri: RSMo chapter 590 sets no lookback period; it requires a fingerprint-based state and FBI criminal history check and Rap Back enrollment each time an officer is commissioned with a different law enforcement agency (RSMo 590.030.5(3)) | Investigator interviews; weeks-long process |
| Drug testing | Department policy; random ongoing | Federal DOT testing (49 CFR Part 382) applies to drivers required to hold a CDL, not to drivers a State waives from CDL rules (49 CFR 382.103) |
| Credit check | Optional; some departments | FCRA compliance required: written stand-alone disclosure and written authorization before obtaining the report (15 U.S.C. 1681b(b)(2)) |

### Workday Process

- Track each pre-employment step in the candidate record
- Do not initiate a hire action until all clearances are received
- Store psychological and medical results in a restricted document folder (not general personnel file)
- Background investigation results: attach summary only; retain full report per county records retention policy

---

## Law Enforcement Mental Health & Wellness

County HR has a growing role in supporting officer mental health:

### Critical Incident Stress Management (CISM)

Following a traumatic incident (officer-involved shooting, line-of-duty death, mass casualty):
- HR coordinates with CISM team or EAP for debriefing
- Officers should not be required to return to duty before clearance
- Document administrative leave or modified duty in Workday (neutral leave type — not disciplinary)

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
| POST certification compliance | 100% of sworn officers current | Custom certification report |
| Firearms qualification compliance | 100% annually | Custom certification report |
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

- Missouri POST, Continuing Law Enforcement Education (CLEE) training and reporting requirements, read 2026-12-17: https://dps.mo.gov/dir/programs/post/clee-training.php
- Missouri POST, Licensing Information (eligibility for licensing), read 2026-12-17: https://dps.mo.gov/dir/programs/post/licensing.php
- Missouri Division of Fire Safety, Training and Certification, read 2026-12-17: https://dfs.dps.mo.gov/programs/training/
- 29 U.S.C. 207 (FLSA overtime, including 7(k)), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/207?link-type=html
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
- Missouri RSMo chapter 590 (all sections linked from the chapter index, searched for psychological-evaluation requirements), read 2026-12-17: https://revisor.mo.gov/main/OneChapter.aspx?chapter=590
- Missouri RSMo 590.502 (administrative investigation of law enforcement officers), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.502
- Missouri RSMo 320.202 (Division of Fire Safety; voluntary certification), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=320.202
- Missouri RSMo 190.142 (EMT licensure, five-year license), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=190.142
- Missouri RSMo 70.680 (LAGERS disability retirement), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.680
- 29 U.S.C. 2006 (EPPA exemptions), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/2006?link-type=html
- 15 U.S.C. 1681b (FCRA permissible purposes; employment disclosures), read 2026-12-17: https://www.govinfo.gov/link/uscode/15/1681b?link-type=html
- 49 CFR 382.103 (DOT drug and alcohol testing applicability), annual edition 2025-10-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/49/382?sectionnum=103&year=mostrecent
- 29 CFR 825.207 (FMLA and workers' compensation), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/825?sectionnum=207&year=mostrecent
- 42 U.S.C. 300bb-1 (continuation coverage, state and local plans), read 2026-12-17: https://www.govinfo.gov/link/uscode/42/300bb-1?link-type=html
