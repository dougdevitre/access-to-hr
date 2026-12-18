# Briefing for the county counselor

*Hand-edited; the packet script does not overwrite this file. Counts are as of 2026-12-18. The
current counts are always in [README.md](README.md).*

## What you are being asked to do

Some county HR staff will use an AI skill (`workday-county-hr`) during a limited pilot. The
pilot runs 60 to 90 days, and a person reviews every answer before anyone acts on it (see
[pilot/README.md](../pilot/README.md)). The skill gives general educational HR information,
not legal advice. Where the law is unclear, or the answer depends on the facts, the skill
says so and tells HR to ask you. This packet collects every one of those places so you can
answer each one once, ahead of time.

**Before the pilot starts, the decisions that matter most are the first four groups below.
Together they cover most of the 52 Missouri open questions.** The other items can wait, or
county HR can close them without you.

## What has already been checked

- Legal numbers, deadlines, citations and phone numbers in the skill are recorded in
  `facts/ledger.json` (694 facts). Each fact has its primary source, the date it was read and
  a recheck date. A small number of figures are not in the ledger: some are marked
  unconfirmed in the text, and some are on a fixed list that can only shrink. CI fails any
  change that adds a new figure without a ledger fact.
- In five audit rounds, the skill answered 109 realistic Missouri county HR questions using
  only its own files. A reviewer graded each answer against the statute or regulation, and a
  second reviewer re-checked the grade.
  - One answer stated the law wrongly (FMLA substitution of paid leave). It is corrected.
  - Every gap the audits found now has a sourced fix and a test case.
- **Not done yet:**
  - No lawyer has reviewed the skill.
  - The graded test run against the live model has not been run.
  - Some Missouri sources could not be opened by automated tools and still need a person to
    read them (see "Not for you" below).

## The Missouri decisions, grouped

Each group lists where the items are. In [items.csv](items.csv), filter `jurisdiction` = MO
and `type` = OPEN QUESTION.

1. **Do these Missouri wage statutes reach the county as employer?**
   - The statutes:
     - final pay (RSMo 290.110)
     - pay frequency (290.080)
     - 290.145
     - pay equity (290.400)
     - overtime (290.505)
     - the amusement or recreation clause in 290.500(5)
     - child labor (Chapter 294)
   - The skill quotes each statute's coverage language. It notes that RSMo 1.020(12) ("person"
     may include bodies politic) does not settle the question. Until you decide, it tells HR to
     get your position and record it. For child labor, it also tells HR to apply the stricter
     rule in the meantime.
   - **One written position per statute** would let the skill say "follow the county's
     recorded position" instead of "ask counsel" every time.
   - *Where:* compensation, offboarding-separation, onboarding, seasonal-temp-workforce,
     time-tracking-payroll and start-here-by-role in `references/`; `states/missouri.md`.
2. **Sunshine Law closure and closed meetings.**
   - The skill names likely closure grounds, for example RSMo 610.021(3) and (13) and 590.502
     for officer investigations. It always leaves the decision on each record to you.
   - **Useful from you:** who decides closure day to day, and any standing county practice for
     personnel, investigation and grievance files.
   - *Where:* SKILL.md, open-records-requests, employee-relations (including the
     accommodation tracker), report-catalog, and the records-request, complaint-intake,
     investigation and board-memo templates.
3. **Deputy and officer discipline.**
   - The questions:
     - whether *Loudermill* pre-termination steps apply alongside the RSMo 57.275 hearing
     - how RSMo 590.502 officer investigation rights apply
     - Garrity interviews
     - Weingarten-type requests under an MOU
   - *Where:* public-safety-hr, labor-relations, open-records-requests, and the
     investigation interview outlines.
4. **Leave statutes that bar only termination.**
   - Volunteer firefighter and disaster-team leave (RSMo 320.336) and crime-victim and witness
     leave (RSMo 595.209). Neither addresses lesser discipline. RSMo 595.218 creates no cause
     of action against public agencies.
   - The skill tells HR to hold attendance points and discipline until you review.
   - *Where:* `states/missouri.md` (Leave Laws), leave-triage, emergency-management-hr.
5. **Can wait until after launch** (each comes up less often):
   - whether county health staff are mandated reporters
   - Family Care Safety Registry coverage of county senior programs
   - the background check channel for jail staff
   - veterans' preference
   - E-Verify remedies against a county
   - financial disclosure (RSMo 105.483(11)) and conflict of interest
   - whistleblower coverage of a particular disclosure
   - the 2023 labor-relations amendment
   - workers' compensation care the employee arranges
   - whether a county rule requiring employees to live in the county is allowed (no general
     Missouri statute was found; `states/missouri.md`)
   - whether an election judge's day away is paid (RSMo 115.102 bars adverse action but is
     silent on pay; `states/missouri.md`)

## Not for you

- **CHECK LOCALLY (139 items).** These depend on the county's own policy, MOU, plan document
  or Workday setup. County HR closes them.
- **Missouri sources that need a person with a browser.** The Secretary of State's rules and
  records schedules (11 CSR 75, 8 CSR 10-3.070, county retention schedules), the DSS
  mandated-reporter course page, and the Ethics Commission site. They are listed with steps in
  [facts/needs-human-check.md](../facts/needs-human-check.md).
- **Kansas items (12).** Only relevant if the county is in Kansas.
- **Open questions marked `unclear` (19 items).** Most are in the litigation-hold templates
  and records-management. They say the county counselor decides whether a hold is needed,
  who receives it and when it is lifted. They describe your role when a case comes up, so no
  position is needed before the pilot. Three in the discipline templates ask whether a
  discipline record is open or closed; your group 2 position covers them.

## How to record a decision

- In [items.csv](items.csv), fill in the `decision`, `decided_by`, `decided_on` and `notes`
  columns. Regenerating the packet keeps them.
- Record each review session in [SIGNOFF.md](SIGNOFF.md).
- A recorded position on a group above can cover every item in that group. Write the group
  number in `notes`.
- HR then updates the skill text to match, citing the source you relied on. Nothing is
  changed in the skill without a primary source.
