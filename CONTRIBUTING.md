# Contributing to Access to HR

Thank you for helping. People use this skill to make real decisions about pay, leave and discipline, so accuracy comes first.

## Ground rules

- **Primary sources only for legal facts.** Every dollar amount, threshold, deadline, rate, statute citation and phone number needs a primary source: the statute (revisor.mo.gov, uscode.house.gov), the regulation (ecfr.gov) or the agency (dol.gov, eeoc.gov, osha.gov, irs.gov, uscis.gov, labor.mo.gov, molagers.org). Add or update its entry in `facts/ledger.json` with today's date. Anchor its `match` strings on the text that holds the figure itself, not a heading: CI fails when the claim states a number that no match string contains. Set `recheck_on` to the date the rule next changes and name the `cycle` (see the ledger's `$comment`); when you re-verify a fact, move `recheck_on` to the next cycle.
- **Educational, not legal advice.** Describe what the law generally requires and route decisions to HR leadership and the county counselor. Never decide whether to hire, discipline or terminate someone.
- **Label Missouri law.** Missouri is the default. Keep Missouri-only rules clearly marked so a county in another state isn't misled. `scripts/check-mo-labels.mjs` enforces this: a line in SKILL.md, `references/` or `templates/` that mentions RSMo, LAGERS, MHRA, MCHR, the Sunshine Law, POST or a 1-800-392- number fails CI unless that line (or its wrapped list item or paragraph), its table header or any heading above it says Missouri or MO. Because every sub-heading under a Missouri heading is treated as Missouri, don't put another state's rules (or a generic, all-states section) under a Missouri heading; give them their own heading at the same level. Add the label to the text. Only a true false positive (the term used generically, stating no Missouri rule) goes in `facts/mo-label-allowlist.json`, with a reason.
- **Safety first.** Don't weaken or move the 911/988 and escalation guidance in `SKILL.md`. Add an eval when you change it.
- **Neutral, respectful tone.** Describe conduct, not people. No accusations.
- **No real people.** Use roles ("the employee", "the deputy") and made-up examples only.
- **Letter templates follow `templates/README.md`.** Every template carries the standard header, the "Draft for HR or counsel review — not legal advice" banner and [PLACEHOLDER] fields only; its figures and citations come from ledger facts that list the template in their `files`, and one match string of each such fact is the template's own wording of the figure or deadline. The banner and any counsel-review line open the letter and end with "Remove this line (or these lines) before sending." `scripts/test/templates.test.mjs` checks this. Don't recreate official forms (FMLA WH-381/WH-382, Form I-9, COBRA notices); point to them.
- **Keep the safety notice.** The disclaimer blocks are synced from [dougdevitre/access-to](https://github.com/dougdevitre/access-to). Edit them there.

## Before you open a pull request

```bash
node --test scripts/test/*.test.mjs           # ledger, Missouri-label, eval, template and zip-build tests
node scripts/check-facts.mjs                  # fact ledger: in date, values present
node scripts/check-mo-labels.mjs              # Missouri-only law is labelled Missouri
python3 .github/scripts/check-skill-frontmatter.py SKILL.md workday-county-hr
scripts/build-skill-zip.sh                    # builds dist/workday-county-hr.zip
```

The zip-build test builds the zip twice in temp copies of the repo and checks that both are byte-identical. It is skipped only when `zip` is not installed.

## CI and branch protection

`.github/workflows/ci.yml` runs all of the checks above, in that order, on every pull request (there is no path filter, so a change to README.md or `.github/` is checked too) and on every push to `main`. Its single job is named **CI**, and it is the one status check a pull request needs. The other workflows do other jobs: `skill-package.yml` attaches the zip to the run and publishes the `skill-latest` release from `main`, `fact-freshness.yml` checks the ledger every week, and `link-check.yml` checks external links.

To make CI required (a repository admin does this once):

1. Go to **Settings > Branches** (or **Settings > Rules > Rulesets**) and add a rule for `main`.
2. Turn on **Require a pull request before merging**.
3. Turn on **Require status checks to pass**, search for **CI** and add it. It appears in the list after CI has run once. Turn on **Require branches to be up to date before merging**.
4. Do not add other checks as required. Path-filtered workflows such as `link-check.yml` do not run on every pull request, so a required check from one of them would block unrelated pull requests.
5. Save the rule.

Actions in every workflow are pinned to a full commit SHA, with the version in a comment. `.github/dependabot.yml` opens a weekly pull request to update them; CI must pass before it is merged.

## Found an outdated fact?

Open an **Outdated or wrong fact** issue with the file, the line and the primary source.
