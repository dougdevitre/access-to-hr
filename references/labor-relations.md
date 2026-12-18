# Labor Relations & Collective Bargaining — Workday County HR Reference

## Overview

Labor relations is the most legally sensitive area of county government HR. Union contracts
(MOUs/CBAs) govern wages, hours, and working conditions for represented employees. Workday
must be configured to reflect the current MOU — not HR's preference, not past practice, not
a prior MOU. Labor relations missteps trigger grievances, unfair labor practice (ULP) charges,
and arbitration.

> ⚠️ LEGAL NOTE: Collective bargaining is governed by the Missouri Constitution (art. I, § 29),
  Missouri public sector labor law (RSMo § 105.500–105.530), Missouri case law, and the specific
  MOU language. The federal National Labor Relations Act does not cover a county: its definition
  of "employer" excludes any State or political subdivision (29 U.S.C. 152(2)).
  All bargaining strategy and ULP responses must involve the county counselor or labor counsel.
  This guide covers the operational/Workday dimensions — not bargaining strategy.

---

## Missouri Public Sector Labor Law

### Governing Law
**RSMo § 105.500–105.530** — Missouri Public Sector Labor Law, the range the Missouri State Board of Mediation says it administers. The 2018 rewrite, H.B. 1413, was declared void in its entirety in *MNEA v. DOLIR*, 623 S.W.3d 585 (Mo. banc 2021); see also Mo. Const. art. I, § 29

**Missouri Constitution, art. I, § 29** — "employees shall have the right to organize and to
bargain collectively through representatives of their own choosing."

How the Missouri Revisor of Statutes prints these sections (read 2026-12-17): section 105.510
is in its 1969 text, which H.B. 1413 did not amend. Sections 105.520 (repealed by H.B. 1413),
105.525 and 105.530 carry a Revisor's note that the 2018 change was declared unconstitutional
on June 1, 2021, and their 1967 text is listed as the earlier version. The Revisor also marks
the 1967 text of 105.520 "(all or part is unconstitutional)" without saying why on that page.
The sections H.B. 1413 added (105.503, 105.505 and 105.533 to 105.598) are still printed, each
annotated that H.B. 1413 was held invalid. Section 105.500 (definitions) was amended again in
2023 (H.B. 402 merged with S.B. 24, effective Aug. 28, 2023). That text keeps the 2018 opening,
so its definitions apply "For purposes of sections 105.500 to 105.598", and keeps the 2018
definition of a "public safety labor organization" with some job titles removed. The Revisor
does not mark the 2023 text unconstitutional, and it prints the 2021 decision as an annotation.
What, if anything, the 2023 amendment means for the voided 2018 sections is not settled in the
sources read here. Confirm with the county counselor which version of each section applies
before relying on any of them.

### Key Provisions (as read in the statute text)

| Provision | Summary |
|---|---|
| Right to organize | Public employees may form and join labor organizations and present proposals on salaries and other conditions of employment; no discharge or discrimination for doing so (RSMo 105.510). **The statute excepts police, deputy sheriffs, Missouri state highway patrolmen, Missouri National Guard and all teachers** (RSMo 105.510). The Revisor's annotation notes that county corrections officers are not "police officers" or "deputy sheriffs" for this exception (Jackson County v. Mo. State Bd. of Mediation, 690 S.W.2d 400 (Mo. banc 1985)). The constitutional right in art. I, § 29 applies to public employees (Independence-NEA v. Independence Sch. Dist., 223 S.W.3d 131 (Mo. banc 2007)), and the 2012 case recognizing an affirmative duty to bargain involved a police bargaining unit (Coalition of Police v. Chesterfield, 386 S.W.3d 755 (Mo. banc 2012)). Confirm with the county counselor how it applies to each excepted group |
| Duty to bargain (meet and confer) | County must bargain in good faith over wages, hours, and conditions of employment. The public body must "meet, confer and discuss" proposals with the exclusive bargaining representative; results are put in writing and presented to the governing body for adoption, modification or rejection (RSMo 105.520, 1967 text). The Revisor's annotations to Mo. Const. art. I, § 29 report that the section applies to public employees (Independence-NEA v. Independence Sch. Dist., 223 S.W.3d 131 (Mo. banc 2007)), puts an affirmative duty on employers to bargain collectively (Coalition of Police v. Chesterfield, 386 S.W.3d 755 (Mo. banc 2012)), and that this duty includes meeting, conferring and negotiating in good faith (AFT v. Ledbetter, 387 S.W.3d 360 (Mo. banc 2012)). Ask the county counselor how these holdings apply to a particular unit |
| No strike | Public employees prohibited from striking: the statute grants covered employees no right to strike (RSMo 105.530), and the Revisor's annotation to 105.530 cites a case holding a teachers' strike illegal under the common law (School Dist. of Kansas City v. Clymer, 554 S.W.2d 483 (Mo. App. 1977)); confirm with counsel |
| Impasse resolution | No statutory impasse procedure or binding interest arbitration in MO public sector (sections 105.500–105.530); the governing body retains final authority to adopt, modify or reject (RSMo 105.520, 1967 text). Mediation (e.g., FMCS) only if the parties agree. Follow any MOU impasse clause and consult counsel |
| Unit and representation disputes | The State Board of Mediation resolves issues of appropriate bargaining units and majority representative status, with appeal to circuit court (RSMo 105.525) |
| Recognition | Union certified as exclusive representative by State Board of Mediation secret-ballot election (petition requires 30% showing of interest); employer may also voluntarily recognize a majority-designated union |
| ULP process | No ULP charge process at the State Board of Mediation for public employers; failure-to-bargain or interference disputes are litigated in circuit court (Mo. Const. art. I, § 29). The Board handles unit determinations and representation elections. Ask the county counselor how a particular retaliation or interference claim is brought |

### Topics Commonly Covered in MOUs

RSMo 105.510 and 105.520 speak of "salaries and other conditions of employment." Which topics
the county must discuss is a question for the county counselor; MOUs commonly cover:

- Wages and salary schedules
- Hours of work (schedules, shifts, overtime rules)
- Vacation, sick leave, and other leave
- Grievance procedures
- Health and retirement benefits (in many cases)
- Disciplinary procedures
- Layoff and recall procedures

### What is Reserved to Management ("Management Rights")

Most MOUs include a management rights clause preserving the county's right to:
- Direct the workforce
- Determine services to be provided
- Establish work standards and performance expectations
- Hire, promote, transfer, and assign employees
- Discipline for just cause

> Management rights are not unlimited — exercise of rights that affects wages, hours, or
  conditions may require notice and meet-and-confer before implementation under the MOU or
  Missouri law (RSMo 105.520). Ask the county counselor before acting.

---

## Contract Administration — Workday Implications

### MOU Compliance Audit (Do This When a New MOU Is Signed)

Every time an MOU is negotiated or renewed, HR must audit Workday to ensure configuration matches:

**Leave and Absence**
- [ ] Sick leave accrual rate matches new MOU
- [ ] Vacation accrual rate and schedule matches
- [ ] Vacation accrual cap matches new MOU (common negotiation point)
- [ ] Bereavement leave duration and eligible relatives match
- [ ] Comp time accrual and cap match
- [ ] Holiday list matches MOU Exhibit

**Compensation**
- [ ] Pay grade minimums, steps, and maximums match new salary schedule
- [ ] Step advancement rules (automatic vs. merit) match MOU
- [ ] Shift differential rates match MOU
- [ ] Standby/callback pay minimums match MOU
- [ ] Longevity pay (if any) correctly configured

**Scheduling and Time**
- [ ] FLSA work period matches MOU
- [ ] Overtime threshold matches FLSA + MOU
- [ ] Shift bidding rules accommodated in schedule management (runbook: references/public-safety-hr.md, "Shift Bid Season Runbook"; seniority list `RPT-15`)

**Benefits**
- [ ] Health insurance contribution split (employer/employee) matches MOU
- [ ] Benefits eligibility (waiting period for new hires) matches MOU
- [ ] Retirement contribution rates match MOU

**Discipline**
- [ ] Discipline procedure steps reflected in HR policy (Workday doesn't enforce, but HR must)
- [ ] Just cause standard documented and understood by all managers

> After each MOU audit, produce a written summary of all Workday configuration changes made.
  This creates an audit trail and helps defend against grievances alleging contract violations.

---

## Grievance Tracking System

Workday does not have a native grievance management module. HR needs a separate system.
The weekly open-grievances view of the log is `RPT-11` in references/report-catalog.md (fields,
PII flag, audience). At minimum, maintain a grievance log with:

| Field | Description |
|---|---|
| Grievance Number | Sequential; e.g., GR-2025-001 |
| Date Filed | Date grievant submitted grievance |
| Grievant Name | Employee filing the grievance |
| Bargaining Unit | Which union |
| Issue | Brief description of alleged contract violation |
| Contract Article | Specific MOU section alleged violated |
| Step | Current grievance step (1, 2, 3, Arbitration) |
| Date Received at Step | Date the county received the grievance or appeal at the current step, by the method the MOU names |
| Step Clock Start Date | Date the county's response clock starts at the current step, as the MOU says (date received, date sent, the step meeting or other), with which trigger it is. This is the trigger for the Step Due Date |
| Step Due Date | Deadline for county response at current step, computed by the rule in "Computing the Step Due Date" below, with the MOU article recorded |
| County Response Date | When county responded |
| Outcome | Granted / Granted in part / Denied / Settled / Withdrawn (at this step) |
| Arbitration | Yes/No; arbitrator name if yes |
| Arbitration Outcome | County won / Lost / Split |
| Cost | Legal fees + settlement amount |

### Grievance Log Tools

- At minimum: shared Excel spreadsheet or Google Sheet accessible to HR Director and legal
- Better: a case management system (Salesforce, ServiceNow, or even Airtable)
- Never: tracking in Workday worker profile notes (creates discovery risk if file is pulled)

### Statute of Limitations for Grievances

Each MOU sets its own filing window (often short, counted from the incident or from when the
employee should have known about it). HR must know and apply each MOU's timeline — late
grievances may be dismissed if the MOU allows it.

### Grievance Deadline Worksheet (One per MOU)

Fill in one worksheet for each MOU when it is signed (alongside the MOU Compliance Audit) and
keep it with the grievance log. Every answer comes from the MOU's grievance article, read by
HR or labor relations and confirmed with the county counselor. Leave a field blank and mark it
`[CHECK LOCALLY]` until it is confirmed; never fill a blank with a "typical" number. Where the
MOU is silent, write "MOU silent: ask the county counselor" rather than a default.

**MOU-wide rules**

| Question | Answer from the MOU | MOU article |
|---|---|---|
| Bargaining unit and MOU term | [UNIT], [MOU START DATE] to [MOU END DATE] | |
| What a grievance may cover (the MOU's definition) | | |
| Filing window at the first step, and what starts it (the event, or when the employee knew or should have known) | | |
| Day type: calendar days, business days or working days, and how the MOU defines a business or working day | | |
| How to count: is the day of the event or receipt excluded? | | |
| Weekends and county holidays: does a due date that lands on one move, and to which day? (Holiday list: the MOU Exhibit the MOU Compliance Audit checks) | | |
| Service method: does a step start on the date received or the date sent, and by what method (hand delivery, email, mail)? | | |
| Who may file: the employee, the union, or both; group or class grievances | | |
| Extensions: allowed by mutual written agreement? Who may sign for the county? | | |
| If the grievant or union misses a deadline: what the MOU says happens | | |
| If the county misses a response deadline: what the MOU says happens (read it, do not assume; if silent, ask the county counselor) | | |
| Arbitration: how it is requested, by whom and by when; who selects the arbitrator | | |

**Per-step table**

| Step | Who receives the grievance or appeal at this step (role) | Who responds for the county (role, as the MOU names it) | Meeting required? | What starts the county's response clock (receipt, the step meeting, or other, as written) | County response period (number and day type, as written in the MOU) | Time to appeal to the next step (as written) | MOU article |
|---|---|---|---|---|---|---|---|
| [STEP] | | | | | | | |
| [STEP] | | | | | | | |
| [STEP] | | | | | | | |
| Arbitration | | | | | | | |

Civil service and merit system appeals by employees outside a bargaining unit follow the
civil service or merit rules, not this worksheet `[CHECK LOCALLY: the appeal deadlines in the
county's civil service or merit rules]`.

Missouri only: the Missouri public sector labor law sources summarized above set no grievance
step timelines in the text read for this skill; the MOU does. Ask the county counselor
whether any other rule applies to a particular unit.

### Computing the Step Due Date

The grievance log's Step Due Date is a method, not a number. For each step:

1. **Trigger date.** Start from the date the MOU says starts the county's clock: the event the
   per-step table names (receipt by the MOU's service method, the step meeting, or other).
   Record it as Step Clock Start Date, with which trigger it is (and the Date Received at
   Step).
2. **Response period.** Take the county's response period for that step from the per-step
   table, exactly as the MOU states it.
3. **Count.** Count the period in the MOU's day type (calendar, business or working days),
   applying the MOU's counting rule (whether the trigger day is excluded).
4. **Move if needed.** If the last day lands on a weekend or county holiday, move it only as
   the MOU's weekend and holiday rule says.
5. **Record.** Enter the date as the Step Due Date with the MOU article, and diary a reminder
   ahead of it for the responder named in the MOU. `RPT-11` (references/report-catalog.md)
   shows the days left at each open step.
6. **Extensions.** If the parties extend a deadline, record the new date only once the
   extension is in writing and signed as the MOU requires, and keep the agreement in the
   grievance file.

If the MOU is silent or unclear on any input (day type, counting, holidays, service method),
do not fill in a default: flag the step `[CHECK LOCALLY: ask the county counselor how to count
this deadline]` and diary the earliest reasonable reading until the county counselor answers.

**Worked example (example only, not a rule).** The numbers are hypothetical and are not a
default for any MOU. Suppose an MOU says the county answers a Step 2 grievance within
10 business days of receipt, the day of receipt is excluded, business days are Monday to
Friday except county holidays, and a due date on a holiday moves to the next business day. The Step 2 grievance is received on a
Wednesday. Counting starts Thursday and skips the weekends, so with no holiday in between the
last day is the Wednesday two weeks after receipt. A county holiday in that span pushes it one
business day later. The log shows: Step Clock Start Date [DATE] (receipt); Step Due Date [DATE] (MOU
article [ARTICLE], business days, receipt day excluded). Your MOU's own words replace every
part of this example.

### Timeliness Check Before the Merits

Before HR helps draft any answer on the merits, check timeliness and record what was found in
the grievance file. These are questions to answer from the worksheet and the MOU; HR and
labor relations do not decide them alone (see below):

- [ ] Was the grievance filed within the MOU's filing window, counted the way the MOU counts?
      Record the event date, when the employee knew or should have known (if the MOU uses
      that), and the date received.
- [ ] Was it filed at the step the MOU names, with whoever the MOU says receives it?
- [ ] Was it appealed to this step on time from the last step's answer?
- [ ] Is there a written extension, signed as the MOU requires?
- [ ] Has the county already treated a similar late grievance as timely? (Past handling may
      matter; ask the county counselor.)

Whether a grievance is untimely or arbitrable, and whether to waive or raise a deadline, is
decided by the step responder named in the MOU with HR or labor relations and the county
counselor, not by HR alone and never by the skill. Even if the county believes a grievance is
late, keep the county's own Step Due Date: ask the county counselor how to preserve a
timeliness objection (for example, whether the response should both raise timeliness and
answer the merits, and in what words) before the response goes out.

### Step Response Letter

`templates/grievance-step-response.md` is a draft step response for the responder the MOU
names: grievance number, step, MOU articles cited, the issue as the grievant or union stated
it, the meeting date, the county's response (granted, denied or granted in part, chosen by the
responder) with reasons, any remedy, a timeliness reservation in the county counselor's
wording, the next step and its deadline from the worksheet, and distribution as the MOU
requires. It is a draft for HR and county counselor review, not legal advice.

---

## Unfair Labor Practice (ULP) Prevention

### Common County Government ULP Risks

The labels below come from private-sector (NLRA) practice and are used here as a checklist of
risky actions. Whether a given action is unlawful for a Missouri county depends on Missouri law
(see RSMo 105.510) and the MOU — ask the county counselor.

| Action | ULP Risk | Prevention |
|---|---|---|
| Making a change to wages/hours without bargaining | Failure to meet and confer — a frequent source of disputes | Trigger notice + meet-and-confer before any policy change affecting represented employees |
| Threatening employees who engage in protected activity | Interference with organizing rights | Manager training; zero tolerance |
| Bypassing the union to deal directly with employees on bargaining topics | Surface bargaining / bypass | All communication on mandatory subjects goes through the union table |
| Denying a requested union rep at an investigative interview where the MOU, policy or Missouri law gives one | Grievance or contract violation (counties are outside the NLRA); possible legal claim | Train all supervisors (see the Weingarten card below) |
| Retaliating against a union steward for their representation activities | Discrimination | Document all actions; consult legal before any discipline of a steward |
| Unilaterally changing past practice | Failure to bargain | Before changing any longstanding practice affecting represented employees, notice union and meet-and-confer |

### The "Notice and Meet-and-Confer" Protocol

Before implementing any policy that could affect wages, hours, or conditions for represented employees:

1. Provide written notice to the union (use the MOU's notice period; if none, set a reasonable one with counsel)
2. Offer to meet and confer (discuss, but not necessarily agree)
3. If the union asks to bargain, check the MOU and ask the county counselor before implementing
4. Document all communications in the labor relations file

---

## Negotiation Support — Workday Data

When preparing for contract negotiations, Workday provides critical data:

### Costing a Union Proposal

When the union proposes a wage increase, Workday data enables accurate costing:

1. Pull **Compensation by Employee** report (filter to bargaining unit)
2. Export: Name, classification, current salary, step, FTE
3. Apply proposed increase: % increase or step advancement
4. Calculate total cost increase (salary + benefits load)
5. Identify secondary effects (step advancement could push employees above grade max)

### Workday Reports for Negotiations

| Report | Use in Negotiations |
|---|---|
| Compensation Summary by Org | Cost current proposals |
| Turnover by Reason | Quantify retention problem driving wage demands |
| Leave Balance Report | Value accrued leave liability (leave payout proposals) |
| Overtime Report | Cost overtime vs. hiring proposals |
| Headcount Trend | Document staffing levels over contract period |
| Time to Fill | Demonstrate recruiting difficulty (market pay arguments) |
| Absence Rate | Counter union claims about workload/staffing |

---

## Multi-Unit Environments

Many county governments have multiple bargaining units. Common structure:

| Unit | Union | Key Issues |
|---|---|---|
| Law enforcement (sworn) | FOP, Teamsters, MCPOA | Pension, OT, discipline, body cam policy |
| Detention officers | AFSCME, Teamsters | Safety staffing ratios, OT, use of force |
| Public works / maintenance | AFSCME, Laborers | Wages, safety, prevailing wage |
| Clerical / administrative | AFSCME | Wages, reclassification, remote work |
| Social services / case management | AFSCME, SEIU | Caseload, wages, supervision |

### Workday Configuration for Multiple Units

- Create a custom field on Position: **Bargaining Unit** (dropdown with each unit + "Unrepresented")
- This enables filtering of all compensation and workforce reports by unit
- Ensures MOU-specific leave plans are assigned to the correct employee population

---

## Weingarten Rights — Supervisor Quick Reference Card

> Print this and include in manager onboarding.

**Where the right comes from:** *NLRB v. J. Weingarten, Inc.*, 420 U.S. 251 (1975), a
private-sector case under the National Labor Relations Act. The NLRA does not cover a county
(29 U.S.C. 152(2)), so for county employees a similar right exists only if the MOU, county
policy or Missouri law provides it. For commissioned law enforcement officers (other than the agency's highest-ranking officer), Missouri law does: RSMo 590.502.2(9) gives a right to an attorney or representative during questioning the officer reasonably believes may result in discipline, with questioning suspended up to 24 hours on request. Check the MOU and ask the county counselor. Many counties
follow the Weingarten practice below as policy.

**What the Supreme Court described (private sector):**
- The right applies to an investigatory interview the employee reasonably believes will result in discipline, measured by objective standards — not to run-of-the-mill conversations such as instructions, training or corrections of work technique
- The right arises only when the employee requests representation; the employee may choose to go ahead without a rep
- Exercise of the right may not interfere with legitimate employer prerogatives: the employer may decline to hold the interview and act on information from other sources, leaving the employee to choose between an interview without a rep or no interview

**Practical steps when a rep is requested (follow your MOU):**
- Allow the employee to contact their union rep, or end the interview and proceed on other information
- Give the rep a brief explanation of the subject matter
- Let the rep assist and clarify; do not let the interview be obstructed

**Situations to check with the county counselor and the MOU:** witness-only interviews,
meetings only to deliver a decision already made, and routine performance reviews.

**If a request the MOU, policy or Missouri law grants is denied:** expect a grievance or
contract claim (not an NLRB unfair labor practice, since counties are outside the NLRA), and ask
the county counselor whether the interview results can still be used in discipline.

**Advising employees of the right:** the Court said the right "arises only in situations where the employee requests representation"; the opinion does not say the employer must tell the employee about it. Some MOUs require it.

---

## Labor Relations Calendar

| Timing | Event | Action |
|---|---|---|
| 90 days before MOU expiration | Begin preparation for negotiations | Pull costing data from Workday; identify county priorities |
| 60 days before expiration | Open negotiations (or per MOU notice requirement) | First bargaining session |
| MOU expiration | If no agreement: status quo or impasse | Follow the MOU's impasse clause; consider voluntary mediation (e.g., FMCS); consult counsel |
| MOU ratification | New contract signed | Immediate Workday config audit (see above) |
| Annually (January) | Review all grievance outcomes | Update training; identify patterns |
| Annually (March) | Update manager Weingarten training | Incorporate any MOU or Missouri law changes |

---

## Labor Relations KPIs

| KPI | Target | Source |
|---|---|---|
| ULP charges or legal claims filed | 0 per year | Labor relations log; circuit court filings (via county counselor) |
| Grievances filed per 100 represented employees | <5/year | Grievance log |
| Grievances resolved at Step 1 or 2 | >70% | Grievance log |
| Arbitrations lost | <30% of cases that go to arbitration | Grievance log |
| Workday config updated within 30 days of MOU ratification | 100% | HR project log |
| Manager Weingarten training completion | 100% of supervisors annually | Learning campaign report |
| MOU compliance audit completed within 60 days of ratification | Yes/No | HR project log |

Targets are local choices, not published benchmarks. Set them from your own grievance history.

---

## Sources

Checked 2026-12-17.

- Missouri Constitution art. I, § 29, read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=I%20%20%20%2029
- Missouri RSMo 105.500 (definitions, 2023 text, with the Revisor's annotation of the 2021 decision), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.500
- Missouri RSMo 105.510 (right to join; exceptions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.510
- Missouri RSMo 105.520 (meet, confer and discuss), 1967 text, read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.520&bid=5612
- Missouri RSMo 105.525 (State Board of Mediation; units and representation), 1967 text, read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.525&bid=5613
- Missouri RSMo 105.530 (no right to strike granted), 1967 text, read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.530&bid=5614
- Missouri State Board of Mediation, terminology (secret ballot elections; 30% showing of interest), read 2026-12-17: https://labor.mo.gov/SBM/terminology
- 29 U.S.C. 152(2) (NLRA employer definition), 2024 edition, read 2026-12-17: https://www.govinfo.gov/link/uscode/29/152?link-type=html
- NLRB v. J. Weingarten, Inc., 420 U.S. 251 (1975), read 2026-12-17: https://www.govinfo.gov/link/usreports/420/251
- Missouri RSMo 590.502 (Administrative investigation or questioning of law enforcement officer), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=590.502
