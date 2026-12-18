# Request to Fill

> **Draft for HR or counsel review — not legal advice.** An internal intake form, not a letter. Check the approval chain, the
> posting types and the county's hiring freeze or vacancy-savings rules before departments use it.

| Field | Value |
|---|---|
| Purpose | Collects, in one place and before a requisition is opened, what HR needs to recruit into a position: the position and its funding, the vacancy reason, the board approval, Finance's budget confirmation, the job profile, the posting type and the approvals. |
| When to use | Every time a department asks HR to fill a position: a vacancy, a new position after the governing body approved it, a reclassified position, or a temporary or seasonal position. Not for creating a position (that needs approval first and goes to HR under `Staffing > Create Position`), and not for a pay or classification decision. |
| Who signs | Department head (requests), with the Finance or budget officer, HR and the appointing authority approving in section 11 |
| Category | routine |
| Missouri only | No |
| Records category | Recruiting |
| Ledger facts | none |

## Letter

```letter
Draft for HR or counsel review — not legal advice. Remove this line before sending.

REQUEST TO FILL (INTERNAL FORM)

Date submitted: [DATE]
Submitted by: [DEPARTMENT HEAD TITLE]
Department: [DEPARTMENT]
Workday requisition ID (HR adds it once the requisition exists): [REQUISITION ID]

1. POSITION

Position ID: [POSITION ID]
Position title: [POSITION TITLE]
Department or supervisory organization: [DEPARTMENT OR SUPERVISORY ORGANIZATION]
Fund and cost center: [FUND AND COST CENTER; ONE LINE PER FUNDING SOURCE IF SPLIT]
Grant, if grant-funded: [GRANT NAME, OR "Not grant-funded"]
Position or funding end date: [DATE, OR "None"]
FTE: [BUDGETED FTE]

2. VACANCY REASON

- [ ] Resignation
- [ ] Retirement
- [ ] New position (governing body approval in section 3)
- [ ] Reclassification (the position's class changed; reclassification approval in section 3)
- [ ] Temporary or seasonal
- [ ] Other: [DESCRIBE]

Incumbent's last day: [DATE, OR "Not applicable"]
(No incumbent name, reason for leaving or other personal details on this form.)

3. AUTHORIZATION

Position approved by: [GOVERNING BODY NAME] (the governing body: board or commission)
Approval reference: [MEETING DATE AND AGENDA ITEM, MINUTES OR ORDER REFERENCE]
Overfill (filling before the incumbent leaves): [NOT AN OVERFILL, OR THE APPROVAL REFERENCE]

4. FINANCE BUDGET CONFIRMATION (FINANCE COMPLETES)

Position on Finance's authorized position list: [YES OR NO]
Position ID, FTE and fund match that list: [YES, OR DESCRIBE THE MISMATCH]
Funded for the current fiscal year: [YES OR NO]
Fiscal year funded through: [FISCAL YEAR]
Hiring freeze or vacancy-savings hold on this position: [NONE, OR DESCRIBE IT AND WHO MAY RELEASE IT]
Hold released by: [ROLE AND DATE, OR "No hold"]
Confirmed by: [BUDGET OFFICER OR FINANCE ROLE]
Date confirmed: [DATE]

5. JOB PROFILE (FROM WORKDAY; NOT CHOSEN ON THIS FORM)

Job profile name and code: [JOB PROFILE NAME AND CODE]
Pay grade (compensation grade on the job profile): [PAY GRADE AS ON THE JOB PROFILE]
FLSA status (FLSA designation on the job profile): [EXEMPT OR NON-EXEMPT, AS ON THE JOB PROFILE]
Civil service status: [CLASSIFIED OR UNCLASSIFIED, AS ON THE JOB PROFILE OR POSITION]
EEO-4 category (EEO Job Category on Job Profile): [AS ON THE JOB PROFILE]
Bargaining unit: [UNIT, OR "Not represented", AS ON THE POSITION]
Job profile current (duties still match the class specification): [YES, BY HR ROLE AND DATE]

The pay grade and FLSA status are copied from the job profile. If the department believes
either is wrong for the work, HR opens a classification review before the requisition; this
form does not change them.

6. POSTING TYPE (HR COMPLETES UNDER THE CIVIL SERVICE OR MERIT RULES)

- [ ] Open competitive
- [ ] Promotional or internal
- [ ] Transfer
- [ ] Referral from an existing eligibility list
- [ ] Other the rules allow: [DESCRIBE]

Rule applied: [CIVIL SERVICE OR MERIT RULE, MOU ARTICLE OR POLICY SECTION]
Posting period: [AS THE RULE SETS IT]
Selected by: [HR ROLE]
Date: [DATE]

7. HIRING RANGE AND PLACEMENT

Range for the pay grade: minimum [RANGE MINIMUM], maximum [RANGE MAXIMUM]
Expected hiring rate: [RANGE MINIMUM OR ENTRY STEP, AS THE PAY POLICY SETS IT]
Any offer above the range minimum or entry step: HR completes the pay placement worksheet
and its approvals before the offer.

8. TIMING

Requested posting date: [DATE]
Requested start date: [DATE]

9. EQUAL OPPORTUNITY

[COUNTY NAME] is an equal opportunity employer. Any preference in selection applies only
where the county's ordinance or civil service rules adopt it, and exactly as written.
No candidate names on this form.

10. POSITION-CONTROL CHECK (HR COMPLETES)

Before opening the requisition:

- [ ] Position exists in Workday and is approved (sections 1 and 3)
- [ ] Funded for the current fiscal year, confirmed by Finance (section 4)
- [ ] Vacant, or approved to overfill (sections 2 and 3)
- [ ] Job profile current, with pay grade, FLSA status and EEO-4 category as on the job
      profile (section 5)
- [ ] No hiring freeze or vacancy-savings hold, or its release recorded (section 4)

Result: [ALL CHECKS MET, OR "On hold" AND THE CHECK THAT FAILED]
Checked by: [HR ROLE]
Date checked: [DATE]

After opening (same day):

- [ ] Requisition [REQUISITION ID] opened under `Recruiting > Create Job Requisition`,
      linked to position ID [POSITION ID]: [HR ROLE], [DATE]

11. APPROVALS

- [ ] Department head: [ROLE], [DATE]
- [ ] Finance or budget officer: [ROLE], [DATE]
- [ ] Human resources: [ROLE], [DATE]
- [ ] Appointing authority: [ROLE], [DATE]

Attach this form to the job requisition in Workday.
```

## Notes for HR

- **Internal record.** The "letter" block holds the form so it can be copied out in one piece.
  It is not sent to a candidate. File it with the requisition as a Recruiting record.
- **What the form decides: nothing.** Whether to fund, approve, reclassify or fill a position,
  and which posting type applies, are decided by the department head or appointing authority,
  the Finance or budget officer, the governing body and HR under the civil service or merit
  rules, the MOU and county policy. The form records their answers and dates.
- **Position control first.** Section 10 is the per-requisition checklist in
  references/recruiting.md, "Per-Requisition Position-Control Checklist". If any box in the
  before-opening part stays empty, the requisition is not opened (by HR or by the hiring manager): return the form to the
  department with the reason.
  The quarterly reconciliation in references/hr-budget-finance.md, "Position Control
  Reconciliation", still runs; this form catches problems one requisition at a time between
  reconciliations.
- **Where the requisition fields come from.** references/recruiting.md, "Create Job
  Requisition Playbook", maps each requisition field to the position, the job profile or this
  form. Open the requisition under `Recruiting > Create Job Requisition`, linked to the position
  ID in section 1. The hiring manager's view of the same steps is
  templates/job-aids/manager-start-requisition.md.
- **Pay grade and FLSA status.** They come from the job profile (references/job-classification.md,
  "Classification Components"). A department that wants a different grade or exempt status to
  attract applicants is asking for a classification review, not a requisition change: use the
  reclassification steps and templates/reclassification-analysis-memo.md, with FLSA questions
  to the county counselor.
- **Placement.** Section 7 is a range, not an offer. An above-minimum hire uses
  templates/pay-placement-worksheet.md and references/compensation.md, "Placement Worksheet".
- **New positions.** A new position goes to the governing body first, with
  templates/board-memo-new-position.md and the costing in references/hr-budget-finance.md.
  Missouri counties: budget amendment questions go to the budget officer and the county
  counselor; see "Missouri — County Budget Law and Open Meetings for Board Memos" in
  references/hr-budget-finance.md.
- **County specifics.** Posting types, posting periods, the eligibility-list rule, overfill
  approval and any hiring freeze or vacancy-savings hold are the county's own.
  [CHECK LOCALLY: civil service or merit rules, MOU, the budget officer's hold and release
  process, and the Workday requisition fields in your tenant]
- **Privacy.** The incumbent's last day is the only incumbent detail the form needs. Keep
  names, reasons for leaving and any medical or disciplinary information off it.
