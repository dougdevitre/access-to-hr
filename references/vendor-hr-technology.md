# Vendor & HR Technology Management — Workday County HR Reference

## Overview

County HR departments manage a portfolio of HR technology vendors beyond Workday: background
check vendors, benefits brokers, COBRA administrators, EAP providers, LMS platforms, applicant
tracking supplements, assessment vendors, and more. This guide covers vendor management,
technology stack optimization, and how to evaluate new HR tech — including AI tools.

---

## HR Technology Stack Map

### Typical County HR Technology Portfolio

| Category | Common Vendors | Workday Integration |
|---|---|---|
| Core HCM | Workday (primary) | — |
| Background Check | HireRight, Sterling, Checkr | Bidirectional via Workday integration |
| COBRA Administration | WEX, Benefitfocus, DirectPay | Outbound qualifying event data |
| Benefits Broker Platform | bswift, Businessolver, Benefitsolver | 834 file to carriers |
| EAP | Optum, ComPsych, Magellan Health | No integration; referral tracking only |
| LMS (if external) | Cornerstone, Bridge, TalentLMS | Bidirectional: employees + completions |
| I-9 / E-Verify | I9Advantage, Tracker I-9, WorkBright | May integrate with Workday onboarding |
| Applicant Tracking (supplement) | NeoGov / GovernmentJobs.com | Bidirectional or replace with Workday Recruiting |
| Compensation Benchmarking | Mercer, Willis Towers Watson, public-sector salary surveys | Manual data pull |
| Payroll (if separate) | Tyler Munis, SAP, Oracle | Bidirectional payroll feed |
| Time Clock Hardware | Kronos (UKG), Swipeclock, ADP | Integration with Workday Time |
| Survey / Engagement | Qualtrics, Culture Amp, Gallup | Manual or API integration |
| HR Case Management | ServiceNow, Salesforce, Zendesk | Usually standalone |
| Document Management | SharePoint, Laserfiche, DocuWare | Manual or integration |

---

## Vendor Management Framework

### Vendor Inventory

Maintain a vendor registry spreadsheet or in your procurement system:

| Field | Description |
|---|---|
| Vendor Name | Company providing the service |
| Service | What they provide |
| Contract Start | Agreement start date |
| Contract End | Renewal/expiration date |
| Auto-Renew | Yes/No; if yes, notice period to cancel |
| Annual Cost | Total annual spend |
| Contract Owner | HR person responsible for the relationship |
| Integration Status | How data flows between vendor and Workday |
| SLA / Uptime | Key performance guarantees |
| Data Classification | What county data the vendor holds (PHI, PII, financial) |
| BAA Required | Business Associate Agreement, where the vendor handles protected health information for a HIPAA covered entity such as the county's group health plan; the assurances must be in a written contract or other written arrangement (45 CFR 164.502(e)) |
| Security Certification | SOC 2 Type II, ISO 27001, etc. |

### Annual Vendor Review

For each significant HR vendor:
1. **Performance review**: Did they meet SLAs? Any service failures?
2. **Cost review**: Are we getting value? Benchmark against alternatives?
3. **Contract review**: Is this the right term? Any auto-renew traps?
4. **Security review**: Have they had any data breaches? Current certifications?
5. **Integration health**: Are integrations running cleanly? Any data errors?

---

## NeoGov / GovernmentJobs.com

NeoGov is an applicant tracking system widely used in government. Many counties use it for
recruiting because of its civil service features and because government job seekers know
GovernmentJobs.com. Confirm any integration with your state or civil service systems with the vendor.

### NeoGov + Workday Integration

If your county uses both:
- NeoGov manages the recruiting and civil service testing process
- When a hire is made in NeoGov, data should feed to Workday to initiate the hire action
- Integration options: NeoGov has a published Workday integration; IT must configure
- Without integration: HR manually re-enters candidate data in Workday = double data entry + error risk

### Decision: NeoGov vs. Workday Recruiting

| Factor | NeoGov Advantage | Workday Recruiting Advantage |
|---|---|---|
| Civil service / eligibility list management | Strong | Limited |
| Integration with state testing systems | Ask vendor | Ask vendor |
| Job seeker familiarity (govt) | Often high | Varies |
| Cost | Additional license | Included in Workday |
| Single platform (no double entry) | No | Yes |
| Reporting and analytics | Limited | Strong |

**Recommendation**: Counties with active civil service testing and eligibility lists → keep NeoGov.
Counties without civil service testing → consider migrating to Workday Recruiting.

---

## Background Check Vendor Management

### Key Compliance Requirements

Background check vendors are regulated by the **Fair Credit Reporting Act (FCRA)** when the check comes from a consumer reporting agency:
- Give a stand-alone written FCRA disclosure and get the applicant's signed authorization before ordering the check (15 U.S.C. 1681b(b)(2))
- Provide pre-adverse action notice if planning to deny based on results (with copy of report + Summary of Rights) (15 U.S.C. 1681b(b)(3))
- Provide adverse action notice if denying (CRA name/address/phone, statement that the CRA did not make the decision, right to a free report copy within 60 days and to dispute) (15 U.S.C. 1681m(a))
- Allow applicant time to dispute inaccuracies (FCRA sets no fixed period; 5 business days is common practice). Set your waiting period with the county counselor
- The full adverse-action timeline (owners, individualized assessment, the notice letters and the log) is in references/recruiting.md, "Background Check Adverse-Action Workflow (FCRA)"

### Workday Integration with Background Check Vendor

Most major vendors (HireRight, Sterling) have Workday integrations:
- Recruiter initiates background check from within Workday candidate record
- Vendor sends candidate a consent/authorization link
- Results returned to Workday (pass / review / adverse)
- HR reviews adverse results before any adverse action

### Turnaround Time SLAs

Negotiate SLAs with your vendor for each check type (standard criminal and employment
verification, law enforcement background with psychological evaluation, credit check if used).
Base the targets on the vendor's own reported turnaround and your past experience; the county
has no published benchmark to rely on here.

---

## EAP (Employee Assistance Program) Management

### What to Look for in an EAP Contract

The "Standard" and "Better" columns are planning assumptions for comparing bids, not published benchmarks.

| Feature | Standard | Better |
|---|---|---|
| Sessions per issue | 3 sessions | 6–8 sessions |
| Available 24/7 | Yes | Yes |
| In-person + telehealth | Yes | Yes + app-based |
| Manager consultation | Included | Yes |
| Critical incident response | Yes | On-site debriefing included |
| Financial counseling | Basic | Full (budgeting, debt, legal) |
| Legal consultation | Basic | Full access |
| Work-life services | Basic | Child care referrals, elder care |
| Reporting | Basic utilization | Department-level (anonymous) |
| Cost (PEPM) | Get quotes; compare per-employee-per-month price against services included | — |

### EAP Utilization Reports

Request quarterly from your EAP:
- Total utilization rate (number of employees using services / total eligible)
- Anonymous utilization by department (only above a minimum group size you set with the EAP, to protect anonymity)
- Issues categories (work stress, family, financial, substance use) — no names
- Critical incident activations and responses

> Use EAP utilization data to identify departments or periods of elevated stress. A department
  with utilization well above the county's normal level may have a management or workload problem.

---

## AI Tools in County HR

AI is rapidly entering HR practice. County HR leaders need to evaluate these tools carefully.

### Current AI Applications in HR

| Application | Vendors | Considerations |
|---|---|---|
| Resume screening | Workday AI, HireVue, Eightfold | Bias risk; Title VII/ADA still apply to AI screening (EEOC withdrew its AI guidance in Jan 2025); require human review |
| Job description writing | Workday AI, Textio, ChatGPT | Review for exclusionary language; ensure ADA-compliant |
| Chatbot / HR self-service | Various | Good for routine FAQs; must not give inaccurate policy guidance |
| Predictive attrition | Workday Illuminate, Qualtrics | Privacy concerns; use to guide retention — not punish employees |
| Interview question generation | AI assistants | Ensure questions are legal (no protected class topics) |
| Performance review drafting | AI assistants | Manager must review; cannot fully delegate accountability |
| Pay equity analysis | Workday, Syndio, Trusaic | Useful tool; results must be reviewed by HR + legal |
| Scheduling optimization | Various | Good for complex shift scheduling; verify FLSA compliance |
| Benefits recommendation | AI chatbots | Should explain plan terms, not recommend coverage choices (vendor/broker tools may implicate insurance producer licensing; in Missouri, RSMo 375.014) |

### AI Procurement Checklist for County HR

Before adopting any AI HR tool:

- [ ] **Bias audit**: Has the vendor conducted a bias audit? Can they provide results?
- [ ] **EEOC compliance**: Can the vendor show the tool meets Title VII/ADA duties in employment decisions? (EEOC withdrew its AI guidance in Jan 2025; the statutes still apply)
- [ ] **Anti-discrimination review**: Has the county counselor reviewed the tool against federal and Missouri anti-discrimination law?
- [ ] **Data privacy**: What employee data does the tool ingest? Is it stored in the US? Is it used to train the vendor's model?
- [ ] **County data ownership**: County owns its data; vendor cannot use county employee data for model training
- [ ] **Transparency**: Can the tool explain its recommendations? (Needed for meaningful human review and to defend bias claims; no general federal or Missouri explainability mandate)
- [ ] **Human review requirement**: AI should augment human decisions, not replace them — especially for adverse actions
- [ ] **IT security**: Vendor must meet county cybersecurity standards; SOC 2 Type II minimum
- [ ] **Legal review**: County counselor should review AI vendor terms before contract

### Workday Illuminate (Workday's AI)

Workday has integrated AI (Workday Illuminate) across the platform. Features include:
- Manager copilot: draft performance review comments; summarize employee history
- Recruiting AI: job description optimization; candidate matching
- Analytics: predictive attrition signals; anomaly detection
- Time: schedule optimization suggestions

As Workday Illuminate matures, features are added with each release. Review release notes
specifically for Illuminate features; some require opt-in activation.

---

## Technology Governance for HR

### HR Technology Committee

For counties with multiple HR tech systems, establish a governance committee:
- Members: HR Director, IT Director or HRIS lead, Finance (if payroll is included), Payroll Director
- Meets: Quarterly
- Responsibilities: approve new HR technology purchases, manage vendor performance, oversee integration health, review data privacy

### Technology Decision Framework

Before purchasing any new HR technology:

1. **Problem definition**: What specific problem are we solving? (Don't buy tech looking for a problem)
2. **Build vs. buy vs. configure**: Can Workday already do this? Can we configure our existing system?
3. **Total cost of ownership**: License + implementation + training + ongoing support + integration
4. **Integration requirements**: How does this connect to Workday? What does the integration cost?
5. **Security and privacy**: See AI checklist above (applies to all tech)
6. **Change management**: How will we drive adoption? What training is needed?
7. **ROI**: What is the measurable return? How will we know if it's working?

---

## HR Technology KPIs

| KPI | Target | Source |
|---|---|---|
| Vendor SLA compliance | Meets contracted uptime for critical systems | IT monitoring |
| Integration error rate (weekly) | <1% per integration run | Integration monitoring log |
| Background check turnaround time | Meets negotiated SLA | Vendor SLA report |
| EAP utilization rate | Track trend; set a local target | EAP quarterly report |
| HR technology spend as % of HR budget | Track trend; set a local target | Finance + HR budget |
| Contracts auto-renewing without review | 0 | Vendor registry |
| Vendors without current SOC 2 | 0 (for vendors holding PII) | Security review |

Targets are local choices, not published benchmarks.

---

## Sources

Checked 2026-12-17.

- 15 U.S.C. 1681b (FCRA permissible purposes; employment reports), 2024 edition, read 2026-12-17: https://www.govinfo.gov/link/uscode/15/1681b?link-type=html
- 15 U.S.C. 1681m (FCRA adverse action duties), 2024 edition, read 2026-12-17: https://www.govinfo.gov/link/uscode/15/1681m?link-type=html
- 45 CFR 164.502 (HIPAA uses and disclosures; business associates), annual edition 2025-10-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/45/164?sectionnum=502&year=mostrecent
- Missouri RSMo 375.014 (insurance producer license required), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=375.014
