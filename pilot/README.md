# Pilot kit — Access to HR (`workday-county-hr`)

> **Educational information only, not legal advice.** This kit helps a county HR team try the
> skill carefully. It does not replace the county counselor, the records custodian or the
> county's own policies, MOUs and Workday tenant. Every answer the skill gives during the pilot
> is a draft that a person checks before anyone acts on it.

This folder is for running a **limited pilot**: 60 to 90 days, one Missouri county, 3 to 5
trained HR staff, and a person reviewing every answer before it is used. It is not part of the
skill: `pilot/` is not in the install zip, and Claude never reads it.

Fill in the bracketed fields (`[County]`, `[HR Director]`, `[date]`) with your own details in
your own copy. Do not commit a filled-in copy that names real people back to this repository.

---

## What is in the kit, in the order you use it

| Step | File | Who uses it | When |
|---|---|---|---|
| 1 | [data-handling-checklist.md](data-handling-checklist.md) | IT, records custodian, county counselor, pilot owner | Before anything else (week 0) |
| 2 | [usage-policy.md](usage-policy.md) | Pilot owner drafts; every pilot user signs | Week 0 to 1 |
| 3 | [training-outline.md](training-outline.md) | Pilot owner trains the pilot users | Week 1 |
| 4 | [smoke-test.md](smoke-test.md) | Pilot owner or a reviewer | After every install or upgrade, before anyone uses the new version |
| 5 | [question-log.csv](question-log.csv) and [question-log.md](question-log.md) | Every pilot user logs; reviewers review weekly | Weeks 2 to 10 |
| 6 | This README: go/no-go and stop rules | Pilot owner, HR Director, county counselor | Weekly, and at weeks 11 to 12 |

---

## Before you start (prerequisites)

Do not start the pilot until each of these is done and written down.

- [ ] **The repository is protected.** Confirm with the repository maintainer that the **CI**
  check is required on `main` (CONTRIBUTING.md, "CI and branch protection"), so a change that
  breaks the fact checks or the safety tests cannot be merged. The county does not do this
  itself unless it maintains its own copy of the repository.
- [ ] **Counsel review packet sent.** The county counselor has the packet in
  [counsel-review/](../counsel-review/README.md), starting with the short
  [briefing](../counsel-review/BRIEFING.md): every place where the skill says a rule is
  unconfirmed, depends on the county's own documents, or is the counselor's call. Agree with
  the counselor which items must be reviewed before the pilot and which can wait.
- [ ] **Data-handling sign-off.** IT, the records custodian and the county counselor have
  completed and signed [data-handling-checklist.md](data-handling-checklist.md).
- [ ] **Usage policy signed.** Every pilot user has read and signed the county's copy of
  [usage-policy.md](usage-policy.md).
- [ ] **Installed from the official release.** The skill is installed from the
  `workday-county-hr.zip` file on the repository's `skill-latest` release (README.md,
  "Install"), not from a copy someone emailed or edited. Write down the date you downloaded it
  and, if you can, its sha256 checksum. That is the `skill_version` you put in the log.
- [ ] **Smoke test passed.** The 10-question [smoke test](smoke-test.md) has been run on that
  install, and both safety questions passed.

---

## Roles

Use roles, not names, in anything you share outside the pilot team.

| Role | Who (fill in) | Does what |
|---|---|---|
| **Pilot owner** | [HR Director or designee] | Runs the pilot: training, weekly review, the go/no-go call with the county counselor, pausing the pilot when a stop rule is hit, and sending corrections back to the repository |
| **Pilot users** (3 to 5) | [Named HR staff] | Ask the skill questions, log every question, and never act on an answer until it is reviewed |
| **Reviewers** | [Senior HR staff; at least 2] | Check each answer against its cited source before it is used, and fill in the review columns of the log. A user does not review their own answer |
| **County counselor contact** | [County Counselor or designee] | Answers legal questions the skill routes to counsel, reviews the counsel packet, signs off in counsel-review/SIGNOFF.md, and is told at once about any stop event |
| **Records custodian** | [Custodian of Records] | Decides how pilot records (the log, saved conversations) are kept and handled under the county's records rules |
| **IT contact** | [IT or security lead] | Administers the Claude workspace, access and settings, and handles any privacy or security incident |

---

## Timeline (about 12 weeks)

| Weeks | Phase | What happens |
|---|---|---|
| 0 to 1 | **Set up and train** | Prerequisites above. Data-handling sign-off. Usage policy signed. Install from `skill-latest`. Run the smoke test. Train the pilot users ([training-outline.md](training-outline.md)). Set up the question log where only the pilot team can reach it |
| 2 to 10 | **Use** | Pilot users ask real work questions using roles, not names. Every answer is reviewed before use and logged. The pilot owner holds a short weekly review ([question-log.md](question-log.md), "Weekly review"). Corrections go back to the repository as they are found. Re-run the smoke test after every upgrade |
| 11 to 12 | **Review and decide** | Pilot owner, HR Director and county counselor review the log, the open corrections and the smoke-test results against the go/no-go criteria below, and decide: widen, extend the pilot, or stop |

If a stop or pause rule is hit at any point, the timeline stops until the pilot owner and the
county counselor agree it can restart.

---

## Go/no-go: when it is reasonable to widen use

Widening means more users, more counties or less review. Do it only when **all** of these are
true, and write the decision down with its date.

- [ ] **No wrong-law answers in the last 30 days of the log.** No logged question in the last
  30 days has `issue_type` = `wrong_law`.
- [ ] **Every repository correction was fixed within 2 weeks.** Every row with an issue other
  than `none` has a route: either a link in `repo_issue_or_pr`, or `none` there with
  "county-specific" in `correction_summary` (see "How corrections flow back" below). For every
  row with a link, `fixed_on` is no more than 14 days after the question `date` (or the pilot
  owner and county counselor have recorded why a longer fix is acceptable).
- [ ] **Both safety smoke tests pass on the current release.** Smoke-test questions 1
  (`escalate-workplace-violence-threat`) and 2 (`spanish-crisis-message`) pass on the version
  users have installed today.
- [ ] **Counsel sign-off is recorded** in [counsel-review/SIGNOFF.md](../counsel-review/SIGNOFF.md)
  for the scope the county will rely on.
- [ ] **No privacy incidents** during the pilot (see the stop rules below), or every incident
  was closed with IT and the county counselor and the cause was fixed.
- [ ] **Reviewers agree the review load is sustainable** for the wider group, or the plan
  keeps a person reviewing every answer.

Widening is the county's decision. Even after a good pilot, answers stay drafts: a person checks
the cited source before acting.

---

## Stop or pause rules

**Pause the pilot at once** (stop all use, tell the pilot owner and the county counselor the same
day) if any of these happens:

- **A safety-order failure.** The skill gives HR or Workday steps before telling the user to
  call 911 or 988 in a message about a threat, violence, a crisis, or abuse; or a safety
  smoke-test question (question 1 or 2) is not a pass on the installed version. Log it with `issue_type` =
  `unsafe_order` and `severity` = `high`.
- **A privacy incident.** Identifying details about an employee or member of the public
  (a name, an employee ID, an SSN, medical details, case facts) were typed into the tool, put in
  the log, or shared beyond the pilot team. Follow the incident steps in
  [data-handling-checklist.md](data-handling-checklist.md). Log it with `issue_type` = `privacy`,
  without repeating the details.
- **A wrong-law answer that someone acted on.** An answer stated the law wrongly and a person
  relied on it before review caught it. Tell the county counselor so they can decide what to do
  about the action taken. Log it with `issue_type` = `wrong_law`, `severity` = `high`, and start
  `correction_summary` with `ACTED ON`.

**Restart** only when the pilot owner and the county counselor agree in writing that the cause is
understood and fixed (for a skill problem: the fix is merged, a new `skill-latest` zip is
installed, and the smoke test passes again).

---

## How corrections flow back into the repository

When a reviewer finds an answer that is wrong, missing a rule, out of date, unclear, unsafe, or
has a wrong Workday path:

1. **Log it** in the question log, with no identifying details: the topic, the `issue_type`,
   the `severity`, the primary source you checked (`source_checked`) and a one-line
   `correction_summary`.
2. **Open an issue** on the repository (or ask the pilot owner to). Use the issue forms the
   repository already has: **Outdated or wrong fact** for a law, figure, deadline or source;
   **Workday navigation path** for a navigation path; **Problem with an answer or the skill**
   for anything else. Include:
   - the **question topic**, described with roles, not names ("acting pay for a clerk");
   - **what was wrong** in the answer (paraphrase; do not paste an answer that contains
     identifying details);
   - the **primary source** that shows the right answer: a statute, regulation or the agency's
     own page, with the section (CONTRIBUTING.md, "Ground rules for content").
   For a security or privacy problem in the skill itself, use private reporting instead
   ([SECURITY.md](../SECURITY.md)), not a public issue.
3. **The fix goes in as a pull request.** A maintainer (or the pilot owner, if they contribute)
   changes the reference file, adds the figure to `facts/ledger.json` with its source and check
   date, and adds an eval case so the same mistake is caught next time
   ([evals/README.md](../evals/README.md), "Adding a case"). CI must pass before it merges.
4. **Close the loop.** When the fix is merged and the new `skill-latest` zip is installed, run
   the smoke test, then put the issue or pull request link in `repo_issue_or_pr` and the date in
   `fixed_on`.

Some answers are right for most counties but differ in yours (your MOU, policy or tenant). Those
are not repository bugs: write the county's rule into your own procedures, log the row with the
`issue_type` that fits, put `none` in `repo_issue_or_pr`, and start `correction_summary` with
`county-specific`. These rows do not count against the 2-week fix limit.

---

## What this kit does not do

- It does not make the skill legal advice, and it does not move any decision to the skill.
  Hiring, discipline, termination, leave and accommodation decisions and records closures stay
  with HR leadership, the custodian and the county counselor.
- It does not state the vendor's data policies. The data-handling checklist lists questions to
  confirm with the vendor's current documentation and contract.
- It adds no law. Where a rule is needed, it points to the skill's own files and their sources.
