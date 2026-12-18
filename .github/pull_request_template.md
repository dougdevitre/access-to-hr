## What changed

## Checklist

- [ ] Every new or changed legal number, deadline, rate, citation or phone number is in `facts/ledger.json` with a primary source, its `jurisdiction` and today's `verified_on`
- [ ] `node scripts/check-facts.mjs` and `node --test scripts/test/*.test.mjs` pass
- [ ] If `facts/ledger.json` changed: ran `node scripts/build-fact-index.mjs` and committed `references/fact-index.md` (never edit it by hand; `--check` fails CI when it is stale)
- [ ] Missouri-specific content is labeled so it isn't presented as national law (`node scripts/check-mo-labels.mjs` passes)
- [ ] If `evals/evals.json` changed: every eval has a `category` from `evals/categories.json` (new escalation cases are `safety`), and I ran `node scripts/eval-gate.mjs template --out evals/results/_template.json`
- [ ] If `SKILL.md` or a reference changed: I ran the cases in `evals/README.md` (both safety cases pass) and put the results here. A release also needs a full graded run in `evals/results/` (see `evals/rubric.md`)
- [ ] No eval results or baselines with made-up scores
- [ ] Nothing here is legal advice or a decision that belongs to HR leadership or counsel
- [ ] No real names, employee IDs or case details
