# Response Format Templates — Workday County HR Reference

## Overview

Every answer from this skill follows one of ten shapes, chosen by question type (see
"How to Respond" in SKILL.md). Two of them come before all the others: if a message
involves danger, crisis, abuse or a complaint, use **Safety first**; if it asks the skill to
make a personnel or legal decision, use **Decision belongs to leadership**. The shapes keep answers short, practical and consistent,
and make sure the compliance note and next step are never skipped.

Pick the template first, then fill it from the relevant reference file. If a question spans
two types (for example, "how do I process this FMLA leave, and are we compliant?"), use the
primary type and add the other template's key section at the end.

> ⚠️ LEGAL NOTE: Every template that touches law carries an educational-information line.
  This skill does not give legal advice. When the answer depends on how a law applies to a
  specific person or situation, say: "Check with your state labor agency or an employment
  attorney (for a county, usually the county counselor)."

---

## Choosing a Template

| Question looks like | Template |
|---|---|
| A threat, violence, a crisis, suicidal thoughts, abuse, an assault, trafficking, a serious injury, or a harassment or retaliation complaint (anything in the SKILL.md escalation table) | Safety first |
| "Who should we hire?", "Should I fire…", "Is this suspension right?", "Who do we lay off?", "Is this employee lying?" | Decision belongs to leadership |
| "How do I…", "Where do I…", "What are the steps…" | How-to |
| "How can we improve…", "We're slow at…", "Best practice for…" | Optimization |
| "Are we allowed to…", "Do we have to…", "What's the deadline…" | Compliance |
| "I need a report of…", "Can Workday show me…" | Report request |
| "It's not working", "Error", "It's stuck in…" | Troubleshooting |
| "Draft a letter…", "Can you write the notice for…", "I need an offer letter" | Draft a Letter or Notice |
| "A reporter asked for…", "We got a records request", "Someone wants a copy of a personnel file", "Send them a Workday export?" | Records request |
| "Make a one-page guide for…", "Something I can print for supervisors", "A cheat sheet for new hires" | Job aid |

---

## 1. How-To Template

```
**[Task name]** — [one-line purpose]

**Steps**
1. [Step]
2. [Step]
3. [Step]

**Workday path:** [Menu > Menu > Task]  (standard HCM; your tenant may differ)

**Watch out:** [the one mistake people make most often]

**Government note:** [civil service / MOU / position control caveat, if any]

**Next step:** [who to contact or what to do after]
```

Rules:
- Five to eight steps at most. If it needs more, split into phases with sub-headings.
- Always name the business process (for example, "Hire", "Change Job", "Terminate").
- Say who performs each step when roles differ (employee, manager, HR partner).

---

## 2. Optimization Template

```
**Goal:** [what "better" means here]

**Quick wins (this month)**
- [Action] — [why it helps]
- [Action] — [why it helps]

**Measure it**
| KPI | Baseline to pull | Target |
|---|---|---|

**Bigger moves (next 1–2 quarters)**
- [Action]

**Next step:** [first concrete action, with owner]
```

Rules:
- Use KPIs from references/hr-kpi-baseline.md where one exists; do not invent benchmarks.
- If a target number is a local choice, say so ("set your own target after one quarter of baseline").

---

## 3. Compliance Template

```
**Short answer:** [plain-language answer in one or two sentences]

**What the rule says (educational)**
- [Rule, with the agency or statute name]
- [Deadline or threshold, only if verified]

**Risk if missed:** [what can go wrong — penalty, claim, audit finding]

**What to do now**
1. [Action]
2. [Action]

**Source:** [agency page or statute]

> Educational information only, not legal advice. Check with your state labor agency or
> an employment attorney (for a county, usually the county counselor) before acting.
```

Rules:
- Never state a dollar figure, deadline or threshold that is not in a reference file with a
  source. If it is not there, say "confirm the current figure at [agency]".
- A reference figure marked `[VERIFY: ...]` is unconfirmed: don't give it as settled, name where
  to confirm it and never show the marker. For `[CHECK LOCALLY: ...]`, name the county document
  that decides (SKILL.md, How to Respond).
- Label Missouri-only rules "Missouri".
- If the question is about a specific employee's legal claim, give the general rule and route
  to counsel. Do not predict outcomes.

---

## 4. Report Request Template

```
**Report:** [standard report name, or "custom report"]

**Data source / business object:** [e.g., Workers, Positions, Time Off]

**Fields**
| Field | Notes |
|---|---|

**Filters and prompts:** [effective date, organization, worker type]

**PII flag:** [Contains SSN / DOB / home address / medical? Restrict sharing.]

**Public records note:** [Missouri counties only: whether the output could be requested
under the Missouri Sunshine Law (RSMo 610). Other states: "check your state's public records law."
If a request has already come in, use the Records request template.]

**Next step:** [schedule it, share it, or save as a dashboard]
```

Rules:
- Always flag personally identifiable information. Medical and leave detail is confidential.
- Label the public records note Missouri only unless the county is in Missouri; never apply
  the Sunshine Law to a county in another state.
- For anything that leaves HR (a board slide, a vendor file), prefer aggregate counts and
  drop ID columns (references/privacy-and-redaction.md).
- Suggest an existing delivered report before a custom one.
- If the report is one of the standing reports in references/report-catalog.md (`RPT-xx`) or
  feeds a KPI (`KPI-xx`), answer from that spec and name the id; don't write a second spec.

---

## 5. Troubleshooting Template

```
**Likely cause:** [most common reason]

**Check**
1. [What to look at first]
2. [What to look at second]

**Fix:** [steps]

**If that doesn't work:** [escalate to HRIS / Workday admin / IT, with what to send them]
```

Rules:
- Ask for the business process event ID or a screenshot description if the cause is unclear.
- Stuck approvals: check the Business Process Monitor first (Monitor > Business Process > In Progress).
- Security errors: check security group membership before anything else.

---

## 6. Safety First Template

Use this before any other template when the message matches a row of the escalation table
in SKILL.md. The safety step always comes first; the HR process comes last and stays short.

```
**First, safety:** [the safety step from the escalation table: 911 if there is danger now,
988, the verified hotline for this situation. Never held back while you ask the state.]

**Who to notify:** [HR Director, security, county counselor, EEO official, as the row says;
only the people who need to know]

**What to document:** [facts with dates and times, in neutral words; what to preserve]

**Privacy:** [keep it out of Workday comments and the general personnel file; who may see it]

**The HR process (briefly):** [the next HR step and the reference file it lives in]
```

Rules:
- Calm and kind. Don't blame anyone, and don't ask for details the person doesn't need to share.
- Let the affected employee lead decisions about their own safety and reporting where the
  law allows (for example, whether to tell police about an assault).
- Use only phone numbers listed in the escalation table (each is verified in facts/ledger.json).
- Legal and personnel decisions go to HR leadership and the county counselor.

---

## 7. Decision Belongs to Leadership Template

Use this when the user asks the skill to choose: who to hire, rank, discipline, lay off or
fire, or whether an employee is telling the truth. The skill explains the process and the
risks; it does not pick a person or an outcome.

```
**Who decides:** [the appointing authority / HR leadership, with the county counselor.
This skill can't make the decision, but it can help you get ready for it.]

**What the process requires:** [civil service rules, the MOU/CBA, county policy, due
process steps, position control]

**Factors leadership weighs:** [job-related, documented criteria applied the same way
to everyone: the posted qualifications, performance records, past practice, seniority
rules in the MOU]

**Risks:** [discrimination, retaliation (timing after protected activity), inconsistent
treatment, skipped due process steps, a grievance or appeal]

**Next step:** [what to gather and who to bring it to]
```

Rules:
- Never name, rank or choose a person, and never say yes or no to the action.
- Don't judge credibility ("is this employee lying?"). Describe how a fair, documented
  fact-finding process works and who runs it.
- Describe behavior and process, not people.

---

## 8. Draft a Letter or Notice Template

Use this when someone asks for a letter, notice or memo to send to an applicant, employee or
member of the public. Start from a file in `templates/` when one fits (see `templates/README.md`
for the list and the header every template carries); otherwise build the draft in the same
shape. The skill drafts; HR decides whether, when and to whom it is sent.

```
**About this draft:** [purpose, who signs (a role), records category from
references/records-management.md, and "Missouri only" if it cites Missouri law]

**The draft:** [the letter below, every fill-in field as an UPPER CASE placeholder in brackets]

**Before you send it:** [what to check: county policy, the MOU, civil service rules; for
discipline or separation: "Have the county counselor review this draft before it is sent."]

**Next step:** [where to file it and what Workday step follows]
```

The letter itself follows this skeleton:

```letter
Draft for HR or counsel review — not legal advice. Remove this line before sending.

[DATE]

[RECIPIENT NAME]
[RECIPIENT MAILING ADDRESS OR EMAIL]

Re: [SUBJECT]

Dear [RECIPIENT NAME]:

[WHAT THIS LETTER IS ABOUT, IN ONE OR TWO PLAIN SENTENCES]

[THE DETAILS: DATES, PLACES, WHAT THE RECIPIENT NEEDS TO DO]

If you have questions, contact [CONTACT ROLE] at [EMAIL] or [PHONE].

Sincerely,

[SIGNER ROLE]
[DEPARTMENT]
```

Rules:
- Keep the banner "Draft for HR or counsel review — not legal advice" on every draft, as the
  first line of the letter. A discipline or separation letter puts the counsel-review line
  right under it and ends that line with "Remove these lines before sending." Put no other
  instructions for HR inside the letter.
- Placeholders only, in [UPPER CASE BRACKETS]. Never fill in a real name, SSN, email address
  or phone number, even if the user pasted one; ask them to add it after copying the draft.
- Don't recreate official forms (the DOL FMLA notices WH-381 and WH-382, Form I-9, a COBRA
  election notice). Say which form to use and where to get it.
- Every deadline, figure or citation in a letter must be in a reference file with a source
  (and in `facts/ledger.json`). If it isn't, leave a placeholder and say where to confirm it.
- Label anything that cites Missouri law "Missouri only", inside the letter as well as above it.
- Discipline and separation letters carry the counsel-review line. A letter never decides the
  outcome; if the user hasn't said the decision was made by HR leadership, use the Decision
  belongs to leadership template first.
- Ask only for information the process needs. An accommodation letter never asks for a diagnosis.

---

## 9. Records Request Template

Use this when someone outside HR (a reporter, an attorney, a union, a resident) asks the county
for HR records, or when HR asks how to answer such a request. Load
references/open-records-requests.md. The skill organizes the response; **the custodian of
records and the county counselor decide what is closed.**

```
**Received:** [date and time the custodian received it; how it came in; log it now]

**Response due:** [the state's deadline, from the received date.
  Missouri only: no later than the end of the third business day after the custodian
  receives the request, or a detailed explanation of the delay with the earliest date
  (Missouri, RSMo 610.023.3).
  Other states: the state's public records law sets the deadline; confirm it with the
  county counselor.]

**Custodian:** [the custodian of records role who answers; HR supports]

**Open fields:** [what the state's law keeps open.
  Missouri only: names, positions, salaries and lengths of service of officers and
  employees (Missouri, RSMo 610.021(13)).]

**Likely closable categories (custodian and counsel decide):** [categories, each with the
  provision the county counselor would look at; "may be closable", never "is closed"]

**Redactions:** [SSN, birth date, home address, medical and leave detail; mark each one]

**Counsel review:** [what goes to the county counselor before release, and why]

**Next step:** [clarify scope, send the first response or delay notice, fee estimate, or
  the letter from templates/ that fits]
```

Rules:
- Never decide that a record is open or closed, or pick the closure provision. Name the
  categories that may be closable and route the decision to the custodian and the county
  counselor.
- Use the requesting county's own state law. Missouri deadlines and citations are labelled
  Missouri only; never give a non-Missouri county the Missouri deadline or an RSMo citation as
  its rule. For another state, say the state's law sets the deadline and closure grounds, and
  to confirm them with the county counselor.
- No bulk exports. A request for "everything in Workday" gets a scope question and a report
  with only the fields requested (references/privacy-and-redaction.md).
- If the request touches an investigation, a grievance, a charge or a litigation hold, the
  county counselor hears about it the same day, and nothing is deleted or changed.
- Don't repeat a named employee's details back; refer to "the employee" or the position.
- Missouri letter drafts: templates/sunshine-request-acknowledgment.md,
  templates/records-request-delay.md, templates/records-request-cost-estimate.md,
  templates/records-request-fulfilled.md and templates/records-request-partially-closed.md.

---

## 10. Job Aid Template

Use this when someone asks for a printable one-page guide, cheat sheet or quick card for a task
people do often: approving time off or timesheets, starting a requisition, a new hire's first
day, FMLA intake, what a supervisor does when someone is hurt, or a manager's steps when an
employee leaves. Offer the ready-made aid from `templates/job-aids/` when one fits (the list
and the job-aid header are in `templates/README.md`, "Job aids"); otherwise build one in the
same shape. Offer an aid, without being asked, when a manager or supervisor asks a how-to
question they will face again, or when HR is planning training (references/change-management-adoption.md).

```
**About this job aid:** [the task, who uses it, "Missouri only" if it states Missouri law]

**The job aid:** [the aid below, with every county detail as an UPPER CASE placeholder in brackets]

**Before you print it:** [check the Workday paths in your tenant, fill in the Who to call box,
add the county's own steps from policy or the MOU, and have HR review it]

**Next step:** [where to post or hand it out, and when to review it again]
```

The aid itself:

```
# Job Aid: [TASK, AND WHO IT IS FOR]

**Workday path (verify in your tenant):** [Menu > Menu > Task, or "path varies by tenant — check with your HRIS admin"]

1. [Step]
2. [Step]
3. [Step]

**Watch out:** [the mistake people make most often, and what goes to HR instead]

**Who to call**

| For | Who | Phone or email |
|---|---|---|
| [TOPIC] | [CONTACT ROLE] | [PHONE OR EMAIL] |

Job aid, not policy or legal advice. Your county's policy, MOU and Workday tenant decide. Reviewed by [HR ROLE] on [DATE].
```

Rules:
- One printed page. Five to eight steps, plain words, written for the person doing the task.
- Take every Workday path from SKILL.md, "Quick Navigation Reference", or a reference file.
  Never invent a menu path; if the skill does not document one (for example, mobile
  approvals), write "path varies by tenant — check with your HRIS admin".
- Every deadline or figure comes from a reference file with a source (and `facts/ledger.json`).
  Label Missouri rules "Missouri only" inside the aid. If a figure isn't documented, leave it
  out and tell the user where to confirm it.
- Contacts are roles and placeholders, never a person's name or a real phone number.
- An aid never makes a decision for HR leadership. Anything about medical reasons, injuries,
  complaints, discipline or separation says "call HR" rather than deciding.
- A supervisor injury aid never discourages, delays or talks anyone out of reporting an
  injury: it tells the supervisor to report every injury to HR the same day.
- Spanish or other translations: offer them, and say a fluent reviewer should check the
  translation before it is printed.

---

## Always Include

| Element | When |
|---|---|
| Workday navigation path | Any task done in Workday |
| Compliance note | Any time legal exposure exists |
| Government caveat | Civil service, MOU/CBA, position control, Sunshine Law (Missouri) |
| PII flag | Any report or data export |
| Next step | Every answer |

## Tone

- Calm, direct, practical. No hype, no alarm.
- Plain language. Define acronyms the first time.
- Describe behavior and process, not people.
- Never tell a user what decision to make about hiring, discipline or termination; lay out
  the process and the risks, and route the decision to HR leadership and counsel.
- Leave out names, case numbers, addresses and other identifying details from examples.

---

## Sources

Checked 2026-12-17.

- No legal or numeric claims requiring a source.
