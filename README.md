# Access To HR — Workday County HR Skill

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

This repository is a **[Claude skill](https://support.claude.com/en/articles/12512180-use-skills-in-claude)**: a `SKILL.md` file plus 30 reference files that Claude loads when someone asks a county HR question. There is no app to install or run. The skill gives Claude:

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
| HR administrators | Workday configuration, security, reports, integrations |
| HR directors | Strategy, board reporting, labor relations, workforce planning |

It is written for **county and local government** HR. Private employers can use the federal guidance, but the civil service, public records and pension content assumes a public employer.

## What it covers

| Area | Reference files |
|---|---|
| Hiring and onboarding | `recruiting`, `job-classification`, `onboarding`, `seasonal-temp-workforce` |
| Pay and time | `compensation`, `time-tracking-payroll`, `dei-pay-equity`, `hr-budget-finance` |
| Leave and benefits | `leave-absence`, `benefits`, `workers-compensation` |
| Performance and relations | `performance`, `employee-relations`, `labor-relations` |
| Separation | `offboarding-separation` |
| Compliance and records | `compliance`, `records-management`, `missouri-specific`, `kansas-specific` |
| Public safety | `public-safety-hr`, `emergency-management-hr` |
| Workday administration | `system-administration`, `implementation-optimization`, `vendor-hr-technology`, `change-management-adoption` |
| Leadership and planning | `hr-director-playbook`, `workforce-planning`, `hr-kpi-baseline`, `learning-development`, `hr-communications` |
| Answer format | `response-templates` |

All of these files are in [`references/`](references/). [`SKILL.md`](SKILL.md) has the full directory and tells Claude when to load each one.

## Example prompts

- "An employee asked for intermittent FMLA and also mentioned a disability. How do we handle both?"
- "We received a grievance about overtime assignment. What are our first steps under the MOU?"
- "How do we set up a 28-day 7(k) work period for deputies in Workday?"
- "A reporter sent a Sunshine Law request for employee salaries. What can we release, and how fast?"
- "I'm a new HR director at a 400-employee county. What should I do in my first 90 days?"
- "Build me a report of separated employees who still have Workday security access."

## Install

### claude.ai (Pro, Max, Team or Enterprise)

1. Get the skill folder:
   - **Easiest:** download `workday-county-hr.zip` from the newest release on the [Releases page](https://github.com/dougdevitre/access-to-hr/releases). No GitHub account needed, and the file doesn't expire.
   - **Latest unreleased changes:** open the latest successful [Skill references](https://github.com/dougdevitre/access-to-hr/actions/workflows/skill-references.yml) run on `main` and download the `workday-county-hr` artifact. It is already a ZIP file with the right folder inside. Artifacts are kept for 30 days.
   - **Or build it yourself:**
     ```bash
     git clone https://github.com/dougdevitre/access-to-hr.git
     mkdir -p dist/workday-county-hr
     cp -r access-to-hr/SKILL.md access-to-hr/DISCLAIMER.md access-to-hr/LICENSE access-to-hr/references dist/workday-county-hr/
     (cd dist && zip -r workday-county-hr.zip workday-county-hr)
     ```
2. In Claude, open **Settings → Capabilities**, make sure skills are turned on, and upload `workday-county-hr.zip`.
3. Start a new chat and ask an HR question. Claude loads the skill when the question matches.

Upload steps can change. If these don't match what you see, follow Anthropic's current guide: [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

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

## How current the content is

Employment law and benefit limits change every year: IRS and ACA figures in January, new Kansas laws on July 1, new Missouri laws on August 28.

- Reference files that have been checked against official sources end with a **`Checked YYYY-MM-DD.`** line and a list of sources.
- Facts that could not yet be confirmed are marked **`[VERIFY: ...]`**. Confirm them before you rely on them.
- On every pull request and every push to `main`, the [Skill references](.github/workflows/skill-references.yml) workflow posts a table of each file's Checked date and open `[VERIFY]` items to the job summary.

## Quality checks

| Workflow | What it checks | Fails the build when |
|---|---|---|
| [Skill frontmatter](.github/workflows/skill-frontmatter.yml) | `SKILL.md` meets the claude.ai upload rules (name, description length, no XML tags) | A rule is broken |
| [Skill references](.github/workflows/skill-references.yml) | Every reference file named in `SKILL.md` exists, every file in `references/` is listed, and `evals/cases.json` is valid. Also packages the skill. | A path is missing, a file is unlisted, or an eval case is broken. Missing Checked dates and open `[VERIFY]` items show as warnings only. |
| [Link check](.github/workflows/link-check.yml) | Every external link in the docs still works | A pull request adds a broken link. The monthly run opens an issue instead. |
| [Annual refresh reminder](.github/workflows/annual-refresh.yml) | Opens a checklist issue each January for the yearly figures | Never fails; it only opens an issue |
| [Release](.github/workflows/release.yml) | On a `v*` tag, reruns the reference check, builds `workday-county-hr.zip` and publishes a GitHub Release with it attached | The reference check fails, so nothing is published |

Run the same checks locally:

```bash
python3 .github/scripts/check-skill-frontmatter.py SKILL.md workday-county-hr   # needs: pip install pyyaml
python3 .github/scripts/check-skill-references.py .
```

## Contributing

Corrections are especially welcome: a changed law, an outdated figure, or a Workday path that is different in current releases.

- Report one with the [Outdated fact](https://github.com/dougdevitre/access-to-hr/issues/new?template=outdated-fact.yml) or [Workday path](https://github.com/dougdevitre/access-to-hr/issues/new?template=workday-path.yml) issue form.
- To change content, read [CONTRIBUTING.md](CONTRIBUTING.md): primary sources only, cite the section, and mark anything unconfirmed `[VERIFY: ...]` (or `[CHECK LOCALLY: ...]` when it depends on the county).
- [MAINTENANCE.md](MAINTENANCE.md) has the yearly refresh calendar. [CHANGELOG.md](CHANGELOG.md) lists content changes.
- Run the [evals](evals/README.md) after changing `SKILL.md` or a reference file.

## License

MIT. See [LICENSE](LICENSE). The full disclaimer is in [DISCLAIMER.md](DISCLAIMER.md).

---

Part of the [Access To](https://dougdevitre.github.io/access-to/) civic tech initiative — open-source tools for community access to justice, health, housing, and services.
