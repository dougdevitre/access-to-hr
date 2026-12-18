# Performance Management, PIPs & Discipline — Workday County HR Reference

## Overview

Performance management in a county has two jobs: help people do good work, and build the
record that supports a fair decision when they do not. Civil service rules and MOUs usually
define the steps of discipline, who may impose it, and how it can be appealed. Workday holds
the review cycle, goals and the documents; the process itself must follow the rules that
apply to each employee.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. Discipline of classified
  or union-represented employees must follow civil service rules and the MOU/CBA. Check with
  your state labor agency or an employment attorney — for a county, usually the county
  counselor — before suspension, demotion or termination.

---

## The Performance Cycle

| Phase | Timing (typical) | Workday |
|---|---|---|
| Goal setting | Start of review year | Performance > Goals |
| Check-ins | Quarterly | Performance > Check-Ins (if configured) |
| Mid-year review | Optional | Performance > Manage Review Cycles |
| Annual review | End of review year | Performance > Manage Review Cycles |
| Calibration | Before ratings are final | Calibration (if licensed) |
| Merit link | After reviews close | references/compensation.md, "Merit / Annual Increase Cycle" |

> Navigation based on standard Workday HCM. Tenant customization varies — verify in your environment.

### Launching a Review Cycle

1. Confirm the review template (ratings scale, competencies, comment fields)
2. Confirm eligibility rules (exclude employees hired after a cutoff date, on leave (their merit eligibility is then set under references/compensation.md, "Merit Eligibility Rules", not by the missing rating), or in probation if they have a separate review)
3. Start the cycle: Performance > Manage Review Cycles
4. Communicate deadlines to managers (see references/hr-communications.md)
5. Monitor completion weekly: Monitor > Business Process > In Progress
6. Close the cycle and lock ratings before merit processing: ratings lock is a milestone in
   the merit calendar (references/compensation.md, "Merit / Annual Increase Cycle"), and a
   rating changed after the lock goes through HR with the reason recorded. A rating, and a merit
   increase tied to it, must not reflect protected leave or protected activity; the same
   retaliation-timing review as "Running the PIP" below applies

---

## Probationary Periods

- Most county civil service systems and MOUs set an initial probation period for new hires
  and often for promotions
- Track the end date in Workday on the worker record and send the manager a reminder before the end date (window per policy or MOU; `RPT-01` prompt); report spec: `RPT-01` (probation end dates due) in references/report-catalog.md
- Probationary employees often have fewer appeal rights — but they are still protected from
  discrimination and retaliation
- Extensions must follow the rule that allows them; document the reason before the end date

**The rules decide, not the skill.** Probation length, the reminder window, whether and how
probation may be extended, what happens if the end date passes with no action recorded (in some
systems the employee gains permanent status automatically) and what a promoted employee returns
to if a promotional probation is not completed all come from civil service rules, the merit
system, the MOU or county policy. The skill states no default for any of them.
`[CHECK LOCALLY: probation length, extension rule, what happens at an unacted end date and promotional return rights in the civil service rules, merit system, MOU or county policy]`

### Tracking the End Date and the Reminder

1. **Set the end date when probation starts.** At hire or promotion, HR enters the end date
   from the rule that governs the position, and the probation type (initial or promotional),
   on the worker record (`RPT-01` names the field to confirm in the tenant).
2. **Report.** `RPT-01` (references/report-catalog.md) runs weekly. It sorts each probation into
   lookahead buckets the county sets, groups rows by manager and shows whether an outcome has
   been recorded. HR sees every row; each manager sees only their own team's rows.
3. **Reminder before the end date.** The manager gets a prompt ahead of the end date (window per
   policy or MOU). Use one of two designs, whichever the tenant supports:
   - a **scheduled notification**: an alert or scheduled delivery of the manager's `RPT-01` rows
     to the manager role, with a copy to the HR Partner role; or
   - a **business process step**: a to-do or review step assigned to the manager role (for
     example in a process started by the hire or the promotion), due on a date counted back
     from the end date, with the HR Partner role as the next step or reviewer.
   Either way, notifications and steps go to roles, not named people, so the reminder survives
   turnover, with delegation set for approvers on leave (references/system-administration.md,
   "Business Process Configuration"). Step
   types, alert names and condition rules differ by tenant
   `[CHECK LOCALLY: the notification, alert or business process step the tenant uses for the probation end-date reminder, and the reminder window from policy or MOU]`.
   Test it in the sandbox the way the onboarding reminders are tested: set the sandbox date
   forward and check that the reminder reaches the right inbox (references/onboarding.md,
   "Sandbox test plan"). Open steps show in `Monitor > Business Process > In Progress`.
4. **Decide and record before the end date.** The manager, with HR (and the appointing authority
   where the rules require it), decides and completes the probation outcome record before the
   end date (below).
5. **Update Workday.** HR records the outcome, or the new end date of an extension, in the
   tenant's business process or field for probation status, and `RPT-01` clears the row or
   tracks the new end date.

### Probation Outcome Record

Template: `templates/probation-outcome-record.md`. It records the decision of the manager and
HR (and the appointing authority where the rules require it), never a recommendation from the
skill: the skill never says whether someone should pass, be extended or be separated (SKILL.md,
"Decision belongs to leadership").

| Outcome (checked by the decision maker) | What the record holds |
|---|---|
| Complete | Permanent status in the position or class, and its effective date |
| Extend | Only if the rule allows it: the rule cited, the new end date, a written reason, who approved it and how the employee was informed as the rule requires |
| Refer to HR | A concern raised before the end date, with facts and dates; an interim step, so a final outcome is still recorded before the end date |
| Separate during probation | Routed to HR leadership and the county counselor before any decision, decided by the appointing authority, then carried out with the involuntary separation checklist in references/offboarding-separation.md |
| Return to former position or class (promotional only) | Only as the rules provide: the rule cited, the former position or class, pay per references/compensation.md, decided by the role the rules name |

Every outcome carries the probation type, start and end dates, the rule source (civil service
rule, merit rule, MOU article or policy section), the reason written before the end date, and
dated signatures (manager, HR and the appointing authority where required). An internal
pre-decision checklist, kept with HR and not filed, reuses the PIP pre-start checks: recent
protected activity (retaliation timing reviewed by HR leadership and the county counselor before
an extension or separation), a medical need, pregnancy or religious practice (pause and start
the accommodation process) and leave. The filed record does not describe protected activity,
accommodation or leave requests, or medical detail; one box records only that HR was told and
when.

### Promotional Probation

A promoted employee serves probation in the new class where the rules provide it. If it is not
completed, whether the employee returns to the former position or class, and at what pay, is set
by the rules (references/compensation.md, "Promotional probation"); the outcome record lists
return to the former position or class, under the rule that applies, as one of its final
outcomes. Sworn staff:
probation and training follow department rules (references/public-safety-hr.md). **Missouri:**
whether the deputy sheriff dismissal hearing applies to a deputy in probationary status is set
out in references/public-safety-hr.md, "Missouri Deputy Sheriff Dismissal Hearing"; ask the
county counselor.

---

## Coaching Before Discipline

Most performance problems are fixed by a clear conversation. Coach first unless the conduct
is serious (violence, theft, harassment, safety).

**Coaching conversation:**
1. State the expectation
2. Describe the gap with specific examples (dates, facts)
3. Ask for the employee's view
4. Agree on what changes and by when
5. Write a short note to file (date, topic, agreement)

Template: `templates/coaching-note.md` records these five steps in order as the note to file
(date, topic, agreement and a follow-up date), with one box showing that something HR must
handle (a medical need, pregnancy or religious practice, a complaint, leave) went to HR the
same day, without describing it. It is filed as Disciplinary (see "Documentation in Workday"
below) and is not itself discipline, so protected activity and medical detail stay out of it.

---

## Performance Improvement Plan (PIP)

Use a PIP when coaching has not worked and the issue is performance, not misconduct.

### PIP Contents

| Section | Content |
|---|---|
| Expectations | The specific standards not being met, tied to the job description |
| Evidence | Examples with dates |
| Goals | Measurable targets |
| Support | Training, tools, check-in schedule |
| Duration | Usually 30, 60 or 90 days; long enough to show change |
| Consequence | What happens if goals are not met, consistent with policy and MOU |
| Signatures | Manager, employee (acknowledging receipt, not agreement), HR |

Template: `templates/performance-improvement-plan.md` puts these sections into a fillable
plan, with a pre-start checklist for the supervisor and HR (a retaliation-timing checkbox for
recent protected activity, "Employee raised a medical need: pause and start the ADA process"
with the pregnancy and religious routes, leave, representation under the MOU, and civil service
rules), a dated check-in log and an end-of-plan record. The pre-start and pre-decision
checklists stay with HR; the filed parts (plan, log, outcome record) do not describe protected
activity, accommodation or leave requests, or medical detail. The template gives structure only:
whether to start, extend, close or end a plan, and any action afterwards, is decided by the
supervisor or appointing authority with HR leadership and the county counselor, and the
end-of-plan record is completed by them, not by the skill.

### Running the PIP

- Weekly or biweekly check-ins, documented
- Adjust support if a barrier appears
- If the employee raises a medical condition or need, pause and start the ADA interactive
  process — see references/employee-relations.md
- If the employee recently complained, took leave or filed a grievance, review timing with HR
  and counsel before starting or ending a PIP (retaliation risk)

---

## Progressive Discipline

A typical sequence (your civil service rules or MOU control):

| Step | Form | Notes |
|---|---|---|
| 1 | Documented verbal warning | Note to file |
| 2 | Written reprimand | Copy to employee and personnel file |
| 3 | Suspension | Unpaid disciplinary suspensions of exempt employees must be one or more full days, imposed in good faith for workplace conduct rule violations, under a written policy for all employees (29 CFR 541.602(b)(5)); a partial-day disciplinary deduction may lose exemption, so review it with HR leadership and counsel. 29 CFR 541.710 covers a public agency's partial-day deductions under a public-accountability pay system (personal, illness or injury absences when accrued leave is not used, and budget-required furloughs), not disciplinary suspensions |
| 4 | Demotion or termination | Pre-termination notice and opportunity to respond for employees with property interest (*Loudermill*); for suspensions and lesser discipline, process depends on circumstances (*Gilbert v. Homar*, 520 U.S. 924 (1997)) and county merit rules — see references/offboarding-separation.md |

### Just Cause Checklist (Common in Labor Arbitration)

Before discipline, answer:
1. Did the employee know the rule and the consequence?
2. Is the rule reasonable and related to the job?
3. Was the matter investigated before discipline?
4. Was the investigation fair?
5. Is there substantial evidence?
6. Has the rule been applied consistently to others?
7. Is the penalty proportionate, considering the employee's record?

If any answer is "no" or "not sure," stop and talk with HR.

**The checklist is a gate in the discipline templates.** Each discipline template copies these
seven questions into a "Just cause gate" table: HR and the county counselor answer each one
with an evidence reference, and the notice is not issued until HR leadership and the county
counselor have signed off. The skill never answers the questions for the county: it does not
decide whether just cause exists, whether charges are proven or what the outcome of a
pre-disciplinary meeting is, and it never recommends, chooses or ranks a penalty. The
appointing authority, with HR leadership and the county counselor, decides under civil
service rules and the MOU (SKILL.md, "Decision belongs to leadership").

### Discipline Notice Templates

Drafts for HR leadership and county counselor review; follow your civil service rules and MOU.

| Template | Use it for |
|---|---|
| `templates/discipline-pre-disciplinary-notice.md` | Notice of the charges, a summary of the evidence, the date and time to respond (set from civil service rules, the merit system or the MOU) and any representation the MOU or county rules provide, before a proposed suspension, demotion or termination (*Loudermill*; see the step 4 row above) |
| `templates/discipline-written-reprimand.md` | A written reprimand the appointing authority has decided to issue (step 2 above) |
| `templates/discipline-suspension-notice.md` | A suspension the appointing authority has decided to impose (step 3 above), with the FLSA-exempt pay check |

Every penalty, step, suspension length, response date and appeal field is a [PLACEHOLDER]
filled in by the decision maker or from the county's rules. The templates state facts and the
rule, not character, and are filed in the Disciplinary category (see "Documentation in
Workday" below).

### Restricted Discipline Log (Just Cause Question 6)

Question 6 asks whether the rule has been applied consistently to others. Answering it needs
the county's own history of comparable cases. The county keeps that history in a restricted
discipline log in Workday (a custom object or case management, if configured) or in the HR
case system, and **HR and the county counselor review it themselves**. The skill explains what
to compare; it never receives, ranks or analyzes the actual records. Do not paste the log, or
any names, into a chat with the skill.

| Field | Notes |
|---|---|
| Case ID | The county's case number; links to the restricted case file. The log view holds no names |
| Rule or policy category | The rule, policy section or MOU article charged, from a fixed list (for example attendance, safety rule, use of county property, conduct toward others) |
| Department | Department or division |
| Job classification group | A broad group (for example road crew, corrections, office support), not a title that points to one person |
| Prior steps at the time | The step the employee was already at under the discipline policy or MOU (none, verbal, written, suspension) |
| Step imposed | Documented verbal warning, written reprimand, suspension, demotion or termination |
| Penalty imposed | As decided by the appointing authority (for a suspension, its length); or "no action" |
| Decision date | |
| Decided by (role) | The appointing authority's role, never a name |
| Pre-disciplinary notice given | Yes, no or not required, and the date |
| Appeal or grievance filed | Yes or no, and the date |
| Appeal or grievance outcome | Upheld, modified, overturned, settled or pending |
| Notes on comparability | Facts that make cases more or less alike (for example the employee's record, a safety risk, a mitigating fact), written by HR, not by the skill |

Access and handling:
- Restrict the log to a role-based security group (HR Director or labor relations and the
  county counselor), like a PII-2 report in references/report-catalog.md: never to managers,
  the board or vendors. The key that ties a case ID to an employee stays in the restricted case
  file, not in the log view (references/privacy-and-redaction.md).
- Any count drawn from the log for a wider audience follows the small-cell rules (SC-1) in
  references/report-catalog.md.
- Record facts (the rule, the step, the penalty imposed, the appeal outcome), not opinions
  about the employee.
- Keep the log under the retention schedule and any litigation hold
  (references/records-management.md). **Missouri only:** the log is a personnel record;
  whether it may be closed under the Sunshine Law (RSMo 610.021(13)) is the custodian's and the
  county counselor's call (references/open-records-requests.md).

What HR and the county counselor compare, for Question 6: cases with the same rule or policy
category, over a period the county sets, across departments; the prior steps at the time; the
step and penalty imposed; and appeal or grievance outcomes (an overturned or modified penalty
tells you how the rule was applied in the end). Note the differences that may justify a
different result, and write the comparison down by case ID in the just cause gate. Whether the
cases are alike enough, and what follows, is their decision.

### Union-Represented Employees

- Investigatory interviews: Weingarten rights — see references/labor-relations.md
- Follow the MOU's notice, timeline and grievance steps exactly
- Many MOUs limit how long old discipline can be used; check before citing prior discipline

---

## Documentation in Workday

| Document | Category |
|---|---|
| Coaching note, written reprimand, pre-disciplinary notice, suspension notice | Disciplinary |
| Probation outcome record (`templates/probation-outcome-record.md`) | General HR |
| PIP | Disciplinary |
| Investigation report | Confidential — Investigation |
| Medical documentation | Confidential — Medical |

Path: Worker Profile > Documents > Add Document. Use the naming convention in
references/records-management.md.

**Missouri:** personnel records and performance ratings may be closed under the Sunshine Law
(RSMo 610.021(13)); names, positions, salaries and lengths of service are open.

---

## Performance KPIs

| KPI | Target | Source |
|---|---|---|
| Review completion by deadline | >95% | Workday review cycle report |
| Employees with current-year goals | >90% | Workday goals report |
| Probation end dates acted on before expiry | 100% | Probation report (`RPT-01`): probations whose end date in effect fell in the period with a final outcome of complete, extend, separate or (promotional) return to the former position or class recorded (final outcome recorded date on the probation outcome record) on or before that end date, divided by all probations whose end date in effect fell in the period. A referral to HR alone does not count; an extension starts a new end date that is measured again |
| PIPs with documented check-ins | 100% | HR case log (each check-in recorded in the check-in log of `templates/performance-improvement-plan.md`) |
| Discipline overturned on appeal or grievance | Track; aim for 0 | Labor relations log or the restricted discipline log (above) |
| Rating distribution by department | Review for outliers each cycle | Workday calibration report |

---

## Sources

Checked 2026-10-23; entries dated 2026-12-17 were read on that date.

- *Cleveland Board of Education v. Loudermill*, 470 U.S. 532 (1985): https://law.cornell.edu/supremecourt/text/470/532
- *Gilbert v. Homar*, 520 U.S. 924 (1997): https://www.govinfo.gov/link/usreports/520/924
- Missouri Attorney General, Missouri Sunshine Law booklet (April 2026 edition): https://ago.mo.gov/wp-content/uploads/2.0-Missouri-Sunshine-Law-CH.pdf
- 29 CFR 541.602 (salary basis), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/541?sectionnum=602&year=mostrecent
- 29 CFR 541.710 (public agency pay systems), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/541?sectionnum=710&year=mostrecent
- Missouri RSMo 610.021 (Closed meetings and closed records authorized when, exceptions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=610.021
