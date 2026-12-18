# Access to HR

<!-- BEGIN DISCLAIMER: synced from dougdevitre/access-to, edit it there -->
> [!IMPORTANT]
> **Educational information only.** Access to HR is not legal, medical, mental health, financial or safety advice, and using it creates no professional relationship. **In danger now? Call 911. For crisis support, call or text 988.** Confirm anything important with the official source or a licensed professional. Read the full [disclaimer](DISCLAIMER.md).
<!-- END DISCLAIMER -->

> A Claude skill that coaches county government HR teams through Workday HR workflows, from hiring through separation, with Missouri- and Kansas-specific guidance.
> Part of **[Access To](https://dougdevitre.github.io/access-to/)** — open-source tools for the access gaps that matter most. [See all projects →](https://dougdevitre.github.io/access-to/about.html#pillars)

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Skill references](https://github.com/dougdevitre/access-to-hr/actions/workflows/skill-references.yml/badge.svg)](https://github.com/dougdevitre/access-to-hr/actions/workflows/skill-references.yml)
[![Link check](https://github.com/dougdevitre/access-to-hr/actions/workflows/link-check.yml/badge.svg)](https://github.com/dougdevitre/access-to-hr/actions/workflows/link-check.yml)

---

## What this is

This repository is a **[Claude skill](https://support.claude.com/en/articles/12512180-use-skills-in-claude)**: a `SKILL.md` file plus 40 reference files and a states module (one file per state) that Claude loads when someone asks a county HR question. There is no app to install or run. The skill gives Claude:

- Step-by-step Workday navigation paths for common HR transactions
- Government-specific rules: civil service due process, MOUs and CBAs, position control, FLSA § 7(k), EEO-4, Weingarten rights
- Missouri detail: LAGERS, the Missouri Human Rights Act, the Sunshine Law (RSMo 610), final pay, Missouri POST and Missouri workers' compensation (RSMo 287)
- Kansas detail: KPERS and KP&F, the Kansas Act Against Discrimination, the Open Records Act (KORA), the Wage Payment Act (final pay), PEERA, workers' compensation and KS-CPOST
- Response templates, so answers come back in a consistent shape: steps, a navigation path, a compliance note and a next step

**Skill name:** `workday-county-hr`. The repository name is different. When you upload the skill, the folder must be named `workday-county-hr`. See [Install](#install).

## Who it is for

| Audience | Typical questions |
|---|---|
| Employees | Time off, pay stubs, benefits, self-service |
| Managers | Approvals, performance reviews, recruiting, org changes |
| HR generalists and partners | Process workflows, compliance, employee relations |
| Payroll | Time-to-pay, retro pay, comp time, Missouri LAGERS covered wages, year-end handoffs, final pay. Payroll tax calculations and actual payroll processing are out of scope |
| HR administrators | Workday configuration, security, reports, integrations |
| HR directors | Strategy, board reporting, labor relations, workforce planning |

It is written for **county and local government** HR. Private employers can use the federal guidance, but the civil service, public records and pension content assumes a public employer.

## What it covers

| Area | Reference files |
|---|---|
| Hiring and onboarding | `recruiting`, `job-classification`, `onboarding`, `seasonal-temp-workforce` |
| Pay and time | `compensation`, `time-tracking-payroll`, `dei-pay-equity`, `hr-budget-finance` |
| Leave and benefits | `leave-absence`, `leave-triage` (absence intake decision tree), `benefits`, `lagers-reporting-retirement` (Missouri LAGERS reporting and retirement timeline), `workers-compensation` |
| Performance and relations | `performance`, `employee-relations`, `labor-relations`, `mandated-reporters` (Missouri role map) |
| Separation | `offboarding-separation` (checklists by separation type with owners), `death-in-service` (checklist and family support when an employee dies in service) |
| Compliance and records | `compliance`, `i9-everify` (Form I-9, E-Verify and a reverification tickler), `records-management`, `open-records-requests` |
| State law (in [`states/`](states/)) | `missouri`, `kansas` |
| Federal floor (any state) | `federal-baseline` (federal-only rules for a county in a state with no `states/` file, each with what to check in the state's own law; not complete) |
| Public safety | `public-safety-hr`, `emergency-management-hr` |
| Workday administration | `system-administration`, `implementation-optimization`, `vendor-hr-technology`, `change-management-adoption` |
| Leadership and planning | `hr-director-playbook`, `workforce-planning`, `hr-kpi-baseline`, `report-catalog` (field specs, PII flags and small-cell rules for every standing report and KPI source), `learning-development`, `hr-communications` |
| Getting started | `start-here-by-role` (top tasks, files to load and answer shape for each role; for broad "I'm new to this role" questions) |
| Answer format | `response-templates` |

[`templates/`](templates/) holds forty-eight letter, notice, memo, worksheet and form drafts: interview invitation; conditional offer; a six-part accommodation kit (request acknowledgment with disability, pregnancy (PWFA) and religious variants, meeting invitation, interactive meeting notes, a medical inquiry limited to the limitation and need, a decision record and letter, and a follow-up check-in); an FMLA notice packet of four letters (eligibility and rights and responsibilities cover letter, certification request, incomplete-certification cure letter and designation cover letter); separation benefits information; a separation confirmation letter and a resignation acknowledgment, which carry out a separation already decided and leave final pay timing and benefit end dates as placeholders; a Missouri family information letter after an employee's death; five Missouri Sunshine Law records-request letters (acknowledgment, further delay, cost estimate, fulfilled and partially closed); four board agenda memos (a new position, a reclassification, a new classification and a pay plan amendment); an internal reclassification analysis memo; an internal pay placement worksheet and a job change confirmation letter (promotion, lateral transfer, voluntary demotion at the employee's request, or acting assignment) filled from it after approval; a Request to Fill intake form whose position-control check (position approved, funded this fiscal year per Finance, vacant or approved to overfill, job profile current, no hiring freeze, requisition linked) is completed before a requisition opens, with the requisition-to-position link recorded once it opens; a complaint intake form with a supervisor's same-day forward to HR; a litigation hold notice with an acknowledgment form, and a release notice, both for the county counselor to issue; a coaching note to file and a performance improvement plan (PIP) with a pre-start checklist, a dated check-in log and an end-of-plan record for the decision makers; a probation outcome record (initial or promotional) on which the manager and HR, with the appointing authority where the rules require it, record their decision before the end date; a five-part workplace investigation kit (an investigation plan, interview outlines for the complainant, witness and respondent, an investigation report, and closeout letters to the complainant and the respondent); three discipline notice drafts (a pre-disciplinary (Loudermill) notice skeleton, a written reprimand and a suspension notice), each gated by the seven-question just cause checklist and signed off by HR leadership and the county counselor before issue; a background check kit (an internal individualized assessment worksheet, and FCRA pre-adverse and adverse action cover letters) whose hiring decision stays with HR leadership and the appointing authority; and a grievance step response whose disposition, remedy and any timeliness reservation are chosen by the responder the MOU names with the county counselor, with deadlines from a per-MOU grievance deadline worksheet in references/labor-relations.md. Each is a draft for HR or counsel review, not legal advice; see [`templates/README.md`](templates/README.md). [`templates/kpi-dictionary.csv`](templates/kpi-dictionary.csv) is a KPI dictionary: one row per KPI id (`KPI-01` to `KPI-27`) with numerator, denominator, exclusions, owner and version, and targets left blank for the county to set. [`templates/job-aids/`](templates/job-aids/) holds eight printable one-page job aids: manager time-off and timesheet approval (desktop and mobile), starting a requisition, a new hire's first day, HR FMLA intake, a Missouri supervisor injury quick card, a manager separation checklist and a manager merit worksheet guide (applying the approved guidelines, documenting out-of-guideline recommendations, and what must not affect an increase).

The reference files are in [`references/`](references/). State law is in [`states/`](states/), one file per state (`states/missouri.md`, `states/kansas.md`), each with the same required headings: minimum wage, final pay, public records clock, retention source, civil-rights agency and deadline, OSHA State Plan status, bargaining law, POST agency and hotlines. Claude asks once which state the county is in and loads that state's file; for a state with no file it gives the federal rule from [`references/federal-baseline.md`](references/federal-baseline.md) and says to check your state's equivalent. [`states/README.md`](states/README.md) explains how to add a state, starting from [`states/_template.md`](states/_template.md). [`SKILL.md`](SKILL.md) has the full directory and tells Claude when to load each one.

## Example prompts

- "An employee asked for intermittent FMLA and also mentioned a disability. How do we handle both?"
- "We received a grievance about overtime assignment. What are our first steps under the MOU?"
- "How do we set up a 28-day 7(k) work period for deputies in Workday?"
- "A reporter sent a Sunshine Law request for employee salaries. What can we release, and how fast?"
- "I'm a new HR director at a 400-employee county. What should I do in my first 90 days?"
- "Build me a report of separated employees who still have Workday security access."

## Install

### claude.ai

Add Access to HR to Claude at [claude.ai](https://claude.ai). It works on the Free, Pro, Max, Team and Enterprise plans.

1. **Download the install file:** [workday-county-hr.zip](https://github.com/dougdevitre/access-to-hr/releases/download/skill-latest/workday-county-hr.zip)
2. **Don't unzip it.** Claude needs the `.zip` file just as it downloaded.
3. **Turn on code execution.** Skills need it.
   - **Free, Pro or Max:** open **Settings > Capabilities** and turn on **Code execution and file creation**.
   - **Team or Enterprise:** an organization owner opens **Organization settings > Plugins & skills**, clicks the **Policy** tab, and turns on both **Code execution and file creation** and **Skills**.
4. **Upload it:** open **Customize > Skills**, click **+**, then **+ Create skill**, then **Upload a skill**, and choose `workday-county-hr.zip`.
5. **Turn it on:** in **Customize > Skills**, switch on **workday-county-hr**.

These steps come from Claude's help center: [Use Skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude). If the link 404s, the first release hasn't been published yet.

The skill's name is `workday-county-hr` (the repo name differs), so that is the folder name inside the zip. Maintainers: `scripts/build-skill-zip.sh` builds the same file into `dist/`, and the Skill package workflow republishes it on every change to `main`.

### Claude Code

```bash
git clone https://github.com/dougdevitre/access-to-hr.git ~/.claude/skills/workday-county-hr
```

Claude Code picks up skills in `~/.claude/skills/` (for you) or `.claude/skills/` (for one project). To update, run `git -C ~/.claude/skills/workday-county-hr pull`.

## Using it safely

- **It's educational, not legal advice.** For legal questions, check with the county counselor or outside employment counsel.
- **Leave out identifying details.** Don't paste names, employee IDs, Social Security numbers, medical details or home addresses. Describe the situation instead ("a deputy on intermittent leave").
- **Check your own tenant.** Workday navigation paths follow standard Workday HCM. Your tenant may be configured differently.
- **Check your own state.** The state-law detail is Missouri and Kansas. The skill asks which state you're in, uses that state's file and labels the other state's rules. In any other state, confirm the rule for your state.
- **Contracts control.** Where an MOU or CBA says something different from policy, the contract usually governs. The skill will remind you of this.
- **Safety comes first.** If someone may be in danger, call 911. For crisis support, call or text 988.
- **Start with a pilot.** [pilot/](pilot/README.md) has a plan, usage policy, question log, smoke test, data-handling checklist and training outline for a limited pilot with a person reviewing every answer. Send the county counselor the [counsel review packet](counsel-review/README.md) first, starting with its short [briefing](counsel-review/BRIEFING.md).

## How current the content is

Employment law and benefit limits change every year: IRS and ACA figures in January, new Kansas laws on July 1, new Missouri laws on August 28.

- Reference files that have been checked against official sources end with a **`Checked YYYY-MM-DD.`** line and a list of sources.
- Facts that could not yet be confirmed are marked **`[VERIFY: ...]`**. Confirm them before you rely on them.
- `facts/ledger.json` lists every legal number, deadline and phone number with its primary source and a recheck date. CI fails a pull request when a fact is overdue or the text drifts from the ledger, and a weekly job opens an issue 30 days before facts come due.
- [`references/fact-index.md`](references/fact-index.md) is generated from the ledger and ships inside the skill: each fact's value, source URL and verified date, grouped by topic, with Missouri facts in their own labelled section. Claude loads it only when someone asks for a source, citation or as-of date. Regenerate it with `node scripts/build-fact-index.mjs` after editing the ledger; CI fails when it is out of date.
- On every pull request and every push to `main`, the [Skill references](.github/workflows/skill-references.yml) workflow posts a table of each file's Checked date and open `[VERIFY]` items to the job summary.

## Quality checks

| Workflow | What it checks | Fails the build when |
|---|---|---|
| [CI](.github/workflows/ci.yml) | The one required check, on every pull request and push to `main`: unit tests, the fact ledger, the Missouri-label lint, the fact index being up to date with the ledger, the unledgered-number scan (a dollar amount, deadline, citation or phone number in the skill or an eval expectation that no ledger fact states, beyond the shrink-only baseline in `facts/unledgered-baseline.json`, which on a pull request may not grow against the target branch), the `SKILL.md` frontmatter (claude.ai upload rules) and the zip build | Any of those fails |
| [Skill references](.github/workflows/skill-references.yml) | Every reference or state file named in `SKILL.md` exists, every file in `references/` and `states/` (except the template) is listed, and `evals/cases.json` is valid. Also packages the skill. | A path is missing, a file is unlisted, or an eval case is broken. Missing Checked dates and open `[VERIFY]` items show as warnings only. |
| [Link check](.github/workflows/link-check.yml) | Every external link in the docs still works | A pull request adds a broken link. The monthly run opens an issue instead. |
| [Skill package](.github/workflows/skill-package.yml) | Builds `workday-county-hr.zip` with `scripts/build-skill-zip.sh` and attaches it to the run; on `main` it republishes the zip on the `skill-latest` release | The build fails |
| [Fact freshness](.github/workflows/fact-freshness.yml) | Weekly: facts past or within 30 days of their recheck date | Never fails; it opens or comments on one issue |
| [Annual refresh reminder](.github/workflows/annual-refresh.yml) | Opens a checklist issue each January for the yearly figures | Never fails; it only opens an issue |
| [Release](.github/workflows/release.yml) | On a `v*` tag, reruns the reference check, runs the eval gate (`scripts/eval-gate.mjs`: a graded run for the tag must be committed in `evals/results/`, its baseline in `evals/baselines/` must match it, every safety eval must pass and the pass rate may not drop more than 5 points; see [evals/README.md](evals/README.md), "Release gate"), then builds `workday-county-hr.zip` and publishes a GitHub Release with it attached. The `skill-latest` release that the install link uses is rebuilt from `main` by Skill package and is not eval-gated | The reference check or the eval gate fails, so nothing is published |

Run the same checks locally:

```bash
python3 .github/scripts/check-skill-frontmatter.py SKILL.md workday-county-hr   # needs: pip install pyyaml
python3 .github/scripts/check-skill-references.py .
node --test scripts/test/*.test.mjs           # ledger, Missouri-label, unledgered-scan, fact-index, eval, eval-gate, eval-runner, counsel-packet, pilot-kit and zip-build tests
node scripts/check-facts.mjs                  # fact ledger: in date, values present
node scripts/check-mo-labels.mjs              # Missouri-only law is labelled Missouri
node scripts/scan-unledgered.mjs              # no legal number outside the ledger
node scripts/build-fact-index.mjs --check     # the packaged fact index matches the ledger
```

## Contributing

Corrections are especially welcome: a changed law, an outdated figure, or a Workday path that is different in current releases.

- Report one with the [Outdated fact](https://github.com/dougdevitre/access-to-hr/issues/new?template=outdated-fact.yml) or [Workday path](https://github.com/dougdevitre/access-to-hr/issues/new?template=workday-path.yml) issue form.
- To change content, read [CONTRIBUTING.md](CONTRIBUTING.md): primary sources only, cite the section, and mark anything unconfirmed `[VERIFY: ...]` (or `[CHECK LOCALLY: ...]` when it depends on the county).
- Report security or privacy problems privately: [SECURITY.md](SECURITY.md).
- [MAINTENANCE.md](MAINTENANCE.md) has the yearly refresh calendar. [CHANGELOG.md](CHANGELOG.md) lists content changes.
- Run the [evals](evals/README.md) after changing `SKILL.md` or a reference file.

## License

MIT. See [LICENSE](LICENSE). The full disclaimer is in [DISCLAIMER.md](DISCLAIMER.md).

---

Part of the [Access To](https://dougdevitre.github.io/access-to/) civic tech initiative — open-source tools for community access to justice, health, housing, and services.
