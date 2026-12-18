# HR Budget, Turnover Cost & Finance Partnership — Workday County HR Reference

## Overview

Personnel costs are often the largest part of a county's operating budget. That makes HR
and Finance partners: HR owns the position, pay and benefits data; Finance owns the budget,
position control and the fund structure. Most budget surprises come from the gap between the
two — a position funded at the wrong step, a benefit rate that changed mid-year, or overtime
that nobody forecast.

---

## The Personnel Budget Build

| Component | Data source | Notes |
|---|---|---|
| Base pay by position | Workday positions + current pay; vacant positions at budgeted step | Reconcile to Finance position control |
| Scheduled increases | Step increases, MOU increases, merit pool | Effective dates matter — partial-year cost. The merit calendar, from pool approval to the first-paycheck audit, is in references/compensation.md, "Merit / Annual Increase Cycle" |
| Overtime | Prior 3 years by department, adjusted for vacancies and events | Separate public safety |
| Employer taxes | Social Security/Medicare where applicable, unemployment | Where the position is covered, the employer pays employer Social Security tax of 6.2% (up to the annual wage base) and employer Medicare tax of 1.45% of wages (IRS Topic 751). Check whether your county participates in Social Security (via a Section 218 agreement, or mandatory coverage since July 2, 1991 for employees not in a qualifying public retirement system) `[CHECK LOCALLY: your county's Section 218 coverage — payroll/tax advisor]`. Missouri's Section 218 agreement law is RSMo 105.300–105.430 |
| Retirement | LAGERS (**Missouri**) or other plan employer rate × covered payroll | Rates set by the plan; confirm each year. LAGERS (Missouri Local Government Employees' Retirement System, RSMo 70.605) — its board certifies each employer's contribution annually, payable in the employer's next fiscal year that begins six months or more after certification; the year-over-year increase is capped at one percentage point of covered payroll (RSMo 70.730.6), but the cap does not apply to increases from certain Missouri LAGERS employer elections, including public-safety coverage (RSMo 70.631.3), the rule of 80 (RSMo 70.646.3), a benefit program or final average salary that provides larger allowances (RSMo 70.655.6, 70.656.3) and eliminating or refunding member contributions (RSMo 70.705.6, 70.707.2); ask LAGERS how a planned election would change the rate |
| Health and other benefits | Employer premium share × enrolled tiers | Use renewal rates; plan for mid-year changes |
| Workers' compensation | Pool or carrier premium | See references/workers-compensation.md |
| Leave payouts | Retirements and separations expected | Large one-time costs; estimate from eligibility |
| Vacancy factor | Expected savings from turnover | Use historical vacancy rate by department |

---

## Position Control Reconciliation

Run at least quarterly, and before every budget submission.

1. Run `RPT-09` (position control reconciliation; field spec in references/report-catalog.md)
   for Workday positions, filled and vacant
2. Export Finance's authorized position list
3. Match by position ID
4. Investigate: in Workday not Finance; in Finance not Workday; FTE or fund mismatches
5. Correct the system of record; document board actions for any change

**Watch out:** grant-funded positions often have end dates and split funding. Track the
funding source and end date on the position record.

Between reconciliations, check each requisition before it opens: the Per-Requisition
Position-Control Checklist in references/recruiting.md, recorded on the Request to Fill
(`templates/request-to-fill.md`, Finance confirms the funding and fiscal year in its section 4).
It does not replace this reconciliation.

---

## Cost of Turnover

Use a simple, explainable model. Show assumptions; do not claim precision.

| Cost element | How to estimate |
|---|---|
| Separation | HR and payroll time to process; leave payout |
| Vacancy | Overtime or temporary staff to cover; lost service |
| Recruiting | Advertising, testing, background checks, staff time |
| Onboarding and training | Training hours × wage; equipment; certification |
| Lost productivity | Months to full productivity × percentage below full |

Present as a range per job family (for example, a patrol officer vs. a clerk) built from your
own data. Avoid quoting a generic "percentage of salary" benchmark unless you can cite its
source and year.

---

## Overtime Management

| Step | Detail |
|---|---|
| Measure | OT hours and dollars by department, job and person, monthly |
| Find drivers | Vacancies, leave, events, minimum staffing rules, scheduling |
| Act | Fill vacancies, adjust schedules, approve OT in advance, cross-train |
| Watch | Individual OT outliers (fatigue, safety, and pension-spiking risk where the plan counts OT) |

Workday: payroll results by earning code; time reports by department.

---

## Costing Changes for the Board

For any proposal (pay adjustment, new position, reclassification, MOU change):

| Item | Show |
|---|---|
| Annual cost | Base pay + benefits + taxes + retirement |
| First-year cost | Prorated from effective date |
| Multi-year cost | 3–5 years with scheduled increases |
| Fund | General fund vs. special revenue vs. grant |
| Offsets | Overtime reduction, vacancy savings, grant revenue |
| Risk of not acting | Turnover, overtime, service impact |

Labor proposal costing: see references/labor-relations.md.

### Board Agenda Memo Templates

Four memo drafts in `templates/` carry this costing table, split into first-year (prorated)
and annual cost by line (base pay, employer Social Security and Medicare, retirement, health,
other benefits), with the fund, department and budget line, alternatives considered, internal
equity and bargaining-unit impact, attachments and a motion placeholder for the clerk or
counselor to finish:

- `templates/board-memo-new-position.md`
- `templates/board-memo-reclassification.md`
- `templates/board-memo-new-classification.md`
- `templates/board-memo-pay-plan-amendment.md`

The internal HR analysis behind a reclassification memo (duties comparison, FLSA check, equity)
is `templates/reclassification-analysis-memo.md`; it points back to the board memo's cost table.

They are state-neutral ("governing body"). A memo asks; it does not adopt an ordinance or
promise approval. Missouri counties: see the next section.

---

## Missouri — County Budget Law and Open Meetings for Board Memos

Missouri only. Read on revisor.mo.gov on 2026-12-18. Educational information, not legal
advice: the budget officer and the county counselor decide which route a particular action
takes, and a charter county follows its charter `[CHECK LOCALLY: county class or charter,
and the local agenda deadline — county clerk and county counselor]`. For the retirement
line of the memo's cost table, a LAGERS employer uses its certified employer rate; see the
Retirement row of the table under "The Personnel Budget Build" above, which covers LAGERS.

| Missouri rule | What the statute says | For a position or pay memo |
|---|---|---|
| Revising the budget at adoption (RSMo 50.610) | After the budget hearings the county commission "may revise, alter, increase or decrease the items contained in the budget and may eliminate any item or add new items"; if it raises a fund's proposed expenditures above estimated income, it must provide the additional income so the budget as adopted provides "revenue at least equal to expenditures for each fund" | Cost a new position or pay plan change for the budget year against the fund that pays it |
| Amending the budget mid-year for new money (RSMo 50.622.1) | "Any county may amend the annual budget during any fiscal year in which the county receives additional funds, and such amount or source, including, but not limited to, federal or state grants or private donations, could not be estimated when the budget was adopted", following the same procedures as for adopting the annual budget (RSMo 50.525 to 50.745, "The County Budget Law"); a charter county may amend its budget under its charter (RSMo 50.622.6) | A mid-year position paid from a new grant or other additional funds that could not be estimated when the budget was adopted may need a budget amendment first; ask the budget officer before the memo goes on the agenda |
| Budget hearing (Missouri, RSMo 50.600) | The commission holds at least one public hearing on the proposed budget before final action; "At least five days' notice of the hearing shall be given and the hearing shall not be held within ten days after the budget document is made available to the public" | If the action needs a budget amendment, build the hearing notice into the timeline |
| Transfers between offices (RSMo 50.630) | The commission may transfer an unencumbered appropriation balance "within the same fund" from one spending agency to another, "only on the recommendation of the budget officer and only during the last two months of the fiscal year", except transfers from the emergency fund | Funding a mid-year position by moving money between offices earlier in the year is not a 50.630 transfer; ask the budget officer and county counselor which route applies |
| Meeting notice (Missouri Sunshine Law, RSMo 610.020) | Notice of the time, date and place of each meeting and its tentative agenda, given at least 24 hours, exclusive of weekends and holidays when the facility is closed, before the meeting, unless for good cause that is impossible or impractical | The memo goes into the agenda packet on the clerk's schedule; check the clerk's agenda deadline |
| Closed meetings (Missouri, RSMo 610.021(3)) | A meeting may be closed for "Hiring, firing, disciplining or promoting of particular employees by a public governmental body when personal information about the employee is discussed or recorded" | A memo about a position, a class or the pay plan is not about a particular employee on its face, and the Sunshine Law's exceptions are strictly construed (RSMo 610.011), so expect it in open session. A reclassification of one incumbent is closer to the line: ask the county counselor before closing any part of it |
| Salaries are open (Missouri, RSMo 610.021(13)) | Names, positions, salaries and lengths of service are open records | The pay figures in the memo are public; keep performance information out of it |

---

## HR Department Budget

| Line | Typical items |
|---|---|
| Personnel | HR staff pay and benefits |
| Systems | Workday subscription, integrations, add-on modules — see references/vendor-hr-technology.md |
| Recruiting | Job boards, testing, background checks |
| Training | Required training, supervisor program, tuition assistance |
| Legal and investigations | Outside investigators, employment counsel (if budgeted in HR) |
| Employee programs | EAP, recognition, wellness |
| Compliance | Posters, I-9/E-Verify tools, ACA reporting vendor |

---

## Finance Partnership Rhythm

| Frequency | Meeting / output |
|---|---|
| Monthly | Personnel spend vs. budget by department; OT report; vacancy report |
| Quarterly | Position control reconciliation; forecast update |
| Budget season | Personnel budget build; costing of requests |
| Mid-year | Benefits rate changes; MOU settlements; reforecast |
| Year-end | Leave liability; accrued payroll; W-2 and ACA readiness |

---

## Budget & Finance KPIs

| KPI | Target | Source |
|---|---|---|
| Personnel spend vs. budget | Within a tolerance set locally (for example, ±2%) | Finance |
| Position control mismatches | 0 after reconciliation | Reconciliation log |
| Overtime as % of payroll by department | Track trend; set local target | Payroll results |
| Turnover cost estimate updated | Annually | HR analytics |
| Board requests with full multi-year costing | 100% | Board packet review |
| Accrued leave liability | Track trend | Finance year-end |

Targets are local choices, not published benchmarks.

---

## Sources

Checked 2026-12-18.

- IRS Topic No. 751, Social Security and Medicare withholding rates, read 2026-12-18: https://www.irs.gov/taxtopics/tc751
- Missouri RSMo 50.525 (County budget law, sections 50.525 to 50.745), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.525
- Missouri RSMo 50.600 (Form of budget documents — public hearing), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.600
- Missouri RSMo 50.610 (Commission may revise budget — adoption and appropriation order), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.610
- Missouri RSMo 50.622 (Amendment of annual budget during fiscal year receiving additional funds), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.622
- Missouri RSMo 50.630 (Transfer of unencumbered appropriation balance), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=50.630
- Missouri RSMo 610.020 (Notice of meetings), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=610.020
- Missouri RSMo 610.021 (Closed meetings and closed records authorized when, exceptions), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=610.021
- Missouri RSMo 610.011 (Liberal construction of law to be public policy), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=610.011

- RSMo 70.605 (Missouri Local Government Employees' Retirement System created), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.605
- Missouri RSMo 70.730 (LAGERS employer contributions), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.730
- Missouri RSMo 105.300 (Definitions (Social Security coverage of public employees)), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.300
- Missouri RSMo 105.310 (Section 218 agreement with the federal government, sections 105.300 to 105.430), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.310
- Missouri RSMo 70.631 (Addition of public safety personnel members to the system, how), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.631
- Missouri RSMo 105.430 (Rules and regulations — publication), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=105.430
- Missouri RSMo 70.646 (Alternate election, system may provide for, how), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.646
- Missouri RSMo 70.655 (Retirement benefits — program to be selected by governing body), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.655
- Missouri RSMo 70.656 (Final average compensation, period covered — governing body may elect), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.656
- Missouri RSMo 70.705 (Members deposit fund — election to eliminate contributions, when), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=70.705
