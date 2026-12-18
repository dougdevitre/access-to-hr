# Learning, Development & Certifications — Workday County HR Reference

## Overview

County learning has three layers: required training (safety, harassment prevention,
licensing and certification renewals), job skills, and leadership development. Required
training is a compliance item — it must be assigned, completed and recorded. The other two
are how a county keeps good people and grows its next supervisors.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. Whether a specific training
  is legally required depends on the job, funding source and license. Check with your state
  labor agency or an employment attorney — for a county, usually the county counselor — and
  the licensing body for each certification.

---

## Required Training Inventory

Build one list of every required training, with its authority and frequency.

| Training | Typical audience | Authority / owner |
|---|---|---|
| Harassment and discrimination prevention | All employees; supervisors separately | County policy; best practice under EEO law |
| Workplace safety and job-specific safety | Field, maintenance, public works | County safety program, WC carrier or pool requirements |
| Peace officer continuing education | Licensed peace officers | **Missouri** POST — see references/public-safety-hr.md |
| Firefighter / EMS certifications | Fire, EMS | State and national certifying bodies |
| Commercial driver's license (CDL) and drug/alcohol program | Supervisors of CDL drivers; CDL drivers | Supervisors of CDL drivers: at least 60 minutes of training on alcohol misuse plus at least 60 minutes on controlled substances use, covering the signs supervisors use to decide on reasonable-suspicion testing; once, recurrent training not required (49 CFR 382.603). The drivers themselves must receive the employer's educational materials and policy before testing starts or when hired or transferred into a CDL position (49 CFR 382.601); confirm the program details with the county's designated employer representative (DER) |
| Information security awareness | All system users | County IT policy; CJIS for criminal justice access |
| Missouri Sunshine Law / records | Records custodians, supervisors | County policy |
| Mandated reporter training (Missouri) | Roles flagged Yes or Review on the job profile | RSMo 210.115.1 and 192.2405.1(2); role map and Workday flag in references/mandated-reporters.md |
| Grant-specific training | Grant-funded positions | Grant agreement |

---

## Workday Learning Setup

| Task | Path |
|---|---|
| Create a course | Learning > Create Course (blended or digital) |
| Assign to a group | Learning > Learning Campaigns > Create |
| Track due dates | Campaign due date + reminder notifications |
| Record external training | Learning > Record External Learning |
| Certifications | Worker profile certifications, with expiration dates |

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

### Campaign Checklist

1. Audience defined by eligibility rule (job profile, location, union unit), not by a hand list
2. Due date and two reminders (14 days and 3 days before)
3. Manager notification for overdue employees
4. Completion report scheduled weekly during the campaign
5. Training time recorded as hours worked for non-exempt employees (see references/time-tracking-payroll.md)

---

## Certification and License Tracking

- Store each certification with issue date, expiration date and issuing body
- Report spec: `RPT-12` (certification expirations) in references/report-catalog.md, monthly by department; HR contacts the employee and manager privately about each upcoming renewal
- Set the job profile's required certifications so gaps show at hire and on transfer
- Decide in policy what happens when a required license lapses (reassignment, unpaid leave,
  separation) and apply it consistently; involve labor relations for union positions

---

## Skills and Career Development

| Program | Description |
|---|---|
| Individual development plans | Manager and employee agree on 1–3 goals each year (Performance > Goals) |
| Tuition assistance | Written policy: eligible courses, caps, repayment if the employee leaves. For tax treatment of educational assistance (Section 127), see IRS Publication 15-B: up to $5,250 a year (2026) or $5,400 a year (2027, Rev. Proc. 2026-35) under a qualifying program can be excluded from wages, and the exclusion can cover employer payments of student loans (IRS Publication 15-B, 2026). Amounts over the annual limit are generally taxable unless another exclusion applies |
| Job rotation and stretch assignments | Short assignments in another department to build skills |
| Mentoring | Pair new supervisors with experienced ones for 6–12 months |
| Internal certifications | County-specific skills (permitting system, budgeting) |

---

## Supervisor and Leadership Development

New supervisors in county government often move up from technical roles. A core program:

| Module | Topics |
|---|---|
| The county employment framework | Civil service, MOUs, position control, Sunshine Law (Missouri) |
| Hiring | Structured interviews, questions to avoid — references/recruiting.md |
| Performance and discipline | Coaching, PIPs, just cause — references/performance.md |
| Leave and accommodation | When to call HR — references/leave-absence.md, references/employee-relations.md |
| Time and pay | FLSA, overtime approval, comp time — references/time-tracking-payroll.md |
| Labor relations | Weingarten, grievances, contract administration — references/labor-relations.md |
| Workday for managers | Approvals, team reports, mobile app |

Target: complete within the supervisor's first 6 months.

---

## Measuring Learning

| KPI | Target | Source |
|---|---|---|
| Required training completion by due date | >95% | Workday learning campaign report |
| Certifications expired while still assigned to the job | 0 | Certification expiration report (`RPT-12`) |
| New supervisors completing core program within 6 months | >90% | Learning report |
| Employees with a development goal | Track; aim to increase | Goals report |
| Internal promotion rate | Track trend | Workday job change report |
| Training spend per employee | Track trend | Finance |

Targets are local choices, not published benchmarks.

---

## Sources

Checked 2026-12-17.

- 49 CFR 382.603 (supervisor training), annual edition 2025-10-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/49/382?sectionnum=603&year=mostrecent
- IRS, Publication 15-B (2026), read 2026-12-17: https://www.irs.gov/publications/p15b
