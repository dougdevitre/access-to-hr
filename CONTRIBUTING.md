# Contributing

Thanks for helping keep this skill accurate. County HR teams act on what it says, so
corrections to facts are the most valuable contribution.

## Quick ways to help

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
9. **Safety first.** Don't weaken or move the 911/988 escalation guidance in `SKILL.md`. Add an
   eval in `evals/evals.json` when you change it.
10. **Ledger facts.** A legal number, deadline, rate or phone number tracked in
    `facts/ledger.json` must be changed in the ledger too, with its source and the date you
    checked it. Anchor its `match` strings on the text that states the figure itself, not a
    heading: CI fails when the claim states a number that no match string contains. Set
    `recheck_on` to the date the rule next changes and name the `cycle` (see the ledger's
    `$comment`); when you re-verify a fact, move `recheck_on` to the next cycle.

See [MAINTENANCE.md](MAINTENANCE.md) for the yearly refresh calendar.

## Structure rules

- Every file in `references/` must be listed in the directory table in `SKILL.md`.
- Every `references/*.md` path mentioned anywhere must exist.
- The `SKILL.md` frontmatter must meet the claude.ai upload rules (name up to 64 characters of
  `a-z0-9-`; description up to 1,024 characters, no XML tags).
- Eval cases in `evals/cases.json` may only point to reference files that exist.

CI checks all of these. Run them locally first:

```bash
pip install pyyaml
python3 .github/scripts/check-skill-frontmatter.py SKILL.md workday-county-hr
python3 .github/scripts/check-skill-references.py .
node scripts/check-facts.mjs                  # fact ledger: in date, values present
node --test scripts/test/*.test.mjs           # ledger and eval structure tests
scripts/build-skill-zip.sh                    # builds dist/workday-county-hr.zip
```

## Pull requests

- Open them against `main`. Keep each one to one topic, such as "2027 IRS limits".
- Add a line to [CHANGELOG.md](CHANGELOG.md) under **Unreleased**.
- The disclaimer blocks marked `BEGIN DISCLAIMER` / `END DISCLAIMER` are synced from
  [dougdevitre/access-to](https://github.com/dougdevitre/access-to). Edit them there, not here.

Report security or privacy problems privately: see [SECURITY.md](SECURITY.md).
