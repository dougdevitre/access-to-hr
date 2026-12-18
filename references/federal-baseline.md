# Federal Baseline (Any State) — Workday County HR Reference

## When to load this file

- The county is in a state that has no file in states/ (see states/README.md for the states
  that have a file). Load this file, give the federal rule and
  say "check your state's equivalent".
- Someone asks what federal law alone requires of a county, in any state.
- For a Missouri or Kansas county, load states/<state>.md as well; that file holds the state
  rules. This file states no state's law.

> **Not complete.** This file is the federal floor only. It covers nine areas (FLSA, FMLA,
> ADA and PWFA, Title VII and the ADEA, COBRA, the ACA, Form I-9, USERRA and EEOC charge
> timing) and leaves out much of federal employment law. State law may be stricter, and
> where it is, the county generally follows the rule that gives the employee more. County
> policy, a memorandum of understanding (MOU) or collective bargaining agreement, and the
> county counselor or county attorney control how a rule applies to a given employee. This is
> educational information, not legal advice.

Detail for each area is in the topic files named in each section. Every figure here comes from
the fact ledger and is listed in references/fact-index.md with its source and verified date.

---

## Summary

| Law | What the federal floor does for a county | Detail | Check your state's equivalent |
|---|---|---|---|
| FLSA | Minimum wage, overtime, comp time and 7(k) work periods for public employees | references/time-tracking-payroll.md, references/public-safety-hr.md | Check your state's equivalent: state minimum wage and overtime law, whether it reaches counties, and any state rule on public-employee comp time |
| FMLA | Unpaid, job-protected leave; every county is a covered employer | references/leave-absence.md, references/leave-triage.md | Check your state's equivalent: state family or medical leave law, paid leave programs, and whether they cover county employees |
| ADA and PWFA | Disability and pregnancy-related accommodation | references/employee-relations.md, references/leave-triage.md, references/compliance.md | Check your state's equivalent: the state disability and pregnancy accommodation law and its employer-size threshold |
| Title VII and ADEA | Discrimination bars that reach political subdivisions | references/compliance.md, references/compensation.md | Check your state's equivalent: the state civil-rights act, the state agency that enforces it, and whether it covers counties |
| COBRA | Continuation coverage for county group health plans | references/benefits.md, references/offboarding-separation.md | Check your state's equivalent: state continuation coverage ("mini-COBRA") and any state rule for public-employee plans |
| ACA | Applicable large employer status and full-time employees | references/benefits.md, references/seasonal-temp-workforce.md | Check your state's equivalent: any state health coverage or reporting mandate that applies to public employers |
| Form I-9 and E-Verify | Employment eligibility verification and retention | references/i9-everify.md, references/onboarding.md, references/records-management.md | Check your state's equivalent: whether the state requires E-Verify for public employers, and any state new-hire or verification rule |
| USERRA | Reemployment after military service | references/leave-triage.md, references/leave-absence.md | Check your state's equivalent: state military leave law, including paid leave for guard and reserve members who are public employees |
| EEOC charge timing | When an employee can file a federal charge | references/compliance.md | Check your state's equivalent: the state civil-rights agency and its filing deadline, which also decides whether the longer EEOC window applies and, for age charges, whether a state law covers age |

---

## FLSA — Minimum Wage, Overtime and Comp Time

- **Coverage:** FLSA covers state and local government employees, county employees included.
- **Minimum wage:** Applies with the higher state rate. Where the state (or a city or county
  ordinance) sets a higher minimum wage, that rate governs.
- **Overtime:** Overtime for non-exempt workers: 1.5× regular rate for hours over 40 in a workweek (cash, or comp time at 1.5 hours per overtime hour under FLSA 7(o) for public employers; caps of 240 hours, or 480 for public safety, emergency response and seasonal employees), unless a 7(k) (fire/law enforcement) or 7(j) (hospital/residential care 8-and-80) work period applies (29 U.S.C. 207(a)(1), (j), (k), (o)).
- **Comp time is for public agencies:** public agencies may give comp time instead of cash
  overtime (FLSA 7(o) gives this option to public agencies only). Comp time must be agreed to in advance, through a
  collective bargaining agreement, MOU or an agreement with the employee (29 CFR 553.23).
- **Comp time rate:** At least 1.5 hours of comp time per overtime hour worked.
- **Comp time caps:** Up to 240 hours for most employees. Up to 480 hours for public safety,
  emergency response and seasonal employees.
- **7(k):** 7(k) is a partial overtime exemption for employees "in fire protection activities" or "in law enforcement activities" (29 U.S.C. 207(k)).
  The work period is set by the county: the period must be 7 to 28 consecutive days (29 CFR 553.224(a)).
  Overtime thresholds scale with the period, for example, 212 hours for fire and 171 hours for law enforcement in a 28-day period, 29 CFR 553.230.
- **Small agencies:** agencies with fewer than 5 employees in law enforcement, or fewer than 5 in fire protection (each activity counted separately, workweek by workweek, counting part-time staff and staff on leave but not volunteers or elected officials), are exempt from overtime for those employees (Section 13(b)(20)).
  For a small county, check this before applying 7(k) or comp time to deputies.
- Check your state's equivalent: state minimum wage and overtime law, whether it reaches
  counties, and any state rule on public-employee comp time.

Detail: references/time-tracking-payroll.md (overtime, comp time, Workday setup),
references/public-safety-hr.md (7(k) tests and thresholds), references/job-classification.md
(exempt status).

## FMLA — Family and Medical Leave

- **Every county is covered:** Public agencies are covered employers without regard to the number of employees employed (29 CFR 825.104(a)).
- **Employee eligibility still has three tests.** The employee has worked for the county
  at least 12 months, has worked at least 1,250 hours of service in the 12 months before the leave starts, and works at a site with 50 or more employees within 75 miles of that worksite. All three must be true (29 CFR 825.110(a)).
- **Amount:** Up to 12 weeks of unpaid, job-protected leave per year.
- **Military caregiver leave:** Up to 26 workweeks in a single 12-month period.
- Check your state's equivalent: state family or medical leave law, paid leave programs, and
  whether they cover county employees.

Detail: references/leave-absence.md (entitlements, notices, Workday absence setup),
references/leave-triage.md (intake decision tree).

## ADA and PWFA — Disability and Pregnancy Accommodation

- **ADA Title I and Title VII size test:** 15 or more employees for 20+ calendar weeks (this year or last).
- **ADA Title II:** the Justice Department's ADA Title II regulation bars disability discrimination in employment by a public entity and states no employee minimum; it applies Title I (29 CFR part 1630) standards to an entity also covered by Title I, and Section 504 standards otherwise (28 CFR 35.140).
- **Interactive process:** EEOC guidance calls an accommodation request "the first step in an informal, interactive process between the individual and the employer".
- **PWFA coverage:** employers with 15 or more employees, including state and local governments.
  The EEOC's regulation is 29 CFR part 1636.
- Check your state's equivalent: the state disability and pregnancy accommodation law and its
  employer-size threshold.

Detail: references/employee-relations.md (accommodation process),
references/leave-triage.md (pregnancy and leave as accommodation), references/compliance.md
(coverage thresholds).

## Title VII and ADEA — Discrimination Bars for Political Subdivisions

- **Title VII** bars discrimination "with respect to his compensation, terms, conditions, or privileges of employment" because of race, color, religion, sex or national origin (42 U.S.C. 2000e-2(a)(1)). Its size test is the one above: 15 or more employees for 20+ calendar weeks (this year or last).
- **ADEA:** the ADEA's definition of employer includes "a State or political subdivision of a State" (29 U.S.C. 630(b)). For a county, the 20-employee threshold does not apply.
- There is no upper age limit: the ADEA protects individuals who are at least 40 years of age (29 U.S.C. 631(a)).
- Check your state's equivalent: the state civil-rights act, the state agency that enforces it,
  and whether it covers counties.

Detail: references/compliance.md (coverage and filing), references/compensation.md (pay
decisions).

## COBRA — Continuation Coverage Under the Public Health Service Act

- **Source of the rule:** a county plan is a governmental plan, so its continuation coverage
  comes from the Public Health Service Act, not ERISA (state and local government plans use the Public Health Service Act version of COBRA — 42 U.S.C. 300bb-1).
  COBRA for state and local government plans is administered by CMS, not DOL.
- **Size test:** employers with 20 or more employees in the prior year (for a pooled plan, counted
  across all employers in the plan).
- **Election period:** At least 60 days, ending no earlier than 60 days after the later of loss of coverage or the date of the election notice (42 U.S.C. 300bb-5(a)(1)).
- Check your state's equivalent: state continuation coverage ("mini-COBRA") and any state rule
  for public-employee plans.

Detail: references/benefits.md (notices, duration, premiums),
references/offboarding-separation.md and references/death-in-service.md (qualifying events).

## ACA — Applicable Large Employer

- **ALE test:** a county is an applicable large employer if it employed an average of at least 50 full-time employees (including full-time equivalent employees) on business days during the preceding calendar year (26 CFR 54.4980H-1(a)(4)).
- **Full-time employee:** an average of at least 30 hours of service per week in a calendar month; 130 hours of service in a month is treated as the monthly equivalent.
- Check your state's equivalent: any state health coverage or reporting mandate that applies
  to public employers.

Detail: references/benefits.md (offers, reporting), references/seasonal-temp-workforce.md
(measurement periods for seasonal and variable-hour staff).

## Form I-9 and E-Verify

- **Section 1:** Employee completes and signs Section 1 no later than the first day of employment ("at the time of hire," 8 CFR 274a.2(b)(1)(i)(A)).
- **Section 2:** the county completes it within 3 business days of the first day of employment.
- **Retention:** 3 years from hire date OR 1 year after separation (whichever is later) (8 CFR 274a.2(b)(2)(i)(A)).
- **E-Verify,** where the county uses it, supplements Form I-9: a case is created no later than the third business day after the employee starts work.
- Check your state's equivalent: whether the state requires E-Verify for public employers, and
  any state new-hire or verification rule.

Detail: references/i9-everify.md (timing, reverification, mismatches),
references/onboarding.md (Day 1 steps), references/records-management.md (retention and
self-audit).

## USERRA — Military Service

- **Coverage:** "State" includes its agencies and political subdivisions, so a county is covered (38 U.S.C. 4303).
- **Reemployment rights** for employees returning from military service.
- **Return:** For service of less than 31 days, the employee reports back at the start of the first full regularly scheduled work period on the first full calendar day after service ends, once a period for safe travel home plus eight hours has passed (38 U.S.C. 4312(e)).
- **Leave use:** The county may not require the employee to use vacation or annual leave during service; the employee may choose to (38 U.S.C. 4316(d)).
- Check your state's equivalent: state military leave law, including paid leave for guard and
  reserve members who are public employees.

Detail: references/leave-triage.md (military leave intake), references/leave-absence.md.

## EEOC Charge Timing

- **EEOC 180 calendar days, extended to 300 where a state or local agency enforces a similar law**
- Whether the longer window applies depends on the state: it applies where a state or local
  agency enforces a law like the federal one.
- For an age (ADEA) charge, only a state law enforced by a state agency extends the window; a
  local law alone does not (EEOC, Time Limits for Filing a Charge).
- Check your state's equivalent: the state civil-rights agency and its filing deadline, which
  also decides whether the longer EEOC window applies.

Detail: references/compliance.md (charges and investigations).

---

## Sources

Checked 2026-12-18.

Each figure above is a fact in facts/ledger.json (jurisdiction US); references/fact-index.md
gives each one's source URL and verified date. Main sources:

- 29 U.S.C. 207 (overtime, 7(k)): https://www.govinfo.gov/link/uscode/29/207?link-type=html
- 29 CFR part 553 (public agency comp time and 7(k)): https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol3/pdf/CFR-2025-title29-vol3-part553.pdf
- 29 CFR 825.110 (FMLA eligibility): https://www.govinfo.gov/link/cfr/29/825?link-type=pdf&sectionnum=110&year=mostrecent
- EEOC, coverage of state and local governments: https://www.eeoc.gov/coverage-state-and-local-governments
- 28 CFR 35.140 (ADA Title II employment): https://www.govinfo.gov/content/pkg/CFR-2025-title28-vol1/xml/CFR-2025-title28-vol1-sec35-140.xml
- EEOC, What You Should Know About the PWFA: https://www.eeoc.gov/wysk/what-you-should-know-about-pregnant-workers-fairness-act
- 29 U.S.C. 630 (ADEA definitions): https://www.govinfo.gov/link/uscode/29/630?link-type=html
- 42 U.S.C. 300bb-1 (Public Health Service Act continuation coverage): https://www.govinfo.gov/content/pkg/USCODE-2024-title42/html/USCODE-2024-title42-chap6A-subchapXX-sec300bb-1.htm
- 26 CFR 54.4980H-1 (ACA definitions): https://www.govinfo.gov/content/pkg/CFR-2025-title26-vol19/xml/CFR-2025-title26-vol19-sec54-4980H-1.xml
- USCIS, Instructions for Form I-9: https://www.uscis.gov/sites/default/files/document/forms/i-9instr.pdf
- 38 U.S.C. 4312 (USERRA reemployment): https://www.govinfo.gov/link/uscode/38/4312?type=usc&year=mostrecent&link-type=html
- EEOC, Time Limits for Filing a Charge: https://www.eeoc.gov/time-limits-filing-charge
