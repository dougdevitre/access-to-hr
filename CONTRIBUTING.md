# Contributing to Access to HR

Thank you for helping. People use this skill to make real decisions about pay, leave and discipline, so accuracy comes first.

## Ground rules

- **Primary sources only for legal facts.** Every dollar amount, threshold, deadline, rate, statute citation and phone number needs a primary source: the statute (revisor.mo.gov, uscode.house.gov), the regulation (ecfr.gov) or the agency (dol.gov, eeoc.gov, osha.gov, irs.gov, uscis.gov, labor.mo.gov, molagers.org). Add or update its entry in `facts/ledger.json` with today's date. Anchor its `match` strings on the text that holds the figure itself, not a heading: CI fails when the claim states a number that no match string contains. Set `recheck_on` to the date the rule next changes and name the `cycle` (see the ledger's `$comment`); when you re-verify a fact, move `recheck_on` to the next cycle.
- **Educational, not legal advice.** Describe what the law generally requires and route decisions to HR leadership and the county counselor. Never decide whether to hire, discipline or terminate someone.
- **Label Missouri law.** Missouri is the default. Keep Missouri-only rules clearly marked so a county in another state isn't misled.
- **Safety first.** Don't weaken or move the 911/988 and escalation guidance in `SKILL.md`. Add an eval when you change it.
- **Neutral, respectful tone.** Describe conduct, not people. No accusations.
- **No real people.** Use roles ("the employee", "the deputy") and made-up examples only.
- **Keep the safety notice.** The disclaimer blocks are synced from [dougdevitre/access-to](https://github.com/dougdevitre/access-to). Edit them there.

## Before you open a pull request

```bash
node scripts/check-facts.mjs                  # fact ledger: in date, values present
node --test scripts/test/*.test.mjs           # ledger and eval structure tests
python3 .github/scripts/check-skill-frontmatter.py SKILL.md workday-county-hr
scripts/build-skill-zip.sh                    # builds dist/workday-county-hr.zip
```

CI runs all of these on every pull request.

## Found an outdated fact?

Open an **Outdated or wrong fact** issue with the file, the line and the primary source.
