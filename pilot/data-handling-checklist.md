# Data-handling checklist: sign-off before the pilot

> **Educational information only, not legal advice.** This is a list of questions for the county
> to answer and record. It does not state the vendor's policies: confirm each answer with the
> vendor's **current** documentation, the admin console and the county's contract, and keep a
> copy (with its date) of what you relied on.

Complete this before any pilot user signs in. IT, the records custodian and the county counselor
each review it, and all three sign the table at the end. Record answers in your own copy, not in
this repository.

## 1. Plan and workspace

- [ ] Which Claude plan will the pilot use, and is it a workspace the county administers (not a
  personal account)? The skill's install steps for Team or Enterprise plans have an organization
  owner turn on skills and code execution (README.md, "Install"). Answer: [plan, workspace name]
- [ ] Who administers the workspace, and who is their backup? Answer: [IT role]
- [ ] Is the workspace limited to the named pilot users and reviewers? Answer: [yes / no, how]
- [ ] Which other features, connectors or integrations are turned on in the workspace? Should
  any be turned off for the pilot (for example, anything that could reach county systems or
  files)? Answer: [list and decision]
- [ ] Is the skill installed from the official `workday-county-hr.zip` on the repository's
  `skill-latest` release, and who is allowed to install or upgrade it? Answer: [role]

## 2. Retention and training settings: confirm with the vendor

Check each in the admin console and the vendor's current documentation and contract. Write down
where you found the answer and the date.

- [ ] How long are conversations and uploaded files kept, and can the county change that?
- [ ] Can users or admins delete conversations, and what happens to deleted data?
- [ ] Are any memory, chat-history search or similar features turned on that carry content from
  one conversation into another? Should they be off for the pilot? (The skill itself stores
  nothing between conversations; this is about the workspace.)
- [ ] Is conversation content used to train models under this plan? Where is that setting, and
  who can change it?
- [ ] Can the county export conversations (for a records request or a litigation hold)? Who can
  do it, and in what format?
- [ ] Where is data stored and processed, and does that meet county or state requirements?
- [ ] What audit logs does the admin console provide (sign-ins, admin changes), and how long are
  they kept?
- [ ] What does the vendor's documentation say about access to customer content by the vendor's
  staff, and about notifying customers of a security incident?

## 3. Access and sign-in

- [ ] Do users sign in through the county's single sign-on, with multi-factor authentication?
  Answer: [yes / no]
- [ ] How is access removed the same day when a pilot user leaves the pilot or the county?
  Answer: [process, owner]
- [ ] Are county devices required? Is use from personal devices allowed? Answer: [decision]

## 4. The no-identifying-details rule

- [ ] Every pilot user has signed the [usage policy](usage-policy.md), including the list of
  prohibited inputs (names, SSNs, employee IDs, medical details, case details; use roles and
  placeholders).
- [ ] Training covered how to de-identify a question (references/privacy-and-redaction.md in the
  skill: "Rewriting a Case as a De-identified Scenario").
- [ ] The [question log](question-log.md) is kept where only the pilot team can reach it, and it
  holds no identifying details.
- [ ] No Workday exports with individual rows are used with the tool; only counts with ID
  columns removed.

## 5. Public records and litigation holds

Questions for the **records custodian** and the **county counselor**. For a Missouri county, the
Sunshine Law (RSMo 610) and the State and Local Records Law (RSMo 109.200 to 109.310, the
retention source the skill names in states/missouri.md) are the starting points; the counselor
decides how they apply.

- [ ] Are the pilot's conversations, saved outputs and question log public records? If some
  parts could be closed, on what basis, and who decides each request?
- [ ] Which retention schedule series covers them, and for how long must they be kept? Who keeps
  the official copy (the vendor workspace, an export, or the log only)?
- [ ] How would the county find and produce pilot records for a records request, within the
  response time the law requires (see references/open-records-requests.md in the skill)?
- [ ] If a litigation hold is issued, how are pilot conversations preserved (turning off deletion,
  exporting), and who does it?
- [ ] Should pilot users avoid saving or exporting conversations until these answers are settled?

## 6. Procurement and contract

- [ ] Does the county's procurement policy require a purchase approval, a contract or a board
  approval for this plan? Answer: [decision, approver]
- [ ] Has the county counselor reviewed the vendor's terms (data use, confidentiality,
  retention, security, incident notice, governing law) and any data-processing agreement?
- [ ] Are there state or county rules on AI use, or on sending public-employee data to a cloud
  service, that apply? Answer: [counselor's note]
- [ ] Is the budget owner identified, and is the cost approved for the pilot period?

## 7. Incident response

A privacy incident includes identifying details typed into the tool, put in the log, or shared
beyond the pilot team.

- [ ] Incident contact: [IT or security lead], backup: [role]. How to reach them: [county
  internal channel]
- [ ] Steps: stop using the tool; do not copy the details anywhere else; tell the pilot owner and
  the incident contact at once; the incident contact decides whether to delete or preserve the
  conversation (check with the county counselor first, in case a hold applies); the county
  counselor decides whether any notice is required; log the incident in the question log as
  `privacy`, without the details.
- [ ] The pilot pauses until the pilot owner and the county counselor agree it can restart
  (pilot README, "Stop or pause rules").
- [ ] For a security or privacy problem in the skill itself, the pilot owner reports it privately
  to the repository (SECURITY.md).

## Sign-off

| Role | Name | Decision (approve / approve with conditions / not approved) | Conditions or notes | Date |
|---|---|---|---|---|
| IT or security lead | [Name] |  |  | [date] |
| Records custodian | [Name] |  |  | [date] |
| County counselor | [Name] |  |  | [date] |
| Pilot owner (HR Director or designee) | [Name] |  |  | [date] |
