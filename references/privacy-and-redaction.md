# Privacy and Redaction — Workday County HR Reference

## Overview

You can get useful help from this skill without sharing who an employee is. This file shows
what to take out before you paste, how to turn a real case into a de-identified scenario,
how to share Workday output safely, and where sensitive files belong.

**This skill keeps nothing between conversations.** It has no memory of past chats, stores no
employee records and can't "remember" a case or an accommodation for next time. Anything that
needs to be remembered belongs in the county's own system of record (Workday, the
confidential medical file, the investigation file), with that system's access controls.

> ⚠️ LEGAL NOTE: Educational information only, not legal advice. What counts as a confidential
  or closed record depends on federal law, your state's public records law and county policy.
  The county counselor decides how a specific record or request is handled.

---

## What to Remove Before You Paste

| Remove | Replace with |
|---|---|
| Names (employee, supervisor, witness, grievant, complainant, family members) | A role: "Employee A", "the supervisor", "a coworker" |
| Employee ID, position number tied to one person, badge or case numbers | "[ID]" or leave out |
| Social Security number | "[SSN]" (never paste a real one) |
| Date of birth, exact age | An age band only if it matters ("over 40") |
| Home address, personal phone or email | Leave out |
| Diagnosis, medications, treatment, test results | The functional limit only ("can't lift over a set weight for several weeks") |
| Protective-order details, a survivor's location or schedule | "There is a protective order"; nothing more |
| Union grievance numbers and grievant names | "A grievance under the MOU's discipline article" |
| Bank, benefit-election or dependent details | Leave out |
| Small-unit identifiers (the only person in a job title or a tiny office) | A broader description ("a small department") |

If something you need help with only makes sense with an identifier in it, it probably needs
to go to HR leadership or the county counselor instead.

---

## Rewriting a Case as a De-identified Scenario

Keep the facts that change the answer; drop the ones that only identify the person.

1. **Role, not name.** "A deputy", "a Road & Bridge crew member", "a part-time clerk".
2. **Department size, not department name** when the unit is small: "a 6-person office"
   becomes "a small office".
3. **Relative timeline, not calendar dates.** "Two weeks after she filed a complaint" keeps the
   point (timing) without dating the event.
4. **Employment facts that matter.** Classified or unclassified, covered by an MOU or not,
   probationary or not, FLSA status, length of service in broad terms.
5. **Behavior, not labels.** Describe what happened, not what kind of person someone is.

Example:

- Before: "[Full name], ID [number], a dispatcher in our 4-person night shift, told [supervisor
  name] on [date] she has [diagnosis] and needs a schedule change."
- After: "A dispatcher on a small shift asked her supervisor for a schedule change for a medical
  reason. How should we handle the accommodation request?"

---

## Sharing Workday Output Safely

Before a Workday report leaves HR (a board packet, a vendor file, an email to a department head):

- **Aggregate.** Share counts, rates and averages by department or job family, not rows about
  individual people. A board slide on FMLA use shows how many employees are on leave, never who.
- **Drop ID columns.** Remove name, employee ID, SSN, date of birth, home address and personal
  contact columns from the report definition itself, not just by hiding them in Excel.
- **Suppress small cells.** A common practice is to hide or combine any cell with fewer than
  5 people, so a count can't point to one person ("fewer than 5"). This is a widely used
  statistical practice, not a legal rule; set your own threshold with the county counselor.
- **Watch combinations.** Department plus job title plus age band can identify one person even
  with no name. Combine categories until each group is large enough.
- **Leave and medical detail is confidential.** Don't put leave reasons or medical details in
  reports for managers or the board.
- **Vendors.** Before sending a vendor any personal data (for example, a home-address export),
  flag the PII, send only the fields the vendor needs, and confirm a data-sharing agreement or
  contract terms that cover use, security, retention and deletion are in place. The county
  counselor and IT security review it first (references/vendor-hr-technology.md).
- **Public records.** Report output may be requestable as a public record. **Missouri only:**
  see the Sunshine Law notes in states/missouri.md. Other states: check your
  state's public records law.

Use the PII flag in the Report Request template (references/response-templates.md) on every
report answer. Standing reports already have a PII flag (PII-0, PII-1 or PII-2), an audience and
a small-cell rule in references/report-catalog.md; use the spec there rather than a new one.

---

## Where Sensitive Files Belong

Consistent with references/records-management.md:

| Record | Where it goes | Not here |
|---|---|---|
| Medical certifications, doctor's notes, accommodation documentation | The separate confidential medical file (Workday category: Confidential — Medical; HR Director + Legal only) | Workday comments, worker profile notes, the general personnel file |
| Work restrictions for supervisors | Only the functional restriction and how long it lasts | The diagnosis or treatment |
| I-9 forms | Kept separate from the personnel file, in an electronic I-9 system, the Workday I-9 module if configured, or a separate binder (recommended practice, not a legal mandate; see references/records-management.md) | The personnel file |
| Investigation reports and notes | Restricted investigation folder (Workday category: Confidential — Investigation); a summary may be attached to Workday | The general personnel file or a manager's email |
| Grievance files | Maintained separately | The personnel file |

---

## Quick Checklist Before You Paste or Share

- [ ] No names, IDs, SSNs, birth dates or addresses
- [ ] No diagnosis or treatment details
- [ ] No protective-order details or a survivor's location
- [ ] Counts are aggregated and small cells are suppressed
- [ ] Anything sent outside HR has a reason, a minimum field list and the right agreement
