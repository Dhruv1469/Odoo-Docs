---
id: payroll-india
title: Payroll India — User Manual
sidebar_label: Payroll India
sidebar_position: 1
description: Complete guide to monthly Formula Mode payroll processing, review, payslip computation, verification and bank payout in Odoo 19.
---

import TOCInline from '@theme/TOCInline';

# Payroll India — User Manual

**Complete guide to monthly payroll processing and management.**

:::info[Document purpose]
Client-facing operating guide for Formula Mode payroll setup, monthly processing, review, payslip computation, final verification, reporting and bank payout preparation.
:::

:::warning[Critical payroll control]
Payroll calculations are system-generated from configured salary structures, attendance records, statutory settings and approved inputs. Before verification and finalization, the authorized payroll manager or finance approver must review salary calculations, attendance impacts, statutory deductions, FNF settlements, reimbursements, salary holds, manual overrides and net payable amounts.
:::

## At a glance

| Item         | Value                                      |
| ------------ | ------------------------------------------ |
| Application  | Odoo 19 Payroll / Employee Payroll         |
| Mode         | Formula Mode                               |
| Audience     | Payroll / HR / Finance users and approvers |
| Source basis | Supplied Payroll India User Manual         |

## On this page

<TOCInline toc={toc} minHeadingLevel={2} maxHeadingLevel={2} />

## Formula Mode payroll overview

The Formula Mode payroll system automates salary calculations while maintaining control over business rules and statutory compliance. Salary components, deductions and taxes are calculated from pre-configured formulas, employee contract parameters and validated inputs.

### How Formula Mode works

- **Base salary configuration** — Annual Package, Monthly Package or CTC is defined at employee level.
- **Contract parameters** — working schedule, attendance basis and payroll state determine the calculation rules.
- **Formula set rules** — pre-configured rules for Basic, HRA, Gross, PF, ESI, TDS and Net Payable calculations.
- **Input variables** — attendance, leave, performance bonuses, loans and reimbursements.
- **Statutory compliance** — PF, ESI, Professional Tax and TDS are auto-calculated as per the configured rules and regulations.
- **Review and approval** — a multi-step review process is completed before payslips are finalized.

### Components that drive payroll

| Component              | Description                                           | Impact on payroll                           |
| ---------------------- | ----------------------------------------------------- | ------------------------------------------- |
| Annual/Monthly Package | Base salary configuration (all-inclusive or fixed)    | Drives all salary calculations              |
| Minimum Wage Category  | Unskilled / Semi-Skilled / Skilled classification     | Determines floor salary for statutory rules |
| Contract Details       | Employment terms, working schedule, attendance policy | Controls eligibility and proration          |
| Attendance Records     | Work hours, leave, absence, overtime                  | Calculates Loss of Pay (LOP)                |
| Statutory Rules        | PF, ESI, PT, TDS thresholds and rates                 | Supports compliance                         |
| Variable Inputs        | Bonuses, reimbursements, loans, adjustments           | Additional earning/deduction items          |

### Monthly payroll control flow

```mermaid
flowchart LR
    A[Master Data] --> B[Contract Ready]
    B --> C[Create Run]
    C --> D[Review Items]
    D --> E[Generate]
    E --> F[Compute]
    F --> G[Verify]
    G --> H[Initiate Bank Transaction]
```

## Pre-payroll setup and configuration

Successful payroll processing depends on accurate master data. Before creating a payroll run, verify that the foundational records are complete, current and consistent with the payroll period.

### Configuration verification checklist

| Area                   | Verification                                                                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Company-level settings | Default Formula Set is active; payroll policies are defined; statutory parameters are configured; bank integration is ready for payout files.                                  |
| Employee master data   | Payroll-active employees have complete information; salary packages are current; UAN/ESIC/PAN are accurate; salary bank account is present; minimum wage category is assigned. |
| Contract management    | Current Formula Mode contracts exist; contract dates cover the payroll period; payroll state matches employee location; attendance pay basis is correct.                       |

:::warning[Control point]
Missing or incorrect master data is identified in the source manual as the primary cause of payroll discrepancies and delays.
:::

## Employee payroll setup

Complete employee payroll configuration determines how salary is calculated throughout the year. This information must be accurate before contract creation.

**Navigation:** Employees ▸ Select Employee ▸ **Payroll** tab

| Field                 | Description                                    | Business impact                                   |
| --------------------- | ---------------------------------------------- | ------------------------------------------------- |
| Employee Number       | Unique identifier                              | Payroll reports and employee identification       |
| Payroll Employee Code | Alternate payroll-specific code                | Bank files and external system integration        |
| Payroll Active        | Enable/disable payroll processing for employee | Disabled employees are excluded from payroll runs |
| Date of Joining       | Employment start date                          | Salary proration in joining month                 |
| Date of Exit          | Last working day                               | FNF calculation in exit month                     |
| FNF Status            | Full & Final settlement status                 | Tracks settlement completion                      |

![Employee record Payroll tab showing the payroll fields](./images/employee-payroll-tab.png)

### Salary configuration fields

Enter **one** primary salary source. The system automatically calculates the remaining salary fields.

| Field           | When to use                               | Example value | Auto-calculated fields          |
| --------------- | ----------------------------------------- | ------------- | ------------------------------- |
| Annual Package  | When HR communicates yearly total         | ₹6,00,000     | Monthly Package, CTC            |
| Monthly Package | When monthly salary is the primary metric | ₹50,000       | Annual Package, CTC             |
| CTC             | When cost-to-company is fixed             | ₹48,000       | Monthly Package, Annual Package |

![Salary source fields showing Annual Package, Monthly Package and CTC](./images/salary-source-fields.png)

- **Minimum Wage Category** — select based on the job role (Unskilled: ₹13,690; Semi-Skilled: ₹15,059; Skilled: ₹16,868).
- **PF Applicable** — enable only if the employee is covered under the Provident Fund scheme.
- **Bank Account** — select the employee's salary disbursement account.

:::warning[Import rule]
When importing employee payroll data from Excel or other sources, enter only **one** salary source field (Annual Package, Monthly Package or CTC). Do not populate multiple salary source fields; the system calculates the remaining fields during import.
:::

## Employee contract configuration (Odoo 19)

The contract payroll values are the definitive data used for salary computation. They link the employee to the Formula Mode calculation engine and define the employment terms.

**Navigation:** Employees ▸ Select Employee ▸ **Contract Payroll** tab

### Check the payroll readiness state

**Navigation:** Employees ▸ Select Employee ▸ **Contract Payroll**

1. Open the **Contract Payroll** tab.
2. Check **Payroll Readiness State** before including the employee in any payroll run.
3. Resolve any **Warning** or **Error** shown by the system.

![Contract Payroll tab showing the payroll readiness state for an employee](./images/contract-payroll-readiness.png)

**Result:** the employee contract is clearly identified as **Ready**, **Warning** or **Error**.

:::warning[Resolve before payroll]
Always resolve Warning or Error before including the employee in a payroll run. Common examples in the source manual are a missing salary bank account and a missing Payroll State.
:::

| State   | Meaning                                                          | Action required                                                                |
| ------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Ready   | All mandatory payroll fields and statutory settings are complete | No additional action; the contract can be loaded.                              |
| Warning | Non-blocking data is missing or incomplete                       | Review and complete the flagged fields.                                        |
| Error   | Mandatory payroll data is missing or invalid                     | Resolve before payroll; the contract may be excluded or flagged during checks. |

### Essential contract configuration fields

| Field                      | Setting required                             | Explanation                                |
| -------------------------- | -------------------------------------------- | ------------------------------------------ |
| Employee                   | Select active employee                       | Links contract to employee payroll data    |
| Payroll Calculation Mode   | Formula Mode (as configured)                 | Enables formula-based salary calculation   |
| Payroll State              | Employee work state, e.g. Uttar Pradesh (IN) | Determines state-specific rules such as PT |
| Formula Set                | Company default/custom formula               | Defines salary component calculations      |
| Working Hours              | Working-hours template                       | Calculates working/payable days            |
| Attendance Pay Basis       | Total Punch Hours OR Worked Hours            | Determines LOP calculation method          |
| Payroll Working Day Policy | Calendar Days or Actual Calendar Days        | Determines proration divisor               |
| Annual Package             | Synchronized from employee                   | Primary yearly basis                       |
| Monthly Package            | Synchronized from employee                   | Calculated value                           |
| CTC                        | Synchronized from employee                   | Calculated cost-to-company value           |
| Payroll Frequency          | Monthly or as configured                     | Determines pay cycle frequency             |
| Payroll Start Date         | Joining/effective date                       | Determines payroll eligibility start date  |
| Payroll End Date           | Blank for active; set at exit                | Supports exit month and FNF processing     |

![Contract Payroll tab showing the essential payroll configuration fields](./images/contract-payroll-fields.png)

:::info[Contract dates]
Payroll Start Date should match or precede the payroll period start date. For active employees, Payroll End Date should remain blank. Payroll dates should not have gaps while salary is payable. Only one active contract per employee is processed in a payroll run.
:::

:::tip[Auto inclusion]
**Payroll Auto Include In Run** should be **Enabled** (recommended) so the contract can be automatically loaded into eligible payroll runs.
:::

## Create and validate a payroll run

A payroll run is the container for all salary calculations for a specific period. Proper setup ensures eligible employees are included and review items are identified before payslips are generated.

### Create a new payroll run

**Navigation:** Payroll Runs ▸ New

1. Enter **Date From**, for example `01-May-2026`.
2. Enter **Date To**, for example `31-May-2026`.
3. Select **Payroll Type**: Regular, FNF, Bonus, Arrear or Supplemental.
4. Verify **Payroll Month** and **Year**.
5. Click **Save**.

![New payroll run form showing the period and payroll type fields](./images/payroll-run-new.png)

**Result:** a payroll run is created for the intended period and payroll type.

:::warning[Check before saving]
Confirm the payroll period and type before saving; an incorrect period can affect eligibility, proration and review results.
:::

### Run payroll checks

**Navigation:** Payroll Run ▸ Run Payroll Checks

1. Click **Run Payroll Checks**.
2. Review the validation results for active contracts, salary packages, statutory settings, bank details and attendance records.
3. Correct warnings and errors in the employee or contract master data before proceeding.

![Payroll checks showing the validation results for the payroll run](./images/payroll-checks.png)

**Result:** validation results are displayed and blocking master-data issues are resolved.

:::danger[Do not continue]
Do not proceed to **Generate Payslips** if any payroll check shows an error.
:::

### Load eligible contracts

**Navigation:** Payroll Run ▸ Load Eligible Contracts

1. Click **Load Eligible Contracts**.
2. Review the contracts identified as active during the payroll period.
3. Confirm the contract count matches expectations.

![Eligible contracts loaded into the payroll run](./images/payroll-load-contracts.png)

**Result:** eligible Formula Mode contracts are loaded into the payroll run.

### Refresh the review board

**Navigation:** Payroll Run ▸ Refresh Review Board

1. Click **Refresh Review Board**.
2. Allow the system to analyze payroll data and create review items.
3. Review the pending count shown for each step.

![Review board populated with pending items for each review step](./images/payroll-review-board.png)

**Result:** the six-step review board is populated with the current review items.

:::warning[Pending count must reach zero]
Resolve master-data errors before generating payslips. The source manual requires the pending review counts to reach zero before generation.
:::

## Guided six-step review process

The review board systematically guides payroll users through exceptions and variable inputs. Each review step must be completed before payslips can be generated; the source manual defines completion as pending count = 0.

| Step | Focus area                    | Typical review items                                                               | Critical decision                                   |
| ---- | ----------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------- |
| 1    | Attendance & Leave            | LOP deductions, unpaid leave, payable-day overrides                                | Apply or ignore attendance shortfall LOP            |
| 2    | New Joinees & Exits           | Salary proration, FNF settlements, exit dates                                      | Process joiners; finalize FNF                       |
| 3    | Bonus & Revisions             | Statutory bonus, salary revisions, arrears, overtime                               | Include or defer variable items                     |
| 5    | Payments, Holds & Adjustments | Reimbursements, deductions, expenses, loan/advance installments, holds and arrears | Include/defer/reject; hold/release salary or payout |
| 6    | Overrides                     | Manual PF, TDS, ESI, PTAX adjustments                                              | Review and approve manual changes                   |

:::info[Odoo 19 review-board change]
The source manual consolidates the earlier _Reimbursements & Loans_ review and _Salary Holds & Arrears_ review into **Step 5: Payments, Holds & Adjustments Review**.
:::

:::warning[Completion rule]
For each step with pending items: open the step, evaluate each row, take the appropriate action, document decisions and comments when needed, and confirm the pending count reaches 0 before moving on.
:::

:::note[Coverage in this guide]
This guide details the review steps that require payroll-user decisions in the source manual: Step 1, Step 2 and Step 5.
:::

## Review Step 1 — Attendance and leave

Attendance is a primary variable affecting payable days and salary calculations. This step ensures attendance impacts are correctly captured.

### Loss of Pay (LOP) calculation

- **Attendance Shortfall LOP** — the employee worked less than the expected hours or days based on the attendance rules.
- **Unpaid Leave LOP** — approved unpaid or partially-paid leave during the period.

| Issue type               | Meaning                                             | Action                              | Impact                                        |
| ------------------------ | --------------------------------------------------- | ----------------------------------- | --------------------------------------------- |
| Attendance Shortfall LOP | Worked hours below threshold; system calculated LOP | Apply System LOP or Ignore this LOP | Apply deducts LOP; Ignore removes deduction   |
| Unpaid Leave             | Approved unpaid leave during period                 | Open Details, then Mark Reviewed    | Deduction applies unless leave record changes |
| Payable Days Override    | Manual payable days differ from system calculation  | Open Source, Mark Reviewed          | Affects salary proration                      |

### Process attendance review items

**Navigation:** Payroll Run ▸ Step 1 Review

1. Open **Step 1 Review**.
2. For each **Attendance Shortfall LOP** row, open the details and review the hours worked, expected hours and calculated LOP days.
3. Click **Apply System LOP** when the deduction is justified, or **Ignore this LOP** when approved attendance circumstances require no deduction.
4. For unpaid leave, verify the leave record and mark the item reviewed.
5. Confirm the Step 1 pending count becomes 0.

![Step 1 review showing attendance shortfall and unpaid leave items](./images/payroll-step1-attendance-review.png)

**Result:** all attendance decisions are recorded and carried forward to payslip generation.

:::warning[Decisions are preserved]
Once attendance decisions are completed, the system preserves these decisions through payslip generation.
:::

## Review Step 2 — New joinees, exits and FNF

This step handles employees joining or leaving during the payroll period, including Full & Final (FNF) settlements for exiting employees.

### New joiner processing

Salary is automatically prorated from the **Date of Joining**.

For example, an employee who joins on 15-May in the May-2026 payroll is paid:

`(days from 15-May to 31-May) / 31 × Monthly Salary`

Review and approve the new joiner payroll once onboarding is complete. The available actions are:

- **Process as Salary** — include the prorated salary in the current run.
- **Hold Salary Processing** — pause the salary calculation for this employee.
- **Hold Salary Payout** — calculate the salary but do not pay it in this run.
- **Already Paid** — record that the salary was paid outside the run.

![Step 2 review item for a new joiner showing the available actions](./images/payroll-step2-new-joiner.png)

### Process the exit and FNF

**Navigation:** Employee Exit/FNF wizard ▸ Payroll Run ▸ Step 2

1. Archive the employee through the **Exit/FNF** wizard in HR.
2. Confirm the **Date of Exit** and that the FNF settlement is created or updated.
3. Confirm the contract end date is set to the Date of Exit.
4. Open the FNF settlement from the **Step 2** review item.
5. Complete the settlement components, such as leave encashment, recoveries, gratuity and manual additions or deductions.
6. Finalize and approve the FNF settlement.
7. Mark **Approve for Payroll** in the Step 2 review item.

![Step 2 review item for an employee exit showing the FNF settlement](./images/payroll-step2-fnf.png)

**Result:** the FNF settlement is finalized and approved for payroll processing.

:::warning[Key review item]
The source manual defines the FNF settlement as a key review item in the employee exit month.
:::

### FNF settlement components

| Component        | Definition                                          | Example                          |
| ---------------- | --------------------------------------------------- | -------------------------------- |
| Leave Encashment | Payment for unused earned or privilege leave        | 30 days × ₹500/day = ₹15,000     |
| Recovery Amount  | Recovery of advance, assets or notice pay shortfall | Notice pay recovery: ₹10,000     |
| Manual Addition  | Approved payable amount                             | Settlement bonus: ₹5,000         |
| Manual Deduction | Approved deduction                                  | Equipment recovery: ₹2,000       |
| Gratuity         | Payable if eligible based on service                | Calculated as per company policy |

:::info[FNF formula from the source manual]
Final FNF Payable = Salary up to Exit Date + FNF Net Effect − Statutory Deductions.
:::

## Review Step 5 — Payments, holds and adjustments

:::info[New in Odoo 19]
The source manual states that Step 5 replaces the previously separate _Reimbursements & Loans_ and _Salary Holds & Arrears_ reviews. Both are handled together as **Payments, Holds & Adjustments Review**.
:::

![Step 5 review board showing the status tiles for the step](./images/payroll-step5-tiles.png)

**Navigation:** Payroll Run ▸ Step 5 (Payments, Holds & Adjustments Review)

| Tile           | Shows                                               |
| -------------- | --------------------------------------------------- |
| Step 5 Status  | Overall status of the step                          |
| Pending Items  | Items awaiting decision                             |
| Reviewed Items | Items already actioned                              |
| Blocking Items | Items that must be resolved before run verification |

### Screen areas

- **Payments Review** — reimbursements, deductions, expenses and loans, with an **Open Payments** button.
- **Holds & Arrears** — processing holds, payout holds and arrear releases, with an **Open Holds** button.

When nothing is blocking finalization, a confirmation banner indicates that no blocking payment, hold or adjustment review items remain.

![Step 5 payments review screen with the open payments and holds areas](./images/payroll-step5-screen.png)

### Review columns

| Column          | Description                                                   |
| --------------- | ------------------------------------------------------------- |
| Severity        | Priority flag for the item, e.g. Critical                     |
| Employee        | Employee the item belongs to                                  |
| Contract        | Contract date/reference                                       |
| Issue           | Loan/advance installment, reimbursement, deduction or expense |
| Display Subtype | Further classification such as Loan/advance                   |
| System Amount   | Amount calculated by system                                   |
| Decision        | Include in Payroll, Defer or Reject, plus approval state      |
| Status          | Current review status                                         |
| Comment         | Optional review note                                          |

![Step 5 review columns listing the payment and adjustment items](./images/payroll-step5-columns.png)

### Include loan installments in payroll

**Navigation:** Step 5 ▸ Payments Review

1. Open **Payments**.
2. Locate the employee loan/advance installment row.
3. Review **System Amount** against the loan schedule.
4. Click **Include in Payroll** to deduct the installment in the current run.
5. Click **Defer** when the installment should move to a later run.
6. Click **Reject** only when the installment should not be processed, and document the reason in **Comment**.
7. Confirm **Status** is _Approved_ and **Decision** reflects _Include in Payroll_ before moving on.

![Loan installment decision showing Include in Payroll, Defer and Reject](./images/payroll-step5-loan-decision.png)

**Result:** the loan installment is correctly included, deferred or rejected, and the decision is recorded.

:::warning[Deferred installments carry forward]
A loan installment that is not marked **Include in Payroll** is not deducted in the current payslip. The source manual warns that an unintentionally deferred installment carries the balance forward.
:::

## Salary components and structure

Understanding the salary bifurcation is essential for validating payslip correctness and communicating compensation to employees.

| Component             | Type               | Description                    | Calculation basis                                      |
| --------------------- | ------------------ | ------------------------------ | ------------------------------------------------------ |
| Basic Salary          | Gross/Fixed        | Core monthly salary            | Fixed from package or formula                          |
| HRA                   | Gross              | Housing/Rent component         | % of Basic, e.g. 40%                                   |
| DA                    | Gross              | Inflation adjustment allowance | Fixed amount or % increase                             |
| Special Allowance     | Gross              | Role-specific allowance        | Fixed amount                                           |
| PF                    | Deduction          | Retirement saving contribution | % of Basic; source example 12% employee + 12% employer |
| ESI                   | Deduction          | Social security contribution   | % of Gross if salary < ₹21,000 in source example       |
| Professional Tax (PT) | Deduction          | State tax on income            | Fixed per state/income range                           |
| TDS                   | Deduction          | Income tax withholding         | Taxable income per IT slab                             |
| Gratuity Contribution | Employer liability | Long-term retirement benefit   | Amount/% as per company policy                         |

### CTC calculation

:::info[CTC formula]
Cost to Company (CTC) = Sum of all earning components + Employer contributions.
:::

Source example for a ₹50,000 Monthly Package: Basic ₹20,000 + HRA ₹8,000 + DA ₹10,000 + Special Allowance ₹12,000 = ₹50,000 monthly = ₹6,00,000 annual CTC.

The source manual states that the system maintains consistency among Annual Package, Monthly Package and CTC; changing one field automatically recalculates the others.

## Generate and compute payslips

After all six review steps are completed with the pending count at 0, payslips are generated and computed.

### Generate payslips

**Navigation:** Payroll Run

1. Confirm all six-step review items are resolved (pending = 0).
2. Click **Generate Payslips**.
3. Monitor the generation status and the resulting payslip count.

![Generate payslips action on the payroll run](./images/payroll-generate-payslips.png)

**Result:** payslip records are created for each eligible employee.

:::info[Generation only creates the containers]
Generating payslips creates the calculation containers; it does not yet calculate salary figures.
:::

### Compute payslips

**Navigation:** Payroll Run ▸ Compute Payslips

1. After generation is complete, click **Compute Payslips**.
2. Allow the Formula Set rules to calculate earnings, deductions and taxes.
3. Review the computation lines and final totals.

![Computed payslips showing the calculation lines and totals](./images/payroll-compute-payslips.png)

**Result:** payslip computation lines and final totals are populated.

### Payslip computation lines

- **Earnings** — Basic, HRA, DA, Allowances, Bonus, Reimbursements, Arrears.
- **Employer contributions** — PF Employer, ESI Employer, Gratuity Contribution.
- **Deductions** — PF Employee, ESI Employee, PT, TDS, Advance, Loans.
- **Final totals** — Gross Earnings, Total Deductions, Net Payable, To Bank Amount.

## Review, verify and finalize payroll

Comprehensive review is required before finalizing payroll. The source manual emphasizes sample payslips, payroll run totals, bank payout, TDS, statutory deductions and special cases.

### Pre-verification checks

- **Sample payslips** — open 2–3 payslips from different salary bands and verify that the calculations are reasonable.
- **Payroll run report** — download and review Total Gross, Total Deductions, Total Net Payable and Total To Bank.
- **Bank payout** — confirm **To Bank** matches the expected payout.
- **TDS** — verify TDS for high-salary employees.
- **Statutory deductions** — verify the PF and ESI amounts.
- **Special cases** — verify new joiners, exits, FNF, holds and arrears.

### Manager and finance approval

| Approver        | Responsibility                              |
| --------------- | ------------------------------------------- |
| Payroll Manager | Approves calculation correctness            |
| Finance Manager | Approves budget impact and cash requirement |
| HR Manager      | Confirms compliance with policies           |

:::info[Audit trail]
Record the approval in notes or comments so that the review decision is traceable.
:::

### Verify payroll (final step)

**Navigation:** Payroll Run

1. Confirm all pre-verification checks are complete.
2. Obtain and document the required manager approvals.
3. Click **Verify** on the payroll run.
4. Confirm the payroll moves to the **Verified** state.
5. Use the verified payroll to generate bank payout files.

![Verify action on the payroll run](./images/payroll-verify.png)

**Result:** payroll becomes **Verified**; the payslips and the run become locked and read-only, and bank payout files can be generated.

:::danger[Payroll cannot be edited after verification]
Once verified, payroll cannot be edited. To make corrections, create a new payroll run. Do not verify until all calculations are confirmed.
:::

## Payroll report export configuration

:::info[New capability]
The source manual states that exported payroll reports can be controlled using a dedicated report export template so that only the required columns are included.
:::

### Configure the report export template

**Navigation:** Payroll ▸ Configuration ▸ Report Export Template

1. Select an existing report export template or create a new one.
2. Tick the checkbox for each field or column required in the export, such as Employee Number, Basic, HRA, PF, ESI, TDS, Net Payable or Bank Account.
3. Leave unnecessary fields unticked.
4. Save the template.
5. When exporting the payroll report, select the appropriate template.

![Report export template with the available columns selected](./images/payroll-report-export-template.png)

**Result:** the exported payroll report contains only the selected columns.

:::warning[Limit the exported fields]
Keep export templates limited to the fields required by the intended audience. The source manual recommends excluding PAN, UAN or bank account numbers from broadly shared reports.
:::

### Export the payroll report

**Navigation:** Payroll ▸ Payroll Run ▸ More ▸ Get Report

1. Open the **Payroll Run**.
2. Click the **More** button.
3. Click **Get Report**.

![Get Report action on the payroll run](./images/payroll-get-report.png)

**Result:** the payroll report is downloaded to the system.

### Initiate the bank transaction report

**Navigation:** Payroll ▸ Payroll Run ▸ Initiate Bank Transaction

1. Open the **Payroll Run**.
2. Click the **Initiate Bank Transaction** button.
3. Go to the **Bank Transaction** box shown above.
4. Download the transaction report.

![Initiate Bank Transaction action and the resulting bank report](./images/payroll-bank-transaction.png)

**Result:** the bank transaction is initiated and the bank-compliant report can be generated.

## Best practices and monthly checklist

### Monthly processing sequence

1. Verify all active employees have **Payroll Active** = Enabled.
2. Confirm employees have current Formula Mode contracts with **Payroll Readiness State** = Ready.
3. Approve attendance and leave records for the payroll period.
4. Create the monthly payroll run.
5. Run payroll checks and correct errors.
6. Load eligible contracts and refresh the review board.
7. Complete all six-step reviews and resolve all pending items, including Step 5 Payments, Holds & Adjustments.
8. Generate payslips.
9. Compute payslips.
10. Review sample payslips and the payroll report.
11. Perform bank validation checks.
12. Obtain manager approvals.
13. Verify payroll.
14. Generate bank transaction files.
15. Disburse salary and close the month.

### Key principles

| Principle            | Meaning                                                          |
| -------------------- | ---------------------------------------------------------------- |
| Data quality first   | Correct master data prevents cascading payroll problems.         |
| Review before verify | The six-step review process is essential error prevention.       |
| Document decisions   | Comments and notes create an audit trail.                        |
| Test before full run | Test new rules and components with a small group first.          |
| Version control      | Keep prior-month payroll data for comparison and audit purposes. |

## Related pages

- [Attendance Overview](../attendance/overview.md)
- [Attendance Regularization — User Manual](../attendance/Attendance_Regularization.md)
- [Employee Records](../employee/employee-records.md)
- [Time Off Management — Administrator Guide](../employee/Time_Off_Manual-Administrator.md)
- [Expense Management — Admin and User Guide](../expenses/Expense_User_Manual-Admin_and_User.md)
