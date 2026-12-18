# Letter and Notice Templates — Workday County HR

> **Draft for HR or counsel review — not legal advice.** These templates are starting points
> for county HR staff. Every letter is a draft until HR (and, where the header says so, the
> county counselor) has reviewed it for the county's policies, MOUs and the facts of the case.

HR staff write the same letters many times a month. A shared format keeps them consistent,
privacy-safe and auditable. Use a template here when someone asks for a letter or notice
(the **Draft a Letter or Notice** shape in `references/response-templates.md`). If no template
fits, follow the same header and rules when drafting one.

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
| `templates/sunshine-request-acknowledgment.md` | routine | Yes |
| `templates/separation-benefits-information-letter.md` | separation | No |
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
| `templates/reclassification-analysis-memo.md` | routine | No |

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

`templates/reclassification-analysis-memo.md` is HR's internal memo behind a reclassification
board memo: the duties comparison with share of time, the county's classification factors, the
FLSA exemption check, internal equity and compression, bargaining-unit impact and the
recommendation. It points to the board memo's cost table instead of costing the change itself,
and it describes the position's duties, not the incumbent's performance (see "Reclassification
Analysis Memo" in references/job-classification.md).

Discipline templates (warnings, suspensions, pre-disciplinary notices) are not in the starter
set. They depend heavily on civil service rules and MOUs and need counsel review before they
are added.

## Checks

`scripts/test/templates.test.mjs` runs with the other tests (`node --test scripts/test/*.test.mjs`).
It checks every `templates/*.md` file except this README, and every `letter` block in
`references/`, for: the banner; the header fields; placeholders in brackets only; no SSNs,
email addresses, realistic names or unverified phone numbers; no `[VERIFY` marker anywhere
(a template states only ledger facts) and no `[CHECK LOCALLY` marker inside a letter (use a
`[PLACEHOLDER]` for the county's own detail; the marker may appear in Notes for HR); Missouri labels; the
counsel-review line on discipline and separation templates; and that every figure and
citation comes from a ledger fact the header lists, and that each of those facts lists the
template in its `files`.
