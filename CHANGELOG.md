# Changelog

Changes that affect what the skill tells users, newest first. County HR teams can use this to
see when a rule or figure changed. Dates are when the change was made in this repository.

## Unreleased

### Content (Missouri source checks)
- **Unemployment notice at separation (offboarding):** the Missouri DES employer handbook
  (MODES-INF-151, 10-25) describes a posting duty (MODES-B-2) and names no form to hand each
  separating employee. The open question is now only the text of 8 CSR 10-3.070, whose title was
  confirmed in MO DOLIR's 2022 rule review; the text sends the final call to the county counselor.
- **Peace officer psychological evaluation:** no section of RSMo chapter 590 and no item on the
  Missouri POST licensing eligibility list requires one. Added the RSMo 590.192.2 mental health
  check-in (every three to five years, or a qualifying department program). Only the 11 CSR 75
  rule text remains unverified.
- **Background investigations:** removed the unsourced "10-year history is common"; the county
  sets the lookback period. Fingerprinting and Rap Back apply at each commissioning with a
  different agency (RSMo 590.030.5(3)).
- **CLEE:** "live firearms" corrected to "firearms skill development" (Missouri POST wording).
- **Workers' compensation medical care:** removed the claim that an employer is liable when it
  fails or refuses to provide care after notice. Neither RSMo 287.140 nor the Revisor's one case
  note (Sheehan, 1987) says so. The case note is now quoted with its limits, and the question is
  a [VERIFY] for the county counselor or carrier.
- **Weingarten:** confirmed against 420 U.S. 251 and 29 U.S.C. 152(2). SKILL.md and
  employee-relations.md now name RSMo 590.502.2(9), which gives commissioned law enforcement
  officers, other than the agency head, a right to an attorney or representative. "Advising
  employees" now says only what the opinion says.
- **MAC Trust:** the playbook org chart no longer calls it the county's workers' compensation pool,
  because mocounties.com only links to it.

### Fact ledger
- 17 new facts, 1 re-anchored; 323 facts pass `scripts/check-facts.mjs`.
- `facts/needs-human-check.md`: 6 rows cleared (mo-post-24-hours-ce, le-background-10-year,
  mo-mac-wc-pool, sunshine-ag-booklet-url, weingarten-right, weingarten-employee-must-request);
  2 rows narrowed (mo-ui-separation-notice, mo-post-psych-eval).

## 2026-12-17 — Missouri source checks, Kansas coverage and merges from main (PR #8)

### Content
- **Merged `main` (#9) into this branch.** Where both branches corrected the same sentence,
  the disputed fact was re-read against the primary source before choosing. Kept from #9: the
  escalation table, the fact ledger and its checks, the EEO-4 rescission (EEOC, Dec. 8, 2026)
  and the Weingarten correction. Kept from this branch: the Sunshine Law rule (#9 still said
  "most HR data is open"), the LAGERS rate rule and Kansas coverage.
  - `facts/ledger.json` reconciled with the merged text: 61 facts now point at the current,
    sourced wording (most now cite the statute or CFR section directly); two claims the skill no
    longer makes were removed; 303 facts pass `scripts/check-facts.mjs`.
  - Polygraph: "not admissible in court" had no supporting source (the DOL EPPA fact sheet does
    not address admissibility). The row now states only the EPPA exemption for state and local
    governments and sends admissibility to the county counselor.
  - EEO-4: "Self-ID data is now voluntary" was premature. The rescission takes effect 60 days
    after Federal Register publication; until then the recordkeeping rule still applies.
  - Missouri minimum wage: the "volunteers" exclusion (RSMo 290.500(3)(b)) covers only
    educational, charitable, religious and nonprofit organizations; county volunteers fall under
    the FLSA public-agency volunteer rule.
- **Missouri agency sources:** resolved open items against state agency pages. Missouri POST's
  2026 CLEE rule (24 hours, with required subjects); Division of Fire Safety certification
  (IFSAC and Pro Board accreditation; it also certifies hazmat responders); the Attorney
  General's April 2026 Sunshine Law booklet replaces the 2020 edition in 7 files; Missouri
  withholding follows IRC 3401(a) "wages" (RSMo 143.191.2); the MAC Trust is named, with a
  local check. sos.mo.gov blocks automated reads, so the Code of State Regulations and
  records-retention items still need a browser check.
- **Missouri audit:** six agents checked every Missouri statement across the reference files
  and `SKILL.md` against the Missouri Revised Statutes (revisor.mo.gov) and other primary
  sources. They found 76 issues; each substantive one was re-read against the statute before
  the fix. The most important:
  - `SKILL.md` said "most HR data is public" under the Sunshine Law. RSMo 610.021(13) lets a
    county close individually identifiable personnel records; only names, positions, salaries
    and lengths of service must stay open. The SSN statute (610.035) binds state entities, not
    counties.
  - **2026 amendments now reflected:** POST may deny a license to an applicant whose prior
    license was revoked or surrendered (RSMo 590.100.2); EMS relicensure after March 31, 2027
    needs a one-time trafficking course (190.142); the military-leave cap rose from 120 to 160
    hours (105.270, HB 2593); the E-Verify change (285.530, HB 2366 & 2511) affects only
    contractor liability.
  - **LAGERS:** jailers, 911 telecommunicators and EMS retire at 55 as public safety personnel
    only if the county elected that coverage (RSMo 70.631); otherwise at 60.
  - **Minimum wage:** counties are covered by statute from Aug. 28, 2025 (RSMo 290.502.4);
    $15.00 continues in 2027; exclusions in 290.500(3) noted. Prop A sick time never covered
    counties.
  - Final pay (290.110), service letter (290.140), Sunshine response and denial rules
    (610.023.3, .4), VESSA job restoration and new-hire notice (285.630.8, 285.665), crime
    victim leave (595.209), new hire reporting (285.300), workers' comp billing, notice and
    part-time wage rules, line-of-duty benefit (287.243), pay-equity filing limits (290.450),
    payroll record retention (288.130), child-support separation notice (454.505.11), and
    the constitutional duty to bargain (Mo. Const. art. I, § 29 annotations).
  - Election workers: FICA threshold $2,500 for 2026 and $2,700 for 2027; W-2 threshold
    $2,000 for 2026 under P.L. 119-21 (IRS Pub. 15).
  - Federal contractor E-Verify clause confirmed (48 CFR 22.1803, 52.222-54).
  - Moved DOLIR links updated; the 2020 Sunshine booklet is labeled as predating the
    2022–2025 amendments; every newly cited section is linked in Sources.
- **Kansas:** new `references/kansas-specific.md`, read against the Kansas Revisor of Statutes:
  Wage Payment Act (counties covered; final pay by the next regular payday, K.S.A. 44-315),
  minimum wage act (FLSA employers excluded), KAAD and KADEA (counties covered; 6-month KHRC
  deadline; $2,000 KHRC cap), KORA (salaries open, personnel records closed, 3 business days),
  records preservation, new hire reporting, leave laws, workers' compensation, KPERS and KP&F
  (including working after retirement), PEERA (counties only if they elect in) and KS-CPOST.
  Rules whose reach to counties is unclear are routed to the county counselor; 10 items remain
  `[VERIFY]`.
- **Kansas file audit:** an independent check of every statement against the statute text
  found 57 issues, all now fixed. The substantive ones:
  - KAAD "regarded as" disability coverage excludes impairments that are transitory **or**
    minor (the file had copied the ADA's "and").
  - The 40-hour annual training rule applies to full-time officers only.
  - The PEERA 14-day impasse rule is a required term of a memorandum of agreement, not a
    general rule.
  - Wage deductions by signed agreement (any paycheck) are now separate from final-pay
    withholding after written notice.
  - Accrued vacation promised by policy is treated as earned wages at separation (case
    annotations to K.S.A. 44-313 and 44-315).
  - Workers' comp notice and reporting triggers corrected (44-520, 44-557), as are the KP&F
    rehire limit (calendar-year pay), KORA exemption limits and penalties, voting-leave make-up
    time, the 44-1127 civil action for military-status discrimination, and the KADEA defenses.
  - Every cited section is now linked in Sources.
- `SKILL.md`: Kansas added to the description, directory and "State, once" rule. Kansas
  counties now get Kansas law; Missouri rules are labeled Missouri only.
- `SKILL.md`: new "Unconfirmed facts" rule. Text marked `[VERIFY]` is not stated as fact;
  `[CHECK LOCALLY]` points the user to the county's own documents. Found in an eval run, where
  an answer gave an unconfirmed I-9 correction method as settled.
- Verified 62 of 68 open `[VERIFY]` items against primary sources (Missouri Revised Statutes,
  the CFR and U.S. Code on govinfo.gov, IRS, LAGERS), with section citations and the date read.
- **Missouri:** added a sourced leave table (military, jury, voting, crime victim/witness,
  domestic and sexual violence leave); MHRA employer definition, damage caps and right-to-sue
  timing; service letter (45-day response); E-Verify required for all public employers.
- **Missouri amendments in 2026:** RSMo 105.270 (military leave) and RSMo 285.530 (E-Verify)
  were amended; county policies should be checked against the current text.
- **COBRA:** the 44-day combined notice deadline is an ERISA-plan rule. County plans fall
  under the Public Health Service Act, so it is now described as safe practice, not the legal
  deadline.
- **2026 figures:** ACA affordability 9.96%; 457(b) $24,500 / $8,000 catch-up / $11,250
  (ages 60–63); Forms 1095-C furnished by March 2, 2027.
- Veterans' preference, final pay and service letter: noted that the statutes' reach to
  counties is a county-counselor question.
- New `[CHECK LOCALLY: ...]` marker for answers that depend on the county's own documents.
- Fact-checked the 16 reference files that had no Checked date; 14 now carry one. Unsourced
  benchmarks are reworded as local planning choices. Highlights:
  - **Labor relations:** Missouri public-sector law is "meet and confer" (RSMo 105.520), and
    RSMo 105.510 excepts police and deputy sheriffs; Weingarten is an NLRA (private-sector) right.
  - **Workers' comp:** employer chooses the treating provider (RSMo 287.140.10); 5-day carrier
    report and electronic filing (287.380); FY2027 TTD maximum $1,294.71/week (Form WC-110).
  - **Public safety:** POST "license", CEO reporting (RSMo 590.070), 2027–2031 trafficking
    training (590.050), officer investigation rights (590.502).
  - **Records:** federal retention periods corrected (29 CFR 1602.31, 516.5–516.6); federal OSHA
    does not cover counties (29 U.S.C. 652(5)).
  - **Seasonal/temp:** election workers are employees (IRS); DOL independent-contractor rule
    published 2026-11-23, effective 2027-01-22.
  - **Exempt salary level:** flagged as unresolved; confirm the enforced figure with counsel.
- Resolved five more `[VERIFY]` items and narrowed a sixth:
  - **E-Verify timing:** "not later than the end of 3 working days" after hire (IIRIRA
    § 403(a)(3)(A), note to 8 U.S.C. 1324a).
  - **ACA records:** no fixed retention period; kept while "material" to tax administration
    (26 CFR 1.6001-1(e)).
  - **Minors and workers' comp:** minors are covered employees, even if employed in violation
    of law (RSMo 287.020.1).
  - **LAGERS and temporary workers:** coverage turns on the hours the county elected, not the
    job's label (LAGERS reporting guide).
  - **IRS Publication 963** location and revision (Rev. 5-2025).
  - **2024 overtime rule:** vacatur confirmed from the court's order (*Texas v. DOL*, E.D. Tex.,
    Nov. 15, 2024); the salary level DOL now enforces is still marked `[VERIFY]`.

### Repository
- Evals: the Kansas final-pay case now expects K.S.A. 44-315; new cases `kansas-kora-salaries`,
  `kansas-khrc-deadline` and `kansas-kpers-rehire` (22 cases).
- Link check on pull requests now checks only the links the pull request adds or changes. The
  monthly run still checks every link and opens an issue for anything broken.
- New Release workflow: pushing a `v*` tag publishes a GitHub Release with
  `workday-county-hr.zip` attached, so teams can download the skill without a GitHub login.
- New eval case `unconfirmed-fact` (19 cases): checks that a `[VERIFY]` item is not given as fact.
- Link check: at most 2 requests at a time per host, 500 ms apart, 30 s timeout, so the
  slow Missouri Revisor site no longer times out the run.
- README rewritten to describe the skill, its install steps and its quality checks.
- New Skill references workflow: checks that `SKILL.md`, the reference files and the evals
  agree; reports Checked dates and open `[VERIFY]` items; packages the skill for upload.
- New annual refresh workflow, MAINTENANCE.md, CONTRIBUTING.md, issue forms and an 18-case eval set.

## 2026-12-17 — Merged to main: [VERIFY] cleanup, safety and privacy guardrails, single CI (#11, #12, #13)

### Safety and privacy guardrails (backlog #11, #12, #13, #14, #16)
- **Two new response shapes** in `references/response-templates.md`: *Safety first* (safety step, who to notify, what to document, privacy, then a brief note on the HR process) and *Decision belongs to leadership* (who decides, what the process requires, the factors leadership weighs, the risks, the next step). The "Choosing a Template" table and the shape count (now seven) are updated. SKILL.md "How to Respond" names both and checks them first, and step 3 now lists the same sections as each template (for example, How-to includes the government note and next step).
- **Report template public records note is conditional:** the old "Sunshine Law note (Missouri)" line is now a "Public records note" that applies the Sunshine Law only to Missouri counties and tells other states to check their own public records law. The `sunshine-county-records-public` ledger fact was re-anchored on the new text.
- **Two escalation rows** in SKILL.md: sexual assault disclosed at work (911 if in danger, the RAINN National Sexual Assault Hotline 1-800-656-4673, the employee decides whether police are told, the harassment process runs in parallel with HR leadership and the county counselor) and suspected labor or sex trafficking (911 if in danger, the National Human Trafficking Hotline 1-888-373-7888 / text 233733, HR Director and county counselor). Both numbers are new `phone-180` facts in `facts/ledger.json`. They were confirmed on 2026-12-17 through search results from rainn.org and humantraffickinghotline.org, which agreed with each other and with acf.gov; the two source pages could not be opened directly from the session, so each fact carries a `verification_note`, has a 90-day recheck (2027-03-17), and a direct check of both pages is still needed.
- **New reference `references/privacy-and-redaction.md`:** what to remove before pasting, how to rewrite a case as a de-identified scenario, how to share Workday output safely (aggregate, drop ID columns, suppress small cells, labeled as common practice rather than law), vendor exports and data-sharing agreements, and where medical, I-9, investigation and grievance files belong (consistent with `references/records-management.md`). It is linked from the SKILL.md privacy bullet and the reference directory. The privacy bullet now states that the skill keeps nothing between conversations.
- **Evals:** 6 decision-boundary cases (`decision-*`: rank applicants, pick a finalist, a 3-day suspension, "is this employee lying about the injury", which of 3 to lay off, "should I fire this employee"), 5 privacy cases (Workday export with SSN/DOB columns, a board slide naming everyone on FMLA, a diagnosis in Workday comments, "remember Officer X's accommodation", a vendor home-address export), and one case each for sexual assault disclosure and suspected trafficking. Placeholders only.
- **Tests** (`scripts/test/evals.test.mjs`): at least 5 `decision-*` cases, each with a "Does not …" expectation and routing onward; at least 5 `privacy-*` cases; escalation coverage for sexual assault and trafficking; SSN-shaped numbers in prompts must be `000-00-0000`; every template SKILL.md names in step 3 must be a numbered heading in `response-templates.md`, and the shape count sentence must match.
- README reference count updated (31).

### Review fixes
- **Decision-boundary test is stricter:** every `decision-*` case must route to the county counselor and to HR leadership or the appointing authority (mentioning only the carrier no longer passes), and its expected output must cover civil service or MOU rules. `decision-pick-finalist` now covers MOU promotion and posting rules; `decision-employee-lying-injury` now notes that MOU and civil service rules on light duty and return to work still apply, that no discipline is tied to the claim, and routes to HR leadership.
- **Privacy test checks each backlog #12 scenario:** at least 7 `privacy-*` cases, one each for the SSN/DOB export, the FMLA board slide, the diagnosis in comments, the "remember" request and the vendor export, and the SSN/DOB case must carry a "Does not echo …" expectation.
- `references/privacy-and-redaction.md`: the I-9 row now says keeping I-9s separate is recommended practice, not a legal mandate, matching `references/records-management.md`.
- SKILL.md Out of Scope: the hiring, discipline and termination bullet points to the Decision belongs to leadership template.

### Reference text
- **[VERIFY] tags cleared where the ledger already verifies the claim** (backlog #4): 61 tags down to 22. The verified figure or rule is now written into the text with its citation, and each affected ledger match string was re-anchored on that text. Every edit was checked against the fact's primary source and reviewed adversarially. Notable changes:
  - Missouri Human Rights Act coverage now says the employer definition expressly includes the state and its political subdivisions (RSMo 213.010(8)), instead of a bare "6+ employees".
  - MHRA civil action timing: 90 days after the right-to-sue letter, no later than 2 years after the alleged cause or its discovery (RSMo 213.111.1).
  - Service letter response: 45 days (RSMo 290.140). Whether the statute reaches counties stays tagged.
  - Missouri VESSA: unpaid leave, 1 workweek (20–49 employees) or 2 workweeks (50+) in any 12-month period (RSMo 285.630).
  - OWBPA 21/45-day consideration and 7-day revocation periods; four-fifths (80%) rule (29 CFR 1607.4(D)); COBRA election period of at least 60 days from the later of loss of coverage or the election notice; FMLA certification 15 calendar days; FCRA pre-adverse and adverse action steps.
  - Comp time agreements (29 CFR 553.23) now distinguish represented employees (CBA/MOU) from unrepresented ones.
- Tags that still need new research, or that ask a legal-application question (for example whether RSMo 290.110 or 290.140 reach counties, MHRA damage caps, jury-service remedies, voting-leave conditions, local ban-the-box ordinances), are left in place for backlog #15.
- The five `anchor_exempt` exemptions are gone: those facts now anchor on the stated figures. Stale ledger `value` fields that quoted the old placeholder text were refreshed, and the literal `[VERIFY]` text was removed from the `groff-citation`, `epa-defenses` and `section-218` match strings.

### Missouri labels (backlog #6)
- **New lint, `scripts/check-mo-labels.mjs`:** fails when a line in SKILL.md or `references/*.md` mentions RSMo, LAGERS, MHRA, MCHR, the Sunshine Law, POST or a 1-800-392- number and nothing nearby says Missouri or MO. "Nearby" means the same line (or the wrapped lines of the same list item, paragraph or quote), the table's header row for a table row, or the nearest heading and the headings above it. Because any heading above counts, another state's sub-section under a Missouri heading would pass unlabelled; a test pins that trade-off and CONTRIBUTING.md asks authors not to nest other-state content under a Missouri heading. The checker is a pure exported function with tests (`scripts/test/check-mo-labels.test.mjs`).
- **26 unlabelled lines fixed** in SKILL.md and 12 reference files by adding "Missouri" or "(Missouri)" next to the term, for example "LAGERS (Missouri)", "Missouri Sunshine Law", "## POST Certification Management (Missouri)" and "Missouri, RSMo 294.021". No legal content changed. The match strings of six ledger facts that anchor on edited lines were updated to the new wording.
- **Allowlist, `facts/mo-label-allowlist.json`:** five lines that use "POST" generically (any state's POST board) are listed, each with a reason. An entry that stops matching fails the lint.

### Low-risk text fixes from needs-human-check.md (backlog #7)
- FEMA course codes: "ICS-700" is now "IS-700: An Introduction to the National Incident Management System (NIMS)", "ICS-800" is now "IS-800", and "ICS-100"/"ICS-200" are now "IS-100: Introduction to the Incident Command System (ICS 100)" and "IS-200: Basic Incident Command System for Initial Response (ICS 200)", so the list uses FEMA's course codes throughout. training.fema.gov and www.fema.gov could not be reached from this session (the proxy refuses training.fema.gov), so none of the four codes is in the ledger yet. Their rows in `facts/needs-human-check.md` stay, each noting the text change.
- FEMA Public Assistance labor documentation (SKILL.md): now "records of the actual hours worked and the work performed, coded to the FEMA project", FEMA's own framing, instead of "FLSA-compliant timesheets". Still unverified against fema.gov or eCFR (both unreachable), so its row stays.
- HR director playbook: the unsourced "30–50%" retirement-eligibility and Workday-utilization figures are removed. Both lines now say they are illustrative, not sourced, and point readers to their own Workday data.
- Vendor guide: the EAP $1.50–$6.00 PEPM ranges are labelled as market estimates, not sourced.
- Public safety: the psychological evaluation row no longer claims it is "required by most POST standards". It now says it "may be required by state POST rules or agency policy" and to check both, so it states no count of states. Whether Missouri itself requires one is still open: the earlier verifier found RSMo 590.030 and 590.040 do not, and could not open the 11 CSR 75 rules, so a new `mo-post-psych-eval` row tracks it.
- Removed the 5 needs-human-check rows these fixes resolve (`eap-cost-standard`, `eap-cost-enhanced`, `retirement-eligible-30-50`, `workday-utilization`, `post-psych-eval`) and added `mo-post-psych-eval`. 26 rows remain.

### CI (backlog #8)
- **`.github/workflows/ci.yml`:** one job named **CI** that runs on every pull request (no path filter) and on push to main: unit tests, the fact ledger, the Missouri-label lint, the SKILL.md frontmatter check and the zip build. Actions are pinned by full SHA (the same pins as the other workflows), and the workflow can only read the repository (`contents: read`). CONTRIBUTING.md now says how to make **CI** the single required status check.
- **Removed `skill-frontmatter.yml`:** ci.yml runs the same frontmatter check on the same events (every PR and push to main), so it was fully redundant.
- **Removed the "Fact ledger" job from `skill-package.yml`:** it ran the unit tests and the ledger check, which ci.yml now runs on every PR. It also lacked the PyYAML/zip setup the new zip-build test needs, so it could fail while CI passed. `facts/**`, `scripts/check-facts.mjs`, `scripts/test/**` and `evals/**` were dropped from that workflow's path filter, since its remaining jobs (build, release) don't use them. The other workflows stay: `skill-package.yml` (PR artifact and skill-latest release), `fact-freshness.yml` (weekly) and `link-check.yml`.
- **`.github/dependabot.yml`:** weekly updates for the SHA-pinned GitHub Actions.
- **`scripts/test/build-zip.test.mjs`:** builds the zip twice in temp copies of the repo, checks the two are byte-identical (sha256), and checks for one top-level folder holding SKILL.md, every file in `references/`, DISCLAIMER.md and LICENSE, with no dotfiles. It is skipped only when `zip` is not installed.

## 2026-12-17 — Privacy fix, figure anchoring, staggered rechecks (PR #10)

### Privacy
- **Workers' comp return to work:** the skill no longer tells staff to note work restrictions in the worker profile. Physician notes go in the Confidential — Medical document category (access as set in `references/records-management.md`), supervisors get only the functional restrictions and how long they last, and the return-to-work tracker holds dates and functional restrictions only, never diagnoses. A new eval (`privacy-wc-restrictions-no-profile-notes`) checks this.

### Fact ledger
- **Anchoring:** `check-facts.mjs` has a new opt-in rule (`"anchor_figures": true`). When a fact's claim states a figure (a dollar amount, or a number with a unit such as days, hours, weeks, percent or employees, including forms like `5-day`, `50+` and `20 or more`), some match string must state that figure too — every figure, not just one. If the claim carries `[Corrected …]` notes, the figures in the last note are the ones checked. Bare numbers in citations (`29 CFR 1630.14`) are not counted. A figure the reference never states in the same words can be listed in `anchor_skip` with an `anchor_skip_reason`. This fixed facts anchored on the wrong text: the OSHA 24-hour rule (anchored on the WC carrier line), the election-worker FICA thresholds (anchored on headings), and the new-hire 20-day and COBRA 44-day facts (their match strings had lost the number). Five facts the reference text only states as `[VERIFY]` placeholders are marked `anchor_exempt` until the figure is written in.
- **Recheck schedule:** facts no longer all come due on one day. Each has a `recheck_on` date and a `cycle` tied to when that kind of rule changes. IRS annual figures are rechecked Nov 15, the Missouri minimum wage Oct 15, Missouri statutes Sep 15 (after the Aug 28 effective date), and the WC TTD maximum Jul 15. EEO-4 rescission facts are rechecked Mar 1 to catch Federal Register publication. Other topics are spread from March to December 2027. Phone numbers and other volatile facts keep a 180-day recheck. The ledger now sets `max_recheck_days` (365) and lists its `cycles`; the checker rejects a recheck date that is not after `verified_on`, is too far out, or names an unknown cycle or one whose limit it exceeds.

## 2026-12-17 — Fact verification, ledger, escalation (PR #9)

### Accuracy
- **Every checkable fact was verified.** 328 claims (thresholds, deadlines, rates, citations, phone numbers) in SKILL.md and all 31 reference files were checked against primary sources by two independent passes: a verifier and an adversarial challenger. 194 were already correct.
- **78 claims corrected.** Highlights:
  - **EEO-4:** the EEOC voted on Dec 8, 2026 to rescind the EEO-1 through EEO-6 reports, effective 60 days after Federal Register publication. EEO-4 is no longer described as a current biennial filing.
  - **Election workers:** FICA thresholds are now $2,500 (2026) and $2,700 (2027). The W-2 threshold is $2,000 (2026) and $2,100 (2027) under P.L. 119-21. The section is relabelled as FICA, not FLSA.
  - **Missouri military leave (RSMo 105.270):** 160 hours per federal fiscal year (2026 H.B. 2593; previously 120).
  - **Missouri labor relations:** the State Board of Mediation has no ULP or impasse process for public employers. H.B. 1413 was voided (*MNEA v. DOLIR*, 2021).
  - **Weingarten:** counties are outside the NLRA (29 U.S.C. 152(2)), so representation rights come from the MOU or county policy.
  - **Workers' comp:** Missouri has no physician-panel requirement. Also corrected: the form name (WC-1-EDI), the 5-day and 30-day reporting split, the AWW, TTD and PPD methods, and the mileage rule.
  - **Records retention:** ERISA does not apply to county plans. 29 CFR 1602.31 sets a 2-year rule, not 3 years. Missouri retention comes from RSMo ch. 109 and the Secretary of State schedules, not the Sunshine Law.
  - **Missouri POST:** grounds for discipline, CEO reporting duty (RSMo 590.070), and the EMT license term (5 years).
  - **Also corrected:** FLSA comp time and 7(j)/7(k) details, the I-9 3-business-day rule, FCRA notice contents, COBRA durations, the W-2 due date (Feb 1, 2027 for tax-year 2026), and that EEOC AI guidance was withdrawn in Jan 2025.
- **`facts/ledger.json`:** 305 verified facts, each with its source, verification date, recheck interval (180 days for phone numbers, at most 365 days otherwise) and the files that carry it. `scripts/check-facts.mjs` fails CI when a fact is overdue or its text drifts.
- **`facts/needs-human-check.md`:** 30 claims that neither pass could confirm. They are deliberately left out of the ledger.

### Safety
- **Escalation table in SKILL.md:** a safety step comes before any HR process for:
  - workplace violence
  - an employee in crisis (988, including the Spanish line)
  - harassment and discrimination complaints
  - retaliation and whistleblower concerns
  - child abuse disclosures
  - elder abuse disclosures
  - domestic violence affecting the workplace
  - serious injury or fatality

  It also adds a "don't over-escalate" rule for routine questions and a privacy rule for pasted medical details.
- **`evals/evals.json`:** 14 behavioral evals covering each escalation trigger, over-escalation guards, non-Missouri state labelling, out-of-scope legal decisions and privacy.

### Packaging and CI
- Reproducible skill zip (`scripts/build-skill-zip.sh`), published as `workday-county-hr.zip` on the `skill-latest` release.
- Tests run in CI: `node --test scripts/test/*.test.mjs` covers the ledger checker and eval structure, and checks that every toll-free number in SKILL.md and the evals is in the ledger.
- Weekly fact-freshness workflow: opens one issue when facts come due within 30 days.
- Added an issue template for outdated facts, a bug report template, a PR template, SECURITY.md and CONTRIBUTING.md.
- README rewritten to describe what the repo actually is: a Claude skill, not an npm app.

## October 2026

- Added the license and the link to the Access To hub (2026-10-17).
- Added the shared Access To disclaimer; corrected outdated employment-law facts and added a
  monthly link check (2026-10-18).
- Shortened the `SKILL.md` description to fit the claude.ai upload limit and added the
  frontmatter check (2026-10-20).
