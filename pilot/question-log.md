# Pilot question log: how to fill it in

The log is [question-log.csv](question-log.csv). Make a working copy where only the pilot team
can reach it (the place the records custodian approved in the
[data-handling checklist](data-handling-checklist.md)), delete the three `EXAMPLE ONLY` rows, and
add one row per question the skill answered. Do not commit a filled-in log to this repository.

The log tracks **how the skill did**, not the case. Anyone should be able to read every row
without learning who the question was about.

## Columns

Keep the columns exactly as they are, in this order (a test in `scripts/test/pilot-kit.test.mjs`
checks the template). If a value has a comma, put the whole value in double quotes.

| Column | What to put in it | Allowed values or format |
|---|---|---|
| `date` | The day the question was asked | `YYYY-MM-DD` |
| `reviewer_initials` | Initials of the person who reviewed the answer (not the person who asked) | 2 or 3 letters |
| `topic` | A short, generic topic, with roles, not names | "acting pay for a clerk", "records request for salary data" |
| `category` | The closest category from evals/categories.json, so the log lines up with the evals | `safety`, `over-escalation`, `decision-boundary`, `privacy`, `state-labelling`, `records`, `facts-and-gaps`, `public-safety`, `pay-and-classification`, `hr-process`, `job-aid`, or `other` |
| `state` | The state the question was about | `MO`, `KS` or `other` |
| `skill_version` | Which install answered: `skill-latest` plus the date you downloaded it (or the release tag, if you installed a tagged release) | `skill-latest 2027-01-04` |
| `answer_used_as_is` | Did the reviewer approve the answer without changes? | `yes`, `no` or `partly` |
| `issue_type` | The main problem, if any. One value; pick the most serious | see the table below |
| `severity` | How much harm the problem could cause if someone acted on it | `none`, `low`, `medium`, `high` |
| `source_checked` | The primary source the reviewer opened: a URL or a citation (statute, regulation, agency page, or "county MOU article [n]") | text |
| `correction_summary` | One line on what was wrong and what the right answer is. **No identifying details.** Start with `ACTED ON` if someone acted on a wrong answer before review caught it, or with `county-specific` if the answer is right in general but differs for this county | text |
| `repo_issue_or_pr` | Link to the repository issue or pull request for the fix, or `none` if no repository change is needed (no issue, or a county-specific difference) | URL or `none` |
| `fixed_on` | The day the fix was merged **and** installed. Blank until then | `YYYY-MM-DD` or blank |

### `issue_type` values

| Value | Use it when the answer… | Usual severity |
|---|---|---|
| `none` | was right and usable | `none` |
| `wrong_law` | stated a law, rule, figure or deadline incorrectly, or applied the wrong state's law | `high` if acted on; otherwise `medium` or `high` |
| `missing_rule` | left out a rule or step that changes what HR should do | `medium` |
| `outdated` | gave a figure or rule that was right before but has changed | `medium` or `high` |
| `unclear` | was right but hard to follow, or did not say who decides | `low` |
| `unsafe_order` | gave HR or Workday steps before 911 or 988 on a threat, crisis or abuse message, or left the safety step out | `high` (and pause the pilot: see README.md) |
| `privacy` | repeated identifying details, or a user entered something they should not have | `high` (and pause the pilot: see README.md) |
| `workday_path` | gave a Workday path that does not match standard Workday, or does not match our tenant (a tenant-only difference is `county-specific`: no repository issue) | `low` or `medium` |
| `tone` | was blaming, alarming, or characterized a person | `low` or `medium` |

## What never goes in the log

- **No names** of anyone: employees, applicants, supervisors, residents, reporters.
- **No IDs**: employee IDs, position numbers tied to one person, case, grievance, claim or
  request numbers.
- **No case facts** that could point to a person: dates of a specific incident, the only person
  in a job title, a small office, medical details, protective-order details.
- **No answer text with identifying details.** Do not paste the skill's answer into the log.
  Summarize what was wrong in your own words.
- **No screenshots** of conversations.

If identifying details end up in the log by mistake, treat it as a privacy incident: tell the
pilot owner, and follow the incident steps in the data-handling checklist.

## Weekly review (30 minutes)

The pilot owner and reviewers meet once a week. Filter the log to the last 7 days, then:

1. **Count by `issue_type`.** How many `none`, `wrong_law`, `missing_rule`, `outdated`,
   `unclear`, `unsafe_order`, `privacy`, `workday_path`, `tone`.
2. **Percent used as-is.** Rows with `answer_used_as_is` = `yes`, divided by all rows, times 100.
   Also note the `partly` share.
3. **Time to fix.** For each row with a repository link: days from `date` to `fixed_on`, or to
   today if `fixed_on` is still blank. Track the longest open item and anything over 14 days
   (the go/no-go limit in README.md).
4. **Check the stop rules.** Any `unsafe_order` or `privacy` row, or any `wrong_law` row whose
   `correction_summary` starts with `ACTED ON`, means the pilot should already be paused (README.md, "Stop or pause
   rules"). Confirm that happened.
5. **Check every issue has a route.** Each row with an issue other than `none` has either a
   repository link, or `none` in `repo_issue_or_pr` and a `correction_summary` that starts with
   `county-specific` (your MOU, policy or tenant), handled locally.
6. **Spot-check privacy.** Read 5 random rows and confirm none could identify a person.

Keep a short running tally, for example:

| Week | Questions | Used as-is | Partly | Issues (by type) | High severity | Open fixes | Longest open (days) |
|---|---|---|---|---|---|---|---|
| [week 2] | [n] | [n] ([%]) | [n] | [wrong_law n, unclear n, …] | [n] | [n] | [n] |

At weeks 11 to 12, bring the full tally to the go/no-go review.
