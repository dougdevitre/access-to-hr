# Access to HR

<!-- BEGIN DISCLAIMER: synced from dougdevitre/access-to, edit it there -->
> [!IMPORTANT]
> **Educational information only.** Access to HR is not legal, medical, mental health, financial or safety advice, and using it creates no professional relationship. **In danger now? Call 911. For crisis support, call or text 988.** Confirm anything important with the official source or a licensed professional. Read the full [disclaimer](DISCLAIMER.md).
<!-- END DISCLAIMER -->

> A Claude skill for **county-government HR teams that use Workday**: how-to steps, compliance context and next steps for employees, managers, HR staff and HR directors.
> Part of **[Access To](https://dougdevitre.github.io/access-to/)**, open-source tools for the access gaps that matter most. [See all projects →](https://dougdevitre.github.io/access-to/about.html#pillars)

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## What it is

Access to HR is a [Claude skill](https://support.claude.com/en/articles/12512180-use-skills-in-claude), not an app: a `SKILL.md` plus 31 reference guides that Claude reads before answering. It covers the HR lifecycle in a county government, from position control and hiring through leave, discipline and separation, plus Workday administration, labor relations, public-safety HR, and the HR director's strategic playbook.

- **Government context built in:** civil service due process, MOUs/CBAs, position control, FLSA §7(k), EEO-4, Weingarten rights.
- **Missouri by default:** LAGERS, the Missouri Human Rights Act, the Sunshine Law, RSMo final pay, Missouri POST and Missouri workers' compensation. For a county in another state, the skill labels Missouri law **"Missouri only"** and gives the federal rule.
- **Safety first:** a threat, workplace violence or an employee in crisis gets 911 or 988 before any HR process.
- **Educational, not legal advice:** legal questions and decisions on hiring, discipline or termination go to the county counselor or employment counsel.

## Who it's for

| Audience | Typical questions |
|---|---|
| Employees | Time off, pay stubs, benefits, self-service |
| Managers | Approvals, performance reviews, recruiting |
| HR generalists and partners | Leave, investigations, compliance |
| HR administrators | Workday configuration, security, reports |
| HR directors | Strategy, board reporting, labor relations, workforce planning |

## Use as a Claude skill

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

## What's inside

```
SKILL.md                 routing, government context, safety rules, Workday paths
references/              30 topic guides (leave, FLSA and payroll, compensation,
                         employee relations, labor relations, public safety,
                         workers' comp, records, Missouri-specific law, ...)
templates/               letter and notice drafts (interview invitation, offer,
                         accommodation meeting, Missouri Sunshine Law reply,
                         separation benefits letter), each marked for HR review
facts/ledger.json        every legal number, deadline and phone number, with its
                         primary source and the date it was checked
evals/evals.json         test cases for escalation, scope and Missouri labeling
scripts/                 zip builder and the fact-ledger check
```

## Keeping it accurate

Employment law numbers change: salary thresholds, wage rates, filing deadlines, indexed benefit limits. `facts/ledger.json` lists each one with its primary source and a recheck date. CI fails a pull request when a fact is overdue or the text drifts from the ledger, and a weekly job opens an issue 30 days before facts come due.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report security or privacy problems privately: [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).
