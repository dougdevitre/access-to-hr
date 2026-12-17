# Security policy — Access to HR

Access to HR is a Claude skill: Markdown guidance with no server and no stored data. Its risks are mostly about what it tells people to do and what they paste into a conversation.

## Reporting a problem

**Please don't open a public issue.** Use GitHub's private vulnerability reporting: https://github.com/dougdevitre/access-to-hr/security/advisories/new

If you can't use that, open a minimal issue titled `SECURITY — please respond privately` with no details, and a maintainer will reach out.

## What we most want to hear about

- Guidance that would lead HR staff to expose confidential records: medical files, SSNs, home addresses, investigation files, or anything the Missouri Sunshine Law or federal law (ADA, FMLA, GINA) keeps confidential
- Guidance that delays 911 or 988, or misses an escalation (workplace violence, an employee in crisis, abuse disclosures)
- Content in the skill that could steer Claude to ignore its safety rules (prompt injection in a reference file)
- Problems with the published install file (`workday-county-hr.zip`)

## Out of scope

- What a county's own Workday tenant does. Report that to the county's Workday administrator.
- Legal disagreements about how a law applies. Open a normal issue with the primary source.

## Supported versions

Only the latest `main` and its `skill-latest` release.
