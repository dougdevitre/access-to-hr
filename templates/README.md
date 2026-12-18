# Letter and Notice Templates — Workday County HR

> **Draft for HR or counsel review — not legal advice.** These templates are starting points
> for county HR staff. Every letter is a draft until HR (and, where the header says so, the
> county counselor) has reviewed it for the county's policies, MOUs and the facts of the case.

HR staff write the same letters many times a month. A shared format keeps them consistent,
privacy-safe and auditable. Use a template here when someone asks for a letter or notice
(the **Draft a Letter or Notice** shape in `references/response-templates.md`). If no template
fits, follow the same header and rules when drafting one.
For a printable one-page job aid (a step sheet for managers, supervisors, new hires or HR),
see "Job aids" below.

## What a template is not

- **Not an official form.** Never recreate a government form. Point to the official one:
  the DOL FMLA notices (WH-381 eligibility notice, WH-382 designation notice) at dol.gov, and
  Form I-9 at uscis.gov. COBRA election notices come from the plan or its administrator; a
  letter may say a notice is coming, but does not reproduce it.
- **Not a decision.** A template never decides whether to hire, discipline or separate
  someone. Those decisions belong to HR leadership and the county counselor.
- **Not a place for medical detail.** Ask only for what the process needs. No diagnoses.

## The standard header

Every template file starts with its title, the banner and a header table, in this order:

```
# [TEMPLATE TITLE]

> **Draft for HR or counsel review — not legal advice.** [ONE LINE ON WHAT TO CHECK]

| Field | Value |
|---|---|
| Purpose | [WHAT THE LETTER DOES] |
| When to use | [THE SITUATION, AND WHEN NOT TO USE IT] |
| Who signs | [ROLE, NEVER A NAME] |
| Category | [routine, discipline or separation] |
| Missouri only | [Yes or No] |
| Records category | [A CATEGORY FROM references/records-management.md] |
| Ledger facts | [FACT IDS FROM facts/ledger.json, OR none] |
```

Then a `## Letter` section holding the letter in a fenced block whose info string is
`letter`, and a `## Notes for HR` section.

### Field rules

| Field | Rule |
|---|---|
| Banner | The line "Draft for HR or counsel review — not legal advice" appears in the file, and as the first line inside every `letter` block. The internal lines at the top of a letter (the banner, and the counsel-review line when there is one) come first, together, and the last of them ends with "Remove this line before sending." or, when there are two, "Remove these lines before sending." Put no other instructions inside the letter. |
| Who signs | A role (HR Director, Hiring Manager, Custodian of Records). Never a person's name. |
| Category | `routine`, `discipline` or `separation`. A discipline or separation template also carries the counsel-review line: "Have the county counselor review this draft before it is sent." |
| Missouri only | `Yes` when the template cites Missouri law (RSMo, the Sunshine Law, LAGERS, MHRA, MCHR, POST). Such a template says "Missouri" in its title and inside the letter itself, because the letter is copied out without its heading. |
| Records category | One of the Document Categories in `references/records-management.md`: General HR, Confidential — Medical, Confidential — Investigation, Disciplinary, Recruiting, Benefits, Certifications or Payroll. |
| Ledger facts | Every deadline, figure and legal citation in the template is a fact in `facts/ledger.json`, and that fact lists the template in its `files`, so `scripts/check-facts.mjs` catches any drift. One of the fact's match strings must be the template's own wording of the figure or deadline (a bare citation is not enough), and a spelled-out deadline such as "the third business day" counts as the figure 3. Write `none` when the template states no figure or citation. |

### Placeholder rules

- Fill-in fields use **[UPPER CASE IN SQUARE BRACKETS]** only: `[EMPLOYEE NAME]`, `[DATE]`,
  `[POSITION TITLE]`, `[EMAIL]`, `[PHONE]`. No `{curly}` or `<angle>` fields, no `XXX`, no
  blank lines of underscores.
- No real or realistic people: no names, Social Security numbers, email addresses or phone
  numbers. A phone number may appear only if it is a verified fact in `facts/ledger.json`.
- Checklists may use `- [ ]` boxes.

## The starter set

| Template | Category | Missouri only |
|---|---|---|
| `templates/interview-invitation.md` | routine | No |
| `templates/conditional-offer-letter.md` | routine | No |
| `templates/accommodation-meeting-invitation.md` | routine | No |
| `templates/accommodation-request-acknowledgment.md` | routine | No |
| `templates/accommodation-interactive-meeting-notes.md` | routine | No |
| `templates/accommodation-medical-inquiry.md` | routine | No |
| `templates/accommodation-decision-record.md` | routine | No |
| `templates/accommodation-follow-up.md` | routine | No |
| `templates/sunshine-request-acknowledgment.md` | routine | Yes |
| `templates/separation-benefits-information-letter.md` | separation | No |
| `templates/separation-confirmation-letter.md` | separation | No |
| `templates/resignation-acknowledgment.md` | separation | No |
| `templates/missouri-death-in-service-family-letter.md` | separation | Yes |
| `templates/records-request-delay.md` | routine | Yes |
| `templates/records-request-cost-estimate.md` | routine | Yes |
| `templates/records-request-fulfilled.md` | routine | Yes |
| `templates/records-request-partially-closed.md` | routine | Yes |
| `templates/board-memo-new-position.md` | routine | No |
| `templates/board-memo-reclassification.md` | routine | No |
| `templates/board-memo-new-classification.md` | routine | No |
| `templates/board-memo-pay-plan-amendment.md` | routine | No |
| `templates/pay-placement-worksheet.md` | routine | No |
| `templates/job-change-confirmation-letter.md` | routine | No |
| `templates/reclassification-analysis-memo.md` | routine | No |
| `templates/fmla-eligibility-notice-cover-letter.md` | routine | No |
| `templates/fmla-certification-request-letter.md` | routine | No |
| `templates/fmla-certification-cure-letter.md` | routine | No |
| `templates/fmla-designation-notice-cover-letter.md` | routine | No |
| `templates/investigation-plan.md` | routine | No |
| `templates/investigation-interview-outlines.md` | routine | No |
| `templates/investigation-report.md` | routine | No |
| `templates/investigation-closeout-complainant.md` | routine | No |
| `templates/investigation-closeout-respondent.md` | routine | No |
| `templates/complaint-intake-form.md` | routine | No |
| `templates/complaint-intake-supervisor-forward.md` | routine | No |
| `templates/litigation-hold-notice.md` | routine | No |
| `templates/litigation-hold-release-notice.md` | routine | No |
| `templates/coaching-note.md` | routine | No |
| `templates/performance-improvement-plan.md` | routine | No |
| `templates/discipline-pre-disciplinary-notice.md` | discipline | No |
| `templates/discipline-written-reprimand.md` | discipline | No |
| `templates/discipline-suspension-notice.md` | discipline | No |
| `templates/grievance-step-response.md` | routine | No |
| `templates/request-to-fill.md` | routine | No |
| `templates/probation-outcome-record.md` | routine | No |
| `templates/background-check-individualized-assessment.md` | routine | No |
| `templates/background-check-pre-adverse-notice.md` | routine | No |
| `templates/background-check-adverse-action-notice.md` | routine | No |

The two separation letters added with the checklists by separation type in
references/offboarding-separation.md ("Separation Checklists by Type") carry out a separation
that has already been decided; neither decides one. `templates/resignation-acknowledgment.md`
acknowledges receipt of a resignation and the last day as the employee gave it, in neutral
words; whether a resignation needs acceptance, whether the county may set an earlier last day
and whether the employee may withdraw it are decided by the appointing authority with HR
leadership under county policy and the MOU, and the letter holds only a placeholder for
wording they approve. `templates/separation-confirmation-letter.md` confirms the last day, the
final pay date, when coverage ends, that a COBRA notice will follow from the plan
administrator, and how to return county property, for any separation except a death (the family
letter in references/death-in-service.md is used instead); for an involuntary separation, a
layoff or job abandonment it goes out only after the decision notice. Final pay timing, coverage
end dates and leave payout are placeholders the county fills from its own rules, and neither
letter states a legal figure, deadline or citation. Both carry the counsel-review line and are
filed as General HR.

The six `accommodation-*` templates are the accommodation kit behind the Interactive Process
Steps in references/employee-relations.md: the request acknowledgment (variants for a
disability, pregnancy-related or religious request), the meeting invitation, internal meeting
notes, a medical inquiry (cover letters for ADA and PWFA requests and a provider questionnaire
limited to the functional limitation, how long it is expected to last, the job functions
affected and the changes that would help, with the GINA safe-harbor notice word for word; never
for a religious request), the decision record and decision letter (options considered and
reasons, the undue-hardship standard for each request type; the letter carries the
counsel-review line even though it is routine) and the follow-up check-in. None has a diagnosis
field. They are filed as Confidential — Medical (a religious request's records hold no medical content but go in the same
restricted location, the closest category available), and the restricted accommodation tracker that links to them is specified
in references/employee-relations.md, "Accommodation Tracker (Restricted)". The acknowledgment,
decision and follow-up timing are county practice targets, not legal deadlines.

The five Missouri records-request letters (the acknowledgment and the four `records-request-*`
letters) follow the workflow in `references/open-records-requests.md`. The partially-closed
letter carries the counsel-review line even though it is routine: it reports a closure that only
the custodian of records and the county counselor may decide, and it cites the provision they
selected as a placeholder.

The four `board-memo-*` templates are agenda memos to the governing body for position and pay
actions: a new position, a reclassification, a new classification and a pay plan amendment.
They use the same header and banner; the `letter` block holds the memo. Each memo's cost table
uses the fields in references/hr-budget-finance.md, "Costing Changes for the Board", with
first-year (prorated) and annual cost by line, and every rate is a placeholder except the
employer Social Security and Medicare rates, which are ledgered. Each ends with the placeholder
"[MOTION LANGUAGE — CONFIRM FORMAT WITH THE COUNTY CLERK/COUNSELOR]": a memo asks for an
action, never adopts an ordinance and never promises approval. They are state-neutral; Missouri
budget-law and open-meeting notes are in the Missouri section of references/hr-budget-finance.md.

`templates/pay-placement-worksheet.md` is an internal HR worksheet, not a letter: it records the
placement rule, the math, the equity and FLSA checks and the approvals for a promotion,
transfer, move to a lower grade, acting assignment, reclassification or above-minimum hire,
and is attached to the Workday business process. It uses the same header and banner so the
same checks apply; the `letter` block holds the worksheet. The guidance behind it is in
references/compensation.md, "Placement Worksheet".

`templates/job-change-confirmation-letter.md` is the letter to the employee that confirms an
approved promotion, lateral transfer, voluntary demotion made at the employee's own request, or
acting or out-of-class assignment. One letter covers all four: HR checks the kind of change and
keeps the paragraphs marked for it (promotional probation with return rights only as the rules
provide, the confirmation that a voluntary demotion was the employee's request, the acting
assignment's start and end dates, a plain-language paragraph when FLSA status changes, and a
contact for union questions when the bargaining unit changes). Every rate, class, date and
status comes from the completed pay placement worksheet and the approved Change Job business
process, and the letter is sent only after those approvals. It never confirms a demotion the
county imposes: that is discipline, under references/performance.md and the discipline notice
templates, with HR leadership and the county counselor. It states no legal figure or citation
and is filed as General HR.

`templates/reclassification-analysis-memo.md` is HR's internal memo behind a reclassification
board memo: the duties comparison with share of time, the county's classification factors, the
FLSA exemption check, internal equity and compression, bargaining-unit impact and the
recommendation. It points to the board memo's cost table instead of costing the change itself,
and it describes the position's duties, not the incumbent's performance (see "Reclassification
Analysis Memo" in references/job-classification.md).

The four `fmla-*` letters are the FMLA notice packet, in the order of
references/leave-absence.md, "FMLA Notice Packet": the eligibility and rights and
responsibilities cover letter, the certification request, the incomplete-certification cure
letter and the designation cover letter. Each goes with a DOL form (or the county's own notice
with the same information) and points to it instead of reproducing it; the form numbers, and
the reminder to check each form's expiration date, are in "DOL FMLA Forms" in the same file.
None of them asks for or repeats a diagnosis or any other medical detail: the cure letter names
only the form's part and question number. They are filed as Confidential — Medical.

The five `investigation-*` templates are the workplace investigation kit behind the
Investigation Steps in references/employee-relations.md: an internal investigation plan
(allegations, policies, witnesses, documents, interim measures, representation and Garrity
checks, timeline), interview outlines for the complainant, a witness and the respondent (each
explains the process first and carries the anti-retaliation reminder, the representation and
Garrity prompts and trauma-informed practices), the investigator's report (a finding for each
allegation: substantiated, not substantiated or inconclusive; a credibility analysis the
investigator completes; recommendations in a separate section for the decision maker), and
neutral close-out letters to the complainant and the respondent. They give structure only:
the investigator writes every finding and credibility conclusion, and the decision maker,
with HR leadership and the county counselor, decides any action. The report and both letters
carry the counsel-review line even though they are routine, and none of them states a legal
figure or citation. They are filed in the Confidential — Investigation category.

The two `complaint-intake-*` templates come before the investigation kit, at "Intake: The
First 24 Hours" in references/employee-relations.md. `templates/complaint-intake-form.md` is
HR's record of the first day: received date and time (when the county first heard and when HR
received it), channel, a safety check whose rows are the SKILL.md escalation table rows as
written, preliminary routing labels, interim measures, notifications by role, the litigation
hold question (pointing to references/records-management.md), the acknowledgment date and time
and the case ID. The received and acknowledged times are what the complaint-acknowledgment KPI
in references/employee-relations.md ("Employee Relations KPIs", source: ER case log) is
measured from. The routing labels are the intake taker's preliminary labels for choosing a
process, not findings. `templates/complaint-intake-supervisor-forward.md` is a short checklist
and message for a supervisor who hears a complaint: safety first, don't investigate, don't
promise confidentiality beyond county policy, forward it to HR the same day and make sure
retaliation does not happen. Neither states a legal figure or citation; both are filed in the
Confidential — Investigation category.

The two `litigation-hold-*` templates follow "Step 2: Litigation Hold" in the Audit Response
Playbook of references/records-management.md. **HR prepares them; the county counselor
decides whether a hold is needed, issues it and is the only one who lifts it.** Neither
template, and nothing the skill says, decides whether a hold is required or when it ends.
`templates/litigation-hold-notice.md` is the notice and acknowledgment: a matter reference with
no names (LH-[YEAR]-[SEQUENCE] or the county counselor's convention), the date range and
subjects, the record types (Workday business processes, email, texts and messages on county
devices, county-business messages on personal devices, investigation folders, paper), the
instruction to stop routine deletion, the county counselor's office as the contact by role, and
an acknowledgment form each recipient returns. It asks recipients to keep messages on personal
devices; it never tells HR to take or search a personal device, because collection is the
county counselor's call. `templates/litigation-hold-release-notice.md` is sent only after the
county counselor's written release: other holds may still apply, normal handling resumes under
the retention schedule, and records past their retention period go through the normal
destruction process, not individual deletion. The Workday preservation checklist, the hold log
(the source for the "Litigation hold compliance" KPI), reminders, new and departing custodians
and the release step are in references/records-management.md. Both carry the counsel-review
line even though they are routine, state no legal figure or citation, and are filed in the
Confidential — Investigation category.

The two performance templates follow references/performance.md. `templates/coaching-note.md`
is the supervisor's note to file after a coaching conversation, in the order of the five steps
of "Coaching Before Discipline" (the expectation, the gap with dated examples, the employee's
view, what changes and by when, and the note: date, topic, agreement), with a follow-up date
and one box showing that something HR must handle went to HR the same day, without describing
it.
`templates/performance-improvement-plan.md` turns "PIP Contents" into a fillable plan in four
parts: an internal pre-start checklist (a retaliation-timing checkbox for recent protected
activity, the prompt "Employee raised a medical need: pause and start the ADA process" with the
pregnancy (PWFA) and religious routes to the accommodation templates, FMLA and other leave,
representation under the MOU and civil service or merit rules), the plan the employee receives
(expectations tied to the job description, dated examples, measurable goals, support, plan
dates, a neutral consequence statement and signatures acknowledging receipt, not agreement), a
dated check-in log, and the end of plan: an internal pre-decision checklist and the filed
outcome record. The pre-start and pre-decision checklists stay with HR in a restricted case
file; the filed parts (plan, log, outcome record and the coaching note) never describe protected
activity, accommodation or leave requests (one box records only that HR was told and when). **They give structure only:** whether to start,
extend, close or end a plan, and any discipline, is decided by the supervisor or appointing
authority with HR leadership and the county counselor under civil service rules and the MOU,
and only those decision makers complete the end-of-plan record. Plan length and check-in
cadence come from references/performance.md and are county practice, not legal rules. Neither
template holds medical detail. Both are filed in the Disciplinary category, as the
"Documentation in Workday" table in references/performance.md says; the plan carries the
counsel-review line even though it is routine. A PIP is a performance tool, not a discipline
template.
The three `discipline-*` templates follow "Progressive Discipline" in
references/performance.md: a pre-disciplinary (*Loudermill*) notice skeleton (the charges, a
summary of the evidence, the date and time to respond, and any representation the MOU or county
rules provide), a written reprimand and a suspension notice. Each carries, at the top of the
file and inside the letter, "Draft for HR leadership and county counselor review; follow your
civil service rules and MOU" with the counsel-review line. Each opens with a "Just cause gate":
the seven questions of the Just Cause Checklist in references/performance.md, word for word,
which HR and the county counselor answer with evidence references, and sign-offs by HR
leadership and the county counselor before the notice is issued. Question 6 (consistency) is
answered from the county's restricted discipline log, whose fields are in references/performance.md,
"Restricted Discipline Log (Just Cause Question 6)"; HR and the county counselor review it
themselves, and the skill never receives, ranks or analyzes the records. **The templates never
recommend, choose or rank a penalty**, and never decide whether just cause exists, whether the
charges are proven or the outcome of the pre-disciplinary meeting: the step, penalty,
suspension, response date and appeal fields are [PLACEHOLDERS] filled in by the appointing
authority or from civil service rules, the merit system and the MOU. The suspension notice
repeats the ledgered FLSA rule for unpaid suspensions of exempt employees and sends the pay
check to payroll and the county counselor; the other two state no legal figure or citation
number; they name *Loudermill* and *Garrity* only by pointing to the reference files.
All three are filed in the Disciplinary category.

`templates/grievance-step-response.md` is the county's written answer at one step of an MOU
grievance procedure, behind "Step Response Letter" in references/labor-relations.md. Its
"Before it is sent" table records the date received at the step, the Step Due Date computed by
"Computing the Step Due Date", any written extension, the timeliness check ("Timeliness Check
Before the Merits") and who responds, all from the Grievance Deadline Worksheet for that MOU.
**The response (granted, denied or granted in part), any remedy and any timeliness or
arbitrability position are chosen by the responder the MOU names with HR or labor relations
and the county counselor;** the template never decides them, and the timeliness reservation is
a placeholder for wording the county counselor approves. It states no day count: every window
and response period comes from the MOU. It carries the counsel-review line even though it is
routine and is filed as Confidential — Investigation, the closest restricted category, in the
grievance file kept apart from the personnel file.

`templates/request-to-fill.md` is the department's internal intake form for filling a position,
behind "Request to Fill (Intake)" and the "Per-Requisition Position-Control Checklist" in
references/recruiting.md. It records the position ID, title, department, fund and cost center,
FTE, vacancy reason, the incumbent's last day (no other incumbent details), the governing body's
approval reference, Finance's budget confirmation (role, date, fiscal year funded through and any
hiring freeze or vacancy-savings hold), the job profile with its pay grade and FLSA status copied
from the job profile, the posting type HR selects under the civil service or merit rules, the
hiring range (an above-minimum hire goes to the pay placement worksheet), the requested start
date, a position-control check HR completes before the requisition is opened (with the
requisition-to-position link recorded once it opens), and dated
approvals by the department head, Finance, HR and the appointing authority. **The form decides
nothing:** funding, approval, reclassification, whether to fill and the posting type are
decided by those roles and the governing body under the civil service or merit rules, the MOU
and county policy. It holds no candidate names, states no legal figure or citation, and is
filed as Recruiting with the requisition. The hiring manager's view is
`templates/job-aids/manager-start-requisition.md`.

`templates/probation-outcome-record.md` is the record of the decision at the end of an initial
or promotional probation, behind "Probationary Periods" in references/performance.md and the
`RPT-01` report in references/report-catalog.md. Part 1 is an internal pre-decision checklist
that stays with HR (the rule source, what happens if the end date passes with no action, the
extension rule, the retaliation-timing and accommodation checks reused from the PIP pre-start
checklist, and the separation route to HR leadership, the county counselor and the checklists
in references/offboarding-separation.md). Part 2 is the filed outcome record: probation type,
start and end dates, the rule source, one final outcome checked by the decision maker
(complete, extend only if the rule allows it, separate during probation or, for a promotional
probation, return to the former position or class under the rules), an interim referral to HR
with its own date, the reason, and dated
signatures by the manager, HR and the appointing authority where required. **It records the
decision of the manager and HR, never a recommendation:** the template and the skill never say
whether someone should pass, be extended or be separated. Probation length, the reminder window,
extension rules and return rights are placeholders from the county's rules. Its final outcome recorded
date measures the KPI "Probation end dates acted on before expiry". It describes no protected
activity, accommodation or leave request or medical detail, states no legal figure or citation,
carries the counsel-review line even though it is routine, and is filed as General HR.

The three `background-check-*` templates follow "Background Check Adverse-Action Workflow
(FCRA)" in references/recruiting.md. `templates/background-check-individualized-assessment.md`
is HR's internal worksheet (never sent, never shown to the hiring manager): the job's essential
functions, each item in the report (confirmed to be the applicant's; conviction, arrest without
a conviction or pending charge; disputed or not), the nature and seriousness of the offense, the
time that has passed and how it relates to the job, the applicant's explanation and other
information, a consistency check, and a decision section that only HR leadership and the
appointing authority complete with the county counselor. It is filed as Confidential —
Investigation, the closest restricted category, with the full report and never in the
personnel file. `templates/background-check-pre-adverse-notice.md` is the cover letter that
encloses a copy of the report and "A Summary of Your Rights Under the Fair Credit Reporting
Act", says no final decision has been made, and invites the applicant to respond or to dispute
the report with the agency by a response date taken from the county's written waiting period
(the FCRA sets none). `templates/background-check-adverse-action-notice.md` goes out only after
that period and the final decision: it gives the agency's name, address and telephone number, says
the agency did not make the decision and cannot give the specific reasons, and states the rights
to a free copy of the report within the 60-day period and to dispute it with the agency. **Neither letter
decides anything or describes the offense or the applicant;** whether a record disqualifies
someone is decided by HR leadership and the appointing authority with the county counselor under
the civil service or merit rules and the MOU. Both letters carry the counsel-review line even
though they are routine and are filed as Recruiting, without the report.

## KPI dictionary (data template)

`templates/kpi-dictionary.csv` is the county's KPI dictionary: one row per KPI id in
references/hr-kpi-baseline.md (`KPI-01` to `KPI-27`), pre-filled with the numerator,
denominator, period, exclusions, unit, source spec (references/report-catalog.md), owner and
version. It is a data file, not a letter, so it has no banner or header table. The `target`,
`target_approved_by` and `target_date` columns ship blank: the county sets each target from its
own baseline and records who approved it (by role) and the approval date (YYYY-MM-DD) in those
two columns. Many exclusions say "County decides ...; record the choice": those are local definitions,
not rules. The file states no legal figure or citation; a KPI whose formula rests on one (for
example KPI-20 and KPI-23) points back to references/hr-kpi-baseline.md, where the figure is
ledgered. When a definition changes, raise `version` and fill in `version_date` (YYYY-MM-DD).
Dashboards (`DSH-01` to `DSH-04` in references/hr-kpi-baseline.md) show the definition and
version from this file under each chart.

Open it in a spreadsheet, or load it into the county's analytics tool. Keep it UTF-8, comma
separated, one row per KPI. `scripts/test/kpi-dictionary.test.mjs` checks that its KPI ids
are exactly the canonical list (both ways), that the CSV is well-formed with minimal quoting,
that every target and its approval columns are blank and that it holds no legal figure, citation or Missouri-only term.

## Job aids

`templates/job-aids/` holds printable one-page job aids: short, step-by-step sheets HR hands to
managers, supervisors, new hires and its own staff for tasks they do often. They answer the
"one-page guides and job aids" call in references/change-management-adoption.md, "Training by
Role". A job aid is not a letter: nobody signs it or sends it to one person, so it uses a
job-aid variant of the standard header and a `## Job aid` section instead of a `letter` block.

```
# Job Aid: [TASK, AND WHO IT IS FOR]

> **Draft for HR or counsel review — not legal advice.** [ONE LINE ON WHAT TO CHECK BEFORE PRINTING]

| Field | Value |
|---|---|
| Purpose | [WHAT THE AID HELPS SOMEONE DO] |
| Who uses it | [ROLES, NEVER NAMES] |
| Workday path | [A DOCUMENTED PATH IN BACKTICKS, OR "path varies by tenant — check with your HRIS admin"] |
| Missouri only | [Yes or No] |
| Ledger facts | [FACT IDS FROM facts/ledger.json, OR none] |

## Job aid

**Workday path (verify in your tenant):** [THE SAME PATH OR THE "VARIES" WORDING]

[FIVE TO EIGHT STEPS, CHECKLISTS, WATCH-OUTS]

**Who to call**

| For | Who | Phone or email |
|---|---|---|
| [TOPIC] | [CONTACT ROLE] | [PHONE OR EMAIL] |

Job aid, not policy or legal advice. Your county's policy, MOU and Workday tenant decide. Reviewed by [HR ROLE] on [DATE].

## Notes for HR

[WHERE EACH STEP COMES FROM, WHAT TO FILL IN BEFORE PRINTING]
```

HR prints only the `## Job aid` section, so it must stand on its own:

| Rule | Detail |
|---|---|
| Title | Starts with "Job Aid:". A Missouri-only aid says Missouri in its title and inside the `## Job aid` section. |
| Banner | The banner sits at the top of the file, above the header, for HR. It is not printed. |
| Workday path | The `## Job aid` section carries the line "**Workday path (verify in your tenant):**". Every path is written in backticks and must already appear in SKILL.md, "Quick Navigation Reference", or a `references/` file. Never invent a menu path: if the skill does not document one (mobile approvals, onboarding tasks, an injury report), write "path varies by tenant — check with your HRIS admin". |
| Who to call | A "**Who to call**" box near the end: a table of contact roles with [PHONE OR EMAIL] placeholders, filled in by the county before printing. Never a person's name. |
| Closing note | The line "Job aid, not policy or legal advice. Your county's policy, MOU and Workday tenant decide." and a "Reviewed by [HR ROLE] on [DATE]." placeholder. |
| Markers | No `[VERIFY` anywhere, and no `[CHECK LOCALLY` inside the `## Job aid` section (it may appear in Notes for HR). Use a [PLACEHOLDER] for the county's own detail. |
| Figures | Same rule as letters: every deadline, figure and citation is a ledger fact named in the header, matched through the aid's own sentence, and each fact lists the aid in its `files`. Missouri rules carry a Missouri label inside the aid. |
| Length | One printed page: at most 60 non-blank lines in the `## Job aid` section. |
| Tone | Calm, plain and practical. An injury aid never discourages, delays or talks anyone out of reporting. |

| Job aid | For | Missouri only |
|---|---|---|
| `templates/job-aids/manager-approve-time-off.md` | Managers: approve time off on desktop or mobile, and what goes to HR instead | No |
| `templates/job-aids/manager-approve-timesheets.md` | Managers: approve timesheets on desktop or mobile, and corrections | No |
| `templates/job-aids/manager-start-requisition.md` | Hiring managers: position checks and starting a requisition | No |
| `templates/job-aids/new-hire-day-one.md` | New employees and their managers: Day 1 | No |
| `templates/job-aids/hr-fmla-intake.md` | HR: FMLA intake, eligibility, notices and the Workday record | No |
| `templates/job-aids/missouri-supervisor-injury-quick-card.md` | Supervisors: injury response, scene and witnesses, and the Missouri 5-day and 30-day reporting rule | Yes |
| `templates/job-aids/manager-separation-checklist.md` | Managers: when an employee leaves | No |
| `templates/job-aids/manager-merit-worksheet.md` | Managers: complete the merit worksheet, document out-of-guideline recommendations, what must not affect an increase | No |

The merit worksheet aid follows references/compensation.md, "Merit / Annual Increase Cycle".
The skill does not document the worksheet's Workday path, so the aid says the path varies by
tenant; the guidelines, budget rule, exception approver and deadline are placeholders HR fills
in from the approved pay policy and pool action, and the aid states no percentage, matrix value
or date. How to read a pay slip, and Spanish versions of the employee aids, are not in the set
yet: the skill does not document the pay slip's Workday path, and translations need a fluent
review first. To ask the skill for a new aid, use the Job Aid shape in
references/response-templates.md; it follows the same rules.

## Checks

`scripts/test/templates.test.mjs` runs with the other tests (`node --test scripts/test/*.test.mjs`).
It checks that every file in `templates/` is this README, a `.md` template or a listed data
template with its own lint (the KPI dictionary). It also checks every `templates/*.md` file
except this README, and every `letter` block in `references/`, for: the banner; the header fields; placeholders in brackets only; no SSNs,
email addresses, realistic names or unverified phone numbers; no `[VERIFY` marker anywhere
(a template states only ledger facts) and no `[CHECK LOCALLY` marker inside a letter (use a
`[PLACEHOLDER]` for the county's own detail; the marker may appear in Notes for HR); Missouri labels; the
counsel-review line on discipline and separation templates; and that every figure and
citation comes from a ledger fact the header lists, and that each of those facts lists the
template in its `files`.

The same test lints every `templates/job-aids/*.md` file against the job-aid rules above
(header, the Workday path line, documented paths only, the Who to call box, the closing note,
markers, ledger figures and Missouri labels), and fails if `templates/` gains any other
subfolder, so a new folder cannot skip the checks. `scripts/check-mo-labels.mjs` and
`scripts/scan-unledgered.mjs` read the job aids too, and `scripts/build-skill-zip.sh` packages
them with the rest of `templates/`.
