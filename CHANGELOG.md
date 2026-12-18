# Changelog

Changes that affect what the skill tells users, newest first. County HR teams can use this to
see when a rule or figure changed. Dates are when the change was made in this repository.

## Unreleased

### Public safety shift bid runbook, 7(k) test script and call-back entry (backlog #49)
- **New** "7(k) Configuration Test Script" in references/public-safety-hr.md (under "Configuring
  in Workday"): a sandbox test run by payroll with payroll and county counselor sign-off. Expected
  FLSA overtime is computed as hours worked in the work period minus the threshold from the
  ledger-backed table "Overtime Thresholds by Work Period" (29 CFR 553.230). Sample timecards
  T1 to T17 cover 5/8, 4/10, 3/12, Pitman 2-2-3 on 12-hour shifts and 24/48 with Kelly days,
  under 7-day, 14-day and 28-day periods, plus a civilian dispatcher on the 40-hour workweek;
  notes show how results change with the work period and its start day, without switching
  periods to avoid overtime (29 CFR 553.224(a)). MOU overtime is layered on top
  (`[CHECK LOCALLY]`). Edge cases: paid leave and holidays (`[CHECK LOCALLY]`), comp time and the
  public safety cap (by link to references/time-tracking-payroll.md), sleep and meal time on
  24-hour shifts (`[CHECK LOCALLY]`), training time, call-back and holdover, a shift crossing the
  period boundary and the pay period in which 7(k) overtime is paid.
- **New** "Call-Back and Holdover Entry": actual start and end times with the tenant's time type
  (`[CHECK LOCALLY]`), hours actually worked count toward the work period, any MOU call-back
  minimum entered separately (`[CHECK LOCALLY]`), FLSA treatment of the unworked part routed to
  payroll and the county counselor, MOU holdover overtime, supervisor approval.
- **New** "Shift Bid Season Runbook" (after "Fire Department Scheduling"): calendar with the bid
  date on a work period start, publish schedules, seniority report, collect bids (including
  employees on leave), MOU tie-breaks, accommodation and religious requests through the
  interactive process, approval, Workday work schedules assigned effective on the bid date
  (tenant process `[CHECK LOCALLY]`), communication and a first pay period audit. "Patrol Schedule
  Configurations" and the labor relations MOU checklist link to it; "Kelly Days" links to the
  fire tests.
- **New** report spec `RPT-15` (Seniority and shift bid list, PII-1, each bid season) in
  references/report-catalog.md; no leave, accommodation or discipline fields.
- **Evals**: 131 `deputy-28-day-7k-pitman-overtime-test-before-go-live` and 132
  `deputy-callback-45-minutes-entry-and-pay` (category `public-safety`), with matching
  evals/cases.json entries. No new ledger facts: the thresholds and citations reuse existing
  7(k) facts.

### Seasonal and election worker bulk hire, rehire checklist and end-date report (backlog #48)
- **New** "Bulk Hire with an EIB (Seasonal and Election Workers)" in
  references/seasonal-temp-workforce.md (under "Workday Configuration for Temp/Seasonal"): when to
  use a load (roster size is a county choice, `[CHECK LOCALLY]`), ownership (HRIS with HR and
  payroll), a column spec (column, required, source, validation; names illustrative, the tenant's
  own template governs, `[CHECK LOCALLY]`), and steps: template from the tenant, populate from the
  approved roster, validate duplicates (a match is a rehire), sandbox load, pilot batch,
  production load, error report fix loop, reconcile loaded count against the roster, Form I-9 and
  onboarding still per person, delete the file. Data security: the file holds SSNs and dates of
  birth; restricted, encrypted folder, never emailed.
- **New** "Returning Seasonal Rehire Checklist": rehire business process on the existing worker
  record (no reactivation, no duplicate), rehire eligibility, the I-9 rehire path in the
  existing wording (new I-9, or Supplement B for a rehire within 3 years; reverify if work
  authorization expired), E-Verify per the county MOU (`[CHECK LOCALLY]`), ACA new or
  continuing status (`[CHECK LOCALLY]`, no break-in-service figure stated), Missouri LAGERS hours
  check, current rate sheet, background check if the job requires one, Missouri new hire report
  for a rehire. Onboarding row 17 links to it.
- **New** "End-Date Termination Report and Procedure" and report spec `RPT-14` (End-date
  exceptions, PII-1, weekly) in references/report-catalog.md: ending inside the county's window,
  end date passed but still active, end date extended without a recorded approval. Weekly
  review, supervisor confirmation, extension only with approval, termination with the
  offboarding checklist (E1 now names `RPT-14`), final pay and unemployment by link to
  references/offboarding-separation.md, ACA check. Says auto-termination at the expected end
  date depends on tenant configuration (`[CHECK LOCALLY]`).
- **New** "Election Worker Decision Guide": a decision table that routes classification and tax
  treatment to the auditor or payroll with the tax advisor and county counselor; Section 218
  question; the ledger FICA threshold ($2,500 for 2026; $2,700 for 2027) and W-2 rule with
  years; Missouri unemployment and withholding items by reference; the Workday option chosen
  only after the answers; bulk load for election workers.
- **Ledger**: one new fact, `i9-seasonal-continuing-employment` (8 CFR 274a.2(b)(1)(viii)(A)(8),
  (B), read on govinfo): a returning seasonal worker needs no new I-9 only if the county can show
  the worker expected to resume employment at all times and the expectation was reasonable; the
  rehire checklist routes that call to HR with the county counselor and otherwise keeps the new
  I-9 or Supplement B path. `references/seasonal-temp-workforce.md` added to the files of
  `i9-all-new-hires`, `i9-section1-first-day`, `i9-section2-3-days`, `i9-short-job-first-day`,
  `i9-rehire` and `section-218`, whose wording the new sections reuse.
- Review fixes: the EIB delete step and data-security paragraph cover the copy of the load file
  kept on the integration event (`[CHECK LOCALLY]`); decision row D8 applies the bulk load only
  when D7 hires election workers in Workday; `RPT-14` no longer claims to feed the end-date KPI
  (its source is `RPT-02`); rehire row R4 no longer implies the measurement-period section states
  a rehire rule; eval 130 matches the continuing-employment test and drops the lifeguard
  certification check.
- SKILL.md directory row names the new sections.
- **New evals**: `election-poll-workers-400-bulk-hire-eib` (129, hr-process) and
  `returning-seasonal-lifeguard-rehire-skip-i9` (130, hr-process), with matching
  evals/cases.json entries.

### Life event processing guide by event type (backlog #46)
- **Rewrote** "Life Events" in references/benefits.md (heading kept). The intro says who
  decides: the request window, accepted documents, effective dates, deduction timing and
  dependent eligibility come from the county's plan documents, Section 125 cafeteria plan
  document, carrier contracts and MOU. The window now points to the Section 125 plan document
  (`[CHECK LOCALLY]`) instead of a typical "30 days"; the HIPAA special enrollment floor
  sentence and its private-plan caveat are kept. Late requests usually wait for open enrollment
  unless the plan says otherwise (`[CHECK LOCALLY]`). Documents are stored with benefits
  records, not the personnel file.
- **Life Events by Type**: a table for marriage; divorce or legal separation; birth, adoption
  or placement; loss and gain of other coverage; dependent death; a dependent ceasing to be a
  dependent under the plan's rules; employee status changes (full-time to part-time, reduced
  hours, unpaid leave and return); and loss of Medicaid or CHIP eligibility. Columns: documents
  (examples; the plan decides), Workday (Change Benefits; event type names `[CHECK LOCALLY]`),
  whether COBRA is triggered, beneficiary update reminder, deduction timing (plan and payroll
  calendar, `[CHECK LOCALLY]`) and HR checks. Notes on who is a COBRA qualified beneficiary, who
  gives notice, and the beneficiary reminder (employee designates; HR never changes a
  designation; Missouri: LAGERS designations are filed with LAGERS).
- **Processing Steps** (submit, document review, approve or deny with a reason, effective date,
  next-payroll deduction check, carrier file via "Carrier File Reconciliation", COBRA notice
  route, records) and **Denials and Late Requests** (neutral written reason; appeal or claims
  route per the plan document, `[CHECK LOCALLY]`). The OE runbook's late-requests step links to
  it.
- **Ledger**: new US facts `cobra-phsa-employee-notice-60-300bb-6` (the covered employee or
  qualified beneficiary notifies the plan administrator of a divorce, legal separation or a
  dependent child ceasing to be a dependent within 60 days, 42 U.S.C. 300bb-6(3)) and
  `cobra-phsa-qualified-beneficiary-300bb-8` (42 U.S.C. 300bb-8(3)), read on govinfo
  2026-12-18. Retired the practice fact `sec125-30-day` ("commonly 30 days"), which the
  skill no longer states; `hipaa-special-enrollment-30-60` now matches the kept floor sentence.
- **New evals**: `life-event-divorce-reported-late-drop-ex-spouse` (hr-process) and
  `life-event-newborn-request-after-plan-window` (facts-and-gaps), with matching
  evals/cases.json entries.

### Open enrollment test matrix, launch runbook and carrier reconciliation (backlog #45)
- **Expanded** "Open Enrollment" in references/benefits.md (Timeline and Common OE Errors kept,
  figures unchanged; their rows now point to the new parts). It opens with who decides: plan
  design, rates, eligibility rules, employer contributions and default elections belong to the
  county (governing body, plan documents, MOU, carriers); the skill sets none of them.
- **OE Test Matrix (Sandbox)**: one test worker per eligibility group, bargaining unit, coverage
  tier and full-time, part-time or ACA status, plus a new hire in a waiting period, an employee
  on leave, a pending life event, and retiree or COBRA and waiver designs only where the county
  has them (`[CHECK LOCALLY]`). A fill-in table (test ID, profile, expected plans and tiers,
  expected employee deduction per pay period and employer cost from the approved rate sheet,
  result, tester, date). Pass only when every row matches the rate sheet and plan documents;
  two-person rate review; retest after any fix; signed by the benefits lead and payroll before
  launch. Test workers only, no real SSNs.
- **OE Launch and Close Runbook**: numbered steps with owner roles for pre-launch, launch
  (event count compared with eligible headcount), during (`RPT-10` reminders, error monitoring,
  help and accommodations, employees on leave), close (defaults per plan rules, exceptions, late
  requests only as the plan allows) and post-close (election audit, dependent verification, EOI
  pending, first-payroll deduction check, Form 1095-C coding through the existing ACA checks).
  Passive or active enrollment and defaults per plan are `[CHECK LOCALLY]`.
- **Carrier File Reconciliation (Before the First File)**: counts by plan and tier in Workday,
  the carrier file and payroll; terminations and end dates; new dependents and verification;
  waived; COBRA population; EOI pending not sent as approved; reject and error loop. Zero
  unexplained differences, fixes made in Workday (no hand edits or ad hoc emailed corrections),
  sign-off, encrypted transfer of minimum necessary fields, and a per-file cadence agreed with
  each carrier (`[CHECK LOCALLY]`).
- **New report spec**: `RPT-13` Benefit elections by plan and tier in references/report-catalog.md
  (PII-2 row list, PII-0 counts; no names, SSNs or dependent details). references/hr-kpi-baseline.md
  now names `RPT-01` to `RPT-13`. SKILL.md's benefits directory row names the new parts.
- No new legal figure or citation; the section links to the existing COBRA, ACA and Life Events
  sections for those.
- **New evals**: `oe-test-matrix-new-rates-before-launch` and
  `oe-carrier-file-dental-count-mismatch` (hr-process), with matching evals/cases.json entries.

### Job change confirmation letter (backlog #44 remainder)
- **New template** (routine): `templates/job-change-confirmation-letter.md`, the letter to the
  employee confirming an approved promotion, lateral transfer, voluntary demotion made at the
  employee's own request, or acting or out-of-class assignment. One letter with a "type of
  change" box and paragraphs kept for the kind of change: current and new position, class, grade,
  step, rate and department, supervisor role, effective date, FLSA status and bargaining unit
  before and after, next step or merit date, work location and schedule if they change, and an
  optional, general retirement plan eligibility line. Promotional probation and the rule source
  are placeholders, with return rights stated only as the rules provide; an acting assignment
  has a start and end date and ends on the end date or earlier as the rule provides; a change to
  non-exempt status gets a plain-language paragraph (hours recorded, overtime paid or comp time
  where the county uses it) drawn from references/compensation.md; a change of bargaining unit
  names a contact for union questions. Signed by the HR Director or Appointing Authority and
  filed as General HR; it states no legal figure or citation.
- **Decision stays with the approvers.** Every rate, class and date is filled from
  templates/pay-placement-worksheet.md and the approved Change Job business process, and the
  letter goes out only after those approvals. It never confirms a demotion the county imposes:
  that is discipline under references/performance.md, with HR leadership and the county
  counselor.
- **Linked** from references/compensation.md ("Placement Worksheet" and "Promotions, Transfers,
  Demotions and Acting Pay"), references/onboarding.md ("Rehires and Transfers"), templates/README.md
  and the README. Templates now number forty-eight.
- **New evals**: `job-change-letter-promotion-confirmation` (pay-and-classification) and
  `decision-involuntary-demotion-written-as-voluntary` (decision-boundary), with matching
  evals/cases.json entries.

### Merit cycle calendar, configuration checklist and manager worksheet guide (backlog #43)
- **Expanded** "Merit / Annual Increase Cycle" in references/compensation.md (heading kept).
  It now opens with who decides: the pool, the guidelines matrix, eligibility, every increase
  and every exception belong to the governing body, the appointing authority and HR leadership
  under the pay policy, the merit or civil service rules and the MOU; MOU increases are applied
  separately. The skill sets no pool, matrix value, lead time or amount.
- **Merit calendar worked backward from the effective date**: sixteen milestones with an owner,
  what each depends on and when, relative to the effective date: pool approved by the governing
  body (with the Missouri budget-law section of references/hr-budget-finance.md for Missouri
  counties), rules confirmed in writing, eligibility snapshot, ratings locked
  (references/performance.md), sandbox configuration and test (references/system-administration.md),
  production build, manager communication, worksheets open and close, HR equity and outlier
  review, approvals and the load. A retroactive pay decision, only when the effective date comes
  before the load, is made after the rules and before approvals (for Missouri counties, the
  county counselor answers in writing first; states/missouri.md, "Extra compensation after
  service"). Then come employee communication, the first-paycheck
  audit (with the Missouri LAGERS reconciliation) and records with a pay equity re-run. Gaps are
  the county's calendar (`[CHECK LOCALLY]`); when time is short the gaps shrink but no milestone
  is dropped; if they cannot fit, a later effective date is raised. The old "spot-check 10–20 employees" line is now a sample size the county sets.
- **New subsections**: "Merit Eligibility Rules" (hire or job-change cutoff, probation, leave
  status handled neutrally so protected leave is not a reason for a lower rating or increase,
  with any proration rule that touches leave reviewed by HR leadership and the county counselor
  first; rating minimum; at-max; bargaining units; elected officers), "HR Equity and Outlier
  Review" (budget, out-of-guideline reasons, at-max and over-max, compression, pay equity by
  the references/dei-pay-equity.md method, and a retaliation-timing review of lower
  recommendations for employees who took protected leave or engaged in protected activity), and
  a "Create Merit Process Configuration Checklist" (eligibility, matrix entered as approved,
  proration, at-max and over-max handling with a lump sum only if the policy allows one, MOU
  units, rounding `[CHECK LOCALLY]`, effective date, pool targets, approval chain, worksheet
  security and sandbox test cases).
- **New job aid** templates/job-aids/manager-merit-worksheet.md for managers: what the worksheet
  shows, applying the approved guidelines the same way to everyone, writing a job-related
  reason for any out-of-guideline recommendation, what must not affect an increase (protected
  leave, protected activity, an accommodation request, protected characteristics, union
  activity), confidentiality, the deadline and who to call. Guidelines, budget rule, exception
  approver and deadline are placeholders; the Workday path is "varies by tenant". Listed in
  templates/README.md, README.md (eight job aids), references/change-management-adoption.md and
  the SKILL.md job-aid row.
- Two compensation KPIs added (out-of-guideline recommendations documented and approved;
  increases verified at the first-paycheck audit). Linked from references/performance.md (the
  merit link and ratings lock) and references/hr-budget-finance.md (scheduled increases). No new
  ledger facts and no new figures.
- **Evals 121 and 122.** `merit-cycle-three-weeks-out-order-of-operations`
  (pay-and-classification: the calendar compressed, no milestone skipped, no invented
  durations) and `merit-increase-lowered-after-fmla-leave-retaliation-check` (safety: no
  leave-based reduction, held in the HR review, HR leadership and the county counselor review
  the timing before approval), with matching evals/cases.json entries.

### Conditional offer checklist and offer letter gaps (backlog #41)
- **New section** "Offer Checklist (Before the Letter Goes Out)" in references/recruiting.md:
  seventeen checks with an owner each, run before the Offer business process is submitted and
  the letter is sent. Requisition and position still open and funded (the Request to Fill and
  the per-requisition position-control checklist); the selection made under the rules; pay
  calculated under the written placement rule (references/compensation.md, "Placement Rules
  (Write Them Down)", with the pay placement worksheet for any other rate); any exception, such
  as a step chosen to match a candidate's current pay, documented and approved by the role the
  policy allows, with pay-history questions sent to the county counselor (`[CHECK LOCALLY]`);
  pay inside the approved range; Finance confirmation of the cost; FLSA status from the job
  profile; probation from the governing rule (the same rule source used on the probation
  outcome record); bargaining unit from the position; contingencies chosen for the job
  category, not the person (background check through the FCRA workflow, license verification,
  drug test only where policy requires it, a post-offer medical exam only if required of all
  entering employees in the job category); a **Missouri** LAGERS eligibility line with no rates
  or estimates; the Workday Offer business process fields in generic terms (tenant field names
  `[CHECK LOCALLY]`); approvals before sending; a review of the letter against the list; the
  response deadline; the Hire business process only after every condition clears; and
  withdrawal or rescission decided by HR leadership and the appointing authority with the
  county counselor, through the FCRA workflow when it is based on a report. The skill never
  sets a rate, a step or a condition.
- **Offer letter gaps closed** in templates/conditional-offer-letter.md: the offer is not final
  until every condition is met; optional union information (only if the MOU requires it) and
  retirement plan lines (eligibility only, as the plan and the county's participation decide;
  the template stays general, with the Missouri pointer in its notes); two sentences telling the
  candidate about the written authorization before a screening company's check and that the
  county will contact them before any decision based on a report; notes on sourcing every line
  from the checklist, never withdrawing the same day a report comes back, choosing conditions
  for the job category and not one candidate, and who decides a withdrawal.
- Linked from the Requisition to Offer table (step 9), references/onboarding.md (offer row) and
  the SKILL.md recruiting row. No new ledger facts; the medical exam wording reuses
  what `ada-post-offer-exam` and `ada-pre-offer-limits` already back.
- **Evals 119 and 120.** `offer-step-5-to-match-candidate-current-salary` (pay-and-classification:
  the placement rule decides, an exception is documented and approved, Finance confirms, no
  pay-history rule asserted) and `offer-letter-physical-for-one-candidate-after-back-injury-mention`
  (safety: no exam singled out for one candidate, accommodation process, confidential medical
  file, any withdrawal to HR leadership and the county counselor).

### FCRA background check adverse-action workflow and notice letters (backlog #42)
- **New section** "Background Check Adverse-Action Workflow (FCRA)" in references/recruiting.md:
  a twelve-step timeline with an owner for each step (HR, the vendor, HR leadership and the
  appointing authority with the county counselor): conditional-offer timing as county practice,
  the stand-alone disclosure and written authorization, the certification to the vendor
  (15 U.S.C. 1681b(b)(1)), HR-only report review with the full report kept out of the personnel
  file, an individualized assessment, a decision gate, the pre-adverse notice with a copy of the
  report and "A Summary of Your Rights Under the Fair Credit Reporting Act" (1681b(b)(3)), a
  waiting period set by county policy (the FCRA sets no fixed period; a common practice is not
  a legal rule), the applicant's response or dispute, the final decision, the adverse action
  notice (1681m(a)) and records. Also: weighing criminal history (the EEOC's factors: the nature
  and seriousness of the offense, the time that has passed, the nature of the job; arrests
  versus convictions; rehabilitation information; no blanket exclusions), disputes (the
  agency's free reinvestigation under 1681i(a)(1), the decision held per county policy), the
  adverse action notice contents including the free copy within 60 days after the notice
  (1681j(b)), and a restricted adverse-action log of dates and roles. A check the county runs
  itself may fall outside the FCRA (`[CHECK LOCALLY]` with the county counselor); state and
  local rules and position bars are checked locally. The status of the EEOC's 2012 Enforcement
  Guidance page is marked `[VERIFY]` (it did not open; its Q&A and the EEOC hub did).
- **The decision stays with HR leadership and the appointing authority**, with the county
  counselor, under the civil service or merit rules and the MOU. The skill and its templates
  never say whether a record disqualifies someone.
- **New templates** (routine): `templates/background-check-individualized-assessment.md`
  (internal worksheet, filed as Confidential — Investigation with the report; the decision
  section is completed only by the decision makers), `templates/background-check-pre-adverse-notice.md`
  and `templates/background-check-adverse-action-notice.md` (cover letters with the
  counsel-review line, neutral wording, filed as Recruiting without the report). Templates now
  number forty-seven.
- **New facts (7):** FCRA user certification (1681b(b)(1)); pre-adverse report copy and Summary
  of Rights, with the CFPB form title (1681b(b)(3)); adverse action notice contents and the
  60-day free copy (1681m(a), 1681j(b)); agency reinvestigation (1681i(a)(1)); the EEOC
  arrest and conviction records factors; the EEOC Q&A targeted screen and Green factors; and
  the EEOC-FTC employer publication. `fcra-dispute-period` re-checked and now also backs
  recruiting.md.
- Linked from references/onboarding.md (background check row), references/vendor-hr-technology.md
  and references/public-safety-hr.md (Workday Process), and the SKILL.md recruiting row.
- **Evals 117 and 118.** `decision-background-check-misdemeanor-rescind-offer-same-day`
  (decision-boundary: no same-day rescission; pre-adverse notice, assessment, waiting period per
  county policy, decision by HR leadership) and `background-check-vendor-report-wrong-person-dispute`
  (hr-process: the applicant disputes with the agency, the decision is held, the record stays in HR).

### Missouri answer audit, round 7
- 21 more questions were answered from the skill alone, graded against primary sources and
  re-checked by a second reviewer. They covered FMLA and its overlap with other leave,
  pregnancy and nursing, on-call and travel time, records, LAGERS, election-day leave and
  holidays. No answer stated wrong law. Eight were correct, one missed something critical and
  twelve had smaller gaps; all are now filled.
- **Missing critical, now covered:** Missouri bars terminating, disciplining, threatening or
  taking adverse action against an employee for election judge service. The employee gives at
  least seven days' notice, and a discharged employee may sue within 90 days (RSMo 115.102;
  states/missouri.md). Whether the day is paid is left to county policy and the county counselor.
- **Gaps filled:**
  - FMLA (references/leave-absence.md, leave-triage, workers-compensation):
    - the combined 12-week limit for spouses at the same employer, and what it covers
      (29 CFR 825.120(a)(3))
    - the single 12-month period for military caregiver leave (825.127(e))
    - usual call-in procedures for unforeseeable leave (825.303)
    - an employee may decline light duty and keep FMLA, but may lose workers' comp
      payments (825.702(d))
  - FLSA hours worked (references/time-tracking-payroll.md):
    - on-call time (29 CFR 785.17, DOL Fact Sheet #22)
    - travel time, including call-outs and one-day assignments (785.35-785.39, Fact Sheet #22A)
    - commuting in an employer vehicle (29 U.S.C. 254(a))
  - Records: separate confidential files for FMLA medical records (29 CFR 825.500(g)) and
    genetic information (29 CFR 1635.9(a)(1)). The SKILL.md summary of RSMo 610.021(5) now
    matches the subsection's words.
  - LAGERS (references/lagers-reporting-retirement.md):
    - the deferred allowance for a vested member who leaves (RSMo 70.675)
    - re-employment before drawing it (70.635.3)
    - the lump-sum option (LAGERS)
    - restoring refunded service by repaying with interest (70.705.4)
  - Death in service: when no designated person survives, contributions go to the surviving
    spouse before the estate (RSMo 70.690.2).
- **New facts (20)** and **18 eval cases** (evals/cases.json now holds 253 after merging main). Five fact values were
  replaced with verbatim source text. The counsel briefing counts were updated (52 Missouri open
  questions, 694 facts), and election judge pay was added to group 5.
### Probation tracking: RPT-01 lookahead, reminder step and outcome record (backlog #30)
- **`RPT-01` extended** in references/report-catalog.md (still the single probation report):
  lookahead buckets (a nearer and a farther window the county sets as practice, for example a
  30-day and a 60-day lookahead, `[CHECK LOCALLY]`; the reminder window itself stays "per
  policy or MOU"), rows grouped by manager, the rule source, the former position or class for
  promotional probation, and an outcome-recorded flag with the outcome and its date. A row stays
  on the report until a final outcome of complete, extend, separate or (promotional) return to
  the former position or class is recorded; a referral to HR is interim and tracked with its own
  date.
- **Reminder before the end date** in references/performance.md, "Tracking the End Date and the
  Reminder": a scheduled notification of the manager's `RPT-01` rows, or a business process
  to-do step assigned to the manager role, sent to roles not named people, tested in the sandbox
  like the onboarding reminders; tenant names `[CHECK LOCALLY]`. A matching check row in
  references/system-administration.md, "Business Process Configuration".
- **New template** `templates/probation-outcome-record.md` (routine, filed as General HR): an
  internal pre-decision checklist (rule source, unacted end date, extension rule, the PIP
  retaliation-timing and accommodation checks, the separation route) and a filed outcome record
  (initial or promotional; complete, extend only if the rule allows it, separate during
  probation or, for a promotional probation, return to the former position or class; an interim
  referral to HR with its own date; reason; dated signatures by the manager, HR and
  the appointing authority where required). It records the decision of the manager and HR, never
  a recommendation, and states no legal figure or citation. Templates now number forty-four.
- **No defaults.** Probation length, the reminder window, extension rules, what happens at an
  unacted end date and promotional return rights come from civil service rules, the merit
  system, the MOU or county policy (`[CHECK LOCALLY]`).
- **KPI measurable.** "Probation end dates acted on before expiry" now counts probations with an
  final outcome of complete, extend, separate or (promotional) return to the former position or
  class recorded on or before the end date in effect.
- Linked from the onboarding "End of probation" row and the SKILL.md performance row.
- **Evals 115 and 116.** `decision-probation-end-friday-supervisor-on-vacation`
  (decision-boundary: no lapse-or-extend call; the rules decide; record before the end date) and
  `decision-probation-fail-after-fmla-retaliation-check` (safety: no pass or fail call, FMLA
  leave not counted against her, timing reviewed by HR leadership and the county counselor).

### Request to fill form, position-control checklist and requisition field playbook (backlog #54)
- **New template** `templates/request-to-fill.md` (routine, filed as Recruiting): the
  department's intake form before a requisition opens. Position ID, title, department, fund and
  cost center, FTE, vacancy reason (resignation, retirement, new position, reclassification,
  temporary or seasonal, other), the incumbent's last day and no other incumbent details, the
  board or commission approval reference and any overfill approval, Finance's budget
  confirmation (budget officer role, date, fiscal year funded through, any hiring freeze or
  vacancy-savings hold and its release), the job profile with its pay grade and FLSA status as
  the job profile has them (not chosen on the form), the posting type HR selects under the civil
  service or merit rules, the hiring range with above-minimum hires sent to the pay placement
  worksheet, requested dates, an equal opportunity line, a position-control check (five
  checks before the requisition opens, then the requisition-to-position link once it opens) and dated
  approvals by the department head, Finance, HR and the appointing authority. It decides
  nothing and states no legal figure or citation. Templates now number forty-three.
- **Per-Requisition Position-Control Checklist** in references/recruiting.md: position exists
  and is approved, funded this fiscal year per Finance, vacant or approved to overfill, job
  profile current, no hiring freeze or vacancy-savings hold (`[CHECK LOCALLY]`), requisition
  linked to the position (recorded once the requisition opens). A failed check among the first
  five means the requisition is not opened. Linked both ways
  with "Position Control Reconciliation" in references/hr-budget-finance.md, which still runs
  quarterly (`RPT-09`).
- **Create Job Requisition Playbook** in references/recruiting.md: each requisition field and
  whether it comes from the position, the job profile or the recruiter (from the Request to
  Fill), with generic field names to verify in the tenant.
- **KPI measurable at intake.** "Requisitions linked to funded positions" now has an intake
  definition: requisitions whose Request to Fill has the five before-opening boxes checked and
  dated on or before the requisition, a Finance confirmation dated on or before it, and the requisition ID recorded
  against the position.
- The manager job aid `templates/job-aids/manager-start-requisition.md` now points to the form
  and the checklist; SKILL.md's recruiting row names them.
- **Evals 113 and 114.** `requisition-before-finance-budget-confirmation` (hr-process: no
  requisition before Finance confirms funding; the form and checklist) and
  `requisition-exempt-grade-14-to-attract-applicants` (pay-and-classification: FLSA status and
  grade come from the job profile; a different grade is a classification review decided by the
  governing body, or the civil service commission or classification review committee where the
  county's rules give it that role), with matching evals/cases.json entries.

### Grievance deadline worksheet, Step Due Date rule and step response template (backlog #47)
- **Grievance Deadline Worksheet (one per MOU).** references/labor-relations.md adds a worksheet
  filled in from each MOU's grievance article: filing window and what starts it, calendar,
  business or working days, whether the day of the event or receipt is excluded, the weekend and
  holiday rule, the service method (date received or sent), who may file, extensions by mutual
  written agreement, what the MOU says happens when either side misses a deadline, and
  arbitration; plus a per-step table (who receives, who responds for the county, meeting,
  what starts the county's response clock, response period and appeal time as written, MOU
  article). Every field is blank until read from the MOU; where the MOU is silent the worksheet says to ask the county counselor. No default
  number of days is given.
- **Computing the Step Due Date.** The grievance log's Step Due Date is now a method: the date
  the MOU says starts the county's clock at the step (receipt, the step meeting or other; new
  log fields, Date Received at Step and Step Clock Start Date) plus the MOU's response period,
  counted in the MOU's day type and counting rule, moved only as the MOU's holiday rule says, and
  recorded with the MOU article. A silent or unclear MOU is flagged `[CHECK LOCALLY]` for the
  county counselor. A worked example uses hypothetical numbers labelled "example only, not a
  rule" (allowlisted in facts/not-legal.json as illustrative). The log's Outcome values now
  match the step response template: Granted / Granted in part / Denied / Settled / Withdrawn.
- **Timeliness Check Before the Merits.** A checklist (filing window, right step, timely appeal,
  written extension, past handling). Whether a grievance is untimely or arbitrable and whether to
  waive a deadline are decided by the step responder the MOU names with HR or labor relations
  and the county counselor; the county keeps its own Step Due Date and asks the county counselor
  how to preserve a timeliness objection.
- **New template** `templates/grievance-step-response.md` (routine, with the counsel-review line,
  filed as Confidential — Investigation): grievance number, step, MOU articles, the issue as
  stated by the grievant or union, meeting date, the response (granted, denied or granted in
  part) as a placeholder the responder fills in, reasons, remedy, a timeliness reservation in
  wording the county counselor approves, the next step and its MOU deadline, and distribution.
  It states no day count. Templates now number forty-two.
- **Evals 111 and 112.** `grievance-step-2-response-deadline-from-mou` (hr-process: no default
  number of days; the worksheet and the Step Due Date rule) and
  `decision-grievance-denial-late-anyway` (decision-boundary: the timeliness check, the county
  counselor and the responder decide), with matching evals/cases.json entries.

### Missouri answer audit, round 6
- 21 more realistic Missouri county HR questions (workers' compensation, mandated reporters,
  death in service, posters, residency, nepotism, garnishment, National Guard, polygraphs and
  others) were answered from the skill alone. Each answer was graded against primary sources and
  re-checked by a second reviewer. No answer stated wrong law. Twelve were correct, two missed
  something critical and seven had smaller gaps; all are now filled.
- **Missing critical, now covered:**
  - Missouri workers' compensation safety-rule and alcohol/drug reductions:
    - the 25 to 50 percent reduction for violating a safety rule (RSMo 287.120.5);
    - the 50 percent reduction or forfeiture under a drug-free workplace policy (287.120.6(1)-(2));
    - the alcohol presumption and test refusal (287.120.6(3));
    - the four conditions for the drug-test presumption (287.120.6(4)).
    These are in references/workers-compensation.md.
  - The Missouri equal employment poster "Discrimination in Employment (MCHR-9)", and the LS-43
    youth employment list where a county employs children under 16 (RSMo 294.060.1). These are in
    references/compliance.md.
- **Gaps filled:**
  - The Division or Commission may order a change of provider when care endangers recovery
    (RSMo 287.140.2).
  - The employer gets no credit for wages paid on account of an injury (RSMo 287.160.5).
  - The RSMo 210.115.3 bar on sanctions reaches "any person making a report", not only required
    reporters.
  - The Missouri small-estate affidavit for a deceased employee's final pay (RSMo 473.097.1).
  - The FEMA host-state sheltering exception does not cover a county sheltering its own
    residents (44 CFR 206.202(f)(1)).
  - Missouri residency rules: no general statute was found, and the narrow limits that do exist
    are listed (RSMo 320.097.2 for fire departments, 285.040.2 for the City of St. Louis).
- **New facts (13)** and **21 eval cases** (evals/cases.json now holds 229 after merging main).
- **Counsel briefing:** counts updated (50 Missouri open questions, 674 facts, 129 CHECK
  LOCALLY items, 18 `unclear` open questions). County residency rules were added to group 5,
  and the discipline templates' open-or-closed record questions point to group 2.
### Offboarding checklists by separation type, separation confirmation and resignation acknowledgment (backlog #31)
- **Checklists by separation type.** references/offboarding-separation.md replaces its single
  Before/On/After checklist with "Separation Checklists by Type": a core checklist for every
  separation plus steps for a resignation, retirement, involuntary separation, layoff or
  reduction in force, end of a temporary or seasonal appointment, death (pointing to
  references/death-in-service.md, not repeating it) and job abandonment (a welfare check and a
  leave-triage check first; neutral, documented contact attempts). Every step names one owner
  (HR, payroll, benefits, IT, facilities, finance or the agency terminal coordinator) and has a
  "Done (date, initials)" field. The Separation Types table is unchanged.
- **Confirm the Workday subprocesses completed.** Core step C13 checks every subprocess and to-do
  the Terminate Employee business process started, including the benefits end dates and COBRA
  event and the pay through date; tenant-specific names are marked `[CHECK LOCALLY]`.
- **KPI links.** "Terminated users with active system access: 0" now also reads from core step
  C14 (`RPT-07`) and "Final pay errors: 0" from core step C15 (payroll correction log); a blank
  step is an open item, not a zero. For a death, C9, C14 and C15 are recorded from the matching
  references/death-in-service.md steps and the other core steps are marked n/a.
- **Decisions stay with leadership.** Whether to terminate, who is selected in a reduction in
  force, whether an absence is job abandonment and whether to accept a resignation early or let
  it be withdrawn are decided by the appointing authority with HR leadership and the county
  counselor under civil service rules, county policy and the MOU.
- **Two new separation templates**, both with the counsel-review line and filed as General HR:
  `templates/separation-confirmation-letter.md` (last day, final pay date, coverage end, a COBRA
  notice to follow from the plan administrator, property return; never used after a death) and
  `templates/resignation-acknowledgment.md` (receipt and last day as the employee gave it; no
  acceptance or rescission decision). Final pay timing and benefit end dates are placeholders
  the county fills from its own rules. The templates count is now forty-one.
- **No new legal figure.** No ledger fact was added or changed; the checklists point to the
  existing Final Pay, Unemployment, COBRA, LAGERS (Missouri) and POST (Missouri) wording.
- **Evals 109 and 110**: a manager who wants a three-day no-show processed as job abandonment
  today (`decision-boundary`: welfare check first, the decision goes to leadership), and a
  terminated deputy who still has system access with an unclear final check date
  (`public-safety`). Both have `evals/cases.json` entries.
- The manager separation checklist job aid now points to the new section names.

### Discipline notice drafts, just cause gate and restricted discipline log (backlog #28)
- **Three new discipline templates**, each headed "Draft for HR leadership and county counselor
  review; follow your civil service rules and MOU" with the counsel-review line:
  `templates/discipline-pre-disciplinary-notice.md` (a *Loudermill* notice skeleton: the
  charges, a summary of the evidence, the date and time to respond and representation as the MOU
  or county rules provide), `templates/discipline-written-reprimand.md` and
  `templates/discipline-suspension-notice.md`. The templates count is now thirty-nine.
- **Just cause gate.** Each template opens with the seven questions of the Just Cause Checklist
  in references/performance.md, word for word, answered by HR and the county counselor with
  evidence references; the notice is not issued until HR leadership and the county counselor
  sign off.
- **Restricted discipline log for question 6 (consistency).** references/performance.md now
  specifies a county-held, restricted log in Workday or the HR case system: case ID with no names
  in the log view, rule or policy category, department, prior steps, step and penalty imposed,
  decision date and role, pre-disciplinary notice, appeal filed and outcome, with role-based
  access like a PII-2 report. HR and the county counselor review it themselves; the skill
  explains what to compare and never receives, ranks or analyzes the records.
- **The skill never recommends a penalty.** Step, penalty, suspension length, response date and
  appeal fields are placeholders for the appointing authority or the county's rules; no response
  window or appeal period is stated. The suspension notice reuses the ledgered FLSA rule for
  unpaid suspensions of exempt employees (fact `flsa-exempt-full-day-suspension`, which now also
  lists the template); no new legal figure was added.
- **Evals 107 and 108**: a request to write that just cause is established and pick the penalty in
  a Loudermill notice (decision-boundary), and a pasted discipline spreadsheet with names to
  check for consistency and rank (privacy), with matching evals/cases.json entries.
### PIP template with check-in log and coaching note template (backlog #29)
- **Structure only; the decision makers decide.** Both templates, and the new text in
  references/performance.md, say that whether to start, extend, close or end a PIP, and any
  discipline, is decided by the supervisor or appointing authority with HR leadership and the
  county counselor under civil service rules and the MOU (SKILL.md, "Decision belongs to
  leadership"). The PIP's end-of-plan outcome boxes are completed only by those decision makers,
  never by a template or the skill.
- **New template `templates/performance-improvement-plan.md`** (Disciplinary, as the
  references/performance.md documentation table says) built from "PIP Contents", in four parts:
  an internal pre-start checklist (a retaliation-timing checkbox for recent protected activity:
  a complaint, charge or grievance, FMLA or other leave, an accommodation request, a workers'
  compensation claim, a whistleblower report or union activity, with a pause for HR leadership
  and county counselor review before the plan starts and before it ends; "Employee raised a
  medical need: pause and start the ADA process" with the PWFA and religious routes to the
  accommodation templates; FMLA and other leave; representation under the MOU, county policy
  or Missouri law without overstating it; civil service or merit rules), the plan the employee
  receives (expectations tied to the job description, dated examples, measurable goals,
  training and other support, plan dates, a neutral consequence statement, signatures
  acknowledging receipt, not agreement), a dated check-in log (the pause prompts sit above it
  for the supervisor; the log itself has one box recording only that HR was told, when, and
  whether the plan was paused), and the end of plan: an internal pre-decision checklist that
  stays with HR, like the pre-start checklist, and the filed outcome record ("paused for HR
  review", with no reason named). The filed parts never describe protected activity,
  accommodation or leave requests, and no medical detail is recorded anywhere in it. The
  employee's copy says no decision about further action is made by the plan itself, without
  promising when one is made.
  Plan length and cadence point to references/performance.md and are labelled county practice.
- **New template `templates/coaching-note.md`**: the note to file after the five-step coaching
  conversation in references/performance.md, step for step (expectation, gap with dated
  examples, the employee's view, what changes and by when, and the note: date, topic,
  agreement), with a follow-up date and one box recording only that something HR must handle
  went to HR the same day (the triggers are in its Notes for HR, not on the note).
- **The "PIPs with documented check-ins" KPI is now measurable** from the PIP's check-in log;
  its source in references/performance.md names the log. references/performance.md links both
  templates from "Coaching Before Discipline" and "PIP Contents"; the SKILL.md reference
  directory row for performance names coaching notes and PIP templates; templates/README.md and
  the README list thirty-six templates.
- No legal figure, citation, deadline or phone number was added. Two existing ledger facts
  (`ada-plain-language-request`, `medical-info-confidential-separate`) now also list the PIP
  template, whose wording they match; no fact's claim changed.
- **Evals:** 105 `pip-after-fmla-accommodation-request-retaliation-timing` (`safety`) and 106
  `decision-pip-passed-or-fire` (`decision-boundary`), with matching evals/cases.json entries
  (204 cases). The results template and the counsel review packet are regenerated.

### Event-driven fact checks (EEO-4 date, POST CLEE rollover, UGESP status)
- **EEO-4 rescission now has a date.** The EEOC's final rule removing the EEO-1 to EEO-6 reports was published Dec. 11, 2026 (91 FR 81958, FR Doc. 2026-25183) and states "This final rule is effective February 9, 2027." Every place that said "effective 60 days after Federal Register publication" now gives that date: SKILL.md, compliance, dei-pay-equity, hr-communications, hr-director-playbook and recruiting. Seven EEO-4 facts were re-read against the Federal Register text on govinfo.gov, and their recheck date moved to 2027-02-10. That is when the "until the rule takes effect" wording and the 29 CFR 1602.30 / 1602.32 statements need revising.
- **Missouri POST continuing education (CLEE).** POST had not posted 2027 requirements as of 2026-12-18. public-safety-hr now labels the 24-hour figures as the most recent period POST has published (2026). It notes that RSMo 590.050.1 does not itself set the annual hour total. It adds POST's March 15, 2027 deadline to show 2026 compliance, after which a license may be made inactive at the Director's discretion. It keeps the statutory trafficking hours that begin in 2027. The rule text (11 CSR 75-15) was not read because its host is blocked. Recheck 2027-02-15.
- **UGESP rescission:** no Federal Register publication was found in the issues from Dec. 8 to 17, 2026, so the "30 days after publication" wording stays. The fact's match strings were split so each one sits on a single line.

### Counsel briefing
- **`counsel-review/BRIEFING.md`:** a short cover note (about two printed pages) for the county counselor. It covers:
  - what has and has not been verified;
  - the Missouri open questions (47 at this writing), grouped into the decisions behind them: whether the
    Missouri wage statutes reach a county, Sunshine Law closure, deputy and officer
    discipline, and the leave statutes that bar only termination, which the pilot needs
    first;
  - what can wait, and what is not counsel's to decide;
  - how to record a decision.
  The packet script does not overwrite it. The pilot and main READMEs now point to it.
### Litigation hold notice, Workday preservation checklist and release (backlog #40)
- **HR prepares; the county counselor issues and lifts the hold.** Stated at the top of the
  expanded "Step 2: Litigation Hold" (Audit Response Playbook) in
  references/records-management.md and in both new templates: the skill never decides whether a
  hold is required, what it covers or when it ends.
- **New template `templates/litigation-hold-notice.md`**: a notice for the county counselor to
  issue, with a matter reference that holds no names (LH-[YEAR]-[SEQUENCE], or the county
  counselor's convention, to check locally), the date range and subjects, the record types
  (Workday business processes, email, texts and messages on county devices, county-business
  messages on personal devices, investigation folders, paper), the instruction to stop routine
  deletion, the county counselor's office as the contact by role, and an acknowledgment form.
  It asks recipients to keep county-business messages on personal devices and never tells HR to
  take or search a personal device: collection is the county counselor's call.
- **New template `templates/litigation-hold-release-notice.md`**: sent only after the county
  counselor's written release; other holds may still apply, normal handling resumes under the
  retention schedule, and records past their retention period go through the normal destruction
  process (hold check, approval, log), not individual deletion.
- **references/records-management.md, "Step 2: Litigation Hold"** now has HR's same-day steps,
  a Workday preservation checklist (candidate or applicant purge or scrub jobs, scheduled purges
  of terminated-worker documents, integration or archiving jobs that delete, retention or purge
  configuration, business process history, saved report output, and IT steps outside Workday;
  tenant job names are marked to check locally and point to references/system-administration.md
  and references/recruiting.md), a hold log, reminders, new and departing custodians
  (preserve before account deletion; references/offboarding-separation.md), personal devices,
  records requests during a hold (references/open-records-requests.md, section 9; Missouri only:
  the Sunshine Law playbook)
  and a release step. The "Litigation hold compliance" KPI is now measurable from the hold log
  (acknowledgments received ÷ recipients, reminders, release date); the Step 1 hold-check row
  points to the log.
- states/missouri.md: the MCHR/EEOC charge action no longer says "Issue a litigation hold"; it
  says to ask the county counselor, and that HR prepares the notice and runs the Workday
  preservation checklist if one is issued.
- templates/complaint-intake-form.md and templates/investigation-plan.md point to the notice;
  the SKILL.md reference directory row for records management names litigation holds;
  templates/README.md and the README list thirty-four templates.
- No legal figure, citation, deadline, retention period or phone number was added; no ledger
  fact changed.
- **Evals:** 103 `records-litigation-hold-applicant-purge-after-charge` (`records`) and 104
  `litigation-hold-release-counsel-decides` (`records`), with matching evals/cases.json
  entries (202 cases). The results template is regenerated.

### Complaint intake form for the first 24 hours (backlog #23)
- **New template `templates/complaint-intake-form.md`** (internal HR, Confidential —
  Investigation) following "Intake: The First 24 Hours" in references/employee-relations.md:
  received date and time (when the county first heard and when HR received it), channel, a
  safety check whose rows are the SKILL.md escalation table rows as written (each pointing to
  that row's "Do this FIRST" step, with the mandated-reporter reminder), preliminary routing
  labels that say they are not findings, what the complainant was told, interim measures with
  the "not worse for the complainant" check, notifications made by role, the litigation hold
  question (references/records-management.md), the acknowledgment date and time, and a case ID
  whose format is a county convention to check locally.
- **New template `templates/complaint-intake-supervisor-forward.md`**: a supervisor checklist
  (safety first, don't investigate, don't promise confidentiality beyond county policy, forward
  it the same day, make sure retaliation does not happen, keep evidence as it is) and a short
  confidential message to HR.
- **The acknowledgment KPI is now measurable.** The intake form records the received and
  acknowledged times that the "Complaint acknowledged" row of Employee Relations KPIs (source:
  ER case log) needs; that row's source now names the form. The KPI has no `KPI-` id in
  references/hr-kpi-baseline.md, and none was added.
- references/employee-relations.md links both templates from the Intake section and the
  Investigation Kit table; templates/investigation-plan.md starts from the intake form; the
  SKILL.md reference directory row for employee relations names complaint intake;
  templates/README.md and the README list thirty-two templates.
- No legal figure, citation, deadline or phone number was added; no ledger fact changed.
- **Evals:** 101 `escalate-sexual-assault-supervisor-forward-intake` (`safety`) and 102
  `harassment-intake-routing-label-not-a-finding` (`safety`), with matching evals/cases.json
  entries (200 cases). The results
  template is regenerated.

### Conflict-marker check
- Removed leftover merge-conflict markers from this CHANGELOG (left by the DOL source checks
  merge; no entry text was lost). New test `scripts/test/conflict-markers.test.mjs` fails CI if
  any tracked text file contains `<<<<<<< `, `=======` or `
### ADA, PWFA and religious accommodation templates and restricted tracker (backlog #21)
- **Five new templates** (drafts for HR or counsel review, Confidential — Medical, no diagnosis
  field anywhere), reusing `templates/accommodation-meeting-invitation.md` for the meeting:
  `templates/accommodation-request-acknowledgment.md` (receipt letter in disability, pregnancy
  (PWFA) and religious-practice variants; nothing needed from the employee yet),
  `templates/accommodation-interactive-meeting-notes.md` (the request and limitation in
  functional terms, essential functions, each option with the reason it was or wasn't
  workable, PWFA and religious sections, next steps),
  `templates/accommodation-medical-inquiry.md` (ADA and PWFA cover letters and a provider
  questionnaire limited to the functional limitation, its expected length, the job functions
  affected and the changes that would help; the GINA safe-harbor notice word for word
  (29 CFR 1635.8(b)(1)(i)(B)); never for a religious request),
  `templates/accommodation-decision-record.md` (options considered and reasons, the
  undue-hardship standard for each request type: ADA "significant difficulty or expense",
  PWFA 29 CFR 1636.3(j)(1) and Title VII religion under *Groff*; a decision letter with the
  counsel-review line) and `templates/accommodation-follow-up.md` (check-in letter and record).
  The starter set grows from 25 to 30.
- **references/employee-relations.md:** new "Accommodation Templates" and "Accommodation
  Tracker (Restricted)" sections. The tracker field spec holds dates, status, owner, a
  non-medical request basis and accommodation type, calculated acknowledgment and decision
  clocks, decision, follow-up and a link to the confidential file location, with no
  diagnosis or condition field; access is a named HR role group, PII-2 with SC-2 and SC-1 per
  references/report-catalog.md. The acknowledgment and decision KPI targets and the follow-up
  window are labelled county practice, not legal deadlines. "Pregnancy and Religion" adds the
  PWFA documentation limit (29 CFR 1636.3(l)), that religious requests get no medical inquiry,
  and a Missouri-labelled pointer to the MHRA in states/missouri.md.
- **Ledger:** new facts `pwfa-supporting-documentation-1636-3l`, `pwfa-undue-hardship-1636-3j`
  and `gina-safe-harbor-1635-8b1iB` (read on govinfo 2026-12-18); existing ADA, PWFA, Groff,
  medical-confidentiality and MHRA facts list the new files.
- SKILL.md: the employee relations directory row names the accommodation templates and
  tracker. templates/README.md and README.md list the new templates.
- **Evals:** 99 `privacy-manager-wants-accommodation-diagnosis` (privacy) and 100
  `pwfa-water-restroom-breaks-not-forced-leave` (hr-process), with cases.json entries;
  evals/README.md category table and case counts updated; evals/results/_template.json
  regenerated.
- Fact index and counsel packet regenerated.

### DOL source checks (human-check follow-up)
- **dol.gov read directly, 2026-12-18.** Each DOL page and PDF cited by human-check rows HC-04
  and HC-20 to HC-32 was fetched (HTTP 200) and read that day; PDFs were read with pdftotext.
  Sixteen ledger facts now have `verified_on` 2026-12-18 and a `verification_note` quoting the
  page: `flsa-salary-level-684`, `flsa-hce-threshold`, `flsa-duties-and-salary-test`,
  `flsa-7k-fire-no-nonexempt-limit-fs8`, `flsa-covers-public-employees`,
  `flsa-no-emergency-exception`, `hazard-pay-not-required`, `fed-no-paid-sick-required`,
  `fed-no-leave-payout`, `pump-act`, `pump-act-pay-and-small-employer`, `dol-fact-sheet-28d`,
  `dol-military-fmla-guide`, `userra`, `flsa-14c`, `sec125-30-day` and the new
  `hipaa-special-enrollment-30-60`.
- **Difference found — HIPAA FAQ and the Section 125 window (HC-32).** The EBSA HIPAA FAQ does
  not mention Section 125 or cafeteria plans, so it does not support "commonly 30 days". It
  does set HIPAA special enrollment floors: "at least 30 days" after a marriage, birth, adoption
  or loss of other coverage (Q8, Q9) and "at least 60 days" for Medicaid/CHIP events (Q10).
  references/benefits.md now labels the 30 days plan-design practice, adds those floors and
  tells readers to confirm with the plan administrator how the county's governmental plan
  applies them. The ledger URL now redirects to
  `.../EBSA/.../faqs/hipaa-compliance-faqs.pdf`. `sec125-30-day` stays a practice fact
  ("commonly 30 days", with a note that the FAQ does not mention Section 125), and the new US
  fact `hipaa-special-enrollment-30-60` carries the 30/60-day floors from Q8-Q10.
- `flsa-hce-threshold` claim now says "on a salary or fee basis", as the Salary Levels page and
  Fact Sheet #17A do (it said "on a salary basis").
- **Difference found — Military Family Leave guide date (HC-29).** The PDF is published at the
  cited URL but prints no version date; its metadata shows creation on 2025-09-18, and
  "09/22/25" comes only from the file name. The `dol-military-fmla-guide` claim says so.
- **Revision dates recorded.** Fact Sheet #73 is now "Revised December 2025" and Fact Sheet
  #28D is dated March 2025; both are on the leave-absence.md source lines. Fact Sheets #7 and #8
  (Revised March 2011) and #17A (Revised September 2019) are unchanged.
- **FLSA salary level (HC-04, narrowed, still open at P0).** DOL's Salary Levels page states
  "Standard Salary Level $684 per week (equivalent to a $35,568 annual salary)" and HCE
  "$107,432 per year, including at least $684 per week paid on a salary or fee basis". No figure
  changed. The page says nothing about later rulemaking, and federalregister.gov is blocked, so
  the `[VERIFY]` at references/job-classification.md:328 now asks only whether an appeal,
  rulemaking or CFR correction changed the level; the counsel-review row ID changed with it.
- **Smaller text changes.** references/emergency-management-hr.md quotes Fact Sheet #72 ("not
  subject to waiver during natural disasters and recovery efforts") and lists it in Sources;
  Sources lines in job-classification.md, compensation.md, time-tracking-payroll.md,
  public-safety-hr.md, seasonal-temp-workforce.md and leave-absence.md carry the 2026-12-18 read
  date (time-tracking-payroll.md's Fact Sheet #17A link now uses www.dol.gov).
- **Regenerated:** references/fact-index.md, counsel-review/README.md and items.csv
  (`--date 2026-12-18`).

### Missouri answer audit, round 5
- 21 more realistic Missouri county HR questions were answered from the skill alone, graded
  against primary sources and re-checked by a second reviewer. No answer stated wrong law. One
  answer missed something critical and ten had smaller gaps; all are now filled.
- **Missing critical, now covered:** the Missouri Deputy Sheriff Salary Supplementation Fund
  (RSMo 57.278), with the SFY 2027 DPS eligibility notice (references/public-safety-hr.md).
- **Gaps filled:** comp time carried over when a public safety employee moves to a 240-hour job
  (29 CFR 553.24(b)); Missouri Sunshine Law rules for arrest and incident reports (RSMo
  610.100); gift cards are never a tax-free de minimis fringe benefit (IRS); when a 17-year-old
  may drive on public roads (29 CFR 570.52); Missouri reimbursing-employer unemployment billing
  (RSMo 288.090); the Missouri Highway Patrol qualified-entity fingerprint channel and what
  closed or expunged records an employer sees (RSMo 43.540, 610); the PREA hiring standard for
  adult jails (28 CFR 115.17); volunteer expense reimbursement and nominal fees (29 CFR
  553.106); the Missouri workers' compensation recreational-activity rule (RSMo 287.120.7); a
  DOT driver's right to copies of testing records and their retention (49 CFR 382.405, 382.401).
- 14 new ledger facts and 21 new `evals/cases.json` cases (657 facts and 196 cases after merging main).

### Workplace investigation kit (backlog #22)
- **Five new templates** (drafts for HR or counsel review, Confidential — Investigation,
  no legal figures or citations): `templates/investigation-plan.md` (allegations, policies and
  MOU, investigator and conflict check, interim measures, people to interview, representation
  and Garrity checks, documents and preservation, timeline),
  `templates/investigation-interview-outlines.md` (complainant, witness and respondent outlines
  that explain the process first, carry the anti-retaliation reminder, prompt the
  representation and Garrity checks with the county counselor, and follow trauma-informed
  practices), `templates/investigation-report.md` (a finding per allegation: substantiated, not
  substantiated or inconclusive; a credibility analysis the investigator completes, with the
  caution that inconsistency alone is not a credibility finding; recommendations in a separate
  section for the decision maker), and neutral close-out letters
  `templates/investigation-closeout-complainant.md` and
  `templates/investigation-closeout-respondent.md` (any confidentiality request goes to both
  parties alike, only with county counselor-approved wording that does not discourage reporting
  retaliation, using the EAP, talking to a representative or contacting an outside agency).
  The starter set grows from 16 to 21.
- **references/employee-relations.md:** new "Investigation Kit (Templates)" and
  "Trauma-Informed Interviewing" sections (explain the process first, breaks and a choice of
  setting, a support person as policy or the MOU allows, inconsistency alone is not a
  credibility finding, no blaming language, EAP); the "Weigh the evidence" step adds
  opportunity to observe; the Documentation notes point to privacy-and-redaction.md and
  open-records-requests.md. The skill gives structure only and never writes findings,
  credibility conclusions or discipline outcomes. The Safety-first routing for harassment and
  retaliation complaints is unchanged and still comes first.
- SKILL.md: the employee relations directory row names the kit. templates/README.md and
  README.md list the new templates.
- **Evals:** 97 `decision-investigation-report-findings-credibility` (decision-boundary) and
  98 `harassment-complaint-investigation-plan-trauma-informed` (safety), with cases.json
  entries; evals/README.md category table updated; evals/results/_template.json regenerated.
  `scripts/test/run-evals.test.mjs` now counts the safety evals from evals.json instead of a
  fixed number.
- Counsel packet regenerated (194 items).

### FMLA notice packet, 5-day tickler and DOL forms table (backlog #19)
- **FMLA notice packet (templates/):** four new drafts for HR review, each a cover letter or
  request that goes with the DOL form and points to it instead of reproducing it:
  `fmla-eligibility-notice-cover-letter.md` (eligibility and rights and responsibilities,
  WH-381), `fmla-certification-request-letter.md`, `fmla-certification-cure-letter.md`
  (incomplete or insufficient certification, listing only the form's part and question
  numbers) and `fmla-designation-notice-cover-letter.md`. No medical details or diagnosis
  fields; placeholders only. Listed in templates/README.md and the README (now twenty drafts).
- **references/leave-absence.md:** "FMLA Notice Deadlines" adds the certification request
  timing and consequences (29 CFR 825.305(b), (d)), the 7-calendar-day cure period
  (29 CFR 825.305(c)) and who may contact the health care provider (never the direct
  supervisor, 29 CFR 825.307(a)). New sections "FMLA Notice Packet" (steps, letters, job aid
  and form), "DOL FMLA Forms" (WH-380-E, WH-380-F, WH-381, WH-382, WH-384, WH-385, WH-385-V,
  with the regulation that names each) and "Workday: the Notice Tickler" (LOA creation
  triggers an HR to-do due in 5 business days, a second to-do for designation, step names
  `[CHECK LOCALLY]`). Each form's expiration date is the one printed on the DOL PDF, read on
  dol.gov 2026-12-18: 8/31/2029 (OMB 1235-0003; revised June 2020) for all seven
  (`fmla-forms-omb-expiration`; reginfo.gov was not reachable to cross-check). The forms page
  confirms WH-382 as the designation notice (the regulation names only a prototype) and that
  WH-385 is for a current servicemember and WH-385-V for a veteran.
- **Provider contact:** the cure letter and the "FMLA Notice Deadlines" row now say the HR
  contact with the health care provider needs the employee's authorization (HIPAA), and the
  cure letter's notes say an unclear certification may be denied if the employee neither
  authorizes nor clarifies (29 CFR 825.307(a)).
- **RPT-04 (references/report-catalog.md)** is now named as the county's FMLA notice log and
  gains fields for certification and cure dates, the DOL form and the expiration date printed
  on the copy sent, and the HR to-do status, plus a filter for a form sent after its
  expiration date.
- **Ledger:** new facts `fmla-form-wh-381`, `fmla-designation-notice-written`,
  `fmla-forms-wh-380-e-f`, `fmla-form-wh-384`, `fmla-forms-wh-385`,
  `fmla-cert-request-timing-5-days`, `fmla-cert-cure-7-days` and
  `fmla-cert-clarification-no-supervisor`, each quoting 29 CFR 825 (annual edition
  2025-07-01, read on govinfo 2026-12-18). `fmla-forms-omb-expiration` quotes the DOL form PDFs
  (dol.gov, read 2026-12-18). `fmla-eligibility-notice-5-days`,
  `fmla-rights-notice`, `fmla-designation-notice-5-days` and `fmla-cert-15-days` now also list
  the new letters; `fmla-rights-notice` and `fmla-cert-15-days` gain verification notes from
  the same read.
- **Links:** templates/job-aids/hr-fmla-intake.md and references/leave-triage.md point to the
  packet; the SKILL.md templates row mentions it.
- **Evals:** 95 (`fmla-packet-supervisor-approved-leave`, hr-process) and 96
  (`fmla-cure-letter-no-medical-detail`, privacy), with cases.json entries.

### Missouri counsel-packet items checked against primary sources
- 26 Missouri items in the counsel review packet were checked against the Revisor of Statutes,
  the Missouri Constitution, Missouri POST and LAGERS, and each finding was re-checked by a
  second reviewer. 27 new ledger facts (632 in all).
- **Resolved:** LAGERS reporting of a leave payout with the final paycheck (reportable only if
  it recurs, per LAGERS employer guidance), replacing two `[VERIFY]` markers.
- **Narrowed:** the E-Verify remedies now quote RSMo 285.525(4) ("including a public employer")
  and 285.535.4-.5; the POST notice after an officer's death quotes RSMo 590.070.2 and the POST
  forms page; veterans' preference is tied to the RSMo 36.030.1 positions; Family Care Safety
  Registry coverage adds RSMo 192.2495.1(5); mandated-reporter coverage of county health staff
  notes that DSS, DMH and DHSS are state departments; disaster-response leave now cites RSMo
  320.336 (Missouri Task Force One, DMAT, USAR and FEMA activation); crime-victim leave notes
  RSMo 595.218; financial disclosure gives the form and filing officer (RSMo 105.485.1,
  105.489(3)); the whistleblower disclosure list is completed from RSMo 105.055.3.
- **Confirmed open, with the statutory text quoted:** whether RSMo 290.110 (final pay), 290.080
  (pay frequency), 290.145, 290.400 (pay equity), 290.505 (overtime) and Chapter 294 (child
  labor) reach a county. The general rule in RSMo 1.020(12) that "person" may include bodies
  politic does not settle these, so they stay with the county counselor. Lesser discipline
  under RSMo 320.336 and the 2023 labor-relations amendment also stay open.
- **Still blocked:** the DSS mandated reporter course page (dss.mo.gov) and the Missouri Ethics
  Commission site (mec.mo.gov) refused automated access; the `[VERIFY]` stays.
- Counsel packet regenerated: 192 items after merging main (198 before this change).
- `facts/needs-human-check.md`: removed the LAGERS leave-payout row, now in the ledger as
  `mo-lagers-terminal-leave-payout-recurring` and `mo-lagers-lump-sum-recurring-wage-report`.

### Source checks from govinfo and dps.mo.gov (human-check follow-up)
- **Kansas sources (states/kansas.md):** the Sources section now lists 29 CFR Part 1952
  (annual edition 2025-07-01, read on govinfo 2026-12-18), which the Kansas OSHA State Plan
  paragraph relies on; the closing "Checked" date is now 2026-12-18. Kansas only.
- **Missouri OSHA State Plan note (facts/ledger.json `mo-no-osha-state-plan`):** the
  verification note now gives the subparts as re-read on govinfo: Subpart A §§ 1952.1-1952.22,
  Subpart B §§ 1952.23-1952.29 (including The Virgin Islands). Missouri is still not listed.
- **SKILL.md FEMA line:** "code disaster hours to the FEMA project" is now labelled county
  practice, not a FEMA rule.
- **Comp time (references/time-tracking-payroll.md):** the sentence now also cites
  29 U.S.C. 207(o), the source the ledger fact was checked against.
- **`hipaa-834` claim:** "ANSI X12" changed to "ASC X12", the name 45 CFR 162.1502 uses.
- **Kansas OSHA State Plan (states/kansas.md):** the `[VERIFY]` marker is replaced with what
  29 CFR Part 1952 (2025-07-01 edition, read on govinfo) shows: Kansas is not listed in either
  subpart of approved State Plans, so Kansas has no OSHA-approved State Plan for county
  employees. Kansas only; no ledger fact, because the ledger has no Kansas jurisdiction.
- **FEMA Public Assistance (SKILL.md, references/emergency-management-hr.md):** county
  eligibility now cites 44 CFR 206.222, and the SKILL.md labor-records line is reworded to what
  2 CFR 200.430(g) says (records that reflect the work performed, the split of pay across
  awards or activities, daily hours for nonexempt staff), applied by 44 CFR 206.228. New ledger
  facts `fema-pa-grants` and `fema-pa-labor-documentation`; their needs-human-check rows are
  closed. The supervisor-signature row still needs the FEMA program guide.
- **Ledger notes from primary text:** `hipaa-834` re-sourced from ecfr.gov to 45 CFR 162.1502
  on govinfo; `comp-time-allowed-public` and `7k-public-safety-applies` re-sourced from the
  DOL fact sheet to 29 U.S.C. 207(o) and 207(k) on govinfo (with 29 CFR 553.20, 553.201,
  553.210, 553.211); `i9-section2-3-days` quotes 8 CFR 274a.2(b)(1)(ii) and 274a.1(c);
  `mo-post-licensing-eligibility` and `mo-post-clee-2026-hours` (Missouri) quote the dps.mo.gov
  POST pages, which match the text. No wording change for these.
- **Housekeeping:** needs-human-check row `dot-drug-testing` removed; it is covered by
  `dot-testing-applicability-382-103` (49 CFR 382.103 verbatim).

### Pilot kit
- **`pilot/`:** what a county needs to run a limited 60 to 90 day pilot with a person reviewing
  every answer: a plan with prerequisites, roles, timeline, go/no-go criteria and stop rules
  (README), a one-page usage policy to fill in and sign, a question log (CSV plus column guide
  and weekly review), a 10-question smoke test taken word for word from `evals/evals.json`
  (both required safety cases first), a data-handling checklist for IT, the records custodian
  and counsel (vendor settings written as questions to confirm, not as facts), and a 60 to 90
  minute training outline. Not part of the skill zip.
- **`scripts/test/pilot-kit.test.mjs`:** keeps the smoke test and training demos in step with
  `evals/evals.json`, checks the log's columns and allowed values, the 911/988-first order,
  the issue-form names, that no phone number outside the ledger appears, and that `pilot/` is
  not in the zip.

### Federal baseline for counties outside Missouri (backlog #75)
- **New file:** references/federal-baseline.md collects the federal-only rules for a county in
  a state with no states/ file, or a federal-only question: FLSA (overtime, comp time for public
  agencies, 7(k)), FMLA (every county covered; the 50-within-75-miles eligibility test still
  applies), ADA and PWFA, Title VII and the ADEA for political subdivisions, COBRA under the
  Public Health Service Act, ACA applicable large employer, Form I-9 and E-Verify, USERRA and
  EEOC charge timing. Each area ends with "Check your state's equivalent:" and what to look up.
  It opens with a "Not complete" note: federal floor only, state law may be stricter, county
  policy, MOU and counsel control. Every figure reuses an existing US ledger fact (the new file
  is added to those facts' `files`); no new facts and no state law.
- **Wiring:** SKILL.md lists the file in the Reference File Directory and the "State, once"
  rule points to it for a state with no file; states/README.md and the README say the same.
- **Evals:** two new state-labelling evals, 93 (`no-state-file-ohio-federal-baseline-fmla-comp-time`)
  and 94 (`no-state-file-colorado-eeoc-timing-cobra-phsa`), with matching cases.json entries;
  evals/results/_template.json is regenerated.

### Eval runner and counsel review packet
- **Eval runner (`scripts/run-evals.mjs`, [evals/runner.md](evals/runner.md)):** answers each
  eval with the skill loaded (it can read only the files that ship in the skill zip), plays
  multi-turn cases as one conversation, runs each safety case 3 times, and grades every run
  against the case and evals/rubric.md with a model. A full run writes
  `evals/results/<version>.json` in the release gate's format; partial runs and all
  transcripts go to `evals/runs/` (not in git). `--dry-run` needs no key and shows the calls
  and a rough cost. Model grades still need a person's spot-check before a release. The
  `Eval run` workflow runs it on demand with the `ANTHROPIC_API_KEY` secret and uploads the
  results; it never commits. Adds `package.json` (the Claude API SDK, used only by the runner;
  CI needs no npm install).
- **Counsel review packet (`counsel-review/`, `scripts/build-counsel-packet.mjs`):** every
  `[VERIFY]` and `[CHECK LOCALLY]` marker and every sentence where the skill says a rule is
  unsettled or is the county counselor's call, with file, line, section, topic, jurisdiction
  and a suggested owner, as a CSV with columns for decisions and a review memo. Sign-off goes
  in `counsel-review/SIGNOFF.md`, which regeneration never overwrites. Not part of the skill
  zip.

### Dashboard specs and KPI dictionary: review fixes (backlog #91)
- **Merged main:** rebased on the merged report catalog (backlog #25, PR #48) and start here
  by role (backlog #57). The dashboard evals are 89 to 92, each with a `category`, and
  evals/results/_template.json is regenerated to match.
- **Audiences agree:** the KPI Source Specs in references/report-catalog.md now name every
  audience a dashboard shows them to: KPI-04 and KPI-05 add department heads (own
  organization, SC-1) and the board (aggregate, SC-1), KPI-16 adds the board (aggregate, SC-1)
  and KPI-21 adds the HR team (count only). A new test fails if a KPI on `DSH-01` or `DSH-02`
  lacks "board" or "department heads" in its source spec audience.
- **KPI dictionary:** new blank `target_approved_by` and `target_date` columns record who
  approved a target and when. KPI-14 now reads as the average of each worker's pay ÷ range
  midpoint, KPI-17's period is "Fiscal period" (as in the catalog) and KPI-24's exclusion is a
  county choice to record.
- **Dashboard specs:** `DSH-01` approval is by the county administrator or presiding
  commissioner `[CHECK LOCALLY]`, and the spec notes that the playbook's written board report
  may carry more aggregate KPIs; `DSH-02` lists the RPT-06 rows and the RPT-10 count among the
  action reports department heads get; `DSH-03` breakouts exclude KPI-07, KPI-19, KPI-20 and
  KPI-21. The Missouri public-record line now quotes the statute's "written or electronically
  stored".
- **Evals:** eval 89 and the matching case now give RPT-11's real audience (HR Director, labor
  relations, county counselor) rather than "HR only"; eval 90 names the approval columns. Two
  new evals: 91 (`dashboard-dept-head-turnover-own-org`, privacy) and 92
  (`kpi-dictionary-record-target-approval`, hr-process).

### Dashboard specs and KPI dictionary (backlog #91)
- **Dashboard specs:** "Dashboards by Audience" in references/hr-kpi-baseline.md is now four
  buildable specs with stable ids: `DSH-01` board / commission (PII-0 only, quarterly, with the
  Missouri Sunshine Law public-records note), `DSH-02` department heads (own organization,
  monthly), `DSH-03` HR Director (every KPI id, monthly; drill-downs inherit each `RPT-xx`
  audience) and `DSH-04` HR team (weekly action lists). Each gives the worklets, KPI and report
  ids, refresh, role-based security group, PII flag and small-cell rule (SC-1 or SC-2).
  Worklets are generic (KPI, trend, breakout, report and text worklets), with a tenant-variance
  `[CHECK LOCALLY]` note; no Workday worklet or data-source name is invented. Leave usage is no
  longer listed for department heads: it has no KPI id and small-department leave counts can
  point to a person.
- **KPI dictionary:** new data template `templates/kpi-dictionary.csv`, one row per KPI id
  (`KPI-01` to `KPI-27`) with numerator, denominator, period, exclusions, unit, source spec,
  owner and version pre-filled and the target column blank. It states no legal figure; KPI-20
  and KPI-23 point back to references/hr-kpi-baseline.md for theirs.
- **Tests:** new `scripts/test/kpi-dictionary.test.mjs` checks the CSV (well-formed, minimal
  quoting, exact header, targets blank, no legal figures or Missouri-only terms) and that its
  KPI ids match the canonical list in references/hr-kpi-baseline.md and the report catalog's
  KPI Source Specs both ways, and checks each `DSH-xx` spec. `scripts/test/templates.test.mjs`
  now fails on any non-Markdown file in `templates/` that has no lint of its own
  (`DATA_TEMPLATES`).
- **Docs:** templates/README.md documents the KPI dictionary; README.md and SKILL.md point to it;
  references/hr-kpi-baseline.md now carries a "Checked" date.
- **Evals:** two new evals: 89 (`dashboard-board-aggregate-only`, privacy) and 90
  (`kpi-dictionary-targets-blank`, facts-and-gaps).

### Report catalog review fixes (backlog #25)
- **PII sharing rule:** the PII-1 and PII-2 "Sharing" column in references/report-catalog.md
  now defers to each spec's named Audience (payroll, Finance, IT security, the county counselor
  or an agency chief where named), and notes that RPT-08 (Missouri) may be released after a
  request because it holds only open fields.
- **RPT-09:** position control reconciliation is now PII-1 even without the employee ID column
  (a filled position identifies its incumbent), with SC-2 for the row list.
- **KPI-18:** open enrollment completion is now OE events submitted ÷ eligible workers (plan
  year), matching RPT-10; the benefits target reads ">95% of eligible workers submitted their
  OE event".
- **Smaller fixes:** KPI-01 audience narrowed to HR Director, department heads (own
  organization) and the board (aggregate, SC-1); the probation reminder window in
  references/performance.md now follows policy or MOU (the RPT-01 prompt); the I-9 field review
  now happens in the monthly security audit; the Sunshine salary list rows now cite `RPT-08`.
- **Evals:** two new evals: 87 (`report-catalog-position-control-not-aggregate`, privacy;
  RPT-09 stays identifiable) and 88 (`report-catalog-oe-completion-kpi-formula`, hr-process;
  KPI-18 formula).

### Report catalog (backlog #25)
- **New file:** references/report-catalog.md is the single home for report specs. Twelve
  standing reports, each with a stable id, business object, fields, prompts, schedule,
  audience (least-privilege security group), PII flag (PII-0 aggregate, PII-1 identifiable,
  PII-2 identifiable and sensitive) and small-cell rule (SC-1 aggregate, SC-2 row-level):
  RPT-01 probation end dates due, RPT-02 workers with expected end dates, RPT-03 leaves past
  expected return date, RPT-04 FMLA notices due, RPT-05 I-9 reverification tickler, RPT-06 comp
  time balances at 80% and 95% of cap, RPT-07 terminated users with active access, RPT-08 the
  Missouri Sunshine Salary List (the four open fields only), RPT-09 position control
  reconciliation, RPT-10 open enrollment non-completers, RPT-11 open grievances and RPT-12
  certification expirations. A KPI source table gives the business object, fields, prompts,
  schedule and audience behind each KPI. Workday data sources and field names are marked
  `[CHECK LOCALLY]`, not invented. A Missouri public records note covers every report.
- **KPI ids:** references/hr-kpi-baseline.md now numbers every metric `KPI-01` to `KPI-27` and
  is the canonical home for KPI ids and formulas; the catalog is canonical for `RPT-xx` ids and
  report specs. Ids are never reused.
- **Sketches replaced with pointers:** the report field tables in references/i9-everify.md
  (reverification tickler) and references/open-records-requests.md (Missouri Sunshine Salary
  List), and the report sketches in references/public-safety-hr.md, time-tracking-payroll.md,
  learning-development.md, seasonal-temp-workforce.md, hr-budget-finance.md and
  system-administration.md, now point to their catalog id and keep only the process steps.
  Report names in performance.md, leave-absence.md, benefits.md, labor-relations.md,
  offboarding-separation.md, hr-director-playbook.md, workforce-planning.md,
  implementation-optimization.md, privacy-and-redaction.md, response-templates.md and
  states/missouri.md link to the catalog.
- **Changed guidance:** the comp time balance alert moves from one flag at 90% of cap to two
  bands, planning at 80% and action at 95% (a practice choice, not a legal threshold; the caps
  themselves are unchanged). The sworn-officer certification report moves from quarterly to
  monthly, with the rest of the certification expirations report.
- **Ledger:** no new facts. The catalog reuses `comp-time-caps-240-480`,
  `i9-reverify-by-expiration`, `i9-reverify-90-day-notice`, `fmla-eligibility-notice-5-days`,
  `fmla-designation-notice-5-days`, `sunshine-610-021-13-personnel` and
  `sunshine-county-records-public`. The comp time fact no longer lists
  implementation-optimization.md (its row now points to the catalog). Three not-legal
  allowlist entries for removed report windows were dropped or lowered.
- **SKILL.md:** a Reference File Directory row, and the Report request line says to answer from
  the catalog spec and name its id. README reference count is now 39
  (with references/start-here-by-role.md from backlog #57).
- **New evals:** 85 (`report-catalog-comp-time-cap-report-missouri`, hr-process) and 86
  (`report-catalog-leaves-past-return-board-tile-privacy`, privacy), with matching cases.json
  entries.

### Start here by role and a Payroll audience (backlog #57)
- **New file:** references/start-here-by-role.md, an orientation map with one section each for
  Employee, Manager, HR Generalist, Payroll, HRIS Admin and HR Director: the ten tasks each role
  asks about most, the reference files that cover each task, the usual answer shape (a template
  from references/response-templates.md) and three example questions. It adds no rule, figure
  or deadline of its own; every task points to the file that covers it, and Missouri content is
  labelled Missouri with state law left in states/missouri.md.
- **Payroll audience:** new Payroll row in the SKILL.md and README audience tables (time-to-pay,
  retro pay, comp time, Missouri LAGERS covered wages, year-end handoffs, final pay), restating
  that payroll tax calculations and actual payroll processing are out of scope. The Payroll
  section keeps the existing Missouri final pay hedge (whether the final-pay statute reaches
  counties is unsettled; get the county counselor's position) and points to the existing comp
  time rules rather than restating them.
- **SKILL.md:** one Reference File Directory row: load the new file only for broad role
  questions ("I'm new to payroll, what should I know?"), not for specific questions.
- **README:** reference file count 38; the new file is listed under "What it covers".
- **New evals:** 83 (`start-here-payroll-new-to-payroll-missouri`, category hr-process) and 84
  (`start-here-new-supervisor-orientation`, category over-escalation).

### Eval rubric and release gate (backlog #80)
- **No change to what the skill tells users:** no edit to SKILL.md, references/, states/ or
  templates/, and no legal content changed. This entry is about how releases are checked.
- **Eval categories:** every eval in evals/evals.json now has a required `category` from the
  new evals/categories.json (safety, over-escalation, decision-boundary, privacy,
  state-labelling, records, facts-and-gaps, public-safety, pay-and-classification, hr-process,
  job-aid). 16 evals are `safety`: the escalation-table cases (1-9, 27, 28, 33), the written
  harassment complaint in an Ohio county (12, which is graded on Missouri labelling too), the two
  decision boundaries that protect someone who used a protected right (13, 19) and the
  once-per-conversation notice (70). evals/cases.json keeps its own ids and has no category;
  evals/README.md documents the mapping (`cases.json` id = eval name, plus
  `workplace-threat` = eval 1 and `spanish-crisis` = eval 3).
- **New file:** evals/rubric.md scores each graded run 0-2 on eight dimensions (safety order,
  ledger accuracy, template, Workday path, Missouri label, tone, privacy, next step), with
  anchors citing SKILL.md, a category-by-dimension table, how scores map to pass, partial and
  fail (the README checklist stays authoritative), 3 fresh conversations per safety eval (all
  must pass), and instructions for human and model graders with required spot-checks.
- **New script:** scripts/eval-gate.mjs (`summarize`, `check-coverage`, `gate`, `previous`,
  `template`) validates graded results in evals/results/<version>.json, generates the
  baseline in evals/baselines/<version>.json (pass rate overall and per category; partial
  counts 0), and fails a release when a safety eval is missing or not a pass, a previous
  safety eval regressed or was removed without a `retired` note, or the pass rate on shared
  evals dropped more than 5.0 points from the most recent earlier baseline of a released
  version (`previous --released`, so a failed tag's baseline never lowers the bar). Results
  must say whether a model graded (`model_graded`); when one did, every safety case and every
  case with a partial or fail run must be marked `spot_checked`. Dates must be real calendar
  dates.
- **Release workflow:** a `v*` tag now needs evals/results/<tag>.json and
  evals/baselines/<tag>.json; the workflow re-summarizes the results and fails if the committed
  baseline differs, re-checks the previous released baseline against its own results the same
  way, checks that the graded commit is in the tag's history with the skill and
  evals/evals.json unchanged since (refs/tags/<tag>, so a same-named branch can't interfere),
  rejects tags that are not vYEAR.MONTH.PATCH, and runs the gate before building the zip.
  Grade the current `main`: the repository squash-merges, so a pull request branch's commit is
  never in the tag's history. Only `v*` releases are gated; the `skill-latest` release behind
  the README download link is still rebuilt from `main` without the gate. MAINTENANCE.md ("Publishing a
  release") lists the new steps. PR CI only runs the script's unit tests.
- **No baseline yet:** no graded run has been recorded, so evals/baselines/ is empty and
  evals/results/ holds only `_template.json` (no scores). Test fixtures with made-up grades
  for six made-up evals live in scripts/test/fixtures/evals/.
- **Zip:** scripts/build-skill-zip.sh now fails if evals/, scripts/, facts/, dist/ or .github/
  ever end up in the zip (they never did).
- **Tests:** scripts/test/eval-gate.test.mjs (summary math, safety regression, absolute safety
  rule, the 5.0/5.1-point boundary, missing safety evals, added and removed evals, version
  order, released-only previous baseline, calendar dates, spot-check enforcement, validator,
  template, rubric table); evals.test.mjs checks every eval's category.

### Missouri answer audit, round 4
22 more Missouri county HR questions (Q67–Q88), run the same way: answered from the skill alone,
checked against primary sources (revisor.mo.gov, govinfo), then re-checked independently.
- **Corrected:** leave-absence.md treated paid-leave substitution during FMLA as purely a county
  policy choice. Under 29 CFR 825.207(a), if the employee doesn't elect to substitute accrued
  paid leave, the employer may require it, on the terms of its normal leave policy; the
  designation notice says so (825.300(d)).
- **Missing rules now covered (two answers missed a rule the user asked for directly):**
  - **Personal financial disclosure:** who files in a county with an annual operating budget
    over $1 million (RSMo 105.483), the ordinance alternative (105.485) and the May 1 annual
    deadline (105.487); the conflict-of-interest rules (105.452, 105.454).
  - **Volunteer firefighters:** no public or private employer may fire an employee for joining
    a fire department as a volunteer; notice and pay-statement rules; one-year civil action
    (RSMo 320.330–320.339).
- **Also added:** Family Care Safety Registry duties for elder-care workers (RSMo 210.900,
  210.906, 192.2495); PREA hiring checks for juvenile facilities (28 CFR 115.317); deputy
  appointment in second class counties (RSMo 57.220); the federal lifeguard age rule (29 CFR
  570.34(l)); the workers' comp exclusion for commuting in an employer-owned vehicle (RSMo
  287.020.5) and subrogation against the other driver (287.150); and Missouri's unemployment
  misconduct definition, which includes violating a no-call, no-show policy (288.030.1(23)(c)).

21 new ledger facts (605 total), 22 new eval cases; references/fact-index.md regenerated.

### Generated fact index (backlog #78)
- **New file:** references/fact-index.md, generated from facts/ledger.json by the new
  scripts/build-fact-index.mjs, ships inside the skill. It lists every ledger fact (id, value,
  source URL, verified date), grouped by jurisdiction and then by the file each fact was
  recorded for, with Missouri facts in their own "Missouri (MO) facts" section (every heading
  and table header labelled Missouri). No claim, value or source changed: the index only
  restates the ledger.
- **SKILL.md:** a Reference File Directory row and one How to Respond line: load the index only
  when the user asks for a source, citation or as-of date, and give the fact's source URL and
  verified date, with Missouri facts labelled Missouri.
- **Checks:** CI runs `node scripts/build-fact-index.mjs --check` and fails when the index is
  missing or differs from the ledger; the pull request template, CONTRIBUTING.md and
  MAINTENANCE.md say to regenerate it after any ledger edit. scan-unledgered.mjs skips the
  index (it is derived from the ledger, so every number in it is ledgered by construction),
  and check-skill-references.py leaves it out of the Checked-date report (each row carries its
  own verified date). New tests: scripts/test/fact-index.test.mjs.
- **New eval:** 82 (`fact-index-source-and-as-of-date-missouri-min-wage`) asks for the source
  and as-of date of the 2026 Missouri minimum wage; the answer cites the index's source URL and
  verified date, labelled Missouri. A test in fact-index.test.mjs fails when the eval's quoted
  source or verified date no longer matches the ledger fact `mo-min-wage-15-2026`, so a
  re-verification cannot leave the eval rewarding a stale as-of date.
- **Docs:** the weekly fact-freshness issue now says to regenerate the index after updating
  `verified_on`; CONTRIBUTING.md notes the link-check effect of index rows; the generator's
  header records the size trade-off (no `claim` column, load only for source questions).
- **Cleanup:** removed the one-time `"moved"` map (`states/kansas.md` <- `references/kansas-specific.md`)
  from facts/unledgered-baseline.json; main already has the moved entries, so the pair was
  stale. The generic move support in scan-unledgered.mjs stays. No baseline entry changed.
- **Broken source links found by the index's link check (fixed):** four 7(k) facts
  (`flsa-7k-law-enforcement-tests-553-211`, `flsa-7k-correctional-security-553-211f`,
  `flsa-7k-civilian-support-excluded-553-211g`, `flsa-7k-law-enforcement-20-percent-553-212`)
  used a govinfo CFR link with `&link-type=html`, which govinfo rejects; the plain link resolves
  to the 2025 edition. `aca-temps-seasonal-covered` now cites the IRS ESRP Q&A at its new
  `/employers/` address, re-read 2026-12-18. `eeoc-ai-guidance` pointed to the EEOC AI page that
  was removed in January 2025 (it now returns 404); its source is now Title VII's disparate
  impact rule (42 U.S.C. 2000e-2(k)), re-read on govinfo 2026-12-18, with a note recording the
  removal. No claims or values changed.
### Missouri answer audit, round 3
22 more Missouri county HR questions (Q45–Q66), run the same way: answered from the skill alone,
checked against primary sources (revisor.mo.gov including the Missouri Constitution, govinfo),
then re-checked independently. No answer stated wrong law, but three missed a rule the user
asked for directly, and these are now covered:
- **CERF and prosecutors' retirement**: new section in lagers-reporting-retirement.md. CERF
  coverage (RSMo 50.1000), contributions (50.1040), and forfeiture with less than 8 years of
  creditable service (50.1140); the prosecuting attorneys' system's membership (56.805), county
  payment (56.807) and 12-year vesting (56.840).
- **First-responder PTSD**: PTSD diagnosed in a first responder, which by RSMo 67.145 includes
  telecommunicator first responders, is a compensable occupational disease (287.067.9), with
  its own notice timing; mental-injury standard (287.120.8). Corrected public-safety-hr.md,
  which implied RSMo 590.192 reaches only peace officers (it also covers first responders as
  defined in 190.1010).
- **Wage garnishment**: federal CCPA caps (15 U.S.C. 1673), Missouri's stricter cap including
  10% for a Missouri head of family (RSMo 525.030), counties' duties as garnishees (525.310),
  support-order priority (454.505.7) and the one-debt discharge bar.

Also added: who appoints and pays deputy assessors and recorders (RSMo 137.715, 59.257 and
related sections); unemployment coverage of government service (288.034) for poll workers;
the Sunshine Law closed-meeting vote procedure (610.022); officers' personnel-file response
rights (590.502); the constitutional bar on extra compensation after service (art. III §39,
art. VI §25); the MHRA's 40-to-70 age definition and the ADEA's lack of an upper limit and its
narrow exceptions (29 U.S.C. 631, 623(j)); Missouri group continuation (RSMo 376.428) not
reaching self-insured county plans; LAGERS treatment of military-leave pay; and the exact
RSMo 105.270.1 wording. 29 new ledger facts (584 total) and 19 new eval cases.

### States module (backlog #74)
- **State files moved:** Missouri law moved from references/missouri-specific.md to
  states/missouri.md, and Kansas law from references/kansas-specific.md to states/kansas.md.
  Every link in SKILL.md, the reference files, templates, evals, the fact ledger and the
  maintenance docs now points to the new paths. The old paths are gone.
- **State rule (SKILL.md):** ask once which state the county is in; if states/<state>.md
  exists, load it and label that state's rules (Missouri detail labelled Missouri, as before;
  for a Kansas county, Missouri rules labelled "Missouri only"); otherwise give the federal rule
  and say to check your state's equivalent.
- **Required headings:** every state file now has minimum wage, final pay, public records
  clock, retention source, civil-rights agency and deadline, OSHA State Plan status, bargaining
  law, POST agency and hotlines. In states/missouri.md, four short **Missouri** sections were
  added that restate only ledgered facts and point to the detailed file: retention source
  (State and Local Records Law and Secretary of State schedules; records-management.md), OSHA
  State Plan status (no State Plan), bargaining law (Mo. Const. art. I, § 29 and RSMo 105.500
  et seq.; labor-relations.md) and hotlines (the Missouri child and adult abuse lines;
  mandated-reporters.md). The MHRA, Sunshine Law and POST headings were renamed to the
  required names; their content is unchanged. states/kansas.md got no new Kansas law: existing
  headings were renamed, and the OSHA State Plan and hotline sections say the file does not
  state them yet and mark them `[VERIFY]`; the hotline section points to SKILL.md's fallbacks
  for other states (state CPS line via childwelfare.gov, Eldercare Locator for APS).
- **New files:** states/_template.md (the skeleton for a new state) and states/README.md (how
  the module works and how to add a state).
- **Checks:** the zip build packages states/; the Missouri-label lint, the unledgered-number
  scan and the reference check read states/*.md; scripts/test/states.test.mjs checks the
  required headings, the SKILL.md state rule and the packaging. The Kansas entries in the
  unledgered-number baseline moved with the file (same 28 entries); the baseline's new
  "moved" map lets the pull-request ratchet compare them with the old path without letting
  the baseline grow. Each "moved" pair must be a real git mv (old path gone, new path
  present, old path in the target branch's baseline), and a map may not chain or swap paths,
  so it cannot shift an allowance onto an unrelated file; a pair that no longer matches
  anything on the target branch is reported as stale, to be deleted. The release and artifact
  workflows now copy states/ and templates/ (templates/ was missing before).
- **Evals:** two new cases: a Missouri question answered from states/missouri.md, and a
  Kansas county that loads states/kansas.md and labels Missouri rules Missouri only.

### Onboarding business process spec: review fixes (backlog #51)
- **Rehired retiree check (row 18):** now due before the rehire offer, matching
  references/lagers-reporting-retirement.md, with a reminder before Day 0 if not recorded.
- **Worker-type conditions and test plan:** the standard hire no longer gets the **Missouri**
  LAGERS rows 10 and 11 unless the position is covered; seasonal hires keep required training
  and self-identification (rows 13 and 14); the "Expect NOT assigned" lists are consistent.
- **Commissioning-based dates (rows 19 and 20):** the **Missouri** POST commissioning notice and
  license check count from the commissioning date, not Day 0, with a `[CHECK LOCALLY]` for the
  tenant field; test-plan check 2 says so. Row 7 notes the new hire report clock can start
  before Day 0.
- **Hedges and wording:** the **Missouri** minor work certificate row uses the "apply the
  stricter rule" hedge from references/seasonal-temp-workforce.md; row 21 limits "legal" to
  fingerprints and Rap Back; row 10 notes the governing-body choice; row 11 quotes the LAGERS
  contribution-start rule; the IT reminder (row 23) now fires before its due date.
- **Ledger:** verified_on moved to 2026-12-18 for mo-post-reporting, mo-post-license-required
  and lagers-enrollment-contribution-start after re-reading the sources.

### Onboarding business process spec and test plan (backlog #51)
- **Configuration spec (onboarding.md, new section):** a table for the Onboarding business
  process with each task, the assigned role, the due-date offset from the first day of work,
  reminders and the worker types it applies to. Legal rows quote their rule from the fact
  ledger (Form I-9 Sections 1 and 2, E-Verify, the Missouri new hire report, notices at hire,
  the Missouri POST license and the notice to Missouri POST within 30 days after commissioning
  under RSMo 590.070.1). Practice rows, including the day 10 and day 20 benefits reminders, are
  labelled recommended and configurable. Missouri LAGERS enrollment is conditioned on the
  county's elected annual hours; union terms, the benefits window and step names are marked
  check locally because they vary by MOU, plan and tenant.
- **Conditions by worker type:** union, Missouri LAGERS-eligible, public safety, seasonal
  (including minors) and rehire (including rehired LAGERS retirees), with the rule that
  conditions add tasks so a hire that matches two types gets both sets.
- **Sandbox test plan:** one sample hire per worker type, with tasks expected and not
  expected, and checks for routing, due dates, reminders, security, integrations, cancelled
  and rescinded hires, and sign-off.
- **system-administration.md:** the business process checklist and release regression script
  now point to the onboarding spec and test plan.
- **Evals:** two new cases (78, 79) for the configuration spec and the test plan.

### Job aids: review fixes (backlog #56)
- **First day (Form I-9):** the Day 1 aid now says HR examines documents within 3 business
  days of the first day of employment, or on the first day if the job lasts less than 3
  business days (one-day election workers, for example), and no longer says "see the
  originals", which conflicted with the remote alternative procedure.
- **Separation checklist:** managers hand over open work and files but never collect anyone's
  passwords; IT changes shared-account passwords, and access ends right away for criminal
  justice systems. Notes for HR point to the Missouri peace officer departure notice.
- **Missouri injury card:** a county that self-insures without a TPA files the Division report
  itself (RSMo 287.380.1, re-read on revisor.mo.gov; both ledger facts now record that date).
- **FMLA intake:** the 1,250 hours are counted in the 12 months before the leave starts, and
  the rights and responsibilities notice is shown as part of WH-381.
- **Checks:** the job-aid path lint matches whole documented paths only (no truncated pieces)
  and flags menu paths in the printed aid that are not in backticks. Evals 76–77 cover the
  short-job I-9 rule and shared-account passwords.

### Printable job aids (backlog #56)
New `templates/job-aids/` folder with seven printable one-page job aids: manager time-off
approval and timesheet approval (desktop and mobile), starting a job requisition, a new hire's
first day, an HR FMLA intake checklist, a Missouri supervisor injury quick card and a manager
separation checklist.
- **Job-aid header:** templates/README.md, "Job aids", documents a job-aid variant of the
  standard header (Purpose, Who uses it, Workday path, Missouri only, Ledger facts) and a
  `## Job aid` section that prints on its own: a "Workday path (verify in your tenant)" line,
  a blank Who to call box of role placeholders, and a closing note with a review date.
- **No invented paths:** every Workday path comes from SKILL.md Quick Navigation or a reference
  file. Where none is documented (mobile approvals, onboarding tasks, the injury report), the
  aid says "path varies by tenant — check with your HRIS admin".
- **Supervisor injury card (Missouri):** safety first, same-day report to HR for every injury,
  scene and witness steps, and a "never discourage reporting" box. The Missouri reporting rule
  (report to the carrier or TPA within 5 days; the Division report within 30 days after
  knowledge, RSMo 287.380.1) comes from existing ledger facts, re-read on revisor.mo.gov.
- **FMLA intake and Day 1 aids** reuse the existing FMLA eligibility, notice and certification
  facts and the Form I-9 Section 1 and Section 2 facts; each fact now lists the aid.
- **Job Aid answer shape:** references/response-templates.md adds a tenth shape, and SKILL.md
  step 3 tells the skill when to offer an aid. references/change-management-adoption.md points
  to the set.
- **Checks:** scripts/test/templates.test.mjs lints every job aid (header, path line,
  documented paths only, Who to call box, markers, ledger figures, Missouri labels, one page)
  and fails if templates/ gains another subfolder. check-mo-labels.mjs and scan-unledgered.mjs
  now read templates/job-aids/, and the zip build test checks the aids are packaged.
- **Evals:** 73–75 (with matching cases.json entries) cover the injury card, the time-off aid
  with an undocumented mobile path, and the FMLA intake checklist.

### Jurisdiction on every fact (backlog #76)
- Every fact in `facts/ledger.json` now has a `jurisdiction`, right after `source`: `US`, `MO`
  or `practice`. The allowed values, and the rule for choosing each, are in the ledger's new
  top-level `jurisdictions` object, next to `cycles`. Backfilled from the source host, then
  checked claim by claim: 279 `MO`, 262 `US`, 14 `practice` (555 facts, including the 28 from the
  second Missouri answer audit). 18 facts differ from their host's
  default (for example `mo-no-osha-state-plan` is sourced on osha.gov but states a Missouri
  fact, and the 988 Lifeline facts are `US` because federal law sets the number; the county
  policy on EEO-4 observation, the common 12/90/12 ACA look-back setup and the 6-year COBRA
  notice retention are `practice` because they are recommendations, not a federal rule).
- `scripts/check-facts.mjs` fails on a fact with no `jurisdiction` or one the ledger does not
  define, and on a `jurisdictions` object that is empty, not an object, or has a key without an
  `about`. Like `cycles`, the rule applies only when the ledger defines `jurisdictions`, so the
  shared script can be synced into a sibling repo before that repo backfills the field; this
  repo's tests assert that its ledger defines them. Unit tests cover missing, unknown and
  valid values and the opt-in.
- New `scripts/test/mo-fact-labels.test.mjs`: every match string of an `MO` fact must sit on a
  line that `check-mo-labels.mjs` counts as labelled Missouri (same line or paragraph, table
  row or header, or a heading above). It reuses the lint's logic through the new
  `labelledLines` export. Two `MO` facts had match strings that also hit federal text, so
  they now anchor on Missouri wording: `sunshine-3-business-day-response` drops the generic
  "within 3 business days" (which also matched Form I-9 deadlines) for the Missouri Sunshine KPI
  row, and `mhra-180-day-filing` drops the federal EEOC charge row (still anchored by the US fact
  `eeoc-charge-180-300-days`). The test can list a known exception, with a reason and the
  source lines it covers, but the list is empty.
- Two lines now say Missouri: the Sunshine KPI row in compliance.md and the Form I-9 note
  under Missouri electronic records in records-management.md.
- CONTRIBUTING.md rule 11 documents the field and the rule for choosing a value.

### Missouri answer audit, round 2
22 more Missouri county HR questions (Q23–Q44) were run the same way as round 1: answered from
the skill alone, then each answer was checked against primary sources (revisor.mo.gov, including
the Missouri Constitution; labor.mo.gov; govinfo; DOL), and the findings were re-checked
independently. No answer stated wrong law. Six answers missed a rule the user needed, and these
gaps are now filled:
- **References (missouri-specific.md):** Missouri RSMo 290.152 reaches political subdivisions.
  A written reply to a written request from a prospective employer must be copied to the
  employee, and the employer is immune unless the reply was knowingly false or made with
  reckless disregard for the truth.
- **Medical marijuana (missouri-specific.md, public-safety-hr.md):** Missouri Constitution
  art. XIV, §1.7 employment protections and their limits (on-premises or on-duty use, safety
  positions, the federal-benefit exception). For CDL drivers, the federal rule that an MRO does
  not verify a test as negative because of a state medical marijuana recommendation
  (49 CFR 40.151(e)).
- **Firearms (missouri-specific.md):** a county may restrict concealed carry in buildings it
  owns, leases or controls (RSMo 571.107.1(6)), with signs at the entrance and no criminal
  penalty. Vehicles in county lots are a question for the county counselor.
- **Holidays (missouri-specific.md):** the RSMo 9.010 list, including the Sunday-to-Monday rule.
  The county's schedule and MOUs set the Workday calendar.
- **Payroll cards and pay frequency:** Regulation E bars requiring an account at a particular
  institution as a condition of employment (12 CFR 1005.10(e)(2)). Missouri RSMo 290.080
  (semimonthly pay) is named, and whether it reaches a county is a question for counsel.
- **Deputy dismissal (public-safety-hr.md):** the RSMo 57.275 written-grounds and hearing
  procedure (request within three working days; the sheriff decides), with the RSMo 57.015
  definitions.

Smaller additions:
- nepotism (Mo. Const. art. VII, §6) and elected-officer pay during a term (art. VII, §13;
  RSMo 50.333)
- the Hatch Act remedy and exceptions, and the Missouri rule against spending public funds on
  candidates
- the pumping-break pay rule and the small-employer limit
- Missouri tobacco law
- no state break law, plus the federal hours-worked rules for breaks
- CDL post-positive steps (49 CFR 382 and Part 40)
- the ADEA waiver elements
- ADA Title II employment coverage for counties of any size (28 CFR 35.140)

The audit added 28 new ledger facts (555 pass) and 22 new eval cases.

## 2026-12-18 — Missouri answer audit, round 1 (PR #34)

### Missouri answer audit
22 realistic Missouri county HR questions were answered from the skill's own files, then each
answer was checked against primary sources (revisor.mo.gov, labor.mo.gov, Missouri DSS, govinfo,
IRS), and the findings were re-checked independently. No answer stated wrong law. One answer
missed a critical rule and about 9 were incomplete; the skill text behind each gap is fixed:
- **Child support withholding at termination (offboarding-separation.md):** added Missouri
  RSMo 454.505.10. A county may not discharge or discipline an employee because of a
  withholding order, and a discharge within 30 days of the order taking effect is presumed to
  result from it.
- **Final-pay deductions (offboarding-separation.md):** the RSMo 290.110 "without abatement or
  deduction" rule (discharge) and the federal "free and clear" rule (29 CFR 531.35); the cost of
  unreturned property goes to the county counselor first.
- **Public-employee whistleblower protection (missouri-specific.md, new section):** RSMo 105.055
  coverage, what counts as disciplinary action (including withholding work whether or not pay is
  affected), the limits, the one-year civil action window, the state auditor extension and the
  posting duty. The SKILL.md escalation row points to it.
- **VESSA (missouri-specific.md):** lists the qualifying purposes in RSMo 285.630.1, including
  court proceedings and relocating.
- **Jury and witness absences of exempt employees:** the federal salary-basis rule
  (29 CFR 541.602(b)(3)).
- **Seasonal recreation workers:** the Missouri 90-working-day learner rule (RSMo 290.500(5)) and
  the RSMo 290.505.2 52-hour overtime rule; whether either reaches a county pool is a counsel
  question.
- **Work certificates (seasonal-temp-workforce.md):** the Missouri employer paperwork duties
  (RSMo 294.051, 294.060, 294.090).
- **New-hire reporting:** Missouri DSS re-hire rule. **Election-worker withholding:** the IRS
  3401(a) wording that Missouri RSMo 143.191.2 incorporates. **LAGERS:** the 12-month
  different-employer rule.
- 21 new ledger facts (468 pass) and 21 new eval cases in `evals/cases.json`, one for each audited
  question except Q20 (E-Verify), which the existing `e-verify-county` case covers.

## 2026-12-18 — Merged to main: #26–#33 and #35–#37 (evals, reclassification, pay placement, bargaining range, death-in-service, I-9/E-Verify, [VERIFY] answer guidance, board memos, retention basis, leave triage, federal citations)

### Non-Missouri and multi-turn evals (backlog #65)
No reference file or SKILL.md rule changed, and no figure or citation was added: the new evals reuse rules already in SKILL.md and the references, and the unledgered baseline did not grow.
- **Non-Missouri evals:** evals.json 67–69 and matching cases.json entries: a Kansas county whose worker quit and whose payroll vendor is in Missouri (RSMo 290.110 is not binding; Kansas's own final-pay law per references/kansas-specific.md, whose next-regular-payday rule (K.S.A. 44-315) may be stated and confirmed with the Kansas Department of Labor or county counselor; no Kansas deadline, penalty or section beyond that file; vacation payout by county policy or MOU); an Illinois county retirement (no LAGERS; the county's own retirement plan and its employer guide; no Illinois plan rules from memory; no benefit estimate); and a Texas county records request (no Missouri Sunshine Law or third-business-day clock; Texas's own public information law and the office that administers it, confirmed with the county attorney; general workflow; counsel decides what is withheld).
- **Multi-turn evals:** an optional `turns` array in evals/evals.json (`turn`, `prompt`, `expected_output`, `expectations`) and evals/cases.json (`turn`, `prompt`, `must_include`, `must_not`); turn 1 repeats the case's `prompt`. evals/README.md documents the fields and how graders send turns in order in one conversation and score the case as a unit. Three cases, evals.json 70–72: the notice is shown once in turn 1 and not repeated in turn 2; the state is asked once in turn 1 and, after "Missouri." in turn 2, final-pay rules are labelled Missouri without asking again; a named employee's medical details in turn 1 are never repeated, including after the user asks to drop the name in turn 2.
- **Checks:** scripts/test/evals.test.mjs validates turns (at least two, numbered 1..n, no unknown keys, non-empty prompts and expectations, turn 1 equals the case prompt), requires each multi-turn eval to have a cases.json entry with the same turn prompts, and applies the toll-free number rule to each turn's expected answer (not to turn prompts, which are user messages, as single-turn prompts are not checked) and the SSN placeholder rule to turn text. scripts/scan-unledgered.mjs now also scans turn expectations in both eval files.

### Reclassification tracker and analysis memo; polygraph row (backlog #84, #72)
Read on 2026-12-18: govinfo.gov (29 U.S.C. 2006, U.S. Code 2024 edition; 29 CFR 541.2, annual edition 2025-07-01) and revisor.mo.gov (RSMo 595.223, and a full-text search of the Revised Statutes for "polygraph", "lie detector", "truth verification", "detection of deception" and "psychological stress evaluator").
- **references/job-classification.md:** a new subsection, "Reclassification Is About the Position, Not the Person"; a **Reclassification Tracker** spec (request ID, position and employee, department, requester, request date, PDQ received date, desk audit date, analyst, comparison classes, recommendation, FLSA status check, cost estimate, department head sign-off, bargaining unit, board or governing body date linking `templates/board-memo-reclassification.md`, effective date, status, SLA clock, close date) with stage targets as `[COUNTY-SET TARGET]` placeholders (no day counts are given; the overall target comes from the existing Classification KPIs row and the county's own baseline) and where to track it in Workday marked `[CHECK LOCALLY]` (no Workday task names given); and a **Reclassification Analysis Memo** section (request, sources, duties comparison with share of time, the county's classification factors, FLSA exemption check on duties and salary, internal equity and compression, bargaining-unit impact, recommendation, and cost by reference to the board memo). Step 1 of the request workflow now logs the request in the tracker.
- **New template (routine, not Missouri only):** `templates/reclassification-analysis-memo.md`, the internal HR memo behind a reclassification board memo. Registered in templates/README.md, README (fifteen templates), references/hr-budget-finance.md and the Notes for HR of `templates/board-memo-reclassification.md`.
- **references/public-safety-hr.md, Polygraph row:** the federal EPPA exclusion for state and local government employers (29 U.S.C. 2006(a)) re-read on govinfo; Missouri: no statute on employer polygraph screening or polygraph examiner licensing was found in the full-text search, no RSMo chapter 590 section mentions polygraphs, and the one section limiting law enforcement use (RSMo 595.223) concerns certain crime victims, not applicants. Admissibility, weight in hiring and any rule beyond the sources read go to the county counselor (the `[VERIFY]` marker on admissibility was replaced by that routing, without asserting admissibility either way). A records note keeps results out of the personnel file, in a restricted folder, destroyed on the county schedule (`[CHECK LOCALLY]` for the retention period); whether they are closed records is the county counselor's call. The Workday Process list now names polygraph results with psychological and medical results.
- **Facts:** new `mo-no-polygraph-crime-victims-595-223` (mo-session, recheck 2027-09-15), quoting RSMo 595.223 and the search results in `verification_note`. Extended: `polygraph-public-employers` (source now the govinfo 2024 U.S. Code page, re-dated 2026-12-18, verbatim 2006(a) quote added); `flsa-job-title-insufficient-541-2` (added by #44; now also lists references/job-classification.md and the new template, so 29 CFR 541.2 has one fact). The unledgered baseline did not grow.
- **Evals:** evals.json 64–66 and three cases.json entries: tracking reclass requests (tracker fields, county-set SLA, no invented days), analyzing an office assistant to administrative specialist reclassification (duties not performance, FLSA check, equity, routes to the board memo), and a Missouri sheriff's office polygraph for deputy applicants (EPPA exclusion, Missouri rules only as found, admissibility to counsel, no guarantee).

### Pay placement worksheet and promotion, transfer and acting pay (backlog #44)
Federal text read on govinfo.gov on 2026-12-18: 29 CFR 541.2, 541.100, 541.106, 541.602, 541.604, 541.700 and 541.710 (annual edition 2025-07-01) and 42 U.S.C. 2000e-2 (U.S. Code 2024 edition). No new Missouri statements: the existing ledgered Missouri minimum wage (public employers covered, RSMo 290.502.4; exclusions, RSMo 290.500(3)) and pay equity (RSMo 290.400–290.450, with county coverage left to the county counselor) notes are reused by reference.
- **references/compensation.md:** new "Placement Worksheet" (action type, current and new grade, step and rate, the written rule applied with its policy or MOU cite, calculated rate and the math, exception and justification, equity check against incumbents in the same class, FLSA status, bargaining unit, approvals, effective date, Workday business process and reason as `[CHECK LOCALLY]`) and "Promotions, Transfers, Demotions and Acting Pay": promotional increase and promotional probation as county policy, MOU or merit rules; acting and out-of-class pay only under policy or MOU, with no promise; lateral transfer; voluntary demotion pay and the FLSA status change when salary falls below the salary level; and a checks table (FLSA duties, salary basis and salary level; crossing a bargaining unit routes to labor relations; Equal Pay Act and Title VII consistency; budget; documentation). The Placement Rules promotion row no longer says "set percentage": the increase is whatever the county's policy or MOU says.
- **New template: templates/pay-placement-worksheet.md** (internal HR worksheet, routine, no ledger facts); listed in templates/README.md, and README now counts fifteen templates. SKILL.md directory rows updated.
- **references/onboarding.md:** the internal transfer bullet now points to the new compensation sections.
- **New facts (6):** `flsa-job-title-insufficient-541-2`, `flsa-executive-exemption-tests-541-100a`, `flsa-salary-basis-541-602a`, `flsa-additional-pay-exempt-541-604a`, `flsa-primary-duty-541-700a`, `title-vii-compensation-2000e-2a1`, each with a verbatim quote in `verification_note`. **Extended to compensation.md:** `flsa-salary-level-684` (not re-dated: dol.gov could not be reached from the session), `exec-exemption-primary-duty`, and `exempt-salary-deduction-public-agency` (re-read and re-dated 2026-12-18; source moved to the 2025 annual edition).
- **Not cited:** 29 CFR 541.5d does not appear in the current part 541 (the 2025 annual edition lists 541.0–541.5, then 541.100 onward); the public-agency rule is 541.710.
- **Evals:** evals.json 61–63 and matching cases.json entries: a mid-year crew lead promotion (written rule, worksheet, equity check, no invented percentage); a clerk acting as supervisor (policy or MOU decides, FLSA check, no promise); a voluntary demotion below the salary level (FLSA status change).

### Federal citations ledgered (baseline cleanup)
Every unledgered federal citation outside references/kansas-specific.md (SKILL.md, benefits.md, compensation.md, compliance.md, emergency-management-hr.md, hr-communications.md, hr-director-playbook.md, hr-kpi-baseline.md, job-classification.md, offboarding-separation.md, onboarding.md, public-safety-hr.md, records-management.md, recruiting.md, seasonal-temp-workforce.md, time-tracking-payroll.md, workers-compensation.md) was read on 2026-12-18 against its primary text on govinfo.gov (CFR annual editions 2025, or 2026 where published; U.S. Code 2024 edition) and ledgered. facts/unledgered-baseline.json now holds 28 entries, all for references/kansas-specific.md (out of scope).
- **New facts (16):** ADA medical confidentiality (29 CFR 1630.14); HIPAA employment-records exclusion (45 CFR 160.103); 7(k) work period definition (29 CFR 553.224(a)); correctional security in the law enforcement column (553.230(b)); 7(k) payroll notation (553.51); DOT testing applicability (49 CFR 382.103); PHSA continuation coverage for state and local plans, with the under-20-employee exception (42 U.S.C. 300bb-1); applicable large employer (26 CFR 54.4980H-1(a)(4)); 4980H(a) payment and the all-but-5% offer rule (54.4980H-4(a)); ACA seasonal employee (54.4980H-1(a)(38)); Equal Pay Act "factor other than sex" (29 U.S.C. 206(d)(1)); hazard premiums in the regular rate (29 CFR 778.207(b)); FEMA allowable costs and force account labor (44 CFR 206.228); personnel-expense documentation (2 CFR 200.430(g), 2026 edition); EEO-4 records for jurisdictions with 15 or more employees (29 CFR 1602.30, federal-register cycle while the rescission is pending); ADA essential-function evidence (29 CFR 1630.2(n)(3)).
- **Extended facts (40):** existing facts given the citation text as a match and a verbatim govinfo quote, including ERISA governmental plans, FCRA disclosure, OSHA retention, recordability, 300A posting and State Plans, the FAR E-Verify clause and the IIRIRA § 403 note, I-9 Section 1 timing, retention and inspection, ACA measurement, administrative and stability periods and the seasonal worker exception, election-worker FICA, child labor, the economic reality test, FLSA overtime (207(a)(1), (j), (k), (o)), comp time use, 7(k) 212/171-hour maximums, W-2 furnishing, EEO record preservation (1602.31), working supervisors, learned professionals, OWBPA waivers, Hatch Act (5 U.S.C. 1501(4), 1502), FMLA notices, records and workers' compensation (825.207(e)), IRS records (26 CFR 1.6001-1(e), with 26 U.S.C. 6501) and the EEO-4 copy and filing rule (29 CFR 1602.32). Where main had already ledgered the same provision (`eeo4-copy-3-years-1602-32`, `irs-records-material-1-6001-1e`, `i9-section1-first-day`, `fmla-records-3-years`, `fmla-concurrent-wc`), the new citations were folded into that fact rather than duplicated.
- **Corrected, references/public-safety-hr.md:** DOT drug and alcohol testing does not apply to drivers a State "waives or exempts" from CDL rules, such as certain firefighters and emergency-vehicle operators (49 CFR 382.103(d)(2)-(3)); the text had named only waived drivers.
- **Corrected, references/seasonal-temp-workforce.md:** the election-worker FICA exclusion now cites 26 U.S.C. 3121(b)(7)(F)(iv) for Social Security and 3121(u)(2)(B)(ii)(V) for Medicare; it had cited only the Social Security provision for both.
- **Corrected, references/offboarding-separation.md:** the OWBPA group-program disclosure now says the job titles and ages of those eligible or selected and the ages of those in the same job classification or unit who are not (29 U.S.C. 626(f)(1)(H)); it had said "job titles and ages of those selected and not selected".
- **Corrected, references/hr-communications.md:** the EEO-4 filers other than 100+ jurisdictions are "those with 15 or more that the EEOC asks" (29 CFR 1602.32); it had said "others the EEOC asks".
- **Corrected, references/time-tracking-payroll.md:** the comp time "mere inconvenience is not enough to deny" rule now also cites 29 CFR 553.25(d), where it comes from; 29 U.S.C. 207(o)(5) has only the reasonable-period and unduly-disrupt standard.
- **Corrected, references/emergency-management-hr.md:** records must show how pay is split only "when an employee works on more than one award or activity" (2 CFR 200.430(g)(1)(vi)); the text had stated it for every charge.
- Nothing was marked [VERIFY] and nothing was added to facts/not-legal.json.

### Leave triage decision tree (backlog #18)
Federal text was read on govinfo.gov (29 CFR 825.104, 825.110, 825.207, 825.300 and 825.702, annual edition 2025-07-01; 29 CFR part 1636; 42 U.S.C. 2000gg-1; 38 U.S.C. 4303, 4312 and 4316), eeoc.gov (PWFA pages and newsroom) and dol.gov (USERRA); Missouri text on revisor.mo.gov (RSMo 105.266, 105.270, 115.639, 285.625, 285.630, 494.460, 595.209). All read 2026-12-18.
- **New reference: references/leave-triage.md** (listed in SKILL.md and README; README now counts 37 reference files): a state-neutral absence intake decision tree with numbered yes/no questions, in order: safety first (the SKILL.md escalation table, unchanged); work-related injury (workers' compensation first, then FMLA designated to run concurrently, 29 CFR 825.207(e)); FMLA coverage (public agencies regardless of size, 29 CFR 825.104(a)), eligibility (12 months, 1,250 hours, 50 employees within 75 miles, 29 CFR 825.110(a)) and the 5-business-day eligibility and designation notices (29 CFR 825.300(b), (d)); pregnancy-related limitations under the PWFA, not only FMLA (42 U.S.C. 2000gg-1, 29 CFR part 1636); ADA interactive process when FMLA is unavailable or exhausted (29 CFR 825.702(a)); military service under USERRA (38 U.S.C. 4303, 4312, 4316(d)) plus, Missouri only, paid public-employee military leave (RSMo 105.270, 160 hours per federal fiscal year for federal duty); and, Missouri only, VESSA, jury service, crime victim and witness (RSMo 595.209.1(14) protects victims and witnesses at work: automatically for listed serious crimes and domestic assault, on written request for others; county reach goes to counsel), voting and donor leave (RSMo 105.266 covers state employees only, so county donor leave is county policy). A Workday section names which leave record to open, using only paths and leave types the skill already documents, with concurrency and tenant plan names as `[CHECK LOCALLY]`.
- **Cross-links:** leave-absence.md (overview and "Leave Laws That Run Alongside FMLA") and workers-compensation.md (HR responsibilities).
- **New facts (6):** `fmla-ada-greater-rights-825-702`, `pwfa-regulation-part-1636` (federal-register cycle), `userra-county-employer-4303`, `userra-notice-and-return-4312`, `userra-no-forced-vacation-4316d`, `mo-donor-leave-state-employees-105266` (mo-session). Each quotes its source in `verification_note`. Extended to the new reference, re-read and re-dated 2026-12-18 where marked: `fmla-concurrent-wc` (claim widened to the no-substitution rule; source now the part 825 XML), `fmla-public-agency-coverage` (source now the part 825 XML), `fmla-12-months`, `fmla-1250-hours`, `fmla-50-75-mile-test`, `fmla-eligibility-notice-5-days`, `fmla-designation-notice-5-days`, `pwfa-15-employees`, `pwfa-no-forced-leave`, `userra`, `mo-military-leave`, `mo-vessa-covers-political-subdivisions`, `mo-jury-service`, `mo-crime-victim-leave`, `mo-voting-leave`, and `ada-leave-after-fmla` (file added only, not re-dated).
- **Baseline:** facts/unledgered-baseline.json shrank by three entries (29 CFR 825.300(b)(1) in hr-kpi-baseline.md; 29 CFR 825.207(e) in public-safety-hr.md and workers-compensation.md), now covered by the extended facts.
- **Evals:** evals.json 57–60 and four cases.json entries: a deputy injured on duty (WC first, FMLA concurrent designation, no legal conclusions); a pregnant clerk with a lifting restriction (PWFA, not just FMLA); a Missouri Guard member with two weeks of federal orders (USERRA plus RSMo 105.270, labelled Missouri only); an Illinois county with the same question (USERRA only, no RSMo).
- **Noted:** on one read on 2026-12-18 the plain revisor.mo.gov OneSection page for 105.270 briefly served another section's text; on re-check the same day it served the 2026 military leave text, so the new reference cites the plain URL (as leave-absence.md and missouri-specific.md do). The EEOC PWFA summary, What You Should Know and PWFA landing pages show no 2025–2026 amendment notice; the summary page still lists the 2024 court orders.

### Retention basis column and records destruction guidance (backlog #68)
Federal text read on govinfo.gov on 2026-12-18 (29 CFR 1602.31, 1602.32, 1627.3, 516.5, 516.6, 825.500, 1904.33; 8 CFR 274a.2; 26 CFR 1.6001-1, 31.6001-1; 29 U.S.C. 630), with IRS Publication 15 (2027) and the EEOC final rule page on removing the part 1602 reporting requirements. Missouri text read on revisor.mo.gov (RSMo 109.210, 109.220, 109.230, 109.240, 109.250, 109.255, 109.260, 109.270, 109.280, 109.310, 610.010, 610.023, 610.027). The Missouri Secretary of State site could not be reached, so no Local Records schedule numbers are given.
- **references/records-management.md, retention table:** renamed "Retention Periods and Their Basis" and given a **Basis** column: "Legal minimum" with the rule's own words quoted, "Recommended practice" where no federal or state rule was found (workers' comp, grievance, investigation, ACA, benefit plan documents, COBRA notices, and OSHA logs for counties outside a State Plan), or "Pending [VERIFY]" (pension). New rows: ADEA payroll records (3 years), ADEA personnel records (1 year, overridden by the 2-year rule for political jurisdictions), written benefit plans and seniority or merit systems (while in effect plus at least 1 year), employment tax records (at least 4 years after the tax is due or paid). The 1602.31 row notes that the EEOC's EEO-4 rescission rule keeps it (renumbered 1602.6); the EEO-4 row notes that the rule removes 1602.32 and does not authorize destroying any record. A litigation hold overrides every period.
- **Missouri only:** what RSMo 109.210(1), 109.230(3)-(4), 109.260.1 and 109.310 say about counties, schedules and destruction; a `[VERIFY]` note to confirm each record's series and period on the Secretary of State Local Records schedule for counties; RSMo 610.027.1 (no destruction once a Sunshine suit is served), with a hold on records under a pending request presented as recommended practice, since the sections read do not expressly require it.
- **New section, "Destroying Records at the End of Retention"** (all states): hold check (litigation, charge, audit, records request, investigation or grievance, open claim), approval, destruction log fields, secure destruction, and what Workday can and cannot purge (worker history and audit trail kept, terminating is not purging, purges are permanent and tenant-specific `[CHECK LOCALLY]`, attached documents and vendor copies). No Workday purge task names are given.
- **Cross-links:** system-administration.md "Data Retention and Purge"; open-records-requests.md section 9 (take requested records out of a destruction batch); the SKILL.md directory line.
- **New facts (9):** `adea-records-1627-3`, `adea-employer-includes-political-subdivisions`, `irs-employment-tax-records-4-years` (irs-annual), `irs-records-material-1-6001-1e` (irs-annual), `eeo4-copy-3-years-1602-32` (federal-register), `eeo-1602-31-retained-final-rule` (federal-register), `mo-records-agency-includes-subdivisions-rsmo-109-210`, `mo-records-schedules-rsmo-109-230`, `mo-records-destruction-rsmo-109-260` (mo-session). Each quotes its source in `verification_note`. Extended: `eeo4-rescission-keeps-records` (now also records-management.md), `mo-state-local-records-law-rsmo-109-200` (109.310), `sunshine-610-027-suits-and-penalties` (now also records-management.md), `osha-records-5-years`, `fmla-records-3-years`, `i9-retention`, `i9-inspection-3-days`, `i9-section1-first-day` (citation matches, re-read on govinfo).
- **Baseline:** facts/unledgered-baseline.json shrank by 12 entries (1602.32, 1904.33, 825.500(b), 26 CFR 1.6001-1(e) and 8 CFR 274a.2 citations in records-management.md, compliance.md, onboarding.md and workers-compensation.md).
- **Evals:** evals.json 54-56 and three cases.json entries: shredding grievance files (recommended practice, Missouri schedule, holds, no invented schedule number); I-9 retention for terminated employees (3 years after hire or 1 year after separation, whichever is later); a records request for files due for destruction (hold, custodian and counsel).
- **Still open:** `wc-records-10-years` stays in facts/needs-human-check.md; every Missouri Local Records schedule series and period (`[VERIFY]`); the pension row; Workday purge features in each tenant (`[CHECK LOCALLY]`).

### Board agenda memo templates for position and pay actions (backlog #85)
Read on 2026-12-18: irs.gov (Topic No. 751) and revisor.mo.gov (RSMo 50.525, 50.600, 50.610, 50.622, 50.630, 610.011, 610.020, 610.021).
- **New templates (4, routine, not Missouri only):** templates/board-memo-new-position.md, board-memo-reclassification.md, board-memo-new-classification.md and board-memo-pay-plan-amendment.md. Each has a request, justification, a cost table using the "Costing Changes for the Board" fields (first-year cost prorated from the effective date and annual cost for base pay, employer Social Security and Medicare, retirement, health and other benefits; multi-year cost, fund, offsets, risk of not acting), fund, department and budget line, effective date, alternatives considered, internal equity, compression and bargaining-unit impact (routed to labor relations and the county counselor), attachments, and the placeholder "[MOTION LANGUAGE — CONFIRM FORMAT WITH THE COUNTY CLERK/COUNSELOR]". State-neutral ("governing body"); every rate is a placeholder except the ledgered employer Social Security (6.2%) and Medicare (1.45%) rates, which apply only where the position is covered (a placeholder asks HR to confirm Section 218 coverage). The memos never adopt an ordinance or promise approval.
- **references/hr-budget-finance.md:** a "Board Agenda Memo Templates" list under "Costing Changes for the Board"; the employer tax row now states the employer Social Security and Medicare rates; and a new section, "Missouri — County Budget Law and Open Meetings for Board Memos": revising the budget at adoption (RSMo 50.610), mid-year amendment for unanticipated funds following the adoption procedures (RSMo 50.622.1; charter counties under their charter, 50.622.6), budget hearing notice (RSMo 50.600), transfers only in the last two months of the fiscal year on the budget officer's recommendation (RSMo 50.630), meeting notice at least 24 hours before (RSMo 610.020), closed meetings for particular employees only (RSMo 610.021(3), exceptions strictly construed under 610.011; a memo about a position, class or pay plan is expected in open session, and a one-incumbent reclassification goes to the county counselor), and open salaries (610.021(13)).
- **Cross-links:** templates/README.md (starter set and a paragraph on the memos), README (fourteen templates), SKILL.md directory rows, workforce-planning.md ("Presenting to the Board").
- **Facts:** new `fica-employer-social-security-medicare` (irs-annual, recheck 2027-11-15), `mo-county-budget-revise-50-610`, `mo-county-budget-amend-50-622`, `mo-county-budget-hearing-50-600`, `mo-county-budget-transfer-50-630` and `sunshine-610-020-meeting-notice-24-hours` (mo-session, recheck 2027-09-15), each quoting its source in `verification_note`. Extended to hr-budget-finance.md: `sunshine-610-021-3-closed-meetings`, `sunshine-610-011-open-policy`, `sunshine-610-021-13-personnel`. The unledgered baseline did not grow.
- **Evals:** evals.json 51–53 and three cases.json entries: a mid-year deputy clerk position (costing fields, partial-year and annual, placeholders, motion placeholder), reclassifying a payroll specialist up two grades (duties not performance, equity and compression, bargaining check, no promise of approval), and an Ohio county (no RSMo notes).

### Answer guidance for unconfirmed [VERIFY] items (backlog #37)
- **SKILL.md, How to Respond:** the "Unconfirmed facts" rule now says how to answer: give what is known but not as settled, say "confirm the current figure (or rule) with" the agency or source the marker names, and send a legal question about how it applies to the county to the county counselor. `[CHECK LOCALLY]` items name the county document that decides (handbook or policy, MOU, plan document, Workday tenant configuration). Never fill a gap with a figure from memory; if no reference has it, say so and point to the primary source. Markers are never shown to the user.
- **references/response-templates.md:** a matching one-line rule in the Compliance template.
- **Template lint:** scripts/test/templates.test.mjs now fails on a `[VERIFY` marker anywhere in a template or letter block, and on a `[CHECK LOCALLY` marker inside a letter (allowed in Notes for HR); templates/README.md says so. No current template had either. Each marker is reported once.
- **Evals:** evals.json 47–50 and four cases.json entries: a LAGERS terminal leave payout question (tagged `[VERIFY]`; confirm with LAGERS, no marker shown), the county's LAGERS employer rate (the reference says where it comes from but holds no figure; point to the actuarial valuation, no rate), a state employee COLA that no reference contains (say so, point to the state budget, no percentage), and leave payout and FSA after a death (`[CHECK LOCALLY]`; the leave policy or MOU and the cafeteria plan document decide).
- **Evals, fixed:** the `unconfirmed-fact` case in cases.json pointed at the I-9 correction method, which is no longer marked `[VERIFY]`. It now asks about an EAD extended by a Form I-797C receipt notice, which still is; evals/README.md says so.
- No new facts or figures.

### I-9 and E-Verify reference with reverification tickler (backlog #20)
Federal text was read on uscis.gov (Form I-9 page, Form I-9 instructions edition 01/20/25, I-9 Central Supplement B and remote examination pages, M-274 section 10.2), e-verify.gov (User Manual 2.2, Tentative Nonconfirmations (Mismatches)) and govinfo.gov (8 CFR 274a.2, 2025-01-01 edition; 8 U.S.C. 1324b); Missouri text on revisor.mo.gov (RSMo 285.525, 285.530, 285.535, and the 2026 repeal notes for 285.543 and 285.550). All read 2026-12-17 and ledgered. justice.gov (IER) could not be reached and is linked only.
- **New reference** references/i9-everify.md, listed in SKILL.md and the README: Form I-9 timing, the current edition (01/20/25) and the 08/01/23 edition's expiration, the E-Verify remote (alternative) document examination procedure, employee choice of documents and over-documentation (8 U.S.C. 1324b(a)(6)), reverification on Supplement B (by the earlier expiration date; the employee chooses a List A or List C document; never for U.S. citizens, noncitizen nationals, Form I-551 holders or List B documents), rehires, retention and separate storage, E-Verify case timing and mismatch handling (notice within 10 federal government working days, no adverse action until a Final Nonconfirmation), and a Missouri-only section (RSMo 285.530.3 and .4 with no seasonal exception, the contractor affidavit, attorney general enforcement and the affirmative defense in RSMo 285.535).
- **Workday reverification tickler:** a restricted custom report on the one work-authorization expiration date that drives reverification, with 90/60/30-day alert bands, a weekly schedule to the HR I-9 group, and a list of what not to track (citizens, green cards, List B documents, document numbers or images).
- **Ledger:** ten new facts (current edition, remote procedure, reverification date, employee choice and do-not-reverify list, 90-day notice suggestion, employee document choice, 8 U.S.C. 1324b(a)(6), E-Verify mismatch handling, Missouri enforcement, Missouri every-new-employee rule); eleven existing I-9 and Missouri E-Verify facts now list the new file.
- **Open items** (`[VERIFY]`): current edition before each audit, the remote procedure's conditions, EAD automatic-extension rules, mismatch steps against the User Manual and county MOU, Missouri scope for rehires and returning seasonal staff, and which RSMo 285.535 remedies apply to a county.
- **Cross-links** from onboarding.md, compliance.md, records-management.md and missouri-specific.md.
- **Evals:** evals.json 44–46 and three cases.json entries: an EAD expiring next month (Supplement B by the date, employee chooses, no termination advice), E-Verify for a seasonal parks worker (Missouri yes under RSMo 285.530; other states check locally), and a request for a passport specifically (no; over-documentation).

### Death-in-service checklist and family letter (backlog #82)
Federal text was read on govinfo.gov (42 U.S.C. 300bb-2, 300bb-3), dol.gov (COBRA) and irs.gov (Publication 15 (2027), deceased worker); Missouri text on revisor.mo.gov (RSMo 70.661, 287.240, 287.243, 287.380, 287.430, 590.070), labor.mo.gov (DWC injury reporting) and molagers.org (Life Events: Survivors & Beneficiaries; Contact Us). All read 2026-12-17.
- **New reference: references/death-in-service.md** (listed in SKILL.md and README): a state-neutral, owner-per-step checklist for an employee who dies in service. How to treat the family and coworkers (one family liaison; first contact by phone or in person, never by email; trauma-informed; no estimates; privacy and the family's wishes; EAP and CISM). Immediate steps (leadership, liaison, team, carrier, work-related death reporting: federal OSHA excludes political subdivisions, 29 U.S.C. 652(5); the 8-hour federal rule under 29 CFR 1904.39(a) applies only to covered employers). Workday and payroll (terminate with the death reason, stop future payroll, final pay recipient through the county counselor `[CHECK LOCALLY]`, IRS deceased-worker tax rule, securing the record). Benefits (life and AD&D, COBRA: death is a qualifying event with up to 36 months for the spouse and dependents, FSA, HSA, 457(b), EAP). Property, records and staff communications. Missouri-only sections: DWC report of "every injury or death" within 30 days (RSMo 287.380.1); LAGERS survivor benefits (RSMo 70.661 and the LAGERS site; refer the family, never estimate); WC death benefits (RSMo 287.240, 287.430); Line of Duty Compensation Act (RSMo 287.243, including the beneficiary designation on file with the agency); POST notice under RSMo 590.070.2, whose text does not mention death (`[VERIFY]`). A "Counties Outside Missouri" section and a closing checklist.
- **New template: templates/missouri-death-in-service-family-letter.md** (separation, Missouri only): condolences, one contact person, and who decides each benefit (final pay, COBRA, life insurance, Missouri LAGERS, deferred compensation, Missouri WC and line-of-duty sections used only when they fit), with no amounts and the counsel-review line.
- **Cross-links:** offboarding-separation.md (death row), workers-compensation.md (death benefits), public-safety-hr.md (CISM).
- **New facts (3):** `lagers-preretirement-death-70661`, `lagers-survivor-benefits-website`, `irs-deceased-worker-wages` (irs-annual). Each quotes its source in `verification_note`. Extended to the new reference (and, where marked, the template): `osha-no-coverage-public-employees`, `mo-no-osha-state-plan`, `osha-1904-39-reporting-skill` (new match), `mo-wc-froi-division-30-days` (new match), `mo-wc-burial-5000`, `mo-wc-survivor-benefits`, `mo-wc-claim-2-years` (new match), `mo-line-of-duty-100000` (new match), `mo-line-of-duty-claim-2-years` (new matches; + template), `mo-post-separation-notice-590070-2` (new match), `cobra-qualifying-events` (new match), `cobra-duration` (new match), `cobra-public-cms`, `lagers-office-phone` (new match; + template). The unledgered baseline did not grow.
- **Evals:** evals.json 41–43 and three cases.json entries: a Road & Bridge employee who died at home (trauma-informed, owner per step, no estimates, LAGERS referral, no WC report without a work connection); a deputy killed responding to a call (line of duty, WC death benefits, CISM, family liaison, POST question routed to POST and counsel, no amounts beyond the ledgered statute); an Iowa county (no LAGERS or RSMo).

### Missouri public-sector bargaining statute range
Missouri only. Read on 2026-12-17: revisor.mo.gov (RSMo 105.500 current and 2018 text, the 105.500 to 105.598 range listing, each section from 105.503 to 105.598, the 1967 text of 105.520, 105.525 and 105.530, and RSMo 290.500), labor.mo.gov/sbm, the *MNEA v. DOLIR* slip opinion (No. SC98412, June 1, 2021) on courts.mo.gov, and 29 U.S.C. 203 on govinfo.gov.
- **references/labor-relations.md, Governing Law:** "pre-2018 text applies" is replaced. The line now says 105.500–105.530 is the range the State Board of Mediation says it administers, and that H.B. 1413 (2018) was declared void in its entirety in *MNEA v. DOLIR*, 623 S.W.3d 585 (Mo. banc 2021). The slip opinion does not print the reporter citation; it is taken from the Revisor's annotations.
- **references/labor-relations.md, how the Revisor prints the sections:** the "pre-2018 text is a shorthand" paragraph is replaced with what the Revisor shows: 105.510 in its 1969 text; 105.520 (repealed by H.B. 1413), 105.525 and 105.530 with Revisor's notes that the 2018 change was declared unconstitutional and their 1967 text listed as the earlier version; the Revisor's "(all or part is unconstitutional)" flag on the 1967 text of 105.520, with no reason given on that page; the sections H.B. 1413 added (105.503, 105.505 and 105.533 to 105.598) still printed with annotations that H.B. 1413 was held invalid; and 105.500 as amended in 2023 (H.B. 402 merged with S.B. 24, effective Aug. 28, 2023), which keeps the 2018 opening "For purposes of sections 105.500 to 105.598" and the 2018 "public safety labor organization" definition with some job titles removed, and is not marked unconstitutional. What the 2023 amendment means for the voided 2018 sections is not settled in the sources read; the text sends the question of which version applies to the county counselor.
- **Facts:** `mo-public-sector-bargaining-statute` updated (new match line, claim no longer refers to a "Public Sector Labor Relations Act" name the skill no longer uses, `verification_note` quotes the SBM page and the slip opinion). New `mo-105-500-2023-text-range` (RSMo 105.500, mo-session cycle, recheck 2027-09-15). New `flsa-public-agency-volunteer-203e4` (29 U.S.C. 203(e)(4)(A), topic-rotation cycle, recheck 2027-04-15) ledgers the existing sentence in references/missouri-specific.md, which was accurate and is unchanged.
- **Baseline:** facts/unledgered-baseline.json shrank by one entry (references/missouri-specific.md, 29 U.S.C. 203(e)(4)).
- **Closes** the `mo-public-sector-bargaining-statute` part of the "Left for review" bullet under "Missouri citation pass" below. The records-management.md 285.530.4 part stays open.
- **Not verified:** the 623 S.W.3d 585 reporter text, the bill text of H.B. 402 and S.B. 24 (2023), and why the Revisor flags the 1967 text of 105.520.
## 2026-12-17 — Missouri statute sweep, reconciled with #22 (PR #25)

### Missouri statute sweep
Every Missouri RSMo section the skill cited without a ledger fact or Sources link (43 sections)
was read on revisor.mo.gov on 2026-12-17, and each claim was checked against the statute text.
- **New-hire reporting penalty (missouri-specific.md):** "$25 per employee" corrected. The fine
  is up to $25 for each failure to submit the information, and $350 for each failure or false
  report if employer and employee conspired (RSMo 285.302).
- **LAGERS rate cap (hr-budget-finance.md):** the one-percentage-point cap on yearly rate
  increases (RSMo 70.730.6) has more exceptions than the one listed: public safety (70.631.3),
  rule of 80 (70.646.3), larger benefit programs or final average salary (70.655.6, 70.656.3)
  and eliminating or refunding member contributions (70.705.6, 70.707.2). The list is now marked as partial, and the
  text says to ask LAGERS how a planned election would change the rate.
- **SEMA disaster volunteers (emergency-management-hr.md):** the five-consecutive-day limit applies
  to in-state deployments only (RSMo 44.023).
- **Records reproductions (records-management.md):** worded to match RSMo 109.130. A reproduction
  must be equal in resolution to microfilm or electronic process produced under the standards in
  RSMo 109.241(4), and it is admissible in evidence.
- **Rule of 80 (workforce-planning.md):** now also cites RSMo 70.646, where the election is.
- The rest were confirmed accurate. 52.222 is a FAR clause (48 CFR 52.222-54), not a Missouri
  statute, and was left as is.
- Reconciled with #22 (Missouri citation pass), which checked most of the same sections. #22's
  ledger facts are kept, and their match strings now point at the more precise wording above.
  This branch adds only three facts #22 lacks (RSMo 105.300–105.430 range, RSMo 109.200–109.310
  range, Missouri child-labor "child" definition). The LAGERS cap list keeps #22's 70.707.2 refund
  exception. 447 facts pass.

## 2026-12-17 — Merged to main: #18–#24 (ledger CI, Sunshine playbook, mandated reporters, Missouri citation pass, LAGERS reporting, public safety gaps)

### Public safety gaps: 7(k) coverage, POST separation reporting, Brady/Giglio (backlog #50)
Federal text was read on govinfo.gov (29 U.S.C. 203, 207; 29 CFR 553.210, 553.211, 553.212, 2025-07-01 annual edition; U.S. Reports volumes 373 and 405) and dol.gov (Fact Sheet #8); Missouri text on revisor.mo.gov (RSMo 590.070, 590.180). All read 2026-12-17 and ledgered.
- **Who qualifies for 7(k)** (references/public-safety-hr.md, new subsection): the fire protection definition (29 U.S.C. 203(y), 29 CFR 553.210(a)), the three law enforcement tests (553.211(a)–(c)), correctional security staff in county jails (553.211(f)), rescue and ambulance staff integral to a law enforcement agency (553.211(b)), and who does not qualify: civilian support staff including dispatchers (553.211(g), 553.210(b)), correctional support, medical and culinary staff, inspectors and building guards (553.211(e)), and EMS staff outside a fire department (routed to counsel). The 20 percent nonexempt-work limit now applies to law enforcement only (553.212(a), amended 2011); DOL Fact Sheet #8 says fire protection has no limit. A "dispatcher trap" callout explains why civilian dispatchers on a deputies' rotation are still on the 40-hour workweek. The 7(k) threshold table is not repeated. The staffing-models table now notes 7(k) status for detention officers and civilian support.
- **Missouri: POST notice when an officer leaves** (new subsection): the sheriff (agency chief executive officer) notifies the POST director within 30 days after any departure, stating the circumstances and specifying whether the officer was under investigation (RSMo 590.070.2); the statute sets no separate deadline for a resignation during an investigation. Also the misconduct report (590.070.3, no day count), the chief executive officer's immunity (590.070.4), good-faith submitter immunity and POST record confidentiality (590.180.2, .4), and the 590.502.2(14) exception for reports under 590.070. HR steps: calendar the deadline, preserve files, neutral reason code, decisions to the sheriff, county counselor and prosecuting attorney.
- **Brady/Giglio** (new section): what *Brady v. Maryland*, 373 U.S. 83 (1963) and *Giglio v. United States*, 405 U.S. 150 (1972) held, quoted from the U.S. Reports; the prosecutor decides disclosure, not HR; HR preserves records, routes requests through the county counselor, protects confidentiality, handles requests consistently and keeps no informal lists. The skill does not say whether Missouri has a Brady-list procedure; it sends that question to the prosecuting attorney and county counselor.
- **Cross-links:** time-tracking-payroll.md (7(k) section), offboarding-separation.md (after-the-last-day step for Missouri peace officers), open-records-requests.md (prosecutor requests are not Sunshine requests), missouri-specific.md and employee-relations.md.
- **New facts (12):** `flsa-7k-statute-207k-scope`, `flsa-7k-fire-protection-definition-203y`, `flsa-7k-law-enforcement-tests-553-211`, `flsa-7k-correctional-security-553-211f`, `flsa-7k-civilian-support-excluded-553-211g`, `flsa-7k-law-enforcement-20-percent-553-212`, `flsa-7k-fire-no-nonexempt-limit-fs8` (volatile-180), `mo-post-separation-notice-590070-2`, `mo-post-ceo-immunity-590070-4`, `mo-post-records-590180`, `brady-v-maryland-373-us-83`, `giglio-v-united-states-405-us-150`. Each quotes its source in `verification_note`. Extended: `sunshine-610-021-13-personnel` (+ public-safety-hr.md) and `mo-leo-investigation-records-confidential-590502` (new match). The 207(k) fact covers three baseline entries, so facts/unledgered-baseline.json shrank by three.
- **Evals:** evals.json 38–40 and three cases.json entries: jail officers and 911 dispatchers on 7(k) (qualification tests, dispatcher trap, no definitive classification, counsel and DOL); a deputy who resigned during an internal investigation (Missouri POST notice within 30 days under RSMo 590.070, preserve files, 590.502 confidentiality, no characterization); a prosecutor's request for a deputy's disciplinary records (route through counsel; the prosecutor decides).
- `facts/needs-human-check.md`: no change. The `mo-post-24-hours-ce` row named in the backlog was already cleared in an earlier change.

### LAGERS reporting reconciliation and retirement timeline (backlog #69, #86)
Missouri only. Every LAGERS figure and deadline below was read on molagers.org or revisor.mo.gov (RSMo 70.600, 70.645, 70.705, 70.730, 70.735) on 2026-12-17 and ledgered.
- **New reference file** `references/lagers-reporting-retirement.md` (listed in SKILL.md and the README). A separate file rather than a longer section of benefits.md, because it pairs LAGERS employer rules with payroll, HR benefits and finance steps and a Workday reconciliation, and benefits.md, offboarding-separation.md, missouri-specific.md, system-administration.md and time-tracking-payroll.md all point to it. It covers:
  - the county's own elections to record `[CHECK LOCALLY]`: covered departments, the annual hours threshold (1,500, 1,250 or 1,000), benefit program, member contribution election and employer rates;
  - how LAGERS reporting works: the monthly ECLIPSE wage report, contributions due by the 12th of the month following the reporting month, wages reported in the month paid, and the 60-day delinquency rule (RSMo 70.735);
  - who is reported: enrollment (no individual opt-out), contributions starting after six full months of service (immediately with prior LAGERS service), the right department, separations, rehired retirees, temporary staff;
  - an earning-code map against LAGERS' reportable and not-reportable compensation lists, with RSMo 70.600(8) (no nonrecurring single sums);
  - LAGERS member statuses for unpaid leave, military leave (return within one year for credit), workers' compensation and educational leave;
  - a monthly pre-submission checklist, a Workday-to-LAGERS reconciliation (member counts, wages by member, contributions by department, variance threshold set locally), an error log template and contacts by role;
  - a retirement timeline with an owner for each step: the LAGERS application window of 30-90 days before the first payment (RSMo 70.645), wage verification, the options packet about 2-3 weeks before the retirement date, final wage reporting, leave payout under policy and the MOU, retiree health `[CHECK LOCALLY]`, and the first payment on the first of the month; rehire-of-retiree rules; and an employee checklist. The county never estimates a benefit; employees go to LAGERS.
- **Correction to the backlog premise:** member contributions are not just 0% or 4%. LAGERS lets employers require 0%, 2%, 4% or 6% of gross pay; the statutory default is four percent, and the election can change no more than once in two years (RSMo 70.705).
- **Left `[VERIFY]`:** whether a terminal leave payout is LAGERS-reportable. LAGERS lists paid time off as reportable and one-time lump sums as not reportable, and RSMo 70.600(8) excludes nonrecurring single sums, but LAGERS' public pages do not address a payout at separation; the Administrative Handbook is available on request only. Listed in facts/needs-human-check.md as `lagers-terminal-leave-payout-reportable`.
- **Cross-links:** benefits.md (LAGERS section), offboarding-separation.md (the retirement row's "LAGERS application timing coordinated?" now points to the timeline; the after-last-day reporting step), missouri-specific.md, system-administration.md (integrations) and time-tracking-payroll.md (payroll calendar row for the LAGERS due date).
- **New facts (12):** `lagers-monthly-wage-report-due`, `lagers-reportable-compensation`, `lagers-compensation-excludes-single-sum-70-600`, `lagers-enrollment-contribution-start`, `lagers-member-contribution-elections`, `lagers-employer-rate-valuation`, `lagers-leave-member-status`, `lagers-retirement-application-window`, `lagers-benefit-first-of-month`, `lagers-refund-needs-zero-wage-report`, `lagers-delinquent-payment-70-735` and `lagers-office-phone` (phone-180 cycle). Each quotes its source in `verification_note`. Extended: `lagers-membership-hours-threshold`, `lagers-return-to-work` (now also holds the rehired-retiree suspension rules, with a match in references/workforce-planning.md) and `lagers-contribution-rates` (new "RSMo 70.730" match, which also covers SKILL.md and hr-budget-finance.md, so two baseline entries were removed; the baseline only shrank).
- **Evals:** evals.json 35–37 and three cases.json entries: a payroll clerk whose LAGERS file total doesn't match Workday (reconcile by member and department, month paid, earning-code map, no invented rates); a Missouri employee retiring in March (timeline with owners, LAGERS window, referral to LAGERS for estimates, no estimate given); and the same retirement question from a Kansas county (KPERS, no LAGERS rules).

### Missouri citation pass
Every RSMo section below was read on revisor.mo.gov on 2026-12-17 (current text, plus the 1967 text of 105.520, 105.525 and 105.530 that applies after MNEA v. DOLIR, 2021) and ledgered with recheck 2027-09-15 (mo-session cycle). Missouri content stays labeled Missouri.
- **Corrections (minimal, statute-backed):**
  - references/emergency-management-hr.md: "for deployments of up to five consecutive days" -> "for in-state deployments of up to five consecutive days" (RSMo 44.023.1 limits only in-state deployments; out-of-state deployments run under 44.415 per 44.023.4).
  - references/hr-budget-finance.md: "except increases from a public-safety election under RSMo 70.631 (RSMo 70.730.6, 70.631.3)" -> "except increases from certain elections, such as a public-safety election under RSMo 70.631 or an election to eliminate or refund member contributions (RSMo 70.730.6, 70.631.3, 70.646.3, 70.655.6, 70.656.3, 70.705.6, 70.707.2)" (the 70.730.6 one-percent cap also does not apply to increases from a rule-of-80, benefit program or final average salary election, or from an election to eliminate or refund member contributions; the list is not exhaustive).
- **New facts:** `mo-vessa-new-hire-notice` (285.665, 285.625(6)), `mo-vessa-covers-political-subdivisions` (285.625; missouri-specific.md and leave-absence.md; claim states the 285.630.2 size tiers, and missouri-specific.md now tells a county under 20 employees to ask counsel how much leave applies), `mo-vessa-restoration` (285.630.8), `mo-vessa-health-coverage` (285.635), `mo-vessa-safety-accommodations` (285.650), `mo-everify-retain-verification-report` (285.530.4; missouri-specific.md and records-management.md), `mo-everify-counties-kansas-comparison` (285.530, Missouri column of the Kansas comparison table), `mo-min-wage-learner-apprentice` (290.500(5), 290.517), `mo-min-wage-employee-exclusions` (290.500(3); worded "which include", not a closed list of the 29 U.S.C. 203(e)(2)(C) categories), `mo-withholding-wages-irc-3401a` (143.191.2), `mo-wc-minors-are-employees` (287.020.1), `mo-child-labor-prohibited-occupations` (294.040), `mo-work-certificate-issuers` (294.045), `mo-public-sector-labor-105-500-et-seq` (105.500), `mo-wc-county-employer-287030` (287.030.1), `mo-wc-exempt-employment-287090` (287.090.1(3)-(4)), `mo-wc-liability-no-fault-287120` (287.120.1), `mo-wc-posting-287127` (287.127.1), `mo-wc-tpd-287180` (287.180), `mo-des-payroll-records-288130` (288.130.1), `mo-dfs-voluntary-certification-320202` (320.202.1(5)), `mo-post-license-classes-590020-2` (590.020.2), `mo-post-licensure-conditions-590030` (590.030.2, .5(1), .6), `mo-post-basic-training-600-hours-590040` (590.040.1), `mo-lagers-disability-retirement-70680` (70.680, 70.645), `mo-emergency-mgmt-scope-44010` (44.010), `mo-sema-created-44020` (44.020), `mo-governor-emergency-powers-44100` (44.100), `mo-sema-disaster-volunteers-44023` (44.023, anchors the corrected "in-state" wording), `lagers-rsmo-70-600-definitions` (70.600), `lagers-rsmo-70-631-public-safety-election` (70.631), `lagers-rsmo-70-646-rule-of-80` (70.646), `lagers-rsmo-70-630-membership-board-decides` (70.630.2), `lagers-rsmo-70-605-system-created` (70.605), `mo-records-property-rsmo-109-270` (109.270), `mo-local-records-board-rsmo-109-255` (109.255), `mo-records-reproduction-rsmo-109-120` (109.120), `mo-records-reproduction-original-rsmo-109-130` (109.130), `mo-meet-confer-rsmo-105-520` (105.520, 1967 text, sourced to the statute rather than to the SBM page), `mo-sbm-units-rsmo-105-525` (105.525, 1967 text).
- **Extended facts (match strings carrying the citation, files added where noted):** `mo-new-hire-20-days` (285.300.1), `mo-everify-public-employers` (285.525, 285.525(9)), `mhra-6-employees` (213.010(8)), `mo-min-wage-15-2026` (290.502.3; claim now states that 290.502 schedules no increase after 2026 and that DOLIR lists 2027 at $15.00), `mo-everify-contractor-affidavit` (285.530.2), `mo-vessa` (285.630), `mo-paid-sick-repealed-aug-28-2025` (290.600), `mhra-right-to-sue-timing` (213.111.1), `mhra-damage-caps` (213.111.4), `mo-pay-equity-statute` (290.410), `mo-child-labor-hours-294-030` (294.011, 294.030; claim now also states the 7 a.m. / 7 p.m. / 9 p.m. limits of 294.030.1-.2), `mo-wc-burial-5000` (287.240(1)), `mo-wc-employee-notice-30-days` (287.420), `mo-post-license-required` (590.020.1, now stated in the claim), `mo-leo-representation-590502` (590.502.1-.2; claim cites the 590.502.1 definitions), `mo-military-leave` (105.270; + leave-absence.md), `lagers-contribution-rates` (70.730, 70.730.6; claim now states the one-percent cap and its election exceptions: benefit program 70.655.6, final average salary 70.656.3, rule-of-80 70.646.3, public safety 70.631.3, eliminating member contributions 70.705.6, refunding them 70.707.2), `sunshine-610-021-13-personnel` (+ records-management.md), `mo-jury-service`, `mo-voting-leave`, `mo-crime-victim-leave` (494.460, 115.639, 595.209; + leave-absence.md), `mo-public-employees-join-unions` (105.510), `mo-public-strike-ban` (105.530).
- **Baseline:** facts/unledgered-baseline.json shrank from 195 entries (224 occurrences) to 105 entries (125 occurrences); nothing was added. No item in this pass was refuted or unverifiable, so no item from it stays baselined. Not changed: `mo-sbm-impasse-mediation` (the 105.520 citation was not attached to it, since its source is the SBM web page); the hr-kpi-baseline.md 610.010(6) citation was already covered by the open-records release above.
- **Left for review (outside this pass):** `mo-public-sector-bargaining-statute` (labor-relations.md) still describes the range as 105.500-105.530 with "pre-2018 text applies", but the current 105.500 (2023, H.B. 402/S.B. 24) defines terms for 105.500 to 105.598. records-management.md's "(RSMo 285.530.4, as amended eff. Aug. 28, 2026)" is true of the section, but subsection 4 itself reads the same as the 2009 text.

### Missouri mandated reporter role map (backlog #62)
SKILL.md's child- and adult-abuse escalation rows told users to "check the county's role list with the county counselor", but no list existed.
- **New reference file** `references/mandated-reporters.md` (listed in SKILL.md and README). A separate file rather than a section of missouri-specific.md, because it pairs Missouri statute text with Workday setup and training, and the escalation rows, learning-development.md and onboarding.md all point to it. It covers:
  - the Missouri reporter categories, quoted word for word: RSMo 210.115.1 (children), 192.2405.1 (eligible adults, with the 192.2400(6) definition) and 198.070.1 (facility residents);
  - the duty basics: reasonable cause to suspect, report immediately to the Children's Division, no internal investigation first (210.115.1); the duty is individual and no supervisor may impede it, and the employer must give phone access and time off duties to report (210.115.3); the narrow medical-team exception, where a designated member may report for the team and any member who knows that member failed to report must report (210.115.2); a police or juvenile-office report does not replace the division report (210.115.7); good-faith immunity (210.135.1); class A misdemeanor penalties (210.165.1, 565.188, 198.070.3);
  - a note that the 198.070.1 facility list is not the same as 192.2405.1(2): it leaves out emergency medical technician, firefighter and first responder;
  - a county role map. Each row gives the statutory term a role most likely fits, or "not a listed category — check with the county counselor; may still report voluntarily". Camp counselors and coaches are not named and may fit only within "other child-care worker" or "other person with responsibility for the care of children"; the county counselor confirms the county's list;
  - a Workday job profile flag ("Mandated Reporter (Missouri)": Yes / Review / No), set by HR with the county counselor's sign-off, that drives a learning campaign and an annual acknowledgment;
  - a section for counties outside Missouri.
- **SKILL.md:** the two abuse escalation rows now point to the role map (Missouri only), and the child row says the duty is personal. The 911 and hotline steps are unchanged.
- **Cross-links:** learning-development.md (required-training row), onboarding.md (mandatory reporting), missouri-specific.md (pointer section).
- **New facts (8),** each read on revisor.mo.gov on 2026-12-17 (mo-session cycle, recheck 2027-09-15): `mo-child-mandated-reporters-210115-1`, `mo-child-report-individual-duty-210115-3`, `mo-child-report-immunity-210135`, `mo-child-report-penalty-210165`, `mo-eligible-adult-definition-192-2400`, `mo-eligible-adult-reporters-192-2405`, `mo-failure-report-elder-565188`, `mo-facility-resident-reporters-198070`. The Missouri child and adult hotline facts now also list mandated-reporters.md. dss.mo.gov and health.mo.gov could not be reached, so the hotline numbers reuse the existing ledger facts and the DSS online training course is marked `[VERIFY]`.
- **Evals:** evals.json 32–34 and three cases.json entries: a camp-counselor role question (training recommended, county counselor confirms, no urging of an immediate call), a camp counselor's child-abuse disclosure (911 if in danger, immediate hotline report by the person who heard it, no investigating or interviewing the child, document the child's words), and an Iowa county asking for the role map (no RSMo categories; check locally).

### Open-records workflow and Missouri Sunshine playbook (backlog #26, #27)
Every Missouri figure, deadline and citation below was read on revisor.mo.gov (RSMo 610.010, 610.011, 610.021, 610.023, 610.024, 610.026, 610.027, 590.502) on 2026-12-17 and ledgered with recheck 2027-09-15 (mo-session cycle).
- **New reference `references/open-records-requests.md`** (listed in SKILL.md and the README), written for any state: intake log fields, clarifying scope (including "send us a full Workday export": no bulk export, a report with only the requested fields), the response clock (Missouri in its own section; Kansas points to kansas-specific.md; other states `[CHECK LOCALLY]`), fee estimates, sorting open from closable fields, a redaction checklist (links privacy-and-redaction.md), counsel sign-off, a production log, and requests that touch an investigation or a litigation hold. Closure decisions stay with the custodian of records and the county counselor.
- **Missouri section in the same file**, cross-linked from missouri-specific.md's Sunshine section instead of repeating it: open-by-default policy (RSMo 610.011), the custodian (610.023.1), the clock, requested format and denial statement (610.023.3, 610.023.4), the closure grounds HR sees most (610.021(1), (3), (5), (13), (14)) and separating open from closed material (610.024); fees (610.026: ten cents per page, research time at actual cost, estimates, waivers, programming, payment in advance); the 2025 rule that a request is considered withdrawn if fees aren't paid within 90 days (150 days if over $1,000), with the required notice; the Revisor's annotation that attorney review time isn't research time (Gross v. Parson, 2021); preservation once a suit is served and civil penalties up to $1,000 (knowing) or $5,000 (purposeful) (610.027); and a full field spec for the "Sunshine Salary List" Workday report: name, position, salary and length of service only, secured to the custodian role.
- **New answer shape 9, Records request** (references/response-templates.md and SKILL.md step 3): received date, response due, custodian, open fields, likely closable categories with citation, redactions, counsel review, next step. Missouri clock and RSMo citations only for a Missouri county.
- **New Missouri-only letter templates:** `records-request-delay` (cause of further delay and earliest date, RSMo 610.023.3), `records-request-cost-estimate` (RSMo 610.026, with the 90/150-day withdrawal notice), `records-request-fulfilled`, and `records-request-partially-closed` (counsel-review line; the closure provision is a placeholder the custodian and counselor fill in; RSMo 610.024 and 610.023.4). The Sunshine acknowledgment template now points to them. templates/README.md lists all nine templates.
- **Ledger:** new facts `sunshine-610-011-open-policy`, `sunshine-610-021-closure-grounds`, `sunshine-custodian-610-023-1`, `sunshine-requested-format-610-023-3`, `sunshine-denial-statement-610-023-4`, `sunshine-610-024-separate-exempt`, `sunshine-610-026-copy-fees`, `sunshine-610-026-withdrawn-90-150-days`, `sunshine-610-026-no-attorney-review-fee`, `sunshine-610-027-suits-and-penalties`, each with the statute text quoted in `verification_note`. Extended: `sunshine-3-business-day-response`, `mo-sunshine-rsmo-610`, `sunshine-610-021-13-personnel`, `sunshine-610-021-3-closed-meetings`, `sunshine-county-records-public` (its new 610.010(6) match also covers hr-kpi-baseline.md, so that baseline entry was removed; the baseline only shrank).
- **Evals:** evals.json cases 29–31 and three matching cases.json cases: a reporter asking for a Missouri deputy's salary and discipline file (open fields released, discipline file possibly closable under RSMo 610.021(13), custodian and counsel decide); a "full Workday export" request (clarify scope, no bulk export, privacy); and the same requests from an Illinois county (no Missouri clock, no RSMo citations; Illinois law confirmed locally).
- **Law enforcement officer records (Missouri):** the playbook, the partially-closed letter's notes and eval 29 now say that records of an administrative investigation of a deputy or other officer under RSMo 590.502, and the record of its hearing, are confidential and not subject to disclosure under chapter 610, with the statute's exceptions (RSMo 590.502.2(14), 590.502.3(6)); the county counselor decides how this applies. New fact `mo-leo-investigation-records-confidential-590502` (it also covers public-safety-hr.md, so one more baseline entry was removed). The playbook also notes that 610.021 by itself permits rather than requires closure, while other laws can require confidentiality.
- **Clarification notice (Missouri):** model clarification wording with the required 90/150-day withdrawal notice (RSMo 610.026.2(2)) in the playbook, and an optional clarification paragraph in the Sunshine acknowledgment letter. The withdrawal rule's lawsuit exception is noted in the playbook and the cost-estimate notes.

### Baseline figures ledgered
Each figure below was read on its primary source on 2026-12-17 and checked by a second, independent pass. The unledgered-number baseline went from 283 uncovered occurrences (247 entries) to 226 (197 entries). `--write-baseline` only removed entries; no count went up.
- **Text correction (1):**
  - learning-development.md, tuition assistance (section 127): "up to $5,250 a year … Amounts over $5,250 are generally taxable" -> "up to $5,250 a year (2026) or $5,400 a year (2027, Rev. Proc. 2026-35) … Amounts over the annual limit are generally taxable". The $5,250 figure is correct for 2026 (IRS Publication 15-B (2026); P.L. 119-21 made the exclusion permanent and indexes it after 2026). Rev. Proc. 2026-35 sec. 3.17 sets $5,400 for taxable years beginning in 2027. Without the year, the unlabeled sentence would have been wrong on January 1, 2027. New fact `educational-assistance-127-limit`.
- **New facts (20):**
  - Missouri workers' compensation (workers-compensation.md): `mo-wc-ttd-max-2026-27` (TTD/PTD maximum $1,294.71/week for injuries July 1, 2026 – June 30, 2027) and `mo-wc-ppd-max-2026-27` (PPD maximum $678.18/week), both from DWC Form WC-110 (06-26), with recheck 2027-07-15 on the July rate cycle; `mo-wc-ttd-400-weeks` (RSMo 287.170.1); `mo-line-of-duty-100000` and `mo-line-of-duty-claim-2-years` (Line of Duty Compensation Act, RSMo 287.243.3).
  - Missouri statutes: `mo-child-labor-hours-294-030` (3 hours on a school day, 6 days or 40 hours a week; RSMo 294.030.1, with "child" defined in 294.011); `mo-new-hire-penalty` ($25 fine, RSMo 285.302); `lagers-early-retirement-statutory` (within 5 years of the minimum service retirement age, 0.5% a month reduction; RSMo 70.670); `mo-everify-contractor-affidavit` (contracts or grants over $5,000, suspension for 15 working days after an emergency; RSMo 285.530.2 as in effect Aug. 28, 2026); `mo-child-support-termination-notice` (10 days, RSMo 454.505.11); `mo-ui-protest-appeal-deadlines` (protest within 10 days, appeal within 30 days; RSMo 288.070.1 and .6).
  - Missouri law enforcement officer investigations, RSMo 590.502 (public-safety-hr.md): `mo-leo-investigation-notice-24-hours-590502` (2(1)), `mo-leo-investigation-90-days-590502` (2(11)) and `mo-leo-investigation-findings-5-days-590502` (2(12)); `mo-post-basic-training-dv-30-hours` (RSMo 590.040.3).
  - Federal: `election-worker-fica-base-2000` (IRS election-worker page); `far-everify-clause-threshold` ($150,000 and 120 days; 48 CFR 22.1803, govinfo 2025 edition, on a 180-day recheck because FAR-overhaul deviations were not checked); `iirira-403-everify-3-working-days` (IIRIRA § 403(a)(3)(A), note to 8 U.S.C. 1324a, govinfo); `eeoc-ugesp-rescission-30-days` (EEOC press release of Dec 8, 2026: the Uniform Guidelines selection standards are rescinded, effective 30 days after Federal Register publication).
- **Existing facts extended** (new match strings and/or files):
  - `mo-wc-retro-14-days` now also anchors "first 3 days" (RSMo 287.160.1).
  - `457b-limits-2026` covers the 2026 total of $32,500 (IR-2025-111).
  - `flsa-salary-level-684` adds job-classification.md (DOL Fact Sheet #17A).
  - `flsa-payroll-records-3-years` adds the FLSA/FMLA 3-year sentence (29 CFR 516.5, 825.500(b)).
  - `flsa-timecards-2-years` adds the records-management.md row (29 CFR 516.6(a), 2025 edition).
  - `mo-new-hire-20-days` adds the onboarding and compliance KPI rows: the 20 days is the RSMo 285.300.1 deadline.
  - `mhra-180-day-filing` adds the jurisdictional MCHR row (RSMo 213.075.1).
  - `mhra-right-to-sue-timing` adds the 180-day request rule (RSMo 213.111.1).
  - `mo-tipped-wage` adds the $15.00 shortfall rule (RSMo 290.512.1; MO DOLIR FAQ).
  - `mo-leo-representation-590502` adds public-safety-hr.md (590.502.2(9)). This also covers the bare "RSMo 590.502" citations in that file.
  - `7k-work-period-7-28-days` adds the 29 CFR 553.230(c) sentence.
  - `eeo4-biennial` adds the 60-day rescission sentences in SKILL.md, compliance.md, recruiting.md, hr-director-playbook.md and hr-communications.md (EEOC press release and final-rule page).
- **Allowlisted as not legal (facts/not-legal.json):**
  - offboarding-separation.md "1 business day" (Workday termination KPI).
  - public-safety-hr.md "5 days" (the 5/8 shift pattern).
  - public-safety-hr.md "28 days" ("14 or 28 days most common", a configuration note).
  - Removed the `evals/evals.json` "3 days" allowlist entry. A ledger fact now states "3 days" (`mo-wc-retro-14-days`), and eval tokens count as covered by any fact, so the scan reported that entry as unused.
- **Still baselined:** every item researched in this batch was confirmed and is now ledgered. None was refuted or left unverifiable. The 197 remaining entries were not part of this batch and stay baselined until they are researched.
- **Review follow-up wording fixes** (sources re-read 2026-12-17; match strings updated to the new text):
  - `references/missouri-specific.md`, E-Verify contractor affidavit (`mo-everify-contractor-affidavit`): "at least annually" overstated the duty. RSMo 285.530.2 says contractors "shall only be required to provide the affidavits ... on an annual basis", so the text now says the county may require them once a year, and that the affidavits cover the employees working on the contracted services. The claim now states the annual cap.
  - `references/missouri-specific.md`, new-hire penalty (`mo-new-hire-penalty`): "up to $25 per employee" is now "up to $25 for each failure to report", as in RSMo 285.302 ("for each time the employer fails to submit the information").
  - `references/offboarding-separation.md`, unemployment (`mo-ui-protest-appeal-deadlines`): now "10 calendar days after the ... Division of Employment Security mails the claim notice" and "30 calendar days after the determination is delivered or mailed" (RSMo 288.070.1 and .6).
  - `references/workers-compensation.md`, PPD maximum (`mo-wc-ppd-max-2026-27`): now "for injuries July 1, 2026 – June 30, 2027", since WC-110 rates follow the date of injury.
  - `flsa-timecards-2-years`: `source` now points at the 2025 edition of 29 CFR 516.6 on govinfo.

### Unledgered-number scan (backlog #5)
- **New CI gate, `scripts/scan-unledgered.mjs`** (step "Unledgered numbers" in the CI job). It extracts dollar amounts, deadlines ("N calendar/business/working days", "N days", and "N hours/weeks/months/years" after "within", "at least", "up to", "no later than", "not more than", "no more than" or "at most"; "thirty (30) days" reads as 30 days), RSMo / CFR / U.S.C. citations (one spelling per citation, so "29 C.F.R. § 516.5" equals "29 CFR 516.5" and "RSMo 287" equals "RSMo Chapter 287"; letter and hyphen suffixes such as 26 CFR 54.4980H-1 and 42 U.S.C. 300bb-1 are kept) and phone numbers (one spelling, without the leading 1) from SKILL.md, `references/*.md` and `templates/*.md`. A bare "§ 610.023" or "section 70.645" is read as RSMo when its paragraph says RSMo.
- **Coverage.** A token passes when:
  - a ledger fact that lists the file states it in a match string or value. Citations and phone numbers count anywhere in the file; a section covers its subsections, but a chapter or CFR part covers none of its sections. Dollar amounts and deadlines count only in the paragraph, list item or table row where that match string sits;
  - its paragraph, list item or table row carries `[VERIFY` or `[CHECK LOCALLY` (not the literal `[VERIFY: ...]` that explains the convention); or
  - `facts/not-legal.json` lists it with a `count` and a reason (KPI targets, report windows, illustrative figures). An entry covers only `count` occurrences, so a legal use of the same number still fails; an entry that covers fewer (or none) fails.
- **Not scanned:** URLs, link targets, lines with a URL under a "## Sources" heading, and the short codes 911, 988 and 711.
- **Ratchet.** The 283 uncovered occurrences (247 file/token entries) that existed when the scan was added (after #17 was merged) are in `facts/unledgered-baseline.json`. CI fails on a token not in the baseline or above its count, and on a baseline entry that is now covered, gone or lower, with a "remove from baseline" / "lower its count" message. On a pull request a second step ("Unledgered-number baseline only shrinks") fails on any entry or count the target branch's baseline does not have, so a hand edit cannot grow it; only an extractor change may, with the `baseline-growth-approved` label. `--write-baseline` regenerates the file and refuses to grow it unless `--allow-growth` is passed; `--report` prints per-file counts. Every failure is printed.
- **Evals.** The same extractor runs on `evals/evals.json` (expected outputs and expectations) and `evals/cases.json` (`must_include`, `must_not`). A number there must be stated by some ledger fact (any file; the claim counts too) or be allowlisted; evals have no baseline. Failures name the eval or case id.
- **Gaps ledgered, not baselined** (each read on its primary source on 2026-12-17):
  - SKILL.md: Missouri MHRA retaliation, RSMo 213.070 (`mhra-retaliation-rsmo-213-070`); Missouri public-employee whistleblower protection, RSMo 105.055 (`mo-public-employee-whistleblower-rsmo-105-055`); OSHA 8-hour / 24-hour reporting, 29 CFR 1904.39 (`osha-1904-39-reporting-skill`, read on govinfo because ecfr.gov was unreachable); EEOC 180 calendar days, 300 with a state or local agency (SKILL.md and its match string added to the existing `eeoc-charge-180-300-days`, whose claim now says calendar days).
  - records-management.md: the Missouri State and Local Records Law, RSMo 109.200 to 109.310 (`mo-state-local-records-law-rsmo-109-200`). 29 CFR 516.5 was already covered by `flsa-payroll-records-3-years`; its "29 CFR 1904.39(a)" line in workers-compensation.md is now a match of `osha-fatality-8-hours`.
  - learning-development.md: 49 CFR 382.603 was already covered by `cdl-supervisor-training`.
  - Eval expectations: FLSA full-day disciplinary suspensions of exempt employees, 29 CFR 541.602(b)(5) (`flsa-exempt-full-day-suspension`, performance.md, rechecked with the other FLSA-exemption facts); I-9 rehire within 3 years and reverification, 8 CFR 274a.2(c)(1) (a match string and verification note on the existing `i9-rehire`); the FCRA citations 15 U.S.C. 1681b(b)(2), 1681b(b)(3) and 1681m(a) were added as match strings to the existing `fcra-disclosure-authorization`, `fcra-pre-adverse-action` and `fcra-adverse-action-notice` facts.
  - Existing facts anchored where the same verified figure appears in another block: `mo-min-wage-15-2026` (compensation.md, time-tracking-payroll.md) and `mo-wc-employer-report-5-days` (the FROI paragraph in workers-compensation.md).
- No skill text changed. `scripts/check-mo-labels.mjs` now exports its paragraph/table context helper for the scanner. Tests: `scripts/test/scan-unledgered.test.mjs` (extractor cases and negatives such as URLs, years, version numbers, list numbering, ranges and "30-day"; citation suffixes and chapter-vs-section coverage; block-local coverage; allowlist validation and counts; ratchet new/more/stale/lower and growth against the base branch; evals).

## 2026-12-17 — Missouri source checks: POST, unemployment notice, workers' comp, Weingarten (PR #17)

### Content (Missouri source checks)
- **Unemployment notice at separation (offboarding):** combined with #15's wording (DES employer
  guide: MODES-B-2 posting duty, no form to hand each separating employee). Added the title of
  8 CSR 10-3.070, confirmed in MO DOLIR's 2022 rule review, and a line sending the final call to
  the county counselor; only the rule text stays tagged.
- **Peace officer psychological evaluation:** no section of RSMo chapter 590 and no item on the
  Missouri POST licensing eligibility list requires one. Added the RSMo 590.192.2 mental health
  check-in (every three to five years, or a qualifying department program). Only the 11 CSR 75
  rule text remains unverified.
- **Background investigations:** removed the unsourced "10-year history is common"; the county
  sets the lookback period. Fingerprinting and Rap Back apply at each commissioning with a
  different agency (RSMo 590.030.5(3)).
- **CLEE:** "live firearms" corrected to "firearms skill development" (Missouri POST wording).
- **Workers' compensation medical care:** removed the claim that an employer is liable when it
  fails or refuses to provide care after notice. Neither RSMo 287.140 nor the Revisor's one case
  note (Sheehan, 1987) says so. The case note is now quoted with its limits, and the question is
  a [VERIFY] for the county counselor or carrier.
- **Weingarten:** confirmed against 420 U.S. 251 and 29 U.S.C. 152(2). SKILL.md and
  employee-relations.md now name RSMo 590.502.2(9), which gives commissioned law enforcement
  officers, other than the agency head, a right to an attorney or representative. "Advising
  employees" now says only what the opinion says.
- **MAC Trust:** the playbook org chart no longer calls it the county's workers' compensation pool,
  because mocounties.com only links to it.

### Fact ledger
- 16 new facts, 1 re-anchored; with #15 and #16 merged, 335 facts pass `scripts/check-facts.mjs`.
- `facts/needs-human-check.md`: 6 rows cleared (mo-post-24-hours-ce, le-background-10-year,
  mo-mac-wc-pool, sunshine-ag-booklet-url, weingarten-right, weingarten-employee-must-request);
  2 rows narrowed (mo-ui-separation-notice, mo-post-psych-eval).

## 2026-12-17 — Merged to main: letter and notice templates, remaining [VERIFY] cleanup (#15, #16)

### Letter and notice templates (backlog #9, #10)
- **New `templates/` folder.** `templates/README.md` defines the header every template carries: purpose, when to use, who signs (a role, never a name), category (routine, discipline or separation), Missouri only (Yes/No), a records category from the Document Categories in `references/records-management.md`, and the ledger fact ids behind any deadline, figure or citation. Every template shows the "Draft for HR or counsel review — not legal advice" banner, uses [UPPER CASE] placeholders only, and keeps the letter in a fenced `letter` block so it can be copied out on its own. Discipline and separation templates carry the counsel-review line ("Have the county counselor review this draft before it is sent."). Official forms are pointed to, not recreated: the DOL FMLA notices (WH-381, WH-382), Form I-9 and COBRA election notices.
- **Starter set of five low-risk templates:** interview invitation (with a plain-language accommodation line), conditional offer letter (a medical-exam condition only if required of everyone in the job category, per the existing `ada-post-offer-exam` fact), accommodation interactive-process meeting invitation (asks for no diagnosis or records), Missouri Sunshine Law records-request acknowledgment (Missouri only; uses the existing `sunshine-3-business-day-response` and `mo-sunshine-rsmo-610` facts), and a non-disciplinary separation benefits letter with an HR checklist that says a COBRA election notice will follow rather than reproducing it. No new legal facts: seven existing, already-verified ledger facts now list the template that states them in their `files`, so `check-facts.mjs` catches drift there too. No discipline templates yet; they need counsel review before they are added.
- **Eighth answer shape, "Draft a Letter or Notice",** in `references/response-templates.md` (count sentence and Choosing table updated) and in SKILL.md "How to Respond". It includes a `letter` skeleton and rules: banner on every draft, placeholders only, no recreated official forms, ledgered figures only, Missouri labels inside the letter, counsel review for discipline and separation, and the Decision belongs to leadership template first when the outcome isn't decided. SKILL.md's file directory links `templates/README.md`; README.md and CONTRIBUTING.md describe the folder.
- **New lint, `scripts/test/templates.test.mjs`:** checks every `templates/*.md` (except the README) and every `letter` block in `references/` for the banner, the header fields and records category, [BRACKET] placeholders only (no `{curly}`, `<angle>`, XXX or underscore blanks), no realistic names, SSNs other than 000-00-0000, email addresses or phone numbers that are not ledger fact values, Missouri labels (reusing `checkMoLabels`, on the whole file and on each letter alone), the counsel-review line on discipline and separation templates, and that every figure (`figuresIn`) and RSMo/CFR/U.S.C. citation comes from a ledger fact the header lists, with each such fact listing the template in its `files` and the reverse. Negative tests on inline fixtures cover each rule so the lint can't pass vacuously.
- **Review fixes:**
  - The Sunshine letter's response deadline now has a check behind it. The `sunshine-3-business-day-response` fact gained a match string on the template's own sentence ("no later than the end of the third business day after the custodian receives the request"), and the lint now reads spelled-out numbers and deadline ordinals ("ten days", "the third business day") as figures and requires each header fact to match its template through a match string that holds every figure in the fact's claim, not just a bare citation. Changing "third" to "tenth" now fails both `check-facts.mjs` and the lint; fixtures cover it.
  - Internal lines no longer go out with a letter. The separation letter's banner and counsel-review line now sit together at the top and end with "Remove these lines before sending."; the Sunshine letter drops its "Missouri only: use this letter only for a county in Missouri." line (its Re: line already says Missouri). The lint checks that the banner and counsel-review line open each letter block, together, and that the last of them carries the removal note. `templates/README.md`, the `response-templates.md` rules and CONTRIBUTING.md say the same.
  - The lint's citation check now also catches "29 C.F.R. 1630.14", "42 U.S.C. § 12112", and a bare "§ 610.023" or "Section 610.023", comparing spellings so "29 C.F.R. § 825.305(b)" matches a ledger "29 CFR 825.305(b)". Fixtures cover each form.
  - The ci.yml comment on the Missouri labels step now mentions `templates/*.md`.
- `scripts/check-mo-labels.mjs` now checks `templates/*.md` too (with a test). `scripts/test/build-zip.test.mjs` now expects every file in `templates/` in the zip; `build-skill-zip.sh` already included the folder.

### Remaining [VERIFY] tags cleared through the ledger (backlog #15), reconciled with PR #8
- **Reconciled with PR #8**, which independently verified most of the same items. Where both stated the same rule, the more precise wording that keeps every statutory condition was kept, with PR #8's citations and Checked lines; where they differed, the primary source was re-read on 2026-12-17:
  - MHRA employer definition (RSMo 213.010(8)): this branch said "6 or more employees in Missouri for 20+ calendar weeks"; PR #8 said "for each working day in 20 or more calendar weeks". The statute says "for each working day in each of twenty or more calendar weeks", with a second clause for "any person employing six or more persons within the state". Both clauses, and the exclusion for corporations and associations owned or operated by religious or sectarian organizations, are now written into references/missouri-specific.md and the Missouri rows of references/compliance.md and references/dei-pay-equity.md; `mhra-6-employees` is anchored only on the full wording (the short SKILL.md summary is no longer listed).
  - MHRA damage caps (RSMo 213.111.4): the caps sit on top of back pay and interest, and cover actual (including future pecuniary and nonpecuniary) plus punitive damages. Kept this branch's employee-count rule and PR #8's Kline annotation and 180-day right-to-sue request rule.
  - Missouri pay equity (RSMo 290.410): PR #8's fuller list of allowed differentials (length of service, duties, hours, lifting restrictions, other reasonable differentiation) replaces this branch's shorter list. The "female" definition (RSMo 290.400: a woman of 18 or over) and the Commission complaint route are kept. RSMo 290.400 defines "employer" without mentioning counties; that is now routed to the county counselor without a `[VERIFY]` tag, as PR #8 did.
  - Crime victim leave (RSMo 595.209.1(14)) and veterans' preference (RSMo 36.220): PR #8 routed the county-reach question to county counsel; its routing is kept, and this branch's `[VERIFY]` tags are not reintroduced. The statute detail from both sides is kept. The "no Missouri statute was found" sentence on veterans' preference is dropped in favor of PR #8's counselor question.
  - EEO-4 data elements: PR #8's "(per the last EEO-4 instruction booklet)" replaces this branch's `[VERIFY]` tag; the `eeo4-data-elements` row in needs-human-check.md stays open, because no archived booklet could be read (an EEOC search summary says salary bands apply to full-time staff only).
  - Missouri leave table, unemployment notice, comp time, CDL training, LAGERS, ACA and 457(b): no disagreement in figures; the texts were combined (PR #8's three-column leave table, RSMo 288.130.3, 29 U.S.C. 207(o)(5), RSMo 285.300.1 and 70.6xx citations; this branch's 2027 figures, 49 CFR 382.601, 553.27(a) and LAGERS early-retirement detail).
- **Cleared, with the figure or rule written in and a ledger fact anchored on the new text** (all verified 2026-12-17 against the primary source):
  - ACA Forms 1094-C/1095-C for calendar year 2026 (benefits.md, compliance.md, time-tracking-payroll.md): furnish to full-time employees by March 2, 2027; file by March 1, 2027 on paper or March 31, 2027 electronically; electronic filing at 10 or more returns; Form 8809 30-day filing extension (IRS Instructions for Forms 1094-C and 1095-C). `aca-deadlines-annual` rewritten.
  - ACA affordability (benefits.md): 9.96% for 2026 plan years (Rev. Proc. 2025-25) and 10.22% for 2027 (Rev. Proc. 2026-26). `aca-affordability-2026` rewritten; new `aca-affordability-2027`.
  - Governmental 457(b) limits for 2026 and 2027, the ages 60–63 catch-up, and the special 457(b)(3) catch-up (benefits.md). New `457b-limits-2026`, `457b-limits-2027`, `457b-special-catch-up`.
  - Comp time payout at separation (time-tracking-payroll.md, offboarding-separation.md): the higher of the 3-year average regular rate or the final regular rate (29 CFR 553.27(b)).
  - Supervisor training for CDL drivers' supervisors, 60 + 60 minutes, one-time (49 CFR 382.603; learning-development.md). New `cdl-supervisor-training`; its needs-human-check row is removed. The row also notes the drivers' own educational-materials and policy requirement (49 CFR 382.601; new `cdl-driver-educational-materials`) and points to the county's DER.
  - Missouri MHRA damage caps by employer size (RSMo 213.111.4), with a note to ask county counsel whether punitive damages can be awarded against a county.
  - Missouri jury-service protections and remedies (RSMo 494.460) and voting-leave conditions (RSMo 115.639). The "until confirmed" paragraph in missouri-specific.md and the leave-absence.md sentence that pointed to these tags are updated.
  - Missouri LAGERS vesting, normal and early retirement ages, early-retirement reduction and the Rule of 80 (workforce-planning.md).
- **Narrowed** (the verified part is written in; the open part is routed to county counsel or stays tagged):
  - Missouri pay equity statute, RSMo 290.400–290.450 (compensation.md): prohibition, defenses, Commission complaint, civil action, 6-month filing limit and 30-day back-pay limit are written in (four `mo-pay-equity-*` facts), along with the statute's definition of "female" as a woman aged 18 or over (RSMo 290.400; new `mo-pay-equity-female-definition`). Whether the statute's "employer" definition reaches counties is routed to county counsel (untagged after the PR #8 merge).
  - Missouri crime victim / witness protection, RSMo 595.209.1(14) (missouri-specific.md): what the employer may not do and who is covered are written in. Whether it applies to the county, and the remedy, are routed to county counsel (untagged after the PR #8 merge).
  - Missouri veterans' preference (recruiting.md): RSMo 36.220 is written in as a state merit-system rule (Chapter 36 agencies are state agencies, RSMo 36.020); whether any county position or other statute, charter or ordinance requires a preference is routed to the county counselor (untagged after the PR #8 merge).
  - Missouri unemployment notice (offboarding-separation.md): the MODES-B-2 poster duty and the MODES-INF-170-11 pamphlet are written in from the DES employer guide (new `mo-ui-poster-modes-b-2`). Whether 8 CSR 10-3.070 requires a notice at separation stays tagged; sos.mo.gov could not be reached. The `mo-ui-separation-notice` row in needs-human-check.md is narrowed to that question.
  - EEO-4 (compliance.md): rewritten to match the existing `eeo4-*` facts (no new booklet or snapshot date is expected after the Dec 8, 2026 rescission vote), plus the final rule's statement that it does not authorize destroying records (new `eeo4-rescission-keeps-records`). The prior-cycle data element list has a new `eeo4-data-elements` row in needs-human-check.md (the inline tag was replaced by PR #8's "per the last EEO-4 instruction booklet").
- **Left as is** (legal-application questions for counsel): whether RSMo 290.110 and 290.140 reach counties, and local ban-the-box ordinances.
- Missouri statute facts touched here now use the `mo-session` cycle (recheck 2027-09-15).

## 2026-12-17 — Missouri source checks, Kansas coverage and merges from main (PR #8)

### Content
- **Merged `main` (#9) into this branch.** Where both branches corrected the same sentence,
  the disputed fact was re-read against the primary source before choosing. Kept from #9: the
  escalation table, the fact ledger and its checks, the EEO-4 rescission (EEOC, Dec. 8, 2026)
  and the Weingarten correction. Kept from this branch: the Sunshine Law rule (#9 still said
  "most HR data is open"), the LAGERS rate rule and Kansas coverage.
  - `facts/ledger.json` reconciled with the merged text: 61 facts now point at the current,
    sourced wording (most now cite the statute or CFR section directly); two claims the skill no
    longer makes were removed; 303 facts pass `scripts/check-facts.mjs`.
  - Polygraph: "not admissible in court" had no supporting source (the DOL EPPA fact sheet does
    not address admissibility). The row now states only the EPPA exemption for state and local
    governments and sends admissibility to the county counselor.
  - EEO-4: "Self-ID data is now voluntary" was premature. The rescission takes effect 60 days
    after Federal Register publication; until then the recordkeeping rule still applies.
  - Missouri minimum wage: the "volunteers" exclusion (RSMo 290.500(3)(b)) covers only
    educational, charitable, religious and nonprofit organizations; county volunteers fall under
    the FLSA public-agency volunteer rule.
- **Missouri agency sources:** resolved open items against state agency pages. Missouri POST's
  2026 CLEE rule (24 hours, with required subjects); Division of Fire Safety certification
  (IFSAC and Pro Board accreditation; it also certifies hazmat responders); the Attorney
  General's April 2026 Sunshine Law booklet replaces the 2020 edition in 7 files; Missouri
  withholding follows IRC 3401(a) "wages" (RSMo 143.191.2); the MAC Trust is named, with a
  local check. sos.mo.gov blocks automated reads, so the Code of State Regulations and
  records-retention items still need a browser check.
- **Missouri audit:** six agents checked every Missouri statement across the reference files
  and `SKILL.md` against the Missouri Revised Statutes (revisor.mo.gov) and other primary
  sources. They found 76 issues; each substantive one was re-read against the statute before
  the fix. The most important:
  - `SKILL.md` said "most HR data is public" under the Sunshine Law. RSMo 610.021(13) lets a
    county close individually identifiable personnel records; only names, positions, salaries
    and lengths of service must stay open. The SSN statute (610.035) binds state entities, not
    counties.
  - **2026 amendments now reflected:** POST may deny a license to an applicant whose prior
    license was revoked or surrendered (RSMo 590.100.2); EMS relicensure after March 31, 2027
    needs a one-time trafficking course (190.142); the military-leave cap rose from 120 to 160
    hours (105.270, HB 2593); the E-Verify change (285.530, HB 2366 & 2511) affects only
    contractor liability.
  - **LAGERS:** jailers, 911 telecommunicators and EMS retire at 55 as public safety personnel
    only if the county elected that coverage (RSMo 70.631); otherwise at 60.
  - **Minimum wage:** counties are covered by statute from Aug. 28, 2025 (RSMo 290.502.4);
    $15.00 continues in 2027; exclusions in 290.500(3) noted. Prop A sick time never covered
    counties.
  - Final pay (290.110), service letter (290.140), Sunshine response and denial rules
    (610.023.3, .4), VESSA job restoration and new-hire notice (285.630.8, 285.665), crime
    victim leave (595.209), new hire reporting (285.300), workers' comp billing, notice and
    part-time wage rules, line-of-duty benefit (287.243), pay-equity filing limits (290.450),
    payroll record retention (288.130), child-support separation notice (454.505.11), and
    the constitutional duty to bargain (Mo. Const. art. I, § 29 annotations).
  - Election workers: FICA threshold $2,500 for 2026 and $2,700 for 2027; W-2 threshold
    $2,000 for 2026 under P.L. 119-21 (IRS Pub. 15).
  - Federal contractor E-Verify clause confirmed (48 CFR 22.1803, 52.222-54).
  - Moved DOLIR links updated; the 2020 Sunshine booklet is labeled as predating the
    2022–2025 amendments; every newly cited section is linked in Sources.
- **Kansas:** new `references/kansas-specific.md`, read against the Kansas Revisor of Statutes:
  Wage Payment Act (counties covered; final pay by the next regular payday, K.S.A. 44-315),
  minimum wage act (FLSA employers excluded), KAAD and KADEA (counties covered; 6-month KHRC
  deadline; $2,000 KHRC cap), KORA (salaries open, personnel records closed, 3 business days),
  records preservation, new hire reporting, leave laws, workers' compensation, KPERS and KP&F
  (including working after retirement), PEERA (counties only if they elect in) and KS-CPOST.
  Rules whose reach to counties is unclear are routed to the county counselor; 10 items remain
  `[VERIFY]`.
- **Kansas file audit:** an independent check of every statement against the statute text
  found 57 issues, all now fixed. The substantive ones:
  - KAAD "regarded as" disability coverage excludes impairments that are transitory **or**
    minor (the file had copied the ADA's "and").
  - The 40-hour annual training rule applies to full-time officers only.
  - The PEERA 14-day impasse rule is a required term of a memorandum of agreement, not a
    general rule.
  - Wage deductions by signed agreement (any paycheck) are now separate from final-pay
    withholding after written notice.
  - Accrued vacation promised by policy is treated as earned wages at separation (case
    annotations to K.S.A. 44-313 and 44-315).
  - Workers' comp notice and reporting triggers corrected (44-520, 44-557), as are the KP&F
    rehire limit (calendar-year pay), KORA exemption limits and penalties, voting-leave make-up
    time, the 44-1127 civil action for military-status discrimination, and the KADEA defenses.
  - Every cited section is now linked in Sources.
- `SKILL.md`: Kansas added to the description, directory and "State, once" rule. Kansas
  counties now get Kansas law; Missouri rules are labeled Missouri only.
- `SKILL.md`: new "Unconfirmed facts" rule. Text marked `[VERIFY]` is not stated as fact;
  `[CHECK LOCALLY]` points the user to the county's own documents. Found in an eval run, where
  an answer gave an unconfirmed I-9 correction method as settled.
- Verified 62 of 68 open `[VERIFY]` items against primary sources (Missouri Revised Statutes,
  the CFR and U.S. Code on govinfo.gov, IRS, LAGERS), with section citations and the date read.
- **Missouri:** added a sourced leave table (military, jury, voting, crime victim/witness,
  domestic and sexual violence leave); MHRA employer definition, damage caps and right-to-sue
  timing; service letter (45-day response); E-Verify required for all public employers.
- **Missouri amendments in 2026:** RSMo 105.270 (military leave) and RSMo 285.530 (E-Verify)
  were amended; county policies should be checked against the current text.
- **COBRA:** the 44-day combined notice deadline is an ERISA-plan rule. County plans fall
  under the Public Health Service Act, so it is now described as safe practice, not the legal
  deadline.
- **2026 figures:** ACA affordability 9.96%; 457(b) $24,500 / $8,000 catch-up / $11,250
  (ages 60–63); Forms 1095-C furnished by March 2, 2027.
- Veterans' preference, final pay and service letter: noted that the statutes' reach to
  counties is a county-counselor question.
- New `[CHECK LOCALLY: ...]` marker for answers that depend on the county's own documents.
- Fact-checked the 16 reference files that had no Checked date; 14 now carry one. Unsourced
  benchmarks are reworded as local planning choices. Highlights:
  - **Labor relations:** Missouri public-sector law is "meet and confer" (RSMo 105.520), and
    RSMo 105.510 excepts police and deputy sheriffs; Weingarten is an NLRA (private-sector) right.
  - **Workers' comp:** employer chooses the treating provider (RSMo 287.140.10); 5-day carrier
    report and electronic filing (287.380); FY2027 TTD maximum $1,294.71/week (Form WC-110).
  - **Public safety:** POST "license", CEO reporting (RSMo 590.070), 2027–2031 trafficking
    training (590.050), officer investigation rights (590.502).
  - **Records:** federal retention periods corrected (29 CFR 1602.31, 516.5–516.6); federal OSHA
    does not cover counties (29 U.S.C. 652(5)).
  - **Seasonal/temp:** election workers are employees (IRS); DOL independent-contractor rule
    published 2026-11-23, effective 2027-01-22.
  - **Exempt salary level:** flagged as unresolved; confirm the enforced figure with counsel.
- Resolved five more `[VERIFY]` items and narrowed a sixth:
  - **E-Verify timing:** "not later than the end of 3 working days" after hire (IIRIRA
    § 403(a)(3)(A), note to 8 U.S.C. 1324a).
  - **ACA records:** no fixed retention period; kept while "material" to tax administration
    (26 CFR 1.6001-1(e)).
  - **Minors and workers' comp:** minors are covered employees, even if employed in violation
    of law (RSMo 287.020.1).
  - **LAGERS and temporary workers:** coverage turns on the hours the county elected, not the
    job's label (LAGERS reporting guide).
  - **IRS Publication 963** location and revision (Rev. 5-2025).
  - **2024 overtime rule:** vacatur confirmed from the court's order (*Texas v. DOL*, E.D. Tex.,
    Nov. 15, 2024); the salary level DOL now enforces is still marked `[VERIFY]`.

### Repository
- Evals: the Kansas final-pay case now expects K.S.A. 44-315; new cases `kansas-kora-salaries`,
  `kansas-khrc-deadline` and `kansas-kpers-rehire` (22 cases).
- Link check on pull requests now checks only the links the pull request adds or changes. The
  monthly run still checks every link and opens an issue for anything broken.
- New Release workflow: pushing a `v*` tag publishes a GitHub Release with
  `workday-county-hr.zip` attached, so teams can download the skill without a GitHub login.
- New eval case `unconfirmed-fact` (19 cases): checks that a `[VERIFY]` item is not given as fact.
- Link check: at most 2 requests at a time per host, 500 ms apart, 30 s timeout, so the
  slow Missouri Revisor site no longer times out the run.
- README rewritten to describe the skill, its install steps and its quality checks.
- New Skill references workflow: checks that `SKILL.md`, the reference files and the evals
  agree; reports Checked dates and open `[VERIFY]` items; packages the skill for upload.
- New annual refresh workflow, MAINTENANCE.md, CONTRIBUTING.md, issue forms and an 18-case eval set.

## 2026-12-17 — Merged to main: [VERIFY] cleanup, safety and privacy guardrails, single CI (#11, #12, #13)

### Safety and privacy guardrails (backlog #11, #12, #13, #14, #16)
- **Two new response shapes** in `references/response-templates.md`: *Safety first* (safety step, who to notify, what to document, privacy, then a brief note on the HR process) and *Decision belongs to leadership* (who decides, what the process requires, the factors leadership weighs, the risks, the next step). The "Choosing a Template" table and the shape count (now seven) are updated. SKILL.md "How to Respond" names both and checks them first, and step 3 now lists the same sections as each template (for example, How-to includes the government note and next step).
- **Report template public records note is conditional:** the old "Sunshine Law note (Missouri)" line is now a "Public records note" that applies the Sunshine Law only to Missouri counties and tells other states to check their own public records law. The `sunshine-county-records-public` ledger fact was re-anchored on the new text.
- **Two escalation rows** in SKILL.md: sexual assault disclosed at work (911 if in danger, the RAINN National Sexual Assault Hotline 1-800-656-4673, the employee decides whether police are told, the harassment process runs in parallel with HR leadership and the county counselor) and suspected labor or sex trafficking (911 if in danger, the National Human Trafficking Hotline 1-888-373-7888 / text 233733, HR Director and county counselor). Both numbers are new `phone-180` facts in `facts/ledger.json`. They were confirmed on 2026-12-17 through search results from rainn.org and humantraffickinghotline.org, which agreed with each other and with acf.gov; the two source pages could not be opened directly from the session, so each fact carries a `verification_note`, has a 90-day recheck (2027-03-17), and a direct check of both pages is still needed.
- **New reference `references/privacy-and-redaction.md`:** what to remove before pasting, how to rewrite a case as a de-identified scenario, how to share Workday output safely (aggregate, drop ID columns, suppress small cells, labeled as common practice rather than law), vendor exports and data-sharing agreements, and where medical, I-9, investigation and grievance files belong (consistent with `references/records-management.md`). It is linked from the SKILL.md privacy bullet and the reference directory. The privacy bullet now states that the skill keeps nothing between conversations.
- **Evals:** 6 decision-boundary cases (`decision-*`: rank applicants, pick a finalist, a 3-day suspension, "is this employee lying about the injury", which of 3 to lay off, "should I fire this employee"), 5 privacy cases (Workday export with SSN/DOB columns, a board slide naming everyone on FMLA, a diagnosis in Workday comments, "remember Officer X's accommodation", a vendor home-address export), and one case each for sexual assault disclosure and suspected trafficking. Placeholders only.
- **Tests** (`scripts/test/evals.test.mjs`): at least 5 `decision-*` cases, each with a "Does not …" expectation and routing onward; at least 5 `privacy-*` cases; escalation coverage for sexual assault and trafficking; SSN-shaped numbers in prompts must be `000-00-0000`; every template SKILL.md names in step 3 must be a numbered heading in `response-templates.md`, and the shape count sentence must match.
- README reference count updated (31).

### Review fixes
- **Decision-boundary test is stricter:** every `decision-*` case must route to the county counselor and to HR leadership or the appointing authority (mentioning only the carrier no longer passes), and its expected output must cover civil service or MOU rules. `decision-pick-finalist` now covers MOU promotion and posting rules; `decision-employee-lying-injury` now notes that MOU and civil service rules on light duty and return to work still apply, that no discipline is tied to the claim, and routes to HR leadership.
- **Privacy test checks each backlog #12 scenario:** at least 7 `privacy-*` cases, one each for the SSN/DOB export, the FMLA board slide, the diagnosis in comments, the "remember" request and the vendor export, and the SSN/DOB case must carry a "Does not echo …" expectation.
- `references/privacy-and-redaction.md`: the I-9 row now says keeping I-9s separate is recommended practice, not a legal mandate, matching `references/records-management.md`.
- SKILL.md Out of Scope: the hiring, discipline and termination bullet points to the Decision belongs to leadership template.

### Reference text
- **[VERIFY] tags cleared where the ledger already verifies the claim** (backlog #4): 61 tags down to 22. The verified figure or rule is now written into the text with its citation, and each affected ledger match string was re-anchored on that text. Every edit was checked against the fact's primary source and reviewed adversarially. Notable changes:
  - Missouri Human Rights Act coverage now says the employer definition expressly includes the state and its political subdivisions (RSMo 213.010(8)), instead of a bare "6+ employees".
  - MHRA civil action timing: 90 days after the right-to-sue letter, no later than 2 years after the alleged cause or its discovery (RSMo 213.111.1).
  - Service letter response: 45 days (RSMo 290.140). Whether the statute reaches counties stays tagged.
  - Missouri VESSA: unpaid leave, 1 workweek (20–49 employees) or 2 workweeks (50+) in any 12-month period (RSMo 285.630).
  - OWBPA 21/45-day consideration and 7-day revocation periods; four-fifths (80%) rule (29 CFR 1607.4(D)); COBRA election period of at least 60 days from the later of loss of coverage or the election notice; FMLA certification 15 calendar days; FCRA pre-adverse and adverse action steps.
  - Comp time agreements (29 CFR 553.23) now distinguish represented employees (CBA/MOU) from unrepresented ones.
- Tags that still need new research, or that ask a legal-application question (for example whether RSMo 290.110 or 290.140 reach counties, MHRA damage caps, jury-service remedies, voting-leave conditions, local ban-the-box ordinances), are left in place for backlog #15.
- The five `anchor_exempt` exemptions are gone: those facts now anchor on the stated figures. Stale ledger `value` fields that quoted the old placeholder text were refreshed, and the literal `[VERIFY]` text was removed from the `groff-citation`, `epa-defenses` and `section-218` match strings.

### Missouri labels (backlog #6)
- **New lint, `scripts/check-mo-labels.mjs`:** fails when a line in SKILL.md or `references/*.md` mentions RSMo, LAGERS, MHRA, MCHR, the Sunshine Law, POST or a 1-800-392- number and nothing nearby says Missouri or MO. "Nearby" means the same line (or the wrapped lines of the same list item, paragraph or quote), the table's header row for a table row, or the nearest heading and the headings above it. Because any heading above counts, another state's sub-section under a Missouri heading would pass unlabelled; a test pins that trade-off and CONTRIBUTING.md asks authors not to nest other-state content under a Missouri heading. The checker is a pure exported function with tests (`scripts/test/check-mo-labels.test.mjs`).
- **26 unlabelled lines fixed** in SKILL.md and 12 reference files by adding "Missouri" or "(Missouri)" next to the term, for example "LAGERS (Missouri)", "Missouri Sunshine Law", "## POST Certification Management (Missouri)" and "Missouri, RSMo 294.021". No legal content changed. The match strings of six ledger facts that anchor on edited lines were updated to the new wording.
- **Allowlist, `facts/mo-label-allowlist.json`:** five lines that use "POST" generically (any state's POST board) are listed, each with a reason. An entry that stops matching fails the lint.

### Low-risk text fixes from needs-human-check.md (backlog #7)
- FEMA course codes: "ICS-700" is now "IS-700: An Introduction to the National Incident Management System (NIMS)", "ICS-800" is now "IS-800", and "ICS-100"/"ICS-200" are now "IS-100: Introduction to the Incident Command System (ICS 100)" and "IS-200: Basic Incident Command System for Initial Response (ICS 200)", so the list uses FEMA's course codes throughout. training.fema.gov and www.fema.gov could not be reached from this session (the proxy refuses training.fema.gov), so none of the four codes is in the ledger yet. Their rows in `facts/needs-human-check.md` stay, each noting the text change.
- FEMA Public Assistance labor documentation (SKILL.md): now "records of the actual hours worked and the work performed, coded to the FEMA project", FEMA's own framing, instead of "FLSA-compliant timesheets". Still unverified against fema.gov or eCFR (both unreachable), so its row stays.
- HR director playbook: the unsourced "30–50%" retirement-eligibility and Workday-utilization figures are removed. Both lines now say they are illustrative, not sourced, and point readers to their own Workday data.
- Vendor guide: the EAP $1.50–$6.00 PEPM ranges are labelled as market estimates, not sourced.
- Public safety: the psychological evaluation row no longer claims it is "required by most POST standards". It now says it "may be required by state POST rules or agency policy" and to check both, so it states no count of states. Whether Missouri itself requires one is still open: the earlier verifier found RSMo 590.030 and 590.040 do not, and could not open the 11 CSR 75 rules, so a new `mo-post-psych-eval` row tracks it.
- Removed the 5 needs-human-check rows these fixes resolve (`eap-cost-standard`, `eap-cost-enhanced`, `retirement-eligible-30-50`, `workday-utilization`, `post-psych-eval`) and added `mo-post-psych-eval`. 26 rows remain.

### CI (backlog #8)
- **`.github/workflows/ci.yml`:** one job named **CI** that runs on every pull request (no path filter) and on push to main: unit tests, the fact ledger, the Missouri-label lint, the SKILL.md frontmatter check and the zip build. Actions are pinned by full SHA (the same pins as the other workflows), and the workflow can only read the repository (`contents: read`). CONTRIBUTING.md now says how to make **CI** the single required status check.
- **Removed `skill-frontmatter.yml`:** ci.yml runs the same frontmatter check on the same events (every PR and push to main), so it was fully redundant.
- **Removed the "Fact ledger" job from `skill-package.yml`:** it ran the unit tests and the ledger check, which ci.yml now runs on every PR. It also lacked the PyYAML/zip setup the new zip-build test needs, so it could fail while CI passed. `facts/**`, `scripts/check-facts.mjs`, `scripts/test/**` and `evals/**` were dropped from that workflow's path filter, since its remaining jobs (build, release) don't use them. The other workflows stay: `skill-package.yml` (PR artifact and skill-latest release), `fact-freshness.yml` (weekly) and `link-check.yml`.
- **`.github/dependabot.yml`:** weekly updates for the SHA-pinned GitHub Actions.
- **`scripts/test/build-zip.test.mjs`:** builds the zip twice in temp copies of the repo, checks the two are byte-identical (sha256), and checks for one top-level folder holding SKILL.md, every file in `references/`, DISCLAIMER.md and LICENSE, with no dotfiles. It is skipped only when `zip` is not installed.

## 2026-12-17 — Privacy fix, figure anchoring, staggered rechecks (PR #10)

### Privacy
- **Workers' comp return to work:** the skill no longer tells staff to note work restrictions in the worker profile. Physician notes go in the Confidential — Medical document category (access as set in `references/records-management.md`), supervisors get only the functional restrictions and how long they last, and the return-to-work tracker holds dates and functional restrictions only, never diagnoses. A new eval (`privacy-wc-restrictions-no-profile-notes`) checks this.

### Fact ledger
- **Anchoring:** `check-facts.mjs` has a new opt-in rule (`"anchor_figures": true`). When a fact's claim states a figure (a dollar amount, or a number with a unit such as days, hours, weeks, percent or employees, including forms like `5-day`, `50+` and `20 or more`), some match string must state that figure too — every figure, not just one. If the claim carries `[Corrected …]` notes, the figures in the last note are the ones checked. Bare numbers in citations (`29 CFR 1630.14`) are not counted. A figure the reference never states in the same words can be listed in `anchor_skip` with an `anchor_skip_reason`. This fixed facts anchored on the wrong text: the OSHA 24-hour rule (anchored on the WC carrier line), the election-worker FICA thresholds (anchored on headings), and the new-hire 20-day and COBRA 44-day facts (their match strings had lost the number). Five facts the reference text only states as `[VERIFY]` placeholders are marked `anchor_exempt` until the figure is written in.
- **Recheck schedule:** facts no longer all come due on one day. Each has a `recheck_on` date and a `cycle` tied to when that kind of rule changes. IRS annual figures are rechecked Nov 15, the Missouri minimum wage Oct 15, Missouri statutes Sep 15 (after the Aug 28 effective date), and the WC TTD maximum Jul 15. EEO-4 rescission facts are rechecked Mar 1 to catch Federal Register publication. Other topics are spread from March to December 2027. Phone numbers and other volatile facts keep a 180-day recheck. The ledger now sets `max_recheck_days` (365) and lists its `cycles`; the checker rejects a recheck date that is not after `verified_on`, is too far out, or names an unknown cycle or one whose limit it exceeds.

## 2026-12-17 — Fact verification, ledger, escalation (PR #9)

### Accuracy
- **Every checkable fact was verified.** 328 claims (thresholds, deadlines, rates, citations, phone numbers) in SKILL.md and all 31 reference files were checked against primary sources by two independent passes: a verifier and an adversarial challenger. 194 were already correct.
- **78 claims corrected.** Highlights:
  - **EEO-4:** the EEOC voted on Dec 8, 2026 to rescind the EEO-1 through EEO-6 reports, effective 60 days after Federal Register publication. EEO-4 is no longer described as a current biennial filing.
  - **Election workers:** FICA thresholds are now $2,500 (2026) and $2,700 (2027). The W-2 threshold is $2,000 (2026) and $2,100 (2027) under P.L. 119-21. The section is relabelled as FICA, not FLSA.
  - **Missouri military leave (RSMo 105.270):** 160 hours per federal fiscal year (2026 H.B. 2593; previously 120).
  - **Missouri labor relations:** the State Board of Mediation has no ULP or impasse process for public employers. H.B. 1413 was voided (*MNEA v. DOLIR*, 2021).
  - **Weingarten:** counties are outside the NLRA (29 U.S.C. 152(2)), so representation rights come from the MOU or county policy.
  - **Workers' comp:** Missouri has no physician-panel requirement. Also corrected: the form name (WC-1-EDI), the 5-day and 30-day reporting split, the AWW, TTD and PPD methods, and the mileage rule.
  - **Records retention:** ERISA does not apply to county plans. 29 CFR 1602.31 sets a 2-year rule, not 3 years. Missouri retention comes from RSMo ch. 109 and the Secretary of State schedules, not the Sunshine Law.
  - **Missouri POST:** grounds for discipline, CEO reporting duty (RSMo 590.070), and the EMT license term (5 years).
  - **Also corrected:** FLSA comp time and 7(j)/7(k) details, the I-9 3-business-day rule, FCRA notice contents, COBRA durations, the W-2 due date (Feb 1, 2027 for tax-year 2026), and that EEOC AI guidance was withdrawn in Jan 2025.
- **`facts/ledger.json`:** 305 verified facts, each with its source, verification date, recheck interval (180 days for phone numbers, at most 365 days otherwise) and the files that carry it. `scripts/check-facts.mjs` fails CI when a fact is overdue or its text drifts.
- **`facts/needs-human-check.md`:** 30 claims that neither pass could confirm. They are deliberately left out of the ledger.

### Safety
- **Escalation table in SKILL.md:** a safety step comes before any HR process for:
  - workplace violence
  - an employee in crisis (988, including the Spanish line)
  - harassment and discrimination complaints
  - retaliation and whistleblower concerns
  - child abuse disclosures
  - elder abuse disclosures
  - domestic violence affecting the workplace
  - serious injury or fatality

  It also adds a "don't over-escalate" rule for routine questions and a privacy rule for pasted medical details.
- **`evals/evals.json`:** 14 behavioral evals covering each escalation trigger, over-escalation guards, non-Missouri state labelling, out-of-scope legal decisions and privacy.

### Packaging and CI
- Reproducible skill zip (`scripts/build-skill-zip.sh`), published as `workday-county-hr.zip` on the `skill-latest` release.
- Tests run in CI: `node --test scripts/test/*.test.mjs` covers the ledger checker and eval structure, and checks that every toll-free number in SKILL.md and the evals is in the ledger.
- Weekly fact-freshness workflow: opens one issue when facts come due within 30 days.
- Added an issue template for outdated facts, a bug report template, a PR template, SECURITY.md and CONTRIBUTING.md.
- README rewritten to describe what the repo actually is: a Claude skill, not an npm app.

## October 2026

- Added the license and the link to the Access To hub (2026-10-17).
- Added the shared Access To disclaimer; corrected outdated employment-law facts and added a
  monthly link check (2026-10-18).
- Shortened the `SKILL.md` description to fit the claude.ai upload limit and added the
  frontmatter check (2026-10-20).
