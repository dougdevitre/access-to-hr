# Recruiting & Position Management — Workday County HR Reference

## Overview

County recruiting starts before the job posting: the position has to exist, be approved by
the board or commission, and be funded in the budget. After that, civil service rules often
govern how the job is posted, who is eligible, how candidates are scored and ranked, and who
may be selected. Workday supports the requisition, posting, candidate pipeline and offer.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. Selection procedures,
  veterans' preference, background checks and pre-employment questions carry legal limits.
  Check with your state labor agency or an employment attorney — for a county, usually the
  county counselor — before changing a selection process.

---

## Position Control First

| Check | Where |
|---|---|
| Position exists and is approved | Workday position record; board minutes |
| Position is funded for the fiscal year | Finance budget / position control list |
| Position is vacant (or approved to overfill) | Workday position status |
| Job profile is correct (FLSA status, EEO-4 category, pay grade) | Workday job profile — see references/job-classification.md |

**Watch out:** recruiting into a position that Finance shows as unfunded is the most common
county hiring error. Reconcile Workday positions to Finance position control at least quarterly.

Create a position: Staffing > Create Position.

### Request to Fill (Intake)

Departments ask HR to fill a position with `templates/request-to-fill.md`, before anyone opens a
requisition. The form collects the position ID, title, department, fund and cost center, FTE,
the vacancy reason (resignation, retirement, new position, reclassification, temporary or
seasonal, other), the incumbent's last day (no other incumbent details), the board or commission
approval reference, Finance's budget confirmation (budget officer role, date, fiscal year funded
through, any hiring freeze or vacancy-savings hold), the job profile with its pay grade and FLSA
status as the job profile has them, the posting type HR selects under the civil service or merit
rules, the hiring range, the requested start date, and dated approvals by the department head,
Finance, HR and the appointing authority. The hiring manager's side of the same steps is
`templates/job-aids/manager-start-requisition.md`.

The form records decisions; it does not make them. Whether to fund, approve, reclassify or fill
a position, and the posting type, are decided by the department head or appointing authority,
the Finance or budget officer, the county commission or board, and HR under the civil service or
merit rules, the MOU and county policy.

### Per-Requisition Position-Control Checklist

HR completes this for every requisition, on the Request to Fill (section 10), before anyone
uses `Recruiting > Create Job Requisition` (HR, or the hiring manager with the job aid, as the
county's process sets it). It is the "Position Control First" table above, applied
one requisition at a time.

| Check | Evidence on the Request to Fill | Confirmed by |
|---|---|---|
| Position exists in Workday and is approved | Position ID (section 1); board or commission approval reference (section 3) | HR |
| Position is funded this fiscal year | Finance budget confirmation: role, date, fiscal year funded through (section 4) | Finance or budget officer |
| Position is vacant, or approved to overfill | Vacancy reason and last day (section 2); overfill approval reference (section 3) | HR |
| Job profile is current (pay grade, FLSA status, EEO-4 category) | Job profile, pay grade and FLSA status as on the job profile; current-profile check by role and date (section 5) | HR (classification) |
| No hiring freeze or vacancy-savings hold on the position, or its release is recorded `[CHECK LOCALLY: whether the county uses a hiring freeze or vacancy-savings hold, and who may release it]` | Hold and release lines (section 4) | Finance or budget officer |
| Requisition is linked to the position (after opening) | Workday requisition ID next to the position ID (section 10, after-opening line) | HR |

If any of the first five checks fails, the requisition is not opened: HR returns the form to
the department with the check that failed. HR then records the link once it is opened. The per-requisition check does not replace the quarterly reconciliation
(`RPT-09`) in references/hr-budget-finance.md, "Position Control Reconciliation"; that still runs
at least quarterly and before every budget submission, and catches positions whose funding
changed after a requisition opened.

### Create Job Requisition Playbook

Which requisition fields come from the position, which from the job profile, and which the
recruiter enters. Field names are generic: the requisition fields, which of them default from
the position, and which may be edited differ by tenant (verify in your tenant).

| Requisition field | Comes from | Notes |
|---|---|---|
| Position | Recruiter selects the approved position | Position ID from the Request to Fill, section 1. Never open a requisition without a position |
| Supervisory organization or department | Position | Check it matches the Request to Fill |
| Job profile | Position | The classification; see references/job-classification.md |
| Job title or business title | Job profile name; business title may differ | A posting title does not change the classification |
| Pay grade (compensation grade) and hiring range | Job profile | Not edited on the requisition. Above-minimum hires use templates/pay-placement-worksheet.md |
| FLSA status | Job profile (FLSA Designation on Job Profile) | Not chosen on the requisition. A different status needs a classification review |
| EEO-4 category | Job profile (EEO Job Category on Job Profile) | Feeds EEO reporting |
| Civil service status | Job profile or position (custom field) | Classified or unclassified |
| Bargaining unit | Position (custom field or position management) | Posting and selection rules may come from the MOU |
| Worker type, time type, scheduled hours, FTE | Position (verify in your tenant) | Must match Finance's budgeted FTE |
| Location | Position (verify in your tenant) | |
| Fund, cost center or grant | Position's funding or costing (verify in your tenant) | Must match Finance's confirmation, section 4 |
| Requisition reason | Recruiter, from the vacancy reason (section 2) | Tenant reason codes vary |
| Posting type (open competitive, promotional or internal, transfer, eligibility list) | Recruiter, as HR selected it under the civil service or merit rules (section 6) | `[CHECK LOCALLY: civil service or merit rules]` |
| Target hire or start date | Recruiter, from the Request to Fill (section 8) | |
| Hiring manager and recruiter | Recruiter | Roles, as the business process is configured |
| Posting description and qualifications | Job profile description, plus posting details from the department | Apply the posted minimums the same way to everyone |
| Attachments | Recruiter | The approved Request to Fill |
| Approvals | Business process routing | Department head, HR, Finance as configured |

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

---

## Requisition to Offer

| Step | Workday | Notes |
|---|---|---|
| 1. Create requisition | Recruiting > Create Job Requisition | Link to the approved position, after the Request to Fill and the position-control checklist above; field sources in the Create Job Requisition Playbook |
| 2. Approvals | Business process routing | Department head, HR, Finance as configured |
| 3. Posting | Career site, plus required external sites | Posting period per civil service rules |
| 4. Screen minimum qualifications | Candidate grid | Apply the posted minimums the same way to everyone |
| 5. Exam or structured scoring (if civil service) | Assessment or scoring step | Keep scoring records with the requisition |
| 6. Eligibility list / referral | Per civil service rules | Rule of three, rule of the list, or banding |
| 7. Interviews | Interview scheduling | Same core questions for every candidate |
| 8. Selection | Disposition all candidates with an accurate reason | Dispositions feed EEO and audit records |
| 9. Offer | Offer business process | Contingencies; pay within approved range |
| 10. Hire | Staffing > Hire | Hand off to references/onboarding.md |

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

---

## Structured Interviews

- Write questions from the job description's essential functions
- Ask every candidate the same core questions in the same order
- Use a rating scale with behavior anchors (for example, 1 = no example; 3 = relevant example with result; 5 = strong example with measurable result)
- Panel members rate independently before discussing
- Keep notes and score sheets with the requisition record

### Questions to Avoid

Do not ask about age, race, religion, national origin, marital or family status, pregnancy,
disability or medical history, genetic information, or plans to have children. Ask whether
the candidate can perform the essential functions, with or without reasonable accommodation.

---

## Accommodations in the Hiring Process

- Offer accommodation for applications, tests and interviews in every posting
- An applicant may ask in plain language; that starts the interactive process (EEOC ADA guidance)
- Medical exams and disability-related questions only after a conditional offer (29 CFR 1630.13–1630.14): 1630.13(a) bars pre-offer medical exams and disability inquiries; 1630.14(b) allows exams after a conditional offer if all entering employees in the same job category get them

---

## Veterans' Preference

Some counties apply veterans' preference by ordinance or civil service rule.
Missouri's statutory preference, RSMo 36.220, gives veterans, disabled veterans, surviving
spouses and spouses of disabled veterans preference in competitive examinations, and preference
in appointment over other eligibles when all other relevant job-related factors are equal. It
applies to "a position subject to this chapter pursuant to subsection 1 of section 36.030",
part of the **state** merit system in RSMo Chapter 36 (a register of eligibles is defined by
the same positions, RSMo 36.020(14)). Apart from the positions excepted in RSMo 36.030.2, those
are positions in state eleemosynary or penal institutions, and in any part of a state agency
that federal law or regulations for grant-in-aid programs require to keep merit-based personnel
standards (RSMo 36.030.1). Chapter 36 defines an agency as a department, board, commission or
office of the state (RSMo 36.020). Whether any county position falls under it, and whether any
other Missouri statute, the county's charter, merit or personnel ordinances, or grant-funded
program rules require a preference in your situation, are questions for the county counselor.
Where the county's ordinance or civil service rules adopt a preference, apply it exactly as
written and document how it was applied on each list.

---

## Background Checks

- Use a consumer reporting agency and before ordering the report, give the applicant a stand-alone written FCRA disclosure and get the applicant's written authorization (15 U.S.C. 1681b(b)(2)). Before denying based on the report, provide a pre-adverse action notice with a copy of the report and the Summary of Rights (15 U.S.C. 1681b(b)(3)); after deciding, provide an adverse action notice (15 U.S.C. 1681m(a))
- Law enforcement and positions with access to criminal justice information have additional requirements — see references/public-safety-hr.md
- **Missouri elder-care hiring (Family Care Safety Registry):** an "elder-care worker" is a person employed by an elder-care provider (an operator licensed under chapter 198, a person who provides in-home services under contract with the Department of Social Services, an employer of nurses or nursing assistants of a licensed home health agency, nursing assistants employed by a hospice, or the part of a hospital described in RSMo 198.012), or a person paid with state or federal funds for elder-care services (Missouri, RSMo 210.900).
  Each elder-care worker must complete the Family Care Safety Registry registration form within 15 days of starting work (Missouri, RSMo 210.906).
  Separately, a provider under Missouri RSMo 192.2495 (including a chapter 198 licensed operator, a licensed adult day care provider, or an in-home services provider under contract with the Department of Social Services) must request a criminal background check and ask DHSS whether the person is on the employee disqualification list before a new hire has contact with patients or residents (Missouri, RSMo 192.2495.3).
  Whether a county senior center or program is covered is a question for the county counselor. Under the Missouri statutes the questions are whether the program is an "elder-care provider" or the worker is paid with state or federal funds for elder-care services (RSMo 210.900), and whether the program is a 192.2495 provider; that list also includes a "public or private facility, day program, residential facility or specialized service operated, funded or licensed by the department of mental health" (RSMo 192.2495.1(5)). A person not required to register may apply to DHSS to be included in the registry voluntarily (Missouri, RSMo 210.906.5). Confirm the current registry process and any fee with DHSS `[CHECK LOCALLY: whether the program is an elder-care provider or 192.2495 provider, and any funding or contract screening terms]`
- **Juvenile facilities (federal PREA standards):** before hiring anyone who may have contact with residents, the agency performs a criminal background records check, consults any child abuse registry kept by the state or locality, and makes its best efforts to contact all prior institutional employers about substantiated allegations of sexual abuse or any resignation during a pending investigation of one (28 CFR 115.317(c)).
  It may not hire anyone who has engaged in sexual abuse in a prison, jail, juvenile facility or other institution (28 CFR 115.317(a)), and it rechecks current employees at least every 5 years or has another system for capturing that information (28 CFR 115.317(e)). Whether and how these standards bind a county or court juvenile facility is a question for the county counselor
- **Adult jails (federal PREA standards):** before hiring new employees who may have contact with inmates, the agency performs a criminal background records check and, consistent with federal, state and local law, makes its best efforts to contact all prior institutional employers about substantiated allegations of sexual abuse or any resignation during a pending investigation of one (28 CFR 115.17(c)). It asks applicants directly about the misconduct listed in 28 CFR 115.17(a) (28 CFR 115.17(f)), and it rechecks current employees at least every five years or has another system for capturing that information (28 CFR 115.17(e)). Whether and how these standards bind a county jail is a question for the county counselor
- **Missouri fingerprint checks through the Highway Patrol (RSMo 43.540):** a county office that makes fitness determinations on applications for county employment is a "qualified entity" (Missouri, RSMo 43.540.1(6)(b)). It registers with the Missouri State Highway Patrol and signs the Patrol's agreement before submitting requests, and chooses whether to enroll applicants in the Missouri and National Rap Back programs (Missouri, RSMo 43.540.2(1), (4)). Requests use a fingerprint card; the Missouri review includes "closed record information under section 610.120", and the fingerprints go to the FBI for a national review (Missouri, RSMo 43.540.2(5), 43.540.3). The Patrol gives the qualified entity the applicant's state criminal history records "that are not exempt from disclosure under chapter 610 or are otherwise confidential under law" (Missouri, RSMo 43.540.2(7)), so confirm with the Highway Patrol which records, if any, the county will receive. The county tells the applicant in writing of the right to a copy of the review and to challenge its accuracy before a final decision (Missouri, RSMo 43.540.2(10)). Results are confidential and used only internally to decide suitability; disclosing them beyond that is a class A misdemeanor (Missouri, RSMo 43.540.5)
- **Missouri closed and expunged records:** closed records are available to criminal justice agencies for "criminal justice employment, screening persons with access to criminal justice facilities" and "to qualified entities for the purpose of screening providers defined in chapter 43" (Missouri, RSMo 610.120.1). A person whose record was expunged may generally answer "no" to an employer's question about arrests, charges or convictions if no public record of a crime remains (Missouri, RSMo 610.140.11), but must disclose an expunged crime when applying for paid or unpaid employment with "any emergency services provider, including any law enforcement agency", or with an employer that federal or state law requires to exclude applicants with certain convictions (Missouri, RSMo 610.140.10(3), (6)). An expunged crime is not grounds for automatic disqualification but may be a factor in denying employment, except that it may be grounds for automatic disqualification for an application under 610.140.10(4)–(6) (Missouri, RSMo 610.140.10). Whether a jail position is law enforcement agency or criminal justice employment under these sections, and which check the county runs, is a question for the county counselor and the Highway Patrol
- Consider job-relatedness, time since the offense, and the nature of the job for criminal history
- Local "ban the box" ordinances may apply in some Missouri cities `[CHECK LOCALLY: applicable local ordinances for your county and its cities]`; ask counsel whether they apply to the county as an employer

---

## Records and EEO

- Applicant data and selection records: retain per references/records-management.md. Federal floor for a political jurisdiction (29 CFR 1602.31): 2 years from the date the record was made or the personnel action, whichever is later; for an involuntarily terminated employee, 2 years from the termination date; if a charge is filed or an action is brought, keep all relevant personnel records until final disposition
- Voluntary self-identification data stays separate from the hiring manager's view
- Candidate dispositions with accurate reasons support EEO-4 reporting and adverse impact review. On December 8, 2026 the EEOC voted to rescind the EEO-1 through EEO-6 reports and their recordkeeping, effective Feb. 9, 2027 (final rule published Dec. 11, 2026, 91 FR 81958); confirm the EEO-4 status before the next cycle

### Adverse Impact Check

After a high-volume recruitment, compare selection rates by group at each step (screen, exam,
interview, offer). A common rule of thumb is the "four-fifths rule" in the Uniform Guidelines
(29 CFR 1607.4(D)): a selection rate for any race, sex, or ethnic group that is
less than four-fifths (80%) of the rate for the group with the highest rate is generally
regarded by the federal enforcement agencies as evidence of adverse impact. A large gap is a
signal to review the step with counsel, not a finding of discrimination. Status note: on December 8, 2026 the EEOC voted to rescind the
selection standards of the Uniform Guidelines (29 CFR Part 1607), including the four-fifths rule,
effective 30 days after Federal Register publication; it kept the recordkeeping provisions. The
rescission does not change Title VII's disparate impact rule, so a selection-rate comparison is
still a useful internal check. Confirm the current status with counsel.

---

## Recruiting KPIs

| KPI | Target | Source |
|---|---|---|
| Time to fill (requisition approved to offer accepted) | Track by job family; set local target | Workday recruiting report |
| Requisitions linked to funded positions | 100% | Position control reconciliation; at intake, the Request to Fill (see below) |
| Offer acceptance rate | >85% | Workday offer report |
| Candidates dispositioned with a reason | 100% | Workday candidate report |
| Applicants per posting | Track by job family | Workday recruiting report |
| First-year turnover of new hires | Track trend | Workday turnover report |

**Measuring "Requisitions linked to funded positions" at intake.** Count the requisitions opened
in the period (denominator). The numerator is those whose Request to Fill has the five
before-opening boxes in section 10 checked and dated on or before the date the requisition was
opened, a Finance confirmation date (section 4) on or before that date, and the requisition ID
recorded against the position ID. Any
requisition missing one of these is a miss, whatever the next quarterly reconciliation finds;
the reconciliation (`RPT-09`) then confirms the positions still match Finance.

---

## Sources

Checked 2026-10-23; entries dated 2026-12-17 were read on that date.

- EEOC, Enforcement Guidance on Reasonable Accommodation and Undue Hardship under the ADA: https://www.eeoc.gov/laws/guidance/enforcement-guidance-reasonable-accommodation-and-undue-hardship-under-ada
- EEOC, EEO Data Collections (EEO-4): https://www.eeoc.gov/data/eeo-data-collections
- Missouri RSMo 36.220 (veterans' preference, state merit system), re-read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=36.220
- 29 CFR 1630.13 (ADA prohibited exams), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1630?sectionnum=13&year=mostrecent
- 29 CFR 1630.14 (ADA permitted post-offer exams), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1630?sectionnum=14&year=mostrecent
- 15 U.S.C. 1681b(b), 1681m(a) (FCRA), read 2026-12-17: https://www.govinfo.gov/link/uscode/15/1681b
- 29 CFR 1602.31 (records retention, political jurisdictions), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1602?sectionnum=31&year=mostrecent
- 29 CFR 1607.4 (Uniform Guidelines, four-fifths rule), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1607?sectionnum=4&year=mostrecent
- EEOC newsroom, rescission of EEO-1 through EEO-6 reports (vote Dec 8, 2026), read 2026-12-17: https://www.eeoc.gov/newsroom/eeoc-rescinds-annual-race-and-sex-reporting-requirements
- EEOC newsroom, rescission of Uniform Guidelines selection standards (vote Dec 8, 2026), read 2026-12-17: https://www.eeoc.gov/newsroom/eeoc-approves-final-rule-rescinding-uniform-guidelines-employee-selection-procedures
- Missouri RSMo 36.020 (Definitions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=36.020
- Missouri RSMo 36.030 (Eleemosynary and penal institution personnel, merit system), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=36.030
- Missouri RSMo 210.900 (Family Care Safety Act definitions), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=210.900
- Missouri RSMo 210.906 (Family Care Safety Registry registration form), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=210.906
- Missouri RSMo 192.2495 (criminal background checks of employees, providers), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=192.2495
- 28 CFR 115.317 (PREA juvenile facility standards, hiring and promotion decisions), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/28/115?sectionnum=317&year=mostrecent
- 28 CFR 115.17 (PREA adult prisons and jails, hiring and promotion decisions), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/link/cfr/28/115?sectionnum=17&year=mostrecent
- Missouri RSMo 43.540 (Criminal record review, qualified entities, Rap Back), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=43.540
- Missouri RSMo 610.120 (Closed records, accessible to whom, purposes), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=610.120
- Missouri RSMo 610.140 (Expungement; effect on employer inquiry), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=610.140
