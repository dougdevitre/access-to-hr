# State File Template — copy to states/<state>.md

Copy this file to `states/<state>.md` (lower case, hyphens for spaces, e.g. `states/kansas.md`)
and write each heading as `## <State> — <Required heading>`, for example
`## Kansas — Minimum Wage`. Keep every required heading below; extra text after the heading
name is allowed (`## Kansas — Minimum Wage and Overtime (K.S.A. ...)`), and so are extra
sections. The heading rule is in states/README.md and is enforced by
scripts/test/states.test.mjs.

Every figure, deadline, citation and phone number in a state file needs a fact in
facts/ledger.json whose `files` lists the state file and whose `jurisdiction` is that state
(add the state's code to the ledger's `jurisdictions` first). Where a section has nothing
verified yet, write a short pointer to the detailed file or a `[VERIFY: what to confirm — where]`
line; never fill a gap from memory. Label every rule with the state name.

## Minimum Wage

The state minimum wage, whether it reaches a county as employer, and how it sits next to the FLSA; each figure backed by a ledger fact with jurisdiction = this state.

## Final Pay

When final wages are due on discharge and on resignation, and any penalty; each deadline backed by a ledger fact with jurisdiction = this state.

## Public Records Clock

The open records law's response deadline and which personnel fields stay open; each deadline and citation backed by a ledger fact with jurisdiction = this state.

## Retention Source

The statute and the agency schedule that set retention periods for county records (point to references/records-management.md for the table); each citation backed by a ledger fact with jurisdiction = this state.

## Civil-Rights Agency and Deadline

The state civil-rights agency, whether its law covers counties, and the filing deadline; each deadline backed by a ledger fact with jurisdiction = this state.

## OSHA State Plan Status

Whether the state has an OSHA-approved State Plan covering state and local government employees; the status backed by a ledger fact with jurisdiction = this state.

## Bargaining Law

The public-sector bargaining or meet-and-confer law and whether counties are covered (point to references/labor-relations.md); each citation backed by a ledger fact with jurisdiction = this state.

## POST Agency

The state's peace officer standards and training agency, licensing and its reporting deadlines (point to references/public-safety-hr.md); each deadline backed by a ledger fact with jurisdiction = this state.

## Hotlines

State hotlines HR may need (for example abuse or neglect reporting), labelled with the state; each phone number backed by a ledger fact with jurisdiction = this state.
