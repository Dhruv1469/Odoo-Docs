---
title: Expense Management — Admin and User Guide
sidebar_label: Expense Management
sidebar_position: 2
description: Configure, create, submit, approve and process expenses in Odoo, including the custom approval limits and pre-approved budgets.
---

import TOCInline from '@theme/TOCInline';

# Expense Management — Admin and User Guide

This guide explains how to configure, create, submit, approve and process expenses in the **Odoo Expense module**.

It also covers the organisation's custom expense controls:

- **Approval Limits**
- **Pre-Approved Expense Budgets**
- **Spending Limits** for employee budget visibility
- Additional expense fields such as **Visit Date**, **Customer Details**, **Mode of Transport** and **Payment Method**

## At a glance

| Item           | Value                                  |
| -------------- | -------------------------------------- |
| Audience       | Expense admins, managers and employees |
| Classification | Internal use only                      |
| Module         | Expenses                               |

:::info[Custom features]
Approval Limits and Pre-Approved Expense Budgets described in this guide are custom features of this implementation and are managed through the **My Budget** / **Configuration** areas. They are not part of standard Odoo.
:::

## On this page

<TOCInline toc={toc} minHeadingLevel={2} maxHeadingLevel={2} />

## Roles and responsibilities

The Expense module is used by three primary roles:

| Role         | Main responsibility                                                                                                                            |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Admin**    | Configures expense categories, user access, approval limits and pre-approved budgets; performs final approval, posting and payment processing. |
| **Employee** | Creates and submits expenses against the available budget and provides supporting receipts.                                                    |
| **Manager**  | Reviews and approves submitted expense reports within the configured approval limit.                                                           |

## Expense process at a glance

The overall process follows this sequence:

```mermaid
flowchart LR
    A[Admin Configuration] --> B[Employee Creates Expense]
    B --> C[Attach Receipt]
    C --> D[Submit Expense]
    D --> E[Manager Review]
    E -->|Approved| F[Admin Final Review]
    E -->|Refused| G[Returned to Employee]
    F --> H[Post Journal Entry]
    H --> I[Payment / Reimbursement]
```

### End-to-end flow

1. Admin configures **Expense Categories** and **user access rights**.
2. Admin or an authorised manager configures **Approval Limits** and **Pre-Approved Expense Budgets** according to policy.
3. Employee creates and submits an expense against the available budget.
4. Manager reviews and approves the report within the configured approval limit.
5. Admin performs the final review and posts the expense to the accounting journal.
6. The expense moves to **payment / reimbursement**.

:::tip[Before employees start]
Complete the configuration sections in this guide before employees begin submitting expenses.
:::

## Admin configuration

### Configure expense categories

**Navigation:** Expenses ▸ Configuration ▸ Expense Categories ▸ New

![Expense categories configuration in the Expenses module](./images/Expense-Navigation.png)

![Creating a new expense category](./images/new-expense-categ-create.png)

Create the expense category and complete the relevant fields.

| Field                   | Purpose / Example                                     |
| ----------------------- | ----------------------------------------------------- |
| **Product Name**        | Expense category name, such as Travel, Food or Hotel. |
| **Cost**                | Optional default cost; can remain `0.00`.             |
| **Unit of Measure**     | Defaults to **Units**.                                |
| **Expense Account**     | Accounting account used to post the expense.          |
| **Re-Invoice Expenses** | Choose **At Cost**.                                   |

![Completed expense category form](./images/expense-new-categ.png)

Click **Save** after completing the category.

:::warning[Configuration control]
The selected expense account, taxes and re-invoicing behaviour affect downstream accounting and customer billing. Configure them according to your company policy.
:::

### Configure user access rights

**Navigation:** Settings ▸ Users & Companies ▸ Users

Open the relevant user and configure the **Expenses** access level.

![Users list used to configure expense access](./images/user-navigation.png)

| Access level                | Capability                                           |
| --------------------------- | ---------------------------------------------------- |
| **No**                      | Can create and submit their own expenses.            |
| **Manager / Team Approver** | Can review and approve submitted expense reports.    |
| **Administrator**           | Has final control and can post and process expenses. |

![Expenses access level on the user record](./images/expense-user-ringt.png)

:::info[Access principle]
Assign the lowest access level that is appropriate for the user's responsibility.
:::

### Configure approval limits (custom)

Approval Limits control how much a manager can approve on an expense report. They can operate as:

- **One Time** — a single fixed approval ceiling.
- **Subsequent** — a running limit that renews or accumulates usage across cycles.

**Navigation:** Expenses ▸ My Budget ▸ Approval Limits

![Approval Limits entry in the My Budget menu](./images/Manager-approval-limit.png)

To create a new limit, go to **Configuration ▸ Approval Limits ▸ New**.

![Creating a new approval limit](./images/set-new-approval-limit.png)

| Field                        | Description                                          |
| ---------------------------- | ---------------------------------------------------- |
| **Manager**                  | Manager to whom the limit applies.                   |
| **Approval Limit**           | Maximum amount the manager may approve.              |
| **Currency**                 | Defaults to the company currency, such as INR.       |
| **Limit Type**               | **One Time** or **Subsequent**.                      |
| **Valid From / Valid Until** | Period during which the limit is active.             |
| **Active**                   | Uncheck to deactivate the limit without deleting it. |

#### Usage and approval history

The following information is updated automatically as expenses are approved against the limit:

- Used Amount
- Times Used
- Cycle Count
- Approval History

![Approval history for an approval limit](./images/exp-approval-history.png)

:::warning[Approval escalation]
When an expense exceeds the manager's configured Approval Limit, the amount is tracked against the post-limit usage and history, and the expense should be escalated to the Admin for high-value approval.
:::

### Configure pre-approved expense budgets (custom)

Pre-Approved Expense Budgets allocate a spending ceiling to an employee by expense category for a defined validity period.

**Navigation:** Expenses ▸ Configuration ▸ Pre-Approved Expenses

![Pre-Approved Expenses configuration](./images/pre-approved-expense-navigation.png)

Click **New** and configure:

| Field                        | Description                             |
| ---------------------------- | --------------------------------------- |
| **Employee**                 | Employee to whom the budget applies.    |
| **Valid From / Valid Until** | Budget validity period.                 |
| **Active**                   | Uncheck to deactivate without deleting. |

#### Add category budgets

Under **Category Budgets**:

1. Click **Add a line**.
2. Select the **Expense Category**.
3. Enter the **Allocated Budget** for that category.

![Budget category lines on the pre-approved expense form](./images/pre-approved-exp-form-fill.png)

The system updates the following automatically as expenses are submitted:

- **Used Amount**
- **Remaining**
- **Total Budget**
- **Total Used**

![Completed expense budget showing the remaining amount](./images/pre-appr-rem-amount.png)

#### Example allocation

A budget can be split across categories such as:

| Category               | Example allocation |
| ---------------------- | -----------------: |
| Meals                  |              ₹1500 |
| Travel & Accommodation |             ₹1,000 |
| Mileage                |             ₹1,000 |
| **Total**              |         **₹3,200** |

:::tip[Budget monitoring]
Use the category-level allocations to make employee spending easier to monitor and control.
:::

## Employee expense submission

After the admin configuration is complete, employees can create expenses from **Expenses ▸ My Expenses ▸ New**.

### Create a new expense

**Navigation:** Expenses ▸ My Expenses ▸ New

Complete the expense form carefully.

![New expense button on the My Expenses view](./images/new-exp-button.png)

| Field                      | What to enter                                                      |
| -------------------------- | ------------------------------------------------------------------ |
| **Description**            | Purpose of the expense, e.g. `Visit to Client site at Delhi`.      |
| **Category**               | Appropriate expense type, e.g. Travel & Accommodation.             |
| **Total / Included Taxes** | Amount spent and applicable included taxes.                        |
| **Employee**               | Defaults to the logged-in employee.                                |
| **Paid By**                | **Employee (to reimburse)** or **Company**.                        |
| **Expense Date**           | Date the expense was booked or created.                            |
| **Visit Date**             | Actual date of the site or client visit.                           |
| **Manager**                | Approver responsible for the expense.                              |
| **Customer to Reinvoice**  | Customer to whom the expense should be re-billed, when applicable. |
| **Customers**              | Client or customer related to the visit.                           |
| **Mode of Transport**      | Example: Bus, Flight, Own Vehicle.                                 |
| **Payment Method**         | Example: Online, Cash.                                             |
| **Notes**                  | Additional details or remarks.                                     |

![Expense form with the customer and additional details](./images/expense-form-fill.png)

:::info[Visit date vs expense date]
**Visit Date** records the actual client or site visit separately from **Expense Date**, which records when the expense was booked or created.
:::

### Attach the receipt or bill

Supporting proof of payment should be attached before the expense is submitted for approval.

1. Click **Attach Receipt** at the top-left of the expense form.
2. Select the bill, invoice or receipt from your computer.
3. Alternatively, drag and drop the file directly onto the form.
4. Multiple supporting files can be attached when needed.
5. Review the thumbnails to confirm that the files are attached correctly.

:::warning[Receipt required]
A receipt or bill is mandatory in practice for approval. Missing supporting documents can cause the report to be refused or delay the posting process.
:::

### Submit or split the expense

Once the description, category, amount and receipt are complete:

- Click **Submit** to send the expense for approval.
- Click **Split Expense** when one bill must be divided across multiple categories or cost centres.

![Submit action on the expense form](./images/expense-submit.png)

### Review the My Expenses dashboard

The **My Expenses** dashboard provides a running view of expenses and their current stage.

![My Expenses dashboard with the expense status list](./images/Expense-submit-data.png)

The dashboard provides visibility into:

- **To Submit**
- **Waiting Approval**
- **Waiting Reimbursement**
- Individual expense status

Use this view to identify expenses that still require action.

### Check your spending limit (custom)

Employees can review their own allocated budget from **Expenses ▸ My Budget ▸ Spending Limits**.

![Employee spending limits view](./images/spending-limit.png)

This view shows:

- Valid From / Valid Until
- Total Budget
- Total Used

:::tip[Before submitting]
Check your available spending limit before creating a high-value expense, especially for category-controlled budgets.
:::

## Manager approval

After an employee submits an expense report, the manager reviews it.

### Manager review checklist

Before approving, verify:

- The expense is **business-related**.
- The amount is correct.
- The amount is within the applicable **Approval Limit**.
- A valid **receipt or bill** is attached.
- The description is clear and understandable.

### Available actions

- **Approve** the report when everything is correct.
- **Refuse** the report and add a comment when correction is required.

:::warning[Approval limit escalation]
If the report exceeds the manager's configured Approval Limit, escalate it to the **Admin** instead of approving it directly.
:::

## Admin final approval and processing

After manager approval, the Admin performs the final processing step.

1. Review the approved expense report.
2. Confirm that the required supporting information is present.
3. Click **Post Journal Entries**.
4. The expense is recorded in the accounting journal.
5. The expense then proceeds to **payment / reimbursement**.

```mermaid
flowchart LR
    A[Manager Approved] --> B[Admin Final Review]
    B --> C[Post Journal Entries]
    C --> D[Payment / Reimbursement]
```

## Expense status guide

The status bar on the expense or report reflects the current stage.

| Status       | Meaning                                                           |
| ------------ | ----------------------------------------------------------------- |
| **Draft**    | Expense created but not yet submitted.                            |
| **Approved** | Manager has approved the report.                                  |
| **Posted**   | Admin or Accounts has posted the entry to the accounting journal. |
| **Paid**     | Reimbursement or payment has been processed.                      |
| **Refused**  | Report was rejected and sent back to the employee.                |

### Typical status flow

```mermaid
flowchart LR
    A[Draft] --> B[Approved]
    B --> C[Posted]
    C --> D[Paid]
    B -->|Refused| E[Employee Correction]
    E --> A
```

## Custom features reference

The following additions are specific to this implementation.

| Feature                          | Location                                         | Purpose                                                                       |
| -------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| **Approval Limits**              | Expenses ▸ My Budget ▸ Approval Limits           | Controls how much a manager can approve per expense report.                   |
| **Pre-Approved Expense Budgets** | Expenses ▸ Configuration ▸ Pre-Approved Expenses | Allocates a spending ceiling per employee and category for a validity period. |
| **Spending Limits**              | Expenses ▸ My Budget ▸ Spending Limits           | Lets an employee view their own budget and usage.                             |
| **Visit Date**                   | Expense form                                     | Tracks the actual site or client visit date separately from the expense date. |
| **Customer Details**             | Expense form                                     | Links the expense to the customer or client visited.                          |
| **Mode of Transport**            | Expense form ▸ Additional Details                | Records how the employee travelled.                                           |
| **Payment Method**               | Expense form ▸ Additional Details                | Records how the expense was paid.                                             |

## Quick reference

### Employee

| Task                     | Navigation                                 |
| ------------------------ | ------------------------------------------ |
| Create an expense        | **Expenses ▸ My Expenses ▸ New**           |
| Attach receipt           | **Expense Form ▸ Attach Receipt**          |
| Submit expense           | **Expense Form ▸ Submit**                  |
| Split one bill           | **Expense Form ▸ Split Expense**           |
| Check submitted expenses | **Expenses ▸ My Expenses**                 |
| Check personal budget    | **Expenses ▸ My Budget ▸ Spending Limits** |

### Manager

| Task                    | Action                                                   |
| ----------------------- | -------------------------------------------------------- |
| Review submitted report | Verify business purpose, amount, receipt and description |
| Approve                 | Click **Approve**                                        |
| Return for correction   | Click **Refuse** and provide a comment                   |
| High-value report       | Escalate when the configured Approval Limit is exceeded  |

### Admin

| Task                           | Navigation                                           |
| ------------------------------ | ---------------------------------------------------- |
| Configure categories           | **Expenses ▸ Configuration ▸ Expense Categories**    |
| Configure user access          | **Settings ▸ Users & Companies ▸ Users**             |
| Configure Approval Limits      | **Expenses ▸ My Budget ▸ Approval Limits**           |
| Configure Pre-Approved Budgets | **Expenses ▸ Configuration ▸ Pre-Approved Expenses** |
| Finalise approved reports      | **Post Journal Entries**                             |

## Best practices

### For employees

- Enter a clear and business-related **Description**.
- Select the correct **Expense Category**.
- Enter the correct **Expense Date** and **Visit Date** where applicable.
- Attach readable receipts before submitting.
- Check your **Spending Limits** before submitting significant expenses.
- Review the expense status regularly.

### For managers

- Verify every expense against the business purpose.
- Confirm that the receipt is attached and readable.
- Check the amount against the configured **Approval Limit**.
- Return unclear or incomplete expenses with a useful comment.
- Escalate expenses above the allowed limit.

### For admins

- Review the category accounting configuration carefully.
- Keep user access aligned with job responsibilities.
- Review approval limits periodically.
- Maintain accurate employee budget allocations.
- Post approved expenses only after the supporting information has been checked.

:::info[Final process check]
Before an expense reaches payment or reimbursement, confirm that the expense was created correctly, supporting proof was attached, the required approval was completed, and the journal entry was posted.
:::

## Related pages

- [Expenses Overview](./overview.md)
- [Employee Records](../employee/employee-records.md)
- [NeberoERP Attendance App — Android User Manual](../attendance/ERP_Attendance_App-Android_User_Manual.md)
