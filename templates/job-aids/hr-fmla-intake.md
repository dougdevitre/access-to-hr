# Job Aid: FMLA Intake Checklist (HR)

> **Draft for HR or counsel review — not legal advice.** Check the leave types and paths in
> your own Workday tenant before printing. The official notices come from dol.gov.

| Field | Value |
|---|---|
| Purpose | Walk HR through the first contact on a possible FMLA leave: eligibility, notices, certification and the Workday record. |
| Who uses it | HR partners and leave administrators |
| Workday path | `Absence > Leave of Absence > Create`; notices: `Worker Profile > Documents > Add Document` (Confidential — Medical) |
| Missouri only | No |
| Ledger facts | `fmla-12-months`, `fmla-1250-hours`, `fmla-50-75-mile-test`, `fmla-eligibility-notice-5-days`, `fmla-rights-notice`, `fmla-designation-notice-5-days`, `fmla-cert-15-days` |

## Job aid

**FMLA intake: the first contact**

**Workday path (verify in your tenant):** `Absence > Leave of Absence > Create`

**1. Start the clock.** Write down the date of the request, or the date HR learned the absence may be for an FMLA reason: [REQUEST DATE].

**2. Safety and other branches first.** Danger, crisis or abuse: follow the escalation steps first. A work injury: workers' compensation first, then FMLA. Pregnancy limits: PWFA accommodation too. Run the leave triage order.

**3. Eligibility (all three must be true)**

- [ ] Employed at least 12 months
- [ ] Worked at least 1,250 hours of service in the 12 months before the leave starts
- [ ] Works at a site with 50+ employees within 75 miles

A county is a covered employer at any size, but each employee must still meet all three.

**4. Notices**

| Notice | When |
|---|---|
| Eligibility notice (DOL form WH-381) | Within 5 business days of the request, or of learning the leave may be for an FMLA reason, absent extenuating circumstances |
| Rights and responsibilities notice (also on WH-381) | Each time an eligibility notice is given |
| Designation notice (DOL form WH-382) | Within 5 business days of having enough information to decide, absent extenuating circumstances |

**5. Certification.** If you ask for medical certification, the employee returns it generally within 15 calendar days after the request. Ask only for what the form asks; no diagnosis in Workday.

**6. Workday**

1. Create the leave at the path above: FMLA (Continuous) or FMLA (Intermittent), with the first day and estimated last day.
2. Attach the notices and certification under `Worker Profile > Documents > Add Document`, Confidential — Medical category.
3. Run paid leave, workers' compensation or disability alongside it where policy and the MOU allow.
4. Tell the supervisor only the dates and any work restrictions, never the reason.

**Who to call**

| For | Who | Phone or email |
|---|---|---|
| Policy, MOU or a hard case | [HR DIRECTOR OR LEAVE LEAD ROLE] | [PHONE OR EMAIL] |
| Denial, discipline or ending employment during or after leave | [COUNTY COUNSELOR OFFICE] | [PHONE OR EMAIL] |
| Pay during leave | [PAYROLL CONTACT ROLE] | [PHONE OR EMAIL] |

Job aid, not policy or legal advice. Your county's policy, MOU and Workday tenant decide. Reviewed by [HR ROLE] on [DATE].

## Notes for HR

- Eligibility, notices and the Workday steps follow references/leave-absence.md ("FMLA Notice
  Deadlines", "FMLA in Workday") and references/leave-triage.md (the order of questions and
  the rule that a supervisor gets dates and restrictions, not the reason).
- Use the DOL forms from dol.gov; this aid does not recreate them. Check the expiration date
  printed on each form before sending it ("DOL FMLA Forms" in references/leave-absence.md).
- The cover letters for each step (eligibility and rights and responsibilities, certification
  request, incomplete-certification cure, designation) are the notice packet in
  references/leave-absence.md, "FMLA Notice Packet": the `templates/fmla-*.md` files.
- Every figure here is a ledger fact listed in the header, and each fact lists this file, so
  `node scripts/check-facts.mjs` catches drift.
