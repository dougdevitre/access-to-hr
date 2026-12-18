# Report Catalog: Field Specs, PII Flags and Small-Cell Rules — Workday County HR Reference

## Overview

This file is the single home for the specification of every Workday report the other
reference files recommend. Topic files keep the process (who acts on the report, and how);
the report itself (business object, fields, prompts, schedule, audience, PII flag and
small-cell rule) is defined here, once, so two files never describe the same report two
different ways.

Each report has a stable id (`RPT-01`, `RPT-02` ...). Each KPI has a stable id (`KPI-01`,
`KPI-02` ...). A later dashboard spec, a board packet or a change request should name the id,
not a paraphrase of the report. Ids are never reused or renumbered: a retired report keeps its
id with the word "Retired".

**Which file is canonical**

| Item | Canonical home |
|---|---|
| KPI ids, names and formulas (numerator, denominator, period) | references/hr-kpi-baseline.md |
| Report ids and report specs (`RPT-xx`), and the source spec behind each KPI (`KPI-xx` source table below) | This file |
| The process that acts on a report (notices, reminders, corrections) | The topic file named in each report's "Process" line |
| PII handling and safe-sharing rules | references/privacy-and-redaction.md |

This is educational information, not legal advice. Every report here is a starting design:
the HRIS administrator builds it in the county's own tenant and HR leadership approves the
audience.

> **Workday names are generic.** Business objects below (Worker, Position, Leave of Absence,
> benefit event, certification, security group assignment) are the generic names the other
> reference files use. The delivered data source and the field names differ by tenant and
> release. Every "Data source" and every field name here is
> `[CHECK LOCALLY: the tenant's data source and field name for this item; confirm with the HRIS administrator]`.
> Calculated fields are described by what they compute, not by a Workday function name.

---

## Rules That Apply to Every Report

These rules follow the Report Request template (references/response-templates.md) and
references/privacy-and-redaction.md.

1. **Least privilege.** Share each report with a role-based security group that needs it, not
   with all users and not with a person-based group (references/system-administration.md).
   A scheduled report goes to that group, never to an open distribution list.
2. **Minimum fields.** Build only the fields listed. Never add SSN, date of birth, home
   address, personal contact details, bank details, diagnosis, leave reason or benefit
   elections unless the spec lists them. Drop columns in the report definition itself, not by
   hiding them in a spreadsheet.
3. **PII flag.** Each spec carries one of these flags:

   | Flag | Meaning | Sharing |
   |---|---|---|
   | **PII-0 Aggregate** | Counts or rates only; no row identifies a person | May go to the board or the public after small-cell suppression |
   | **PII-1 Identifiable, routine** | Rows name a person (employee ID, name, position) but hold no sensitive data | Only the security groups named in the spec's Audience (HR, the payroll, Finance or agency partners named there, and each manager for their own team only). Exception: RPT-08 (**Missouri**) holds only fields that are open records under RSMo 610.021(13), so it may be released after a request as the custodian directs |
   | **PII-2 Identifiable, sensitive** | Rows tie a person to leave, medical-adjacent status, immigration status, discipline, grievance or account security | Only the role-based security groups named in the spec's Audience (HR, and where named, payroll (deduction columns only), IT security or the county counselor); never to managers, the board or vendors |

4. **Small-cell suppression.** Two rules, used by every spec below:
   - **SC-1 (aggregate output).** Any count or rate built on fewer than 5 people shows as
     "fewer than 5" or is combined with a neighbouring group; suppress a second cell too when
     the hidden one could be worked out from a total; and watch combinations (department plus
     job title plus a band can point to one person). This is a common statistical practice,
     not a legal rule; the county sets its threshold with the county counselor
     (references/privacy-and-redaction.md).
   - **SC-2 (row-level output).** Row-level reports are action lists for the named audience
     only. They are never summarized for a wider audience except through SC-1.
5. **Public records note.** Missouri counties: see "Missouri — Public Records Note for Every
   Report" below. Other states: check your state's public records law before report output
   leaves HR.
6. **Tone.** Reports that flag a person (an expiring document, an overdue return, an open
   account) are prompts for HR to act, not findings about the person. Notices that follow
   from them are private, neutral and say what is needed by when.

---

## Report Index

| Id | Report | Business object | PII flag | Schedule | Process lives in |
|---|---|---|---|---|---|
| RPT-01 | Probation end dates due | Worker | PII-1 | Weekly | references/performance.md |
| RPT-02 | Workers with expected end dates | Worker | PII-1 | Weekly; monthly summary | references/seasonal-temp-workforce.md |
| RPT-03 | Leaves past expected return date | Leave of Absence | PII-2 | Weekly | references/leave-absence.md |
| RPT-04 | FMLA notices due | Leave of Absence (or the HR leave log) | PII-2 | Daily (business days) | references/leave-absence.md |
| RPT-05 | I-9 reverification tickler | Worker | PII-2 | Weekly | references/i9-everify.md |
| RPT-06 | Comp time balances at 80% and 95% of cap | Worker with time-off plan balance | PII-1 | Each pay period; monthly summary | references/time-tracking-payroll.md |
| RPT-07 | Terminated users with active access | Worker (terminated) with security group assignment | PII-2 | Daily; monthly audit | references/system-administration.md, references/offboarding-separation.md |
| RPT-08 | Missouri Sunshine Salary List | Worker | PII-1 (open fields only) | On request (no standing schedule) | references/open-records-requests.md |
| RPT-09 | Position control reconciliation | Position | PII-1 | Quarterly and before each budget submission | references/hr-budget-finance.md |
| RPT-10 | Open enrollment non-completers | Benefit event (open enrollment) | PII-1 | Daily during open enrollment | references/benefits.md |
| RPT-11 | Open grievances | Grievance log (outside Workday) | PII-2 | Weekly | references/labor-relations.md |
| RPT-12 | Certification expirations | Worker certification | PII-1 | Monthly | references/learning-development.md, references/public-safety-hr.md |
| RPT-13 | Benefit elections by plan and tier | Benefit elections (plan year) | PII-2 | After open enrollment closes; before each carrier file | references/benefits.md |
| RPT-14 | End-date exceptions (temporary and seasonal) | Worker | PII-1 | Weekly | references/seasonal-temp-workforce.md, references/offboarding-separation.md |
| RPT-15 | Seniority and shift bid list | Worker | PII-1 | Each bid season | references/public-safety-hr.md, references/labor-relations.md |

---

## Report Specs

Each spec uses the Report Request template shape: report, data source / business object,
fields, filters and prompts, PII flag, public records note and next step, plus the id,
schedule, audience and small-cell rule.

### RPT-01 — Probation end dates due

**Report:** custom report. **Purpose:** the manager, with HR (and the appointing authority
where the rules require it), decides and documents the end of probation (complete, extend under
the rule that allows it, separate or, for a promotional probation, return to the former position
or class; a referral to HR is an interim step) before the end date, not after it. The report
is a prompt to act; it never suggests an outcome.

**Data source / business object:** Worker (active employees in a probationary status, initial
or promotional). `[CHECK LOCALLY: where the tenant stores the probation end date: a worker or employment field, a custom field, or a review template]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act; no SSN, birth date or address |
| Position title, supervisory organization, manager | Routes the reminder; the report groups rows by manager |
| Probation type | Initial or promotional |
| Former position or class (promotional only) | For return rights under the rules |
| Probation start date and end date | End date set from the civil service rule or MOU |
| Rule source | The civil service rule, merit rule, MOU article or policy section that sets the probation |
| Days until end date (calculated) | End date minus today |
| Lookahead bucket (calculated) | Inside the nearer window, inside the farther window, or past the end date with no final outcome recorded. The county sets both windows as practice (for example a 30-day and a 60-day lookahead) `[CHECK LOCALLY: the lookahead windows the county uses; the reminder window itself comes from the probation policy or MOU]` |
| Extension recorded (yes or no) and new end date | Extensions follow the rule that allows them |
| Final outcome recorded (yes or no), outcome and final outcome recorded date; referral to HR (yes or no) and date | From `templates/probation-outcome-record.md`: complete, extend, separate or (promotional) return to the former position or class; a referral to HR is interim and does not clear the row. The category only; the reason stays on the record |

**Filters and prompts:** prompt for the look-ahead window in days
`[CHECK LOCALLY: the reminder window in the county's probation policy or MOU]` (a separate
setting from the two lookahead bucket windows above); organization
(optional). Filter to end dates inside the window or already passed with no decision recorded.
Group by manager, then sort by end date. A row stays on the report until a final outcome of
complete, extend, separate or (promotional) return to the former position or class is recorded; an extension's new end date is tracked again.

**Schedule:** weekly. **Audience:** HR generalists (all); each manager receives only their own
team's rows. **PII flag:** PII-1. **Small cells:** SC-2; a board view, if any, is a count by
department under SC-1.

**Reminder:** a scheduled notification of the manager's own rows, or a business process to-do
step assigned to the manager role before the end date; both are described in
references/performance.md, "Tracking the End Date and the Reminder".

**Public records note:** Missouri: see the note below; the decision record itself is a
personnel record the counselor may close. Other states: check your state's law.

**Process:** references/performance.md, "Probationary Periods"; the outcome record is
`templates/probation-outcome-record.md`. **Feeds:** the performance KPI "Probation end dates
acted on before expiry" (references/performance.md): final outcome recorded date (complete,
extend, separate or promotional return) on or before the end date in effect.

### RPT-02 — Workers with expected end dates

**Report:** custom report. **Purpose:** plan extensions, replacements and benefit-eligibility
reviews, and keep temporary and seasonal workers from staying on payroll past their intended
end date.

**Data source / business object:** Worker (active, with an expected end date on the job or
employment record). `[CHECK LOCALLY: the expected end date field; whether contingent workers are in the same data source]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act |
| Worker type and employee type | For example Temporary or Seasonal |
| Position title, supervisory organization, manager | Routes the decision |
| Hire date, expected end date | The end date set at hire |
| Days until expected end date (calculated) | Sorts the list |
| Variable-hour or measurement-period flag | Links to the ACA review in references/seasonal-temp-workforce.md `[CHECK LOCALLY: whether the tenant tracks this on the worker]` |
| Workers with no expected end date (exception list) | Temporary workers missing the date |

**Filters and prompts:** prompt for the look-ahead window (the county sets it; three windows,
for example short, medium and long, are common); worker type; organization.

**Schedule:** weekly to HR; monthly summary by department. **Audience:** HR and payroll
partners; each department head receives their own organization only. **PII flag:** PII-1.
**Small cells:** SC-2 for the row list; SC-1 for the monthly summary.

**Public records note:** Missouri: see the note below. Other states: check your state's law.

**Process:** references/seasonal-temp-workforce.md, "Setting End Dates". **Feeds:** the
seasonal KPI "Workers with end dates tracked in Workday".

### RPT-03 — Leaves past expected return date

**Report:** custom report. **Purpose:** find leaves whose expected return date has passed with
no return, extension or update, so HR can reach out privately and keep the leave record,
pay and benefits right.

**Data source / business object:** Leave of Absence (in progress). `[CHECK LOCALLY: the leave data source and the fields for expected and actual return dates]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act |
| Supervisory organization | Routes the follow-up; the manager is not sent this report |
| Leave type category | Broad category only (for example "protected leave", "workers' compensation", "unpaid personal") `[CHECK LOCALLY: leave type names]`; never the leave reason or diagnosis |
| Leave start date, expected return date | From the leave record |
| Days past expected return (calculated) | Today minus expected return date |
| Last HR contact date | From the HR leave log if not in Workday |

**Filters and prompts:** as-of date (default today); filter to leaves in progress whose
expected return date is before the as-of date and that have no return or extension event.

**Schedule:** weekly. **Audience:** HR leave/ADA staff security group only. **PII flag:**
PII-2: the existence of a leave is confidential; managers get only what they need to schedule
work (an expected return date) from HR, not this report. **Small cells:** SC-2; any count shown
outside the leave team follows SC-1 and never shows leave type by small department.

**Public records note:** Missouri: see the note below; leave and medical detail may be closed.
Other states: check your state's law.

**Process:** references/leave-absence.md (Return step and Leave KPIs). **Feeds:** the leave KPI
"Open leaves past expected return date with no update" (references/leave-absence.md).

### RPT-04 — FMLA notices due

**Report:** custom report, or a view of the HR leave log if notice dates are not kept in
Workday. **Purpose:** send each FMLA notice on time. The federal clock:
Eligibility notice within 5 business days of the request, or of learning the leave may be for an FMLA reason, absent extenuating circumstances (29 CFR 825.300(b)).
Designation notice within 5 business days of having enough information to decide (29 CFR 825.300(d)), absent extenuating circumstances.

**Data source / business object:** Leave of Absence (requested or in progress, FMLA-eligible
types) joined to the notice dates. `[CHECK LOCALLY: whether the tenant records notice-sent dates in Workday or only in the HR leave log]`

| Field | Notes |
|---|---|
| Leave case number or employee ID | To act; no diagnosis, no certification content |
| Date HR received the request or learned of a possible FMLA reason | Starts the eligibility-notice clock |
| Eligibility notice sent date | Blank until sent |
| Date HR had enough information to decide designation | Starts the designation-notice clock |
| Designation notice sent date | Blank until sent |
| Business days remaining for each open notice (calculated) | Uses the county's holiday calendar |
| Notice status | Due, overdue, sent on time, sent late, extenuating circumstances recorded |
| Certification requested date, due date and returned date | Only if the county required certification; dates only, never the form's content |
| Cure letter sent date and cure due date | Only if the certification came back incomplete or insufficient |
| DOL form and version sent | Form number and the expiration date printed on the copy sent (for example "WH-381, expires [DATE]"), so an expired form is caught; see "DOL FMLA Forms" in references/leave-absence.md |
| HR to-do status | Open or completed, from the 5-day tickler in references/leave-absence.md, "Workday: the Notice Tickler" `[CHECK LOCALLY: whether the to-do status can be reported or only viewed in the inbox]` |

**Filters and prompts:** as-of date; filter to any notice not yet sent, any certification or
cure date not yet met, and any row whose "DOL form and version sent" shows an expiration date
before the sent date. A second, aggregate view (sent on time ÷ notices due, by month) feeds
KPI-20.

This report is the county's FMLA notice log. Keep one log, here; the letters in the notice
packet (references/leave-absence.md, "FMLA Notice Packet") each tell HR to record their dates
in it.

**Schedule:** daily on business days. **Audience:** HR leave/ADA staff security group only.
**PII flag:** PII-2. **Small cells:** SC-2 for the action list; KPI-20 is reported only as a
county-wide rate, with SC-1 if broken out by department.

**Public records note:** Missouri: see the note below. Other states: check your state's law.

**Process:** references/leave-absence.md ("FMLA Notice Packet", "DOL FMLA Forms" and
"Workday: the Notice Tickler"), the intake steps in references/leave-triage.md and the job aid
templates/job-aids/hr-fmla-intake.md.
**Feeds:** KPI-20; the leave KPIs "Eligibility notice sent within 5 business days" and
"Designation notice sent within 5 business days of sufficient information".

### RPT-05 — I-9 reverification tickler

**Report:** custom report (Reports > Create Custom Report) on Workers. **Purpose:** HR gives
private notice in time to reverify every expiring work authorization, and never tracks
documents that must not be reverified. The rule: "Reverification on the Form I-9 must occur not later than the date work authorization expires" (8 CFR 274a.2(b)(1)(vii)).
USCIS: "We suggest that you give employees at least 90 days advance warning that they must present a List A" or List C document, so the first alert band starts there.

**Data source / business object:** Worker (active), with the one tracked date: the earlier of
the expiration date the employee wrote in Section 1 (if any) or the expiration date of the List A or List C document recorded in Section 2.
`[CHECK LOCALLY: which restricted Workday field, or which I-9 vendor feed, holds the date, and who can see it]`

| Field | Notes |
|---|---|
| Employee ID, preferred name, supervisory organization | To act; no SSN, birth date, address, citizenship status or document details |
| Work-authorization expiration date | The one tracked date |
| Days until expiration (calculated) | Expiration date minus today |
| Alert band (calculated) | First band at the USCIS suggestion above, then nearer bands the county sets, then expired |
| Supplement B completed date | Clears the row once reverified |
| Notice sent date | From the HR log |

**Filters and prompts:** active workers whose expiration date is inside the first alert band
or has passed, with no Supplement B date after it. Never include U.S. citizens, noncitizen
nationals, Permanent Resident Card (Form I-551) dates or any List B document
(references/i9-everify.md).

**Schedule:** weekly; rerun after every rehire and every Supplement B entry. **Audience:** the HR
security group that handles I-9s only; not managers. **PII flag:** PII-2 (immigration status).
**Small cells:** SC-2; never summarized below a county-wide count.

**Public records note:** Missouri: see the note below; never release without the county
counselor. Other states: check your state's law.

**Process:** references/i9-everify.md, "Workday: reverification tickler" (what to track,
where it lives, the alert, the notice and housekeeping).

### RPT-06 — Comp time balances at 80% and 95% of cap

**Report:** custom report. **Purpose:** give supervisors time to schedule comp time off (or plan
cash overtime) before a balance reaches its cap. The caps come from the FLSA comp time rules in
references/time-tracking-payroll.md: Up to 480 hours for public safety, emergency response and
seasonal employees, and Up to 240 hours for all other employees.

**Data source / business object:** Worker with the comp time plan balance (time-off or absence
plan). `[CHECK LOCALLY: the comp time plan name, its balance field, and the eligibility group that sets each worker's cap]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act |
| Supervisory organization, manager | Routes the scheduling conversation |
| Comp time eligibility group | Sets the cap (higher or standard cap above) |
| MOU or agreement that authorizes comp time | references/time-tracking-payroll.md maps each group to its MOU |
| Comp time balance (hours) as of the period end | From the plan balance |
| Cap for the worker's group (hours) | From the eligibility group |
| Percent of cap (calculated) | Balance ÷ cap |
| Alert band (calculated) | **Planning** at 80% of cap or more; **Action** at 95% of cap or more |

**Filters and prompts:** as-of date (the last completed pay period); organization (optional).
Filter to balances at 80% of cap or more.

**Schedule:** each pay period; monthly summary by department. **Audience:** payroll and HR
partners; each manager receives only their own team's rows. **PII flag:** PII-1. **Small
cells:** SC-2 for rows; the monthly summary (count of workers in each band by department)
follows SC-1.

**Public records note:** Missouri: see the note below. Other states: check your state's law.

**Process:** references/time-tracking-payroll.md, "Compensatory Time" (Workday
configuration and what happens at cap). The 80% and 95% bands are this catalog's practice
choice, not legal thresholds.

### RPT-07 — Terminated users with active access

**Report:** delivered security audit report or a custom report. **Purpose:** confirm that no
separated worker keeps Workday access or security group membership. Target: zero rows.

**Data source / business object:** Worker (terminated) joined to user account status and
security group assignments. `[CHECK LOCALLY: the delivered security audit report the tenant uses, and the account-status and sign-in fields]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act |
| Termination date, last day of work | From the termination event |
| Account status | Active, disabled, locked |
| Security groups still assigned | Role-based and user-based |
| Last sign-in date after termination | A sign-in after the last day goes to IT security the same day |
| Proxy or delegation still in place | Remove with the account |

**Filters and prompts:** terminated workers (any termination date) whose account is not
disabled or who still hold any security group or delegation.

**Schedule:** daily (the offboarding check); also as step 1 of the monthly security audit.
**Audience:** HRIS/security administrators and IT security only. **PII flag:** PII-2 (account
security). **Small cells:** SC-2; the KPI is a single county-wide count.

**Public records note:** Missouri: see the note below; security configuration detail may be
closable, and the counselor decides. Other states: check your state's law.

**Process:** references/system-administration.md, "Monthly Security Audit", and the access
row in references/offboarding-separation.md. **Feeds:** KPI-21.

### RPT-08 — Missouri Sunshine Salary List

Missouri counties only. Other states: build a list from your state's open-records law with the
county attorney; do not reuse this field list.

**Report:** advanced custom report (Reports > Create Custom Report; standard HCM, your tenant
may differ). **Purpose (Missouri):** a standing report with only the four open fields, so staff
never export extra data by accident. Under the Missouri Sunshine Law, names, positions, salaries and lengths of service are open records;
most other individually identifiable personnel records may be closed (Missouri, RSMo 610.021(13)).
The county counselor approves the field list once.

**Data source / business object (Missouri):** Worker: all active workers as of an effective
date (for example the delivered "All Active and Terminated Workers" source filtered to active).
Former employees only if the counselor says they are in scope.
`[CHECK LOCALLY: the data source name in the tenant]`

| Column (Missouri) | Typical source | Notes |
|---|---|---|
| Name | Worker's legal name (or the name used in county records) | [CHECK LOCALLY: legal or preferred name; follow the counselor's direction] |
| Position | Business title or position title | Not the position ID or job profile code |
| Salary | Annual base pay (for hourly staff, the hourly rate and scheduled hours, or an annualized figure, as the counselor directs) | [CHECK LOCALLY: whether "salary" for a given request means the base rate, or actual pay including overtime; the counselor decides] |
| Length of service | A calculated field: years and months from the continuous service date (or hire date) to the as-of date | Releasing the underlying hire date is a separate counselor decision |

**Never add (Missouri):** employee ID, SSN, birth date or age, home address, personal contact
details, sex, race or ethnicity, leave or medical data, benefit elections, dependents,
performance ratings, discipline, or bank details.

**Filters and prompts (Missouri):** as-of date (required); organization or department
(optional). Officers and employees, including elected and appointed officials, as the counselor
directs; exclude contingent workers unless the counselor says they are covered. Output a
spreadsheet sorted by department, then position.

**Schedule (Missouri):** on request only; not scheduled to a distribution list. **Audience:**
the custodian of records security group, and the HRIS administrators who maintain it. **PII
flag:** PII-1, open fields only: the four columns are open records in Missouri, so broad
release after a request is expected; the protection is in keeping every other field out.
**Small cells:** not applied to the four open fields (they are released by name); apply SC-1 to
any aggregate built from this list.

**Public records note (Missouri):** this report exists to answer Missouri Sunshine Law
requests. Any request for more than the four fields is a separate request: run the full
workflow in references/open-records-requests.md.

**Process:** references/open-records-requests.md, "Missouri — Sunshine Law Request
Playbook"; summary in states/missouri.md.

### RPT-09 — Position control reconciliation

**Report:** custom report, exported to compare with Finance's authorized position list.
**Purpose:** Workday positions and Finance's budgeted positions match by position ID, FTE and
funding before every budget submission.

**Data source / business object:** Position (filled and vacant). `[CHECK LOCALLY: the position data source, and the fields for fund or cost center, budgeted FTE and position end date]`

| Field | Notes |
|---|---|
| Position ID | The match key with Finance |
| Supervisory organization or department | |
| Job profile | |
| Filled or vacant; worker's employee ID if filled | Employee ID only; no name needed to reconcile |
| FTE (scheduled) | Compare with Finance's budgeted FTE |
| Fund, cost center or grant | Split funding on separate lines |
| Position or funding end date | Grant-funded positions |
| Hiring freeze or frozen flag | If the tenant uses one |

**Filters and prompts:** as-of date; organization (optional). Include closed positions changed
since the last reconciliation.

**Schedule:** quarterly and before each budget submission. **Audience:** HRIS, the HR budget
lead and the Finance position control lead. **PII flag:** PII-1 (a filled position identifies its
incumbent even without the employee ID column; run without that column for Finance). **Small
cells:** SC-2 for the row list; SC-1 for any vacancy summary by department sent beyond HR and
Finance.

**Public records note:** Missouri: see the note below; position and budget data are usually
open. Other states: check your state's law.

**Process:** references/hr-budget-finance.md, "Position Control Reconciliation". **Feeds:**
KPI-03 (vacancy rate) and the budget KPI "Position control mismatches".

### RPT-10 — Open enrollment non-completers

**Report:** custom report (or the delivered open enrollment status report if the tenant has
one). **Purpose:** remind eligible workers who have not completed their open enrollment event
before it closes, so fewer people land in a default.

**Data source / business object:** Benefit event (open enrollment) for the plan year.
`[CHECK LOCALLY: the benefit event data source and the event status values]`

| Field | Notes |
|---|---|
| Employee ID, preferred name, work email | For the reminder |
| Supervisory organization | For department counts |
| Benefit group or eligibility group | |
| Event status | Not started, in progress, submitted |
| Event due date | The open enrollment close date |

Never include elections, coverage levels, dependents or costs.

**Filters and prompts:** plan year; event status not submitted; organization (optional).

**Schedule:** daily while open enrollment is open. **Audience:** the benefits team (row list);
department heads receive only a count of non-completers for their organization, so they can
encourage completion without seeing who. **PII flag:** PII-1 (status only; elections are not in
the report). **Small cells:** SC-1 for the department counts.

**Public records note:** Missouri: see the note below; benefit elections may be closed as
personnel records. Other states: check your state's law.

**Process:** references/benefits.md, "Open Enrollment". **Feeds:** KPI-18.

### RPT-11 — Open grievances

**Report:** a filtered view of the grievance log. Workday has no native grievance module, so
this report is built in the county's grievance log or case system, not in Workday
(references/labor-relations.md). **Purpose:** no county response is late at any step.

**Data source / business object:** the grievance log. `[CHECK LOCALLY: the system that holds the grievance log]`

| Field | Notes |
|---|---|
| Grievance number | The log's own number |
| Date filed | |
| Bargaining unit | |
| Contract article | |
| Current step and step due date | The MOU sets each step's timeline `[CHECK LOCALLY: each MOU's grievance timelines]` |
| Days until the county's response is due (calculated) | |
| County response date | Blank until sent |
| Assigned HR or labor relations owner | |

Leave the grievant's name out of the distributed view; it stays in the log.

**Filters and prompts:** status open; bargaining unit (optional).

**Schedule:** weekly. **Audience:** HR Director, labor relations staff and the county
counselor. **PII flag:** PII-2. **Small cells:** SC-1 for counts by unit and topic in any board
or bargaining-team summary; a small unit's topic count can point to one person.

**Public records note:** Missouri: see the note below; grievance files may be closable, and the
counselor decides. Other states: check your state's law.

**Process:** references/labor-relations.md, "Grievance Tracking System". **Feeds:** KPI-22 and
the labor relations KPIs.

### RPT-12 — Certification expirations

**Report:** custom report on Workers. **Purpose:** no worker keeps working in a job that requires
a license or certification after it lapses, and renewals are scheduled in time.

**Data source / business object:** Worker certifications (Worker Profile > Skills & Experience >
Certifications, as in references/public-safety-hr.md), joined to the job profile's required
certifications. `[CHECK LOCALLY: the certification data source and whether required certifications are set on job profiles]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act |
| Job profile, supervisory organization, manager | |
| Certification name, issuing body | |
| Certification number | Only for public safety licenses HR must confirm; otherwise leave it out |
| Issue date, expiration date | |
| Days until expiration (calculated) | |
| Required for current job (yes or no) | From the job profile |
| Continuing education hours completed and required in the cycle | Sworn officers and other roles with hour requirements `[CHECK LOCALLY: where hours are recorded]` |

**Filters and prompts:** look-ahead window prompt (the county sets it); organization; job
profile group (for example sworn law enforcement, fire, EMS, CDL). Include expired
certifications still assigned to a job that requires them.

**Schedule:** monthly to HR and each department head (own organization only); the sworn law
enforcement view also goes monthly to the agency's chief executive (sheriff or chief).
**Audience:** HR, the department head for their organization, the agency chief executive for
sworn staff. **PII flag:** PII-1. **Small cells:** SC-2 for rows; SC-1 for board summaries.

**Public records note:** Missouri: see the note below. Other states: check your state's law.

**Process:** references/learning-development.md, "Certification and License Tracking", and
references/public-safety-hr.md, "Tracking in Workday" (Missouri peace officer licensing).
**Feeds:** the learning KPI "Certifications expired while still assigned to the job" and the
public safety certification KPIs.

### RPT-13 — Benefit elections by plan and tier

**Report:** custom report on benefit elections for the plan year, with a summary view of counts
by plan and tier. **Purpose:** the post-close election audit and the carrier file reconciliation
after open enrollment: Workday, the carrier file and payroll deductions show the same enrollees
in each plan and tier before the first file goes out.

**Data source / business object:** Benefit elections for the plan year (worker and dependent
coverage). `[CHECK LOCALLY: the benefit election data source and the fields for coverage tier, dependent verification and EOI status]`

| Field | Notes |
|---|---|
| Employee ID | The match key with the carrier file and payroll; no name, SSN or date of birth in the report |
| Benefit plan, coverage tier | |
| Coverage begin and end date | Terminations and dependents losing eligibility |
| Election status | Elected, waived, defaulted |
| Employee deduction per pay period, employer cost | Compare with the approved rate sheet and payroll |
| Number of covered dependents; dependent verification status | Counts and status only; no dependent names or dates of birth |
| EOI pending (yes or no) | Coverage waiting on evidence of insurability |
| Benefit group or eligibility group, bargaining unit | |

**Filters and prompts:** plan year; benefit plan (optional); election status (optional); as-of
date.

**Schedule:** after open enrollment closes and before the first carrier file; then before each
carrier file or on the county's reconciliation schedule. **Audience:** the benefits team and
HRIS (row list); payroll receives only the employee ID, plan, tier and deduction columns to
reconcile deductions. The row list never goes to managers, the board or vendors; the counts view
may be shared under SC-1. Carriers get data only through the carrier integration. **PII flag:** PII-2 (rows tie a person to health plan enrollment and
dependents). The counts-by-plan-and-tier view is PII-0. **Small cells:** SC-2 for rows; SC-1 for
any count shared beyond the benefits team.

**Public records note:** Missouri: see the note below; benefit elections may be closed as
personnel records. Other states: check your state's law.

**Process:** references/benefits.md, "OE Launch and Close Runbook" (post-close election audit)
and "Carrier File Reconciliation (Before the First File)".

### RPT-14 — End-date exceptions (temporary and seasonal)

**Report:** custom report. **Purpose:** the weekly end-date review for temporary, seasonal and
election workers: catch workers whose end date is coming up, workers still active after their
expected end date, and end dates moved without a recorded approval. `RPT-02` remains the full
list of workers with expected end dates; this report is the exception view HR works each week.
Whether the tenant terminates workers automatically at the expected end date is a configuration
question, not a default `[CHECK LOCALLY: whether the tenant auto-terminates at the expected end date — HRIS administrator]`.

**Data source / business object:** Worker (active, with an expected end date on the job or
employment record), with the change-job history for that date. `[CHECK LOCALLY: the expected end date field and where the tenant records the approval of a change to it]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act; no SSN, birth date or address |
| Worker type and employee type | Temporary, seasonal, election worker, intern |
| Position title, supervisory organization, manager | Routes the confirmation to the supervisor |
| Cost center or fund | Finance approval for an extension that changes the budget |
| Hire date, original expected end date, current expected end date | Shows any change |
| Exception bucket (calculated) | Ending inside the look-ahead window; end date passed and still active; end date extended with no approval recorded. The county sets the window `[CHECK LOCALLY: the look-ahead window the county uses for this review]` |
| Days until (or since) the expected end date (calculated) | Sorts the list |
| Extension approval recorded (yes or no), approver role and date | From the change-job event that moved the date |
| Variable-hour or measurement-period flag | For the ACA check before termination (references/seasonal-temp-workforce.md) `[CHECK LOCALLY: whether the tenant tracks this on the worker]` |

**Filters and prompts:** look-ahead window; worker type; organization (optional). Group by
manager, then sort by expected end date. A row leaves the report when the worker is terminated,
or when an approved extension moves the end date outside the window.

**Schedule:** weekly. **Audience:** HR and payroll partners (all rows); each department head or
manager receives only their own organization's rows to confirm. **PII flag:** PII-1. **Small
cells:** SC-2; any count by department shared beyond HR follows SC-1.

**Public records note:** Missouri: see the note below. Other states: check your state's law.

**Process:** references/seasonal-temp-workforce.md, "End-Date Termination Report and
Procedure"; the termination checklist is "End of Temporary or Seasonal Appointment" in
references/offboarding-separation.md. **Feeds:** none (the source for the seasonal KPI
"Workers with end dates tracked in Workday" is `RPT-02`).

---

### RPT-15 — Seniority and shift bid list

**Report:** custom report. **Purpose:** the seniority order for a shift bid season: who may bid,
in what order, and the fields the MOU uses to break ties. HR posts it for review before bidding
opens and reruns it after corrections. The seniority definition and the tie-break order are the
MOU's `[CHECK LOCALLY: which seniority date the MOU uses (county service, classification or rank, unit) and its tie-break order]`.

**Data source / business object:** Worker (active, in the bargaining unit or job profile group
that bids). `[CHECK LOCALLY: the tenant fields that hold each seniority date and the tie-break field]`

| Field | Notes |
|---|---|
| Employee ID, preferred name | To act; no SSN, birth date or address |
| Job profile or rank, bargaining unit | Who bids for which slots |
| Supervisory organization or unit | Where the slots are |
| Seniority date or dates the MOU uses | Sort key; show each date the MOU names |
| Tie-break field the MOU uses | For example a hire-list rank; only if the MOU names one |
| Seniority order (calculated) | Rank within the bid group |
| Current work schedule | The schedule before the bid date |

Do not add leave status, accommodation, medical, discipline or grievance fields. An employee on
leave or with an accommodation is handled by HR outside this list (references/public-safety-hr.md,
"Shift Bid Season Runbook").

**Filters and prompts:** as-of date (the MOU's cutoff for the list); bargaining unit or job
profile group; organization (optional). Sort by seniority order.

**Schedule:** each bid season, and again after each correction. **Audience:** HR, labor
relations and the department's scheduling lead (a role-based security group). The posted copy
holds only name, rank or job profile, seniority date and order, as the MOU requires
`[CHECK LOCALLY: what the MOU says the posted seniority list shows]`. **PII flag:** PII-1.
**Small cells:** SC-2.

**Public records note:** Missouri: see the note below. Other states: check your state's law.

**Process:** references/public-safety-hr.md, "Shift Bid Season Runbook"; MOU administration in
references/labor-relations.md. **Feeds:** none.

---

## KPI Source Specs

KPI ids, names and formulas are canonical in references/hr-kpi-baseline.md; this table says
where each KPI's numbers come from. Every source below is
`[CHECK LOCALLY: the tenant's report and field names]`. Aggregate KPIs are PII-0 and follow
SC-1 whenever they are broken out by department, job family or unit; the input reports they
are built from keep their own flags.

| KPI id | KPI | Business object and source | Key fields | Prompts | Schedule | Audience |
|---|---|---|---|---|---|---|
| KPI-01 | Headcount | Worker (active) | Worker type, organization, job family | As-of date (period end) | Monthly | HR Director, department heads (own organization), board (aggregate, SC-1) |
| KPI-02 | FTE | Worker (active) | Scheduled FTE, organization | As-of date | Monthly | HR Director, Finance, board |
| KPI-03 | Vacancy rate | Position, reconciled through RPT-09 | Filled or vacant, funded flag | As-of date | Monthly; quarterly to the board | HR Director, department heads, board |
| KPI-04 | Turnover rate (annual) | Worker termination events + KPI-01 | Termination date, organization | 12-month period | Monthly (rolling) | HR Director, department heads (own organization, SC-1), board (aggregate, SC-1) |
| KPI-05 | Voluntary turnover rate | Worker termination events | Termination reason category (voluntary or involuntary) only | 12-month period | Monthly | HR Director, department heads (own organization, SC-1), board (aggregate, SC-1) |
| KPI-06 | First-year turnover | Worker hire and termination events | Hire date, termination date | Hire cohort period | Quarterly | HR Director, recruiting |
| KPI-07 | Retirement eligibility | Worker + retirement eligibility data (references/workforce-planning.md) | Eligibility date (calculated) | As-of date | Annually | HR Director, workforce planning (aggregate only; never used in a decision about a person) |
| KPI-08 | Average tenure | Worker (active) | Continuous service date | As-of date | Annually | HR Director |
| KPI-09 | Time to fill | Job requisition | Approval date, offer accepted date | Period | Monthly | HR Director, department heads |
| KPI-10 | Time to hire | Job application | Application date, offer accepted date | Period | Monthly | Recruiting |
| KPI-11 | Offer acceptance rate | Offer | Offer status | Period | Quarterly | Recruiting |
| KPI-12 | Applicants per posting | Job posting and job application | Posting, application count | Period | Monthly | Recruiting |
| KPI-13 | Hiring manager satisfaction | Survey tool (outside Workday) | Survey score | Period | Quarterly | Recruiting |
| KPI-14 | Average compa-ratio | Worker compensation | Base pay, range midpoint | As-of date | Annually and before each pay plan change | HR Director, compensation |
| KPI-15 | Range penetration | Worker compensation | Base pay, range minimum and maximum | As-of date | Annually | Compensation |
| KPI-16 | Overtime as % of payroll | Payroll results | Overtime earnings, total earnings | Pay periods in the period | Monthly | HR Director, Finance, department heads, board (aggregate, SC-1) |
| KPI-17 | Benefits cost per employee | Finance + Worker headcount | Employer benefit cost, headcount | Fiscal period | Annually | HR Director, Finance, board |
| KPI-18 | Open enrollment completion | Benefit event (RPT-10) | Event status | Plan year | Daily during open enrollment; once after close | Benefits, HR Director |
| KPI-19 | I-9 timeliness | I-9 system or Workday I-9 module | Hire date, Section 2 completion date | Period | Monthly | HR (county-wide rate only) |
| KPI-20 | FMLA notice timeliness | Leave of Absence or HR leave log (RPT-04) | Notice clock start and sent dates | Month | Monthly | HR leave staff, HR Director (county-wide rate only) |
| KPI-21 | Terminated users with active access | RPT-07 | Row count | As-of date | Daily; monthly audit | HRIS, IT security, HR Director, HR team (count only) |
| KPI-22 | Grievances filed | Grievance log (RPT-11) | Date filed, unit, topic | Period | Quarterly | HR Director, labor relations (SC-1 by unit and topic) |
| KPI-23 | WC lost-time rate (per 100 FTE) | Workers' compensation carrier report + hours worked from payroll | Lost-time claim count, hours worked | 12-month period | Quarterly | HR Director, risk management |
| KPI-24 | Self-service rate | Business process events | Initiator role | Period | Quarterly | HRIS |
| KPI-25 | Business processes past due | Business process events in progress | Initiated date, step, the county's service-level target | As-of date | Weekly | HR team |
| KPI-26 | Review completion | Performance review events | Status, eligible workers | Review cycle | Weekly during the cycle | HR, department heads |
| KPI-27 | HR staff ratio | Worker (active) | HR organization FTE, county FTE | As-of date | Annually | HR Director |

---

## Missouri — Public Records Note for Every Report

Missouri counties only. Report output is a record: A public record includes records "written or electronically stored", which covers Workday data and report output (RSMo 610.010(6)).
So a saved report, an emailed spreadsheet or a dashboard image may be requested.

- Missouri: names, positions, salaries and lengths of service are open records; most other personnel records may be closed (RSMo 610.021(13)). A report that holds only those
  fields is RPT-08.
- Missouri: every other spec above includes fields the custodian may close (leave, immigration,
  account security, grievance and benefit detail). The custodian and the county counselor
  decide closures; this catalog does not.
- Missouri: prefer PII-0 aggregates in anything sent to the board, because board material is
  routinely requested. The full request workflow is in references/open-records-requests.md.

Counties in other states: check your state's public records law and ask the county attorney.

---

## Adding or Changing a Report

1. Give it the next unused `RPT-xx` id; never reuse an id.
2. Write the spec here in the shape above, with a PII flag and a small-cell rule.
3. In the topic file, keep only the process steps and a pointer: "Report spec: RPT-xx in
   references/report-catalog.md".
4. Any legal figure in the spec (a deadline, a cap) must come from facts/ledger.json; KPI
   targets and look-ahead windows are local choices.
5. Note the change in CHANGELOG.md.

---

## Sources

The figures and citations in this file restate ledger facts recorded for the topic files named
in each spec (facts/ledger.json; source and verified date for each are in
references/fact-index.md). No new legal source was added for this file.

Checked 2026-12-18.
