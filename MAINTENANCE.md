# Maintenance

This skill gives county HR teams dated, sourced facts. Many of those facts change on a fixed
schedule. This file says what to recheck, when, and which reference file it touches.

## How a fact is marked

| Marker | Meaning | What to do |
|---|---|---|
| `Checked YYYY-MM-DD.` (a line of its own, in the file's Sources section) | The file's facts were checked against official sources on that date | Update the date only after you recheck the file |
| `[VERIFY: what — where]` | Could not be confirmed against an official source | Confirm it and cite the source, or leave the marker |
| `[CHECK LOCALLY: what]` | Depends on the county itself (plan documents, ordinances, elections) | Leave as is; the skill tells users to check |

The [Skill references](.github/workflows/skill-references.yml) workflow lists every file's
Checked date and open `[VERIFY]` count in its job summary. It warns when a Checked date is more
than a year old.

## Annual calendar

| When | What changes | Where to look | Files to update |
|---|---|---|---|
| **October–November** | Next year's 457(b) deferral and catch-up limits | IRS newsroom (annual COLA release) | `benefits.md` |
| **Before open enrollment** | ACA affordability percentage for the next plan year | IRS Revenue Procedure (required contribution percentage) | `benefits.md` |
| **December–January** | Forms 1094-C/1095-C furnishing and filing dates | IRS Instructions for Forms 1094-C and 1095-C | `benefits.md`, `compliance.md`, `time-tracking-payroll.md` |
| **January** | Missouri minimum wage (no automatic CPI increase since HB 567, 2025; check for new legislation) | MO DOLIR | `states/missouri.md`, `compensation.md`, `compliance.md` |
| **January** | Educational assistance exclusion and fringe benefit rules | IRS Publication 15-B (new edition) | `learning-development.md` |
| **July 1** | Missouri workers' comp maximum/minimum rates and mileage rate for the new fiscal year | MO Division of Workers' Compensation, Form WC-110 | `workers-compensation.md` |
| **July 1** | New Kansas laws take effect | ksrevisor.gov (session laws and updated statutes); Kansas DOL | `states/kansas.md` |
| **KPERS valuation (annually)** | KPERS and KP&F employer contribution rates for local employers | kspers.gov | `states/kansas.md` |
| **July** | New annual CFR editions (Title 29 on July 1; Title 26 on April 1; Title 49 on October 1) | govinfo.gov | Files that cite CFR sections |
| **August 28** | New Missouri laws take effect | revisor.mo.gov ("Recent Sections"); MO DOLIR | `states/missouri.md` and any file citing RSMo |
| **EEO-4 cycle years** | EEO-4 snapshot date, data elements and deadline | EEOC EEO-4 instruction booklet | `compliance.md`, `dei-pay-equity.md` |
| **LAGERS valuation (annually)** | Employer contribution rates | LAGERS employer rates page; county's valuation | `hr-budget-finance.md`, `benefits.md` |
| **Each Workday release** | Navigation paths, task names | Workday release notes in the customer's tenant | `SKILL.md` Quick Navigation, `system-administration.md` |

A scheduled workflow ([annual-refresh.yml](.github/workflows/annual-refresh.yml)) opens a
checklist issue each January with this calendar.

## Rules for a fact change

1. Read the primary source: statute, regulation, or the agency's own page. Not a news story,
   vendor blog, or memory.
2. Quote or closely paraphrase it, and cite the section (for example, `29 CFR 825.305(b)`,
   `RSMo 213.111.4`).
3. Add the source link to the file's Sources section with the date you read it.
4. Year-specific numbers carry their year ("2026 limits"), so a stale figure is obvious.
5. If a rule's reach to counties is unclear from its text, say so and route it to the county
   counselor. Don't resolve legal questions by inference.
6. Run the checks before opening a pull request:

```bash
python3 .github/scripts/check-skill-frontmatter.py SKILL.md workday-county-hr
python3 .github/scripts/check-skill-references.py .
node --test scripts/test/*.test.mjs
node scripts/check-facts.mjs
node scripts/check-mo-labels.mjs
node scripts/scan-unledgered.mjs              # no legal number outside the ledger
node scripts/build-fact-index.mjs --check     # references/fact-index.md matches the ledger
```

   After any edit to `facts/ledger.json` (a new fact, a re-verified date, a changed value or
   source), run `node scripts/build-fact-index.mjs` and commit the regenerated
   `references/fact-index.md`. Never edit the index by hand.

   Before sending the skill to counsel for review, run `node scripts/build-counsel-packet.mjs`
   and commit the regenerated `counsel-review/` (every `[VERIFY]`, `[CHECK LOCALLY]` and open
   legal question, with file and line). Reviewer decisions in `counsel-review/items.csv` and
   the sign-off in `counsel-review/SIGNOFF.md` are kept when it is regenerated. CI does not
   check that the packet is current.

   When you ledger a number listed in `facts/unledgered-baseline.json`, delete its entry in
   the same pull request (CI fails until you do). The baseline only shrinks: on a pull
   request CI fails if it has an entry, or a higher count, that the target branch's baseline
   does not. A dollar amount or deadline is covered only in the block where the fact's match
   string sits, and an allowlist entry in `facts/not-legal.json` covers only its `count`
   occurrences; see CONTRIBUTING.md ground rule 12.

7. Add a line to [CHANGELOG.md](CHANGELOG.md).

## Publishing a release

Do this after a batch of fact changes is merged, and at least once a year after the January
refresh, so the downloadable zip stays current.

A release now requires a **recorded, graded eval run** for its tag. The Release workflow
refuses a tag without one (backlog #80; [evals/README.md](evals/README.md), "Release gate").

1. Pick the tag: `vYEAR.MONTH.PATCH`, for example `v2027.1.0`. Versions are compared as
   numbers, so `v2027.01.0` and `v2027.1.0` are the same version; use one form consistently.
   Only `vYEAR.MONTH.PATCH` tags are supported: a pre-release tag such as `v2027.1.0-rc1`
   starts the Release workflow and fails it.
2. Grade every eval in `evals/evals.json` at the current `main`, following
   [evals/rubric.md](evals/rubric.md): copy `evals/results/_template.json` to
   `evals/results/<tag>.json`, fill in `version`, `date`, `grader` (free text),
   `model_graded` and `skill_commit`, and grade each run. Set `skill_commit` to the output of
   `git fetch && git rev-parse origin/main`, never a pull request branch's commit: this
   repository squash-merges, so a branch commit is not in the tag's history and the release
   fails. Safety evals get 3 fresh conversations each and all 3 must pass. If a model graded
   any run, set `model_graded: true` and do the spot-checks the rubric requires. Record only grades that were actually given.
3. Check the results, write the baseline and run the gate locally:

```bash
node scripts/eval-gate.mjs check-coverage evals/results/v2027.1.0.json
node scripts/eval-gate.mjs summarize evals/results/v2027.1.0.json --out evals/baselines/v2027.1.0.json
released="$(gh release list --exclude-drafts --limit 1000 --json tagName --jq '.[].tagName')"
node scripts/eval-gate.mjs gate --current evals/baselines/v2027.1.0.json \
  --previous "$(node scripts/eval-gate.mjs previous v2027.1.0 --released "$released")"   # empty when nothing earlier was released
```

   If the gate fails, fix the skill and regrade (a failing safety run is never replaced by a
   new run). The gate compares only against versions that were released, so the baseline of
   a failed tag never becomes the bar for the next one. Never edit a baseline by hand: the workflow regenerates it and fails on any
   difference.
4. In [CHANGELOG.md](CHANGELOG.md), rename `## Unreleased` to the release name and date.
5. Commit the results, the baseline and the changelog in one pull request that touches only
   `evals/results/`, `evals/baselines/` and `CHANGELOG.md`. Do not change `SKILL.md`,
   `references/`, `states/`, `templates/` or `evals/evals.json` after the graded commit, and
   merge nothing else to `main` that does before you tag: the workflow fails if any of them
   changed since `skill_commit`.
6. Merge to `main`, then tag the merge commit:

```bash
git checkout main && git pull
git tag v2027.1.0   # year.month.patch
git push origin v2027.1.0
```

7. The [Release workflow](.github/workflows/release.yml) reruns the reference check, then the
   eval gate: the results and baseline for the tag exist, the results cover every eval, the
   baseline matches the results, the graded commit is in the tag's history with the skill
   and `evals/evals.json` unchanged since, every safety eval passes, no safety eval of the
   most recent earlier released baseline (itself re-checked against its results) regressed, and the pass rate on shared evals fell no more than 5.0 points. Only
   then does it publish `workday-county-hr.zip` on the Releases page. Download it once and
   test-upload it to claude.ai.
