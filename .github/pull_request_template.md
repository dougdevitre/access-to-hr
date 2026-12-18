## What changed

## Checklist

- [ ] Every new or changed legal number, deadline, rate, citation or phone number is in `facts/ledger.json` with a primary source, its `jurisdiction` and today's `verified_on`
- [ ] `node scripts/check-facts.mjs` and `node --test scripts/test/*.test.mjs` pass
- [ ] Missouri-specific content is labeled so it isn't presented as national law (`node scripts/check-mo-labels.mjs` passes)
- [ ] Nothing here is legal advice or a decision that belongs to HR leadership or counsel
- [ ] No real names, employee IDs or case details
