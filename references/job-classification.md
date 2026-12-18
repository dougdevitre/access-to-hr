# Job Classification & Reclassification — Workday County HR Reference

## Overview

Job classification is the backbone of county government HR. Every position is assigned a
classification (job title + specification) that defines duties, required qualifications,
and pay grade. Getting classifications right affects pay equity, civil service eligibility,
FLSA status, union jurisdiction, and budget. Workday manages the classification structure
through Job Profiles linked to Compensation Grades.

---

## Classification System Architecture

### How Classification Maps to Workday

```
Civil Service Classification Spec
    → Workday Job Profile
        → Workday Job Family (grouping)
            → Compensation Grade (pay range)
                → Position (specific authorized slot)
                    → Worker (the person in that position)
```

Every change at the classification spec level should be reflected in the Workday Job Profile.

### Classification Components

| Component | Definition | Workday Field |
|---|---|---|
| Classification title | Official job title | Job Profile Name |
| Class code | Numeric identifier | Job Profile Code |
| Class specification | Duties, quals, examples of work | Job Profile Description or attachment |
| Pay grade | Compensation range assigned | Compensation Grade |
| FLSA status | Exempt / Non-Exempt | FLSA Designation on Job Profile |
| EEO category | EEO-4 job category | EEO Job Category on Job Profile |
| Bargaining unit | Union affiliation (if any) | Custom field or Position Management |
| Civil service status | Classified / Unclassified | Custom field on Job Profile or Position |

---

## Classification Audit Process

### When to Audit

- **Annually** — review all job profiles against actual duties being performed
- **When MOU changes** — new pay grades or title changes must be reflected in Workday
- **When reorganizing** — mergers, splits, or restructuring require classification review
- **When new work emerges** — technology change creating new duties → possible new classification

### Audit Steps

1. Pull **Job Profile List** from Workday (Reports > Staffing > All Job Profiles)
2. Compare each profile to the official classification specification (HR or Civil Service Commission maintains these)
3. Flag discrepancies:
   - Workday pay grade ≠ board-approved pay grade
   - FLSA status not set or incorrect
   - EEO category blank or wrong
   - Duties in spec significantly different from what employees actually do
4. Correct discrepancies in Workday (change Job Profile fields)
5. Document changes made

---

## Reclassification Process

A reclassification occurs when:
- An employee's duties have expanded beyond their current classification ("upward reclassification")
- An employee's duties have contracted ("downward reclassification" — rare but occurs in RIFs)
- A classification title/spec is being revised for all incumbents ("reclass of the class")

### Reclassification Request Workflow

**Step 1: Request initiated**
- Employee or supervisor submits reclassification request with:
  - Current classification and duties
  - Description of new/changed duties (using Position Description Questionnaire, PDQ)
  - Justification for why current class no longer fits
  - Supervisor signature
- HR logs it in the Reclassification Tracker (below) and starts the clock

**Step 2: HR desk audit**
- HR Analyst reviews PDQ
- Compares to current class spec and candidate classes
- May conduct interview with employee and supervisor
- Determines: justified / not justified / needs more information

**Step 3: Civil service or classification review** (if applicable)
- In counties with a Civil Service Commission or Classification Review Committee:
  submit recommendation for formal approval

**Step 4: Implement in Workday** (if approved)
- Navigate: Staffing > Change Job
- Select: Change Job Reason = Reclassification
- Update: Job Profile, Compensation Grade, FLSA status
- Effective date: typically first day of next pay period

**Step 5: Pay adjustment**
- Determine new pay rate within new grade (usually step 1 of new grade, or maintain current pay if already above)
- Process via Compensation > Request Compensation Change

**Step 6: Civil service notification** (if applicable)
- Some civil service systems require employee to take a new exam or be placed on an eligibility list for the new classification

### Workday Change Job — Required Fields for Reclassification

| Field | What to Enter |
|---|---|
| Effective Date | First day of next pay period |
| Reason | Reclassification (use standardized reason code) |
| Job Profile | New classification |
| Business Title | Update if different from job profile name |
| Compensation Grade | New grade tied to new classification |
| FLSA Status | Verify — may change (e.g., non-exempt promoted to exempt manager) |
| Default Weekly Hours | Verify — should match new classification |

### Reclassification Is About the Position, Not the Person

A reclassification asks one question: do the duties the position is now assigned, on a
continuing basis, fit a different class specification? It is not a reward for good work, a
retention raise or a way around a pay freeze, and an employee doing the same duties very well
is not a reclassification. Keep performance ratings, discipline and personal circumstances out
of the request, the tracker, the analysis memo and the board memo. If the real issue is pay for
performance, retention or temporary extra duties, use the county's merit increase, retention or
temporary assignment pay rules instead (merit cycle: references/compensation.md).

### Reclassification Tracker

Track every request from receipt to close in one place, so HR can report turnaround and
department heads can see where a request stands. One row per request (a "reclass of the class"
covering several positions gets one row, with the positions listed).

| Field | What to record |
|---|---|
| Request ID | County-assigned number, unique per request |
| Position and employee | Position number and current class; incumbent name only in a restricted view (the tracker is about the position) |
| Department | Department and division |
| Requester | Employee, supervisor, department head or HR (who started it) |
| Request date | Date HR received a complete request |
| PDQ received date | Date the signed Position Description Questionnaire (PDQ) arrived; the clock for HR's review usually starts here |
| Desk audit date | Date of the HR interview or site review, or "Not needed" |
| Analyst | HR analyst assigned |
| Comparison classes | Current class and each candidate class reviewed |
| Recommendation | Reclassify up / reclassify down / no change / new class needed / more information needed |
| FLSA status check | Exempt or non-exempt in the current and proposed class, and whether the change would switch it (see "Classification and FLSA" below) |
| Cost estimate | First-year (prorated) and annual cost from Finance, using the fields in references/hr-budget-finance.md, "Costing Changes for the Board" |
| Department head sign-off | Date the department head signed the recommendation, or the date they declined |
| Bargaining unit | Current and proposed unit, or "Not represented"; date labor relations reviewed it |
| Board or governing body date | Agenda date, if the governing body or pay policy requires approval (memo: `templates/board-memo-reclassification.md`); action taken and date |
| Effective date | Date the change takes effect (usually the first day of a pay period) |
| Status | Received / PDQ pending / in analysis / desk audit / with department head / with Finance / with civil service or classification committee / on board agenda / approved / denied / withdrawn / implemented |
| SLA clock | Days in the current stage and days since the request date, with the county's target for each stage (below) |
| Close date and outcome | Date the Workday Change Job completed, or the date the request was denied or withdrawn |

**SLA clock (county-set targets).** This skill does not set day counts for reclassification
stages. The county decides them in policy, a civil service rule or an MOU. Write each target
down before reporting on it:

| Stage | Clock starts | Clock stops | County target |
|---|---|---|---|
| Intake | Request received | Complete PDQ received | [COUNTY-SET TARGET] |
| HR analysis | Complete PDQ received | Recommendation written | [COUNTY-SET TARGET] |
| Department head review | Recommendation sent | Sign-off or decline | [COUNTY-SET TARGET] |
| Finance costing | Sent to Finance | Cost estimate returned | [COUNTY-SET TARGET] |
| Committee or board | Sent for approval | Action taken | Set by the meeting calendar and agenda deadline |
| Implementation | Approval | Workday Change Job completed | [COUNTY-SET TARGET] |

Pause the clock (and record why) while HR waits on the requester for a missing PDQ or
information. The overall turnaround measure is the "Reclassification requests processed"
row in Classification KPIs below; set its target from the county's own baseline
(references/hr-kpi-baseline.md, "Setting a Baseline").

**Where to track it in Workday.** Workday's Change Job records the reclassification once it
is approved; the request and analysis stages usually happen before any business process
starts. Counties track them in a custom object on the position, a case or ticket in an HR case
tool, or a controlled spreadsheet, and report from that. `[CHECK LOCALLY: whether your tenant
has a custom object, case type or report for reclassification requests, and its name — Workday
administrator]` Whatever the tool, restrict who can see the incumbent's name and keep the
tracker free of performance information.

### Reclassification Analysis Memo

The analysis memo is HR's internal write-up of the review: it records what HR compared and
why it recommends what it does. It is not the board memo. The board memo
(`templates/board-memo-reclassification.md`) summarizes the result for the governing body and
carries the cost table; the analysis memo is the evidence behind it and stays in the
classification file. Use `templates/reclassification-analysis-memo.md`. It covers:

1. **Request** — request ID, position number, current class and grade, department, requester,
   dates from the tracker
2. **Sources reviewed** — PDQ, desk audit notes, current and candidate class specifications,
   organization chart
3. **Duties comparison** — a table of each major duty with the share of time from the PDQ, and
   which class specification it matches (current or proposed). Count only duties assigned on a
   continuing basis, not temporary or occasional ones
4. **Classification factors** — the factors in the county's own classification plan (for
   example, complexity, decision-making, supervision exercised and received, scope and impact,
   knowledge required, working conditions), rated for the current and proposed class. Use the
   county's plan and point factors if it has them; do not import another plan's factors
5. **FLSA exemption check** — whether the proposed class is exempt or non-exempt, tested on
   duties and salary, never title: "A job title alone is insufficient to establish the exempt
   status of an employee" (29 CFR 541.2). Use the table in "Classification and FLSA" below, and
   send any change in exempt status to the county counselor before it takes effect
6. **Internal equity and compression** — other positions in the current and proposed class
   (are their duties the same?), the effect on the supervisor's pay and on peers (the
   "Compression and Inversion" table in references/compensation.md), and the placement rule
   for an upward reclassification
7. **Bargaining-unit impact** — whether either class is represented, whether the move changes
   units, and any notice or meet-and-confer owed under the MOU (references/labor-relations.md,
   "The 'Notice and Meet-and-Confer' Protocol")
8. **Recommendation** — reclassify, no change, a different class, or a new class; the proposed
   grade and placement; the effective date
9. **Cost** — point to the board memo's cost table (first-year prorated and annual cost by
   line, from Finance) rather than recomputing it here

Write about the position. A sentence like "the incumbent is an excellent employee" does not
belong in either memo.

---

## Position Description Questionnaire (PDQ)

The PDQ is the foundation of classification analysis. HR should maintain a standard county PDQ form. Key sections:

**Section 1 — Basic Information**
- Position title, department, supervisor, date

**Section 2 — Position Summary**
- 2–3 sentences describing the primary purpose of the position

**Section 3 — Essential Functions**
- List each major duty with estimated % of time
- Each duty should be specific enough that a stranger could understand what is done
- ADA NOTE: these are the essential functions for reasonable accommodation analysis. Under the EEOC's ADA rules, "written job descriptions prepared before advertising or interviewing applicants for the job" are evidence of whether a function is essential, alongside the employer's judgment, time spent, and other factors (29 CFR 1630.2(n)(3)) — so keep PDQs and class specs current before you recruit

**Section 4 — Minimum Qualifications**
- Education, experience, licensure, certifications required to perform the job
- Distinguish "required" from "preferred" — "required" must be applied consistently

**Section 5 — Working Conditions**
- Physical demands, environment, equipment used
- ADA NOTE: these form the basis of physical requirement analysis for accommodations

**Section 6 — Supervision**
- Who does this position report to?
- Does this position supervise others? How many? What type of supervision?

**Section 7 — Signatures**
- Employee, supervisor, department head, HR

---

## New Classification Creation

When no existing classification fits a new role:

1. Write a draft class specification:
   - Title (follow county naming conventions)
   - General definition (1–2 sentences)
   - Distinguishing characteristics (how is this different from similar classes?)
   - Examples of duties (not exhaustive — use "such as" and "including but not limited to")
   - Minimum qualifications
   - Knowledge, skills, and abilities (KSAs)

2. Assign a pay grade:
   - Compare to similar positions in the county (internal equity)
   - Survey market data for the role (external competitiveness)
   - Determine exempt/non-exempt status under FLSA

3. Get approval:
   - Civil service commission or classification review board
   - Finance (budget authority for the pay grade)
   - Board (if new classification requires board action per charter)

4. Create in Workday:
   - Navigate: Staffing > Job Profiles > Create Job Profile
   - Complete all fields including EEO category and FLSA status
   - Assign to correct job family
   - Link to compensation grade

---

## Broadband vs. Step Classification Systems

### Step System (Most Common in County Government)

- Each grade has defined steps (e.g., Steps 1–10)
- Employee starts at Step 1 (or as specified by MOU for lateral transfers)
- Advances one step per year (merit or automatic per MOU)
- Pay within a step is the same for all incumbents at that step → no manager discretion
- Transparent and defensible; limited pay flexibility

#### Workday Configuration
- Create a Salary Plan with defined step amounts per grade
- Configure step advancement rules (automatic or merit-based)
- Workday auto-calculates step increase dates based on hire/last-advance date

### Broadband System (Less Common)

- Each grade has min/mid/max only; no defined steps
- Manager has discretion to pay anywhere within the band
- More flexible for recruiting and retention; harder to defend for pay equity

#### Workday Configuration
- Configure as a standard Compensation Grade with min/mid/max
- Enable Workday Pay Range Guideline (optional; provides recommended pay within range based on performance/tenure)

---

## Classification and FLSA — Critical Intersection

### Common FLSA Misclassification in County Government

| Role | Common Error | Correct Analysis |
|---|---|---|
| "Senior Clerk" | Classified exempt based on title | Non-exempt unless duties + salary tests met; "Job titles do not determine exempt status" (DOL Fact Sheet #17A) |
| Department admin assistant to director | Treated as exempt | Non-exempt unless performing exempt-level work |
| Working supervisor (supervisor who also does frontline work) | Exempt assumed | May be non-exempt if management is not primary duty; a working supervisor whose primary duty is nonexempt work "does not become exempt merely because" they sometimes direct others (29 CFR 541.106(c)) |
| IT analyst | Often misclassified non-exempt | May be exempt under the computer employee exemption if the primary duty is systems analysis, programming or similar work listed in 29 CFR 541.400(b), and pay is on a salary or fee basis at the 541.600 level or hourly at not less than $27.63 an hour (29 CFR 541.400(b)) |
| Social worker / case manager | Varies | Learned professional exemption requires a primary duty of work requiring advanced knowledge in a field of science or learning "customarily acquired by a prolonged course of specialized intellectual instruction"; the appropriate academic degree is the "best prima facie evidence" (29 CFR 541.301(a), (d)). Check whether the class spec requires a specialized degree, plus the salary test |
| Engineer | Exempt | Engineering is listed as a "field of science or learning" (29 CFR 541.301(c)); verify the degree requirement in the class spec and the salary test |

**Salary level — check before relying on any exemption.** As of 2026-12-18 the printed CFR and DOL's own pages disagree:
- The annual CFR edition (2025-07-01) of 29 CFR 541.600(a) prints $844/week from July 1, 2024 and
  $1,128/week from January 1, 2025 — figures from the 2024 overtime rule. That rule was "SET ASIDE and VACATED" nationwide on
  November 15, 2024 (*State of Texas v. U.S. Department of Labor*, No. 4:24-cv-499-SDJ (E.D. Tex.),
  Dkt. 76, read on govinfo.gov 2026-12-17) `[VERIFY: any later appeal, rulemaking or CFR correction — Federal Register and govinfo CFR; DOL's Salary Levels page, read 2026-12-18, does not mention one]`
- DOL's Salary Levels page (read 2026-12-18) lists the "Standard Salary Level" as "$684 per week (equivalent to a $35,568 annual salary)",
  and DOL WHD Fact Sheet #17A (revised September 2019, read 2026-12-18) states it
  as "not less than $684 per week"

Confirm the current enforced figure with the county counselor before classifying a position as exempt.

> When in doubt on FLSA status, consult county counsel. Misclassifying a non-exempt employee
  as exempt means unpaid overtime claims going back 2 years, or 3 years for a willful violation
  (29 U.S.C. 255(a)).

---

## Classification KPIs

| KPI | Target | Source |
|---|---|---|
| Job profiles with EEO category assigned | 100% | Job Profile audit report |
| Job profiles with FLSA status assigned | 100% | Job Profile audit report |
| Reclassification requests processed within 60 days | >90% | HR case tracking |
| Classification specs last reviewed | Within 3 years for all specs | Classification spec log |
| Positions where job profile doesn't match actual duties | 0 (ongoing audit) | Annual desk audit results |
| FLSA reclassification liability identified | $0 (resolved) | FLSA audit |

---

## Sources

Checked 2026-12-17.

- 29 CFR 541.600 (amount of salary required), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/541?sectionnum=600&year=mostrecent
- 29 CFR 541.2 (job titles insufficient), annual edition 2025-07-01, read 2026-12-18: https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol3/xml/CFR-2025-title29-vol3-sec541-2.xml
- 29 CFR 541.400 (computer employees), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/541?sectionnum=400&year=mostrecent
- 29 CFR 541.301 (learned professionals), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/541?sectionnum=301&year=mostrecent
- 29 CFR 541.106 (concurrent duties), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/541?sectionnum=106&year=mostrecent
- 29 CFR 1630.2 (ADA definitions; essential functions), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/1630?sectionnum=2&year=mostrecent
- 29 U.S.C. 255 (FLSA statute of limitations), read 2026-12-17: https://www.govinfo.gov/link/uscode/29/255?link-type=html
- DOL WHD, Fact Sheet #17A (revised September 2019), read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime
- DOL WHD, Earnings thresholds (Salary Levels page), read 2026-12-18: https://www.dol.gov/agencies/whd/overtime/salary-levels
