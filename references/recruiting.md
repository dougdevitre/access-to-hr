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
| 9. Offer | Offer business process | Contingencies; pay within approved range. Complete the "Offer Checklist (Before the Letter Goes Out)" below, then send templates/conditional-offer-letter.md |
| 10. Hire | Staffing > Hire | Hand off to references/onboarding.md |

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

---

## Offer Checklist (Before the Letter Goes Out)

HR works through this for every conditional offer, before the Offer business process is
submitted and before `templates/conditional-offer-letter.md` is sent. It records decisions
already made; it does not make them. **The hiring and pay decision belongs to the appointing
authority and HR leadership** under the civil service or merit rules, the pay policy and the
MOU. HR applies the written placement rule; the skill never sets a rate, a step or a condition.

| # | Check | Owner | Evidence and where it comes from |
|---|---|---|---|
| 1 | Requisition and position are still open and funded | HR; Finance or budget officer | The Request to Fill (`templates/request-to-fill.md`, sections 4 and 10) and the Per-Requisition Position-Control Checklist above. If a hiring freeze, vacancy-savings hold or funding change has hit the position since the requisition opened, stop and go back to Finance |
| 2 | The selection was made under the rules | Appointing authority; HR | Eligibility list or referral and the selection (Requisition to Offer, steps 6 to 8), with every other candidate dispositioned |
| 3 | Pay is calculated under the written placement rule | HR (compensation) | references/compensation.md, "Placement Rules (Write Them Down)". Entry at the range minimum or entry step needs no worksheet; any other rate uses `templates/pay-placement-worksheet.md` with its fields filled: the placement rule applied (quoted, with its source), the calculated rate and the math, the exception and justification ("None" if the rule was applied as written), the equity check against incumbents in the class, and the approvals |
| 4 | Any exception is documented and approved | The role the pay policy, MOU or merit rule names | A rate the rule does not produce (for example, a step chosen to match what a candidate earns now) is an exception: the reason goes on the worksheet and in the compensation business process comment, and only an approver the policy allows may grant it (references/compensation.md, "Placement Worksheet"). Whether the county may ask about or use a candidate's pay history is a question for the county counselor `[CHECK LOCALLY: state and local law and county policy on pay history]` |
| 5 | Pay is inside the approved range | HR | The hiring range on the Request to Fill (section 7). A rate outside the grade's range needs an approved exception under the policy |
| 6 | Finance confirms the cost | Finance or budget officer | Finance confirms, by role and date, that the position's budget covers the rate, especially an above-minimum placement or a step above the one the position is budgeted at `[CHECK LOCALLY: the step or rate the county budgets vacant positions at]`. Costing method: references/hr-budget-finance.md, "Position Control Reconciliation" and "Costing Changes for the Board" |
| 7 | FLSA status matches the classification | HR (classification) | Copied from the job profile, never chosen for the offer. A different status is a classification review (references/job-classification.md), not an offer change |
| 8 | Probation is taken from the rule | HR | The probationary period comes from the civil service rule, merit rule, MOU article or policy that governs the position (references/performance.md, "Probationary Periods"); the skill states no default. Record the rule source: the end date is set from it at hire, and the same source goes on `templates/probation-outcome-record.md` |
| 9 | Bargaining unit comes from the position and classification | HR; labor relations | The position's bargaining unit field and the MOU's recognition clause (references/labor-relations.md). If the MOU requires union information in the offer or a notice to the union about new hires, include it `[CHECK LOCALLY: the MOU]` |
| 10 | Contingencies are chosen for the job category, not the person | HR | Background check: run under "Background Check Adverse-Action Workflow (FCRA)" below, with the disclosure and written authorization before the report is ordered. License or certification: verified with the issuing body when the job requires it. Drug test: only where county policy requires it for the job `[CHECK LOCALLY: county drug-testing policy]`. Medical exam: only after the conditional offer, and only if required of all entering employees in the same job category (29 CFR 1630.14(b)); results go in the confidential medical file. Never add a condition for one candidate because of something they disclosed; a health condition or request for a change goes to the accommodation process ("Accommodations in the Hiring Process" below, then references/employee-relations.md, "ADA Reasonable Accommodation") |
| 11 | Retirement eligibility line | HR benefits | **Missouri:** for a county in LAGERS, membership depends on the county's elected annual hours and covered departments (references/benefits.md, "Missouri — LAGERS"); the letter says only whether the position is eligible, with no rates or benefit estimates. Other plans: as the plan document sets it |
| 12 | Workday Offer business process fields | HR (recruiter) | Enter, from the items above: the position, the proposed start date, the compensation (grade, step or rate, as the worksheet or the entry rule sets it), the offer conditions or contingencies, and the offer letter (generated from the tenant's letter template or attached). Field names, which fields default from the position, and whether the letter is generated in Workday differ by tenant `[CHECK LOCALLY: the Offer business process fields and letter generation in your tenant]` |
| 13 | Approvals are complete before sending | HR; Finance; appointing authority, as configured | The Offer business process routing, plus the worksheet approvals for any above-minimum placement or exception. Nothing goes to the candidate until every approval is in |
| 14 | The letter is checked against this list | HR (a second reviewer where the county has one) | Title, position number, classification and FLSA status, status, pay and step, supervisor role, start date, probationary period, bargaining unit, union and retirement lines, each condition, the response date and the contact role all match items 1 to 13. The draft banner is removed |
| 15 | Response deadline | HR | A response date in the letter, as county practice sets it `[CHECK LOCALLY: county practice on offer response time]`. If it passes without an answer, HR leadership decides the next step under the rules |
| 16 | On acceptance | HR | Record the acceptance on the Offer business process. Run the conditions (background check, license verification, post-offer medical exam where required). Start the Hire business process (Staffing > Hire) only after every condition clears, then hand off to references/onboarding.md |
| 17 | On withdrawal or rescission | HR leadership and the appointing authority, with the county counselor | Never decided by the hiring manager and never the same day a problem appears. A withdrawal based in whole or in part on a background report goes through the FCRA workflow below (pre-adverse notice, waiting period, final decision, adverse action notice). A withdrawal tied to a medical exam result, or after a candidate disclosed a condition or asked for an accommodation, goes to the county counselor before any decision. Record the decision makers by role and the date |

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
- Criminal history: weigh it with an individualized assessment, and follow the notice steps before deciding not to hire based on a report, in "Background Check Adverse-Action Workflow (FCRA)" below
- Local "ban the box" ordinances may apply in some Missouri cities `[CHECK LOCALLY: applicable local ordinances for your county and its cities]`; ask counsel whether they apply to the county as an employer

---

## Background Check Adverse-Action Workflow (FCRA)

Use this when a background report from a consumer reporting agency (a background check vendor)
might lead the county not to hire an applicant, or to withdraw a conditional offer. The FCRA
sets the notice steps; Title VII and EEOC guidance shape how criminal history is weighed. This
section is educational, and the letters it points to are drafts for HR review, not legal advice.

**The hiring decision stays with HR leadership and the appointing authority**, with the county
counselor, under the civil service or merit rules and the MOU. The hiring manager does not
decide it, and this skill and its templates never say whether a record disqualifies someone.

**Does the FCRA apply?** These steps are for reports the county gets from a consumer reporting
agency. A check the county runs itself, or criminal history it gets straight from a law
enforcement agency or through the Missouri Highway Patrol fingerprint review above, may fall
outside the FCRA. Whether it does, and which notice steps apply instead, is a question for the
county counselor `[CHECK LOCALLY: whether each kind of check the county runs is a consumer
report under the FCRA]`. The Missouri fingerprint review has its own written notice of the
right to a copy and to challenge its accuracy before a final decision (the Missouri bullet above).

### Timeline

| # | Step | Owner | What happens |
|---|---|---|---|
| 1 | Conditional offer (county practice) | Appointing authority, HR | Many counties order the report only after a conditional offer (`templates/conditional-offer-letter.md`, with the background check as a listed condition). That timing is county practice, not an FCRA rule `[CHECK LOCALLY: county policy, and any state or local rule on when criminal history may be asked about or checked]` |
| 2 | Disclosure and authorization | HR | Before ordering the report, give the applicant a stand-alone written FCRA disclosure and get the applicant's written authorization (15 U.S.C. 1681b(b)(2)). The notice can't be in the employment application |
| 3 | Order and certify | HR, vendor | HR certifies to the vendor that the county gave the disclosure and got the authorization, will give the pre-adverse notice if it becomes needed, and will not use the report in violation of any federal or state equal employment opportunity law (15 U.S.C. 1681b(b)(1)). The vendor provides a summary of the consumer's rights with the report, or has already provided it |
| 4 | Report review, HR only | HR | HR reads the report; the hiring manager learns only "cleared" or "under HR review", never the contents (county practice). HR checks that each item is the applicant's (identifiers match) and notes whether it is a conviction, an arrest without a conviction or a pending charge. Keep the full report out of the personnel file (references/records-management.md, "What Goes in the Personnel File") and out of the Recruiting document category, which holds a summary only, in a restricted HR file `[CHECK LOCALLY: the restricted Workday document category or file location for full reports]` |
| 5 | Individualized assessment | HR | If the report shows criminal history the county may rely on, HR fills in `templates/background-check-individualized-assessment.md` (internal, never sent). See "Weighing Criminal History" below |
| 6 | Decision gate | HR leadership and the appointing authority, with the county counselor | They decide whether to propose not hiring, or withdrawing the offer, based in whole or in part on the report. If not, the hire goes ahead and no notices are needed |
| 7 | Pre-adverse notice | HR | Before taking any adverse action based in whole or in part on the report, give the applicant a copy of the report and the written description of the applicant's FCRA rights prescribed by the CFPB, "A Summary of Your Rights Under the Fair Credit Reporting Act" (15 U.S.C. 1681b(b)(3)). Cover letter: `templates/background-check-pre-adverse-notice.md`. The notice gives the applicant a chance to review the report and explain any negative information. No final decision is made yet, and the position is held open for this applicant until step 10 (county practice) |
| 8 | Waiting period | HR | Allow applicant time to dispute inaccuracies (FCRA sets no fixed period; 5 business days is common practice). The period is the county's, not a legal one: set it in written policy with the county counselor and apply it the same way to every applicant `[CHECK LOCALLY: the county's waiting period after a pre-adverse notice]` |
| 9 | Applicant response or dispute | HR, vendor | HR adds anything the applicant sends to the assessment and does not share it with the hiring manager. If the applicant says an item is wrong or not theirs, see "When the Applicant Disputes the Report" below |
| 10 | Final decision | HR leadership and the appointing authority, with the county counselor | Decided after the waiting period, with the assessment updated for any response, under the civil service or merit rules and the MOU. If the decision is to hire, HR tells the applicant and continues the hire |
| 11 | Adverse action notice | HR | After deciding, give the notice described below. Cover letter: `templates/background-check-adverse-action-notice.md` |
| 12 | Records | HR | File both letters (without the report) in the Recruiting category; keep the report, the assessment and the applicant's response in the restricted HR file; retain them as "Records and EEO" below and the county's schedule require, then dispose of them securely |

A different rule replaces the pre-adverse and adverse action notices (a single notice after the
action) for some transportation-safety positions when the applicant has dealt with the county
only by mail, telephone or computer (15 U.S.C. 1681b(b)(3)(B)); ask the county counselor
whether it could apply before relying on it.

### Weighing Criminal History

The EEOC's resources on arrest and conviction records say an employer considering a criminal
record should consider the nature and seriousness of the offense, the time that has passed since
the offense or completion of the sentence, and the nature of the job. The worksheet records each
of these for each item, with the job's essential functions from the job description. Points
from the same source:

- An arrest alone is not proof that a person committed a crime. The county may look at the conduct behind an arrest and ask the applicant to explain the circumstances.
- An employer may ask for more information about a person's criminal history, employment history, education, job training while incarcerated, family and community support, references and other rehabilitative efforts; the applicant may also tell the county about errors in the record.
- An employer that rejects everyone with a conviction from all employment opportunities is likely engaging in discrimination.

The EEOC's questions and answers on its 2012 Enforcement Guidance say a targeted screen
considers at least the nature of the crime, the time elapsed and the nature of the job (the
three factors from Green v. Missouri Pacific Railroad, 8th Cir. 1977), followed by an
opportunity for an individualized assessment for people the screen identifies; arrest records
are not probative of criminal conduct, while convictions are reliable evidence that the
conduct occurred; and a policy that excludes everyone with a criminal record is not job related
and consistent with business necessity unless federal law requires it.
`[VERIFY: the EEOC's 2012 Enforcement Guidance page itself did not open on 2026-12-18; confirm
its current status at eeoc.gov]`

The EEOC and FTC also tell employers to apply the same standards to everyone, and to be
prepared to make exceptions for problems revealed during a background check that were caused
by a disability.

Where a federal or state rule bars a record for a particular job (the PREA, the Missouri elder-care
and 192.2495 provider screening, and the Missouri closed and expunged record bullets above, and Missouri POST licensing for sworn
officers in references/public-safety-hr.md), note the rule on the worksheet; whether it applies,
and whether any local fair-chance or "ban the box" rule applies, is the county counselor's call
`[CHECK LOCALLY: state and local rules on criminal history in hiring for this position]`.

### When the Applicant Disputes the Report

If the applicant says an item is wrong, incomplete or someone else's record:

- The applicant disputes it with the consumer reporting agency. The agency must, free of charge, conduct a reasonable reinvestigation and record the current status of the disputed information or delete it, before the end of the 30-day period after it receives the dispute, which may be extended by not more than 15 additional days if the consumer sends relevant information during that period (15 U.S.C. 1681i(a)(1)).
- HR tells the vendor's contact that the applicant is disputing, keeps the disputed item and the applicant's information inside HR, and does not share them with the hiring manager or interview panel.
- HR leadership and the appointing authority hold the final decision while the dispute is open, as county policy sets `[CHECK LOCALLY: whether county policy holds the decision, and the position, until the vendor finishes its reinvestigation]`. A corrected report goes through steps 4 to 6 again.

### Adverse Action Notice Contents

The adverse action notice (oral, written or electronic; the county's letter is written) gives
the applicant the name, address and telephone number of the consumer reporting agency
(including its toll-free number if it is a nationwide agency), a statement that the agency did
not make the decision and is unable to provide the specific reasons for it, and notice of the
right to a free copy of the report from that agency if requested within 60 days after receiving
the notice and the right to dispute with the agency the accuracy or completeness of any
information in the report (15 U.S.C. 1681m(a)). If a numerical credit score was used, the
notice also discloses the score and the related information 15 U.S.C. 1681m(a)(2)(B) requires
(the range of possible scores, the key factors that adversely affected it, the date it was
created and who provided it, from 1681g(f)(1)(B)-(E)); ask the vendor whether any score was
used and for that information.

### Adverse-Action Log

Keep one restricted HR log row per applicant who reaches step 5. It holds dates and roles, never
offense details or the applicant's explanation (those stay on the worksheet).

| Field | Notes |
|---|---|
| Requisition ID and candidate ID | No name in the log |
| Vendor (consumer reporting agency) | |
| Disclosure given and authorization signed | Dates |
| Report ordered and received | Dates |
| Reviewer | HR role |
| Assessment completed | Date |
| Decision gate | Date; decision makers by role |
| Pre-adverse notice sent | Date, method, and that the report copy and the Summary of Rights were enclosed |
| Waiting period ends | Date, from county policy |
| Applicant response or dispute | Received (yes or no) and date; dispute with the agency opened and closed, with dates |
| Final decision | Date; decision makers by role |
| Adverse action notice sent | Date and method |
| Where the file is kept | Restricted location; retention end date |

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
- 15 U.S.C. 1681b(b)(1)-(3) (FCRA certification, disclosure, pre-adverse notice), 2024 edition, read 2026-12-18: https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap41-subchapIII-sec1681b.htm
- 15 U.S.C. 1681m(a) (FCRA adverse action notice) and 1681j(b) (free report after adverse notice), 2024 edition, read 2026-12-18: https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap41-subchapIII-sec1681m.htm
- 15 U.S.C. 1681i(a)(1) (FCRA reinvestigation of disputed information), 2024 edition, read 2026-12-18: https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap41-subchapIII-sec1681i.htm
- CFPB, A Summary of Your Rights Under the Fair Credit Reporting Act, read 2026-12-18: https://files.consumerfinance.gov/f/documents/bcfp_consumer-rights-summary_2018-09.pdf
- EEOC, Arrest and Conviction Records: Resources for Job Seekers, Workers and Employers, read 2026-12-18: https://www.eeoc.gov/arrestandconviction
- EEOC, Questions and Answers about the EEOC's Enforcement Guidance on the Consideration of Arrest and Conviction Records, read 2026-12-18: https://www.eeoc.gov/laws/guidance/questions-and-answers-about-eeocs-enforcement-guidance-consideration-arrest-and
- EEOC and FTC, Background Checks: What Employers Need to Know, read 2026-12-18: https://www.eeoc.gov/laws/guidance/background-checks-what-employers-need-know
