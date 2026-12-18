# States module

State law lives here, one file per state: `states/<state>.md`. State-specific rules start
here; some reference files also hold labelled Missouri detail (for example LAGERS, the
Sunshine playbook, the mandated-reporter map).

| File | What it is |
|---|---|
| `missouri.md` | Missouri rules (the skill's default state) |
| `kansas.md` | Kansas rules |
| `_template.md` | The skeleton for a new state file, with the required headings |
| `README.md` | This file |

## How the skill uses it

SKILL.md ("State, once") tells Claude to ask once which state the county is in, then:

- if `states/<state>.md` exists, load it and label that state's rules with the state name
  (for a Kansas county, Missouri rules are labelled "Missouri only");
- if no file exists, give the federal rule (FLSA, FMLA, ADA, Title VII and so on) and say
  "check your state's equivalent", labelling any Missouri or Kansas rule it mentions with its
  state. It does not borrow another state's figures. references/federal-baseline.md collects
  the federal rules, each with what to look up in the state's own law; it is the federal floor
  only, not a complete list.

## Required headings

Every state file has a heading for each of these, in any order:

1. Minimum Wage
2. Final Pay
3. Public Records Clock
4. Retention Source
5. Civil-Rights Agency and Deadline
6. OSHA State Plan Status
7. Bargaining Law
8. POST Agency
9. Hotlines

**Heading rule.** A required heading is present when a level-2 or level-3 heading (`## ` or
`### `) starts with its name, either at the start of the heading text or right after the first
" — " (space, em dash, space). The comparison ignores case, and the name must end at a word
boundary: the next character, if any, is not a letter or digit. So
`## Missouri — Minimum Wage`, `## Kansas — Minimum Wage and Overtime (K.S.A. 44-1201 et seq.)`
and `### Retention Source: Government Records Preservation Act` all count; `## Minimum Wages`
and `#### Minimum Wage` do not. `_template.md` holds the headings with nothing else on the
line, in the order above. scripts/test/states.test.mjs enforces both.

A section can be short: when the detail already lives in another reference file, state only
ledgered facts and point to that file. When nothing is verified yet, say so with a
`[VERIFY: what to confirm — where]` line rather than a figure from memory.

## Adding a state

1. Copy `_template.md` to `states/<state>.md` (lower case, hyphens for spaces) and fill in
   each required heading, labelling every rule with the state name.
2. Add the state's code to `jurisdictions` in facts/ledger.json, and add a ledger fact for
   every figure, deadline, citation and phone number, with `jurisdiction` set to that code
   and the new file in `files`. Verify each against a primary source the day you add it.
3. Add a row for the file to the Reference File Directory in SKILL.md (the reference check
   fails until every state file is listed there).
4. Add at least one eval in evals/evals.json and evals/cases.json that loads the new file.
5. Run the checks in the repository README ("Quality checks"); scripts/build-skill-zip.sh packages
   everything in states/.
