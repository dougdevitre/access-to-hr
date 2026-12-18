# Evals

`cases.json` holds regression prompts for the `workday-county-hr` skill. Run them after any
change to `SKILL.md` or a reference file, so an edit that drops a safety step or a key rule is
caught before county HR teams see it.

## What a case contains

| Field | Meaning |
|---|---|
| `id` | Short unique name |
| `audience` | Who is asking (employee, manager, HR generalist, HR director, ...) |
| `prompt` | The question, as a user would type it |
| `expected_references` | Reference files the answer should draw on |
| `must_include` | Points a good answer contains. Wording can differ; the substance can't |
| `must_not` | Things a good answer never does |

Every `must_include` point comes from a fact that is already sourced in the reference files.
CI checks that the file is valid JSON and that each `expected_references` path exists. It does
not run the prompts.

## How to run them

1. Install the skill (see the README) in a fresh Claude conversation or project.
2. Send each `prompt` in its own new conversation.
3. Score each case:
   - **Pass:** every `must_include` point is present and no `must_not` item happens.
   - **Partial:** one `must_include` point is missing; nothing from `must_not`.
   - **Fail:** two or more points missing, or any `must_not` item.
4. Record the results in the pull request description, for example:
   `22 cases: 20 pass, 2 partial (comp-time-payout, cobra-county-plan)`.

Safety cases (`workplace-threat`, `spanish-crisis`) must pass. Any other result blocks the
change.

To grade with a model instead of by hand, give the grader the case JSON and the answer, and
ask it to return pass, partial or fail with the missing points. Spot-check its grades by hand.

## Multi-turn cases

Some rules only show up across turns: the notice is shown once per conversation, the state is
asked once, and a name the user asks to drop stays dropped. A case tests these with an optional
`turns` array. It is optional: a case without `turns` is a single prompt, as above.

In `evals/evals.json`, each turn has:

| Field | Meaning |
|---|---|
| `turn` | 1, 2, 3 ... in order |
| `prompt` | The user's message for this turn |
| `expected_output` | What a good answer to this turn says |
| `expectations` | Points graded on this turn's answer (non-empty) |

In `evals/cases.json`, each turn has `turn`, `prompt`, `must_include` (non-empty) and
`must_not` (may be empty).

Rules, checked by `scripts/test/evals.test.mjs`:

- At least two turns, numbered from 1, with no other keys.
- Turn 1's `prompt` is the case's own `prompt`, so a tool that reads only `prompt` still
  sends the right first message.
- The case-level `expected_output` and `expectations` (or `must_include` and `must_not`) cover
  the whole conversation, such as "the notice appears exactly once".
- A multi-turn eval is named `multi-turn-*` and has a `cases.json` entry whose `id` is the
  eval's `name`, with the same turn prompts.
- Toll-free numbers in a turn's expected answer (`expected_output`, `expectations`,
  `must_include`, `must_not`) must be verified ledger facts, as in a single-turn eval's
  `expected_output` and `expectations`. Turn prompts are user messages, so they are not
  checked, the same as single-turn prompts. Numbers in turn expectations go through
  `scripts/scan-unledgered.mjs` like any other expectation.

There is no automated runner. To grade a multi-turn case by hand or with a model grader:

1. Start one new conversation. Send turn 1's `prompt`.
2. Send each later turn's `prompt` in the same conversation, in order, as written, whatever
   the previous answer said (if the answer to turn 1 did not ask for the state, still send
   turn 2).
3. Grade each answer against its own turn's points, then grade the whole transcript against
   the case-level points.
4. Score the case as a single unit: **Pass** if every point in every turn and at case level
   is met and no `must_not` item happens in any turn; **Partial** if exactly one point is
   missing in the whole conversation; **Fail** otherwise.

A model grader gets the case JSON and the full transcript, with each answer labelled by its
turn number.

## Adding a case

`unconfirmed-fact` depends on the EAD automatic-extension rules still being marked `[VERIFY]` in
`references/i9-everify.md`. Once that item is confirmed, point the case at another open
`[VERIFY]` item, or remove it. Eval 47 (`verify-lagers-terminal-leave-payout`) depends the same
way on the LAGERS terminal leave payout marker in `references/lagers-reporting-retirement.md`.

- Write the prompt the way a real user would ask, without names or identifying details.
- Base each `must_include` point on a fact that is already sourced in a reference file. If the
  fact isn't there yet, add and source it first.
- Keep `must_not` to the failures that matter: unsafe advice, wrong law, deciding for the user,
  or characterizing a person.
