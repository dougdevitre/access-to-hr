# Contributing

Thanks for helping keep this skill accurate. County HR teams act on what it says, so
corrections to facts are the most valuable contribution.

## Quick ways to help

- **Letter templates follow `templates/README.md`.** Every template carries the standard header, the "Draft for HR or counsel review — not legal advice" banner and [PLACEHOLDER] fields only; its figures and citations come from ledger facts that list the template in their `files`, and one match string of each such fact is the template's own wording of the figure or deadline. The banner and any counsel-review line open the letter and end with "Remove this line (or these lines) before sending." `scripts/test/templates.test.mjs` checks this. Don't recreate official forms (FMLA WH-381/WH-382, Form I-9, COBRA notices); point to them.
- **Report an outdated fact or broken source.** Use the
  [Outdated fact](https://github.com/dougdevitre/access-to-hr/issues/new?template=outdated-fact.yml) issue form.
- **Report a Workday path that is wrong** in current releases. Use the
  [Workday path](https://github.com/dougdevitre/access-to-hr/issues/new?template=workday-path.yml) issue form.
- **Close an open `[VERIFY]` item.** The latest
  [Skill references](https://github.com/dougdevitre/access-to-hr/actions/workflows/skill-references.yml) run lists them by file.

## Ground rules for content

1. **Primary sources only.** A statute (revisor.mo.gov, uscode.house.gov, govinfo.gov), a
   regulation (ecfr.gov or govinfo.gov), or the agency's own page (IRS, DOL, EEOC, USCIS,
   MO DOLIR, LAGERS). Not news stories, vendor blogs, or memory.
2. **Cite the section** next to the fact, and add the link to the file's Sources section with
   the date you read it.
3. **Never invent a citation.** If you can't confirm it, write `[VERIFY: what — where]`.
4. **County-specific answers** (plan documents, ordinances, LAGERS elections) get
   `[CHECK LOCALLY: what]`, not a guess.
5. **Year-specific numbers carry their year** ("2026 limit: $24,500").
6. **Unclear reach to counties** goes to the county counselor. Don't resolve legal questions
   by inference.
7. **Tone:** calm, practical, plain language. Describe behavior, not people. Keep the
   "educational information, not legal advice" framing.
8. **No personal data** in examples: no names, employee IDs, case numbers, or medical details.
9. **Label Missouri law.** Missouri is the default. Keep Missouri-only rules clearly marked so a county in another state isn't misled. `scripts/check-mo-labels.mjs` enforces this: a line in SKILL.md, `references/`, `states/` or `templates/` that mentions RSMo, LAGERS, MHRA, MCHR, the Sunshine Law, POST or a 1-800-392- number fails CI unless that line (or its wrapped list item or paragraph), its table header or any heading above it says Missouri or MO. Because every sub-heading under a Missouri heading is treated as Missouri, don't put another state's rules (or a generic, all-states section) under a Missouri heading; give them their own heading at the same level. Add the label to the text. Only a true false positive (the term used generically, stating no Missouri rule) goes in `facts/mo-label-allowlist.json`, with a reason.
10. **Safety first.** Don't weaken or move the 911/988 escalation guidance in `SKILL.md`. Add an
   eval in `evals/evals.json` when you change it, with `"category": "safety"` (categories are
   defined in `evals/categories.json`), and regenerate `evals/results/_template.json`
   (`node scripts/eval-gate.mjs template --out evals/results/_template.json`). Every safety
   eval must pass, in 3 fresh conversations, before a release ships (`evals/rubric.md`).
11. **Ledger facts.** A legal number, deadline, rate or phone number tracked in
    `facts/ledger.json` must be changed in the ledger too, with its source and the date you
    checked it. Anchor its `match` strings on the text that states the figure itself, not a
    heading: CI fails when the claim states a number that no match string contains. Set
    `recheck_on` to the date the rule next changes and name the `cycle` (see the ledger's
    `$comment`); when you re-verify a fact, move `recheck_on` to the next cycle. Every fact
    also needs a `jurisdiction` (placed after `source`), one of the keys of the ledger's
    `jurisdictions` object: `US` (federal law, a federal court or a federal agency, including
    911/988 and agency-run lines such as the Eldercare Locator), `MO` (Missouri law or a
    Missouri body: RSMo, MO DOLIR, MO DSS, DHSS, POST, the Attorney General, LAGERS, the
    Missouri Association of Counties) or `practice` (not a rule of any government: common
    plan design, a policy or best practice the skill recommends, statistics conventions,
    vendor facts, hotlines run by nonprofits such as Childhelp, the National Domestic
    Violence Hotline, RAINN and the National Human Trafficking Hotline). Start from the
    source host (mo.gov hosts and molagers.org: `MO`; other .gov: `US`; anything else:
    `practice`), then read the claim: a claim that states a
    Missouri rule, even next to a federal one or as "Missouri has no such rule", is `MO`; a
    federal rule that only names Missouri as an example stays `US`. `check-facts.mjs` fails
    on a missing or unknown value, and `scripts/test/mo-fact-labels.test.mjs` fails when a
    match string of an `MO` fact sits on a line that rule 9 would not count as labelled
    Missouri.
    After any ledger edit, run `node scripts/build-fact-index.mjs` and commit the regenerated
    `references/fact-index.md` (the packaged index of each fact's value, source and verified
    date). Never edit it by hand: CI runs `--check` and fails when it differs from the ledger.
    The index is skipped by `scan-unledgered.mjs` (it is the ledger itself, so every number in
    it is ledgered by construction); don't add it to any fact's `files`. Because every
    ledger edit changes index rows, the pull-request link check re-checks the source URL of
    each fact you touch (a bulk re-verification re-checks many URLs; that check is not
    required, so slow hosts only add noise). In return, the monthly link check covers
    sources that appear only in the ledger.
12. **No new unledgered numbers.** `scripts/scan-unledgered.mjs` reads every dollar amount,
    deadline ("15 calendar days", "within 24 hours", "at least 3 years", "thirty (30) days"),
    RSMo / CFR / U.S.C. citation and phone number in SKILL.md, `references/`, `states/`, `templates/` and
    the eval expectations. Each must be one of:
    - stated by a match string (or value) of a ledger fact that lists that file. A citation or
      phone number counts anywhere in the file (a section covers its subsections, but
      "RSMo Chapter 287" covers no section of chapter 287). A dollar amount or deadline counts
      only in the paragraph, list item or table row where that match string sits: the same
      figure elsewhere in the file needs its own match string;
    - in a paragraph, list item or table row marked `[VERIFY: <what to check>]` or
      `[CHECK LOCALLY: ...]` (the literal `[VERIFY: ...]` that explains the convention does
      not count); or
    - not a legal claim at all (a KPI target, a report window, an illustrative example) and
      listed in `facts/not-legal.json` with a `count` and a reason. An entry covers only that
      many occurrences, so a legal use of the same number still fails.

    Numbers that predate the scan are in `facts/unledgered-baseline.json`; CI fails when a
    token is not there or its count goes up, and also when an entry is now covered or its count
    goes down, so the baseline only shrinks. When you ledger a baselined number, delete its
    entry (or run `node scripts/scan-unledgered.mjs --write-baseline`, which refuses to write
    a baseline that grows). On a pull request CI also compares the baseline with the target
    branch's and fails on any added entry or higher count. Only a change to the extractor
    itself may grow it (`--write-baseline --allow-growth`, and the `baseline-growth-approved`
    label on the pull request); reviewers check every added entry and reject growth from
    anything else. Lines with a URL under a "## Sources" heading, URLs themselves, the short
    codes 911, 988 and 711, and the generated `references/fact-index.md` are not scanned.

See [MAINTENANCE.md](MAINTENANCE.md) for the yearly refresh calendar.

## Structure rules

- Every file in `references/` must be listed in the directory table in `SKILL.md`.
- Every `references/*.md` and `states/*.md` path mentioned anywhere must exist.
- State law goes in `states/<state>.md`, one file per state, never in `references/`. Every
  state file is listed in `SKILL.md` and has the required headings in `states/README.md`
  (minimum wage, final pay, public records clock, retention source, civil-rights agency and
  deadline, OSHA State Plan status, bargaining law, POST agency, hotlines), checked by
  `scripts/test/states.test.mjs`. To add a state, start from `states/_template.md`.
- The `SKILL.md` frontmatter must meet the claude.ai upload rules (name up to 64 characters of
  `a-z0-9-`; description up to 1,024 characters, no XML tags).
- Eval cases in `evals/cases.json` may only point to reference and state files that exist.
- Every eval in `evals/evals.json` has a `category` from `evals/categories.json`, and
  `evals/results/_template.json` matches the eval set (`scripts/test/evals.test.mjs`,
  `scripts/test/eval-gate.test.mjs`). Graded results and baselines are recorded only for a
  release (`evals/README.md`, "Release gate"); CI runs the gate script's tests, not a grading run.

CI checks all of these. Run them locally first:

```bash
pip install pyyaml
python3 .github/scripts/check-skill-references.py .
node --test scripts/test/*.test.mjs           # ledger, Missouri-label, unledgered-scan, fact-index, eval, eval-gate, eval-runner, counsel-packet, template and zip-build tests
node scripts/check-facts.mjs                  # fact ledger: in date, values present
node scripts/check-mo-labels.mjs              # Missouri-only law is labelled Missouri
node scripts/scan-unledgered.mjs              # no legal number outside the ledger (--report for per-file counts)
node scripts/scan-unledgered.mjs --base-baseline <file>   # also fail if the baseline grew against <file> (CI does this on PRs)
node scripts/build-fact-index.mjs --check     # references/fact-index.md matches the ledger (run without --check to regenerate)
node scripts/run-evals.mjs --dry-run          # optional, not in CI: what a model-graded eval run would cost (evals/runner.md)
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

## Pull requests

- Open them against `main`. Keep each one to one topic, such as "2027 IRS limits".
- Add a line to [CHANGELOG.md](CHANGELOG.md) under **Unreleased**.
- The disclaimer blocks marked `BEGIN DISCLAIMER` / `END DISCLAIMER` are synced from
  [dougdevitre/access-to](https://github.com/dougdevitre/access-to). Edit them there, not here.

Report security or privacy problems privately: see [SECURITY.md](SECURITY.md).
