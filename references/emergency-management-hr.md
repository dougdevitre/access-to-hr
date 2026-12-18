# Emergency Management & Disaster HR — Workday County HR Reference

## Overview

County governments are first responders to natural disasters, public health emergencies, and
critical infrastructure failures. HR plays a critical operational role: activating emergency
staffing, managing disaster leave, coordinating FEMA documentation, handling hazard pay and
overtime, and supporting employee mental health post-disaster. Workday must be configured in
advance — not during the emergency.

---

## HR's Role in Emergency Operations

### Emergency Operations Center (EOC) Integration

In most counties, the EOC is activated during declared emergencies. HR's EOC functions:
- **Staffing management**: track who is deployed, where, and for how long
- **Pay and overtime authorization**: approve emergency overtime pay
- **Leave administration**: manage emergency leave policy
- **Personnel accountability**: confirm all employees are safe and accounted for
- **Documentation**: maintain FEMA-compliant time records for reimbursement
- **Employee support**: coordinate EAP, crisis counseling, welfare checks

### NIMS/ICS Requirements

Most county HR directors and key HR staff should complete:
- IS-100: Introduction to the Incident Command System (ICS 100)
- IS-200: Basic Incident Command System for Initial Response (ICS 200)
- IS-700: An Introduction to the National Incident Management System (NIMS)
- IS-800: National Response Framework, An Introduction

These are offered online through FEMA's Emergency Management Institute. `[VERIFY: current course numbers (IS-/ICS-), titles, cost and length — training.fema.gov]`

---

## Pre-Disaster HR Preparation

### Emergency Staffing Plan (Update Annually)

Maintain a document (outside Workday) that identifies:
- Essential positions by department (cannot be suspended during emergency)
- Emergency response assignments (who activates to EOC; who remains in department)
- Backup/alternate for each essential position
- Contact information for all employees (home, cell, emergency contact) — pull from Workday

### Workday Emergency Roster Export

Before hurricane/tornado season, flood risk periods, or during hazard warnings:

1. Navigate: Reports > Headcount by Organization
2. Export: Name, Department, Supervisor, Personal Cell, Emergency Contact
3. Save to a secure offline location (Google Drive, OneDrive, or printed)
4. This roster allows HR to account for all employees if Workday is inaccessible during the event

> ⚠️ This report contains PII. Restrict access to HR Director, EOC staff, and department heads.
  Do not email broadly.

### Essential Function Designations in Workday

Add a custom field to Position:
- Field name: "Essential Function Designation"
- Values: Essential (Tier 1) / Important (Tier 2) / Non-Essential (Tier 3)

This enables rapid reporting of who must report during an emergency.

---

## Emergency Leave Policy

Ensure your employee handbook and MOU(s) address:

### Administrative Leave

When the county closes or restricts operations:
- Non-essential employees: administrative leave (paid); count toward work time
- Essential employees who work: regular pay + any applicable hazard or overtime premium
- Configure in Workday as a separate leave type: "Emergency Administrative Leave"

### Disaster Leave (If Offered)

Some counties allow employees affected by the disaster (home damage, family care) additional paid leave:
- A set number of days (a local policy choice) authorized by CAO or board action
- Configure in Workday as a one-time leave event triggered by an emergency declaration

### Voluntary Emergency Response Leave

**Missouri:** the state emergency management law (RSMo Chapter 44, sections 44.010–44.130) creates the State Emergency Management Agency (RSMo 44.020), sets the governor's emergency powers (RSMo 44.100) and sets up a SEMA disaster volunteer program for licensed architects and engineers, SEMA-certified building officials and inspectors (including those employed by local governments), construction contractors and equipment operators, for in-state deployments of up to five consecutive days; SEMA provides workers' compensation for enrolled volunteers and the local jurisdiction served pays incidental expenses (RSMo 44.023). The Chapter 44 sections reviewed do not say whether a county must give leave to employees who volunteer during a disaster. Separately, Missouri's Volunteer Firefighter Job Protection Act says no public or private employer may terminate an employee for joining a fire department as a volunteer firefighter, for joining the Missouri-1 Disaster Medical Assistance Team, Missouri Task Force One or an Urban Search and Rescue Team, or for "being activated to a national disaster response by the Federal Emergency Management Agency (FEMA)" (RSMo 320.336.1). The employer may charge the time lost responding to an emergency against the employee's regular pay (RSMo 320.336.3), so the Act does not itself require paid leave; details are in states/missouri.md, Missouri — Leave Laws. Whether a particular deployment is covered is for the county counselor. Ask the county counselor before setting a volunteer-leave rule.

---

## Hazard Pay and Emergency Overtime

### Hazard Pay

Hazard pay is additional compensation for work performed in hazardous conditions. The U.S. Department of Labor says the FLSA does not address hazard pay (DOL, Hazard Pay topic page). Not required by FLSA — but it may still be required by MOU or authorized by county policy during an emergency. When it is paid, a premium for hazardous, arduous or dirty work must be included in the regular rate used to compute overtime (29 CFR 778.207(b)).

Common hazard pay structures (amounts are local choices, not benchmarks):
- Flat dollar amount per hour worked in hazardous conditions
- Percentage premium on base pay for specific assignments

#### Workday Configuration

Create a hazard pay allowance plan:
- Navigate: Compensation > Allowance Plans > Create
- Set as a temporary allowance (time-limited)
- Assign to employees working in the hazardous assignment
- Remove when assignment ends

#### Activating Mid-Emergency

If hazard pay is authorized during the emergency:
1. CAO or board issues emergency authorization
2. HR documents authorization in writing
3. HR activates allowance plan for affected employees
4. Payroll processes in next available cycle (or off-cycle if immediate)

### Emergency Overtime

During disasters, overtime is frequently unavoidable. Key rules:

- Non-exempt employees: FLSA overtime applies regardless of emergency (29 U.S.C. 207); include any hazard premium in the regular rate (29 CFR 778.207(b))
- Fire protection / law enforcement employees on an established 7(k) work period: FLSA § 7(k) thresholds apply; other public safety staff (e.g., most dispatchers, EMS not meeting 553.210/553.211 definitions, emergency management) use the 40-hour rule. Under 7(k), overtime starts after the work-period maximum (29 U.S.C. 207(k); for example, 212 hours for fire and 171 hours for law enforcement in a 28-day period, 29 CFR 553.230)
- No FLSA exception for emergency conditions — overtime must be paid. DOL Fact Sheet #72 says the minimum wage and overtime requirements "are not subject to waiver during natural disasters and recovery efforts". If anyone suggests a volunteer arrangement or mutual-aid rule changes overtime, get the county counselor's answer in writing first

#### Workday Time Tracking During Emergency

During an emergency, normal time-entry workflows may be disrupted. Options:

1. **Continue normal Workday time entry** if system is accessible
2. **Paper timesheets** (designate a backup form pre-disaster) → enter into Workday when system restored
3. **Supervisor batch entry** (supervisor enters for entire team if employees can't access)

> Maintain all paper timesheets for FEMA reimbursement documentation.

---

## FEMA Public Assistance — HR Documentation Requirements

If the county receives FEMA Public Assistance grants after a federally declared disaster (44 CFR 206.222),
labor costs must be documented in detail. FEMA's allowable-cost rule points to the federal cost
principles in 2 CFR part 200, subpart E (44 CFR 206.228). Those principles require payroll
charges to rest on records that accurately reflect the work performed, show how pay is split
when an employee works on more than one award or activity, and, for nonexempt employees, show
total hours worked each day (2 CFR 200.430(g)).

**Force account labor:** for emergency protective measures, the straight-time pay of
permanently employed staff is not eligible, except for host-state evacuation and sheltering
costs (44 CFR 206.228(a)(2)(iii)). That exception is for a host state sheltering or evacuating people from an impact state at that state's request (44 CFR 206.202(f)(1)); it is not a general exception for a county sheltering its own residents, so for that work the overtime records carry the claim. The FEMA PA coordinator confirms how a given shelter's costs are treated. Get the current FEMA Public Assistance program guide from
your FEMA PA coordinator or SEMA before the disaster.

### Records to Keep

For every employee who worked on the disaster:
- **Name and title**
- **Regular pay rate and OT pay rate**
- **Hours worked on disaster-related activities** (by date, by project)
- **Work performed** (description linked to the FEMA project number)
- **Signed timesheets or equivalent**

### Workday FEMA Documentation Setup

During the emergency:
1. Create a **FEMA Cost Code** (coordinate with Finance — they typically set up project tracking)
2. Train supervisors to code hours in Workday against the FEMA project code
3. For employees splitting time between disaster and regular duties: split timesheets by activity

### Common FEMA Documentation Errors

| Error | Impact | Prevention |
|---|---|---|
| Missing supervisor signature on timesheet | Weaker support; risk of disallowance | Require all timesheets to have supervisor sign-off |
| Hours not attributed to specific FEMA project | Risk that the cost is disallowed | Establish project codes before work begins |
| Including unrelated work in FEMA claim | Audit finding; repayment | Train supervisors on what qualifies |
| No description of work performed | Risk of disallowance | Require brief description on all FEMA-coded time |
| Overtime calculated incorrectly | Disallowed or underclaimed | Workday calculates; verify against FEMA requirements |

> FEMA audit risk is significant. Engage your county emergency management office and FEMA
  public assistance coordinator before submitting any FEMA labor cost claim.

---

## Employee Welfare During Disasters

### Personnel Accountability

During an active emergency:
- HR activates the emergency roster (see above)
- Department heads account for all employees (on duty, evacuated, off duty and safe, unaccounted)
- Unaccounted employees: escalate to EOC immediately

### Welfare Checks

If an employee's home or family is affected by the disaster:
- HR coordinates with department head to allow flexible reporting during the immediate recovery phase
- Refer employee to EAP for disaster mental health support
- Coordinate with county's emergency assistance programs or community organizations for housing/financial assistance referrals

### Disaster Mental Health

Following a major disaster (especially one involving employee deaths, community casualties, or traumatic response):
- Activate CISM (Critical Incident Stress Management) team
- Schedule group debriefing on the timing your CISM team or EAP provider recommends
- Notify EAP of elevated need
- Provide information about ongoing counseling resources
- Track employee leave during recovery period — spikes in sick leave post-disaster are a sign of need

---

## Continuity of HR Operations

### What HR Must Be Able to Do During/After a Disaster

| Function | Normal System | Backup Method |
|---|---|---|
| Process payroll | Workday + payroll system | Manual calculation + paper checks |
| Access employee contact info | Workday | Pre-exported roster (offline) |
| Track time worked | Workday | Paper timesheets → manual entry later |
| Process emergency leave | Workday | Paper form → Workday when restored |
| Issue emergency pay (advance) | Workday + payroll | Manual check + reconcile later |
| Communicate with employees | Email/intranet | Phone tree; supervisor cascade; text alert system |

### HR Continuity Checklist (Maintain Annually)

- [ ] Emergency contact roster exported and stored offline
- [ ] Paper timesheet template ready (printed and stored)
- [ ] Paper leave request form ready
- [ ] HR Director and backup have mobile access to Workday (mobile app)
- [ ] Payroll Director and HR Director have each other's personal cell numbers
- [ ] FEMA project code setup procedure documented
- [ ] IT has an offline backup of critical Workday data (check what your Workday contract covers)
- [ ] Employee emergency alert system (text/phone) configured and tested

---

## Emergency Management HR KPIs

| KPI | Target | Source |
|---|---|---|
| NIMS training completion (HR staff) | 100% | Learning management records |
| Emergency roster exported within 6 months | Yes | HR operations log |
| FEMA documentation completeness (post-disaster) | 100% eligible costs documented | FEMA PA coordinator |
| Employee welfare accountability (all employees) | 100% accounted for within 24 hrs | EOC records |
| EAP activation within 72 hours of major event | Yes | HR/EAP log |
| Hazard pay activation within 24 hours of authorization | Yes | Workday compensation records |

Targets are local choices, not published benchmarks.

---

## Sources

- Missouri RSMo 44.010 (definitions, scope 44.010–44.130), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=44.010
- Missouri RSMo 44.020 (SEMA created), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=44.020
- Missouri RSMo 44.023 (disaster volunteer program), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=44.023
- Missouri RSMo 44.100 (governor's emergency powers), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=44.100
- Missouri RSMo 320.336 (Termination from employment prohibited, volunteer firefighters and disaster response teams), read 2026-12-18: https://revisor.mo.gov/main/OneSection.aspx?section=320.336
- U.S. Department of Labor, Hazard Pay, read 2026-12-18: https://www.dol.gov/general/topic/wages/hazardpay
- U.S. Department of Labor, Fact Sheet #72: Employment & Wages Under Federal Law During Natural Disasters & Recovery (July 2019), read 2026-12-18: https://www.dol.gov/agencies/whd/fact-sheets/72-flsa-disasters-recovery
- 29 CFR 778.207 (premiums in regular rate), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/778?sectionnum=207&year=mostrecent
- 29 U.S.C. 207 (FLSA overtime, including 7(k)), 2024 edition, read 2026-12-17: https://www.govinfo.gov/link/uscode/29/207?link-type=html
- 29 CFR 553.230 (7(k) maximum hours), annual edition 2025-07-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/29/553?sectionnum=230&year=mostrecent
- 44 CFR 206.228 (FEMA allowable costs; force account labor), annual edition 2025-10-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/44/206?sectionnum=228&year=mostrecent
- 2 CFR 200.430 (documentation of personnel expenses), annual edition 2026-01-01, read 2026-12-17: https://www.govinfo.gov/link/cfr/2/200?sectionnum=430&year=mostrecent
- Missouri RSMo 44.130 (Regulations to be filed with secretary of state — violations — penalty), read 2026-12-17: https://revisor.mo.gov/main/OneSection.aspx?section=44.130
