---
title: Time Off Management — Administrator Guide
sidebar_label: Administrator Guide
sidebar_position: 4
description: Administrator guide to Time Off types, approval methods, allocations, approvals, public holidays, mandatory days and reporting.
---

# Time Off Management — Administrator Guide

The **Time Off** module is used to manage employee leave, from the initial setup of leave types and balances through employee requests, approval and leave history. This page covers the administrator tasks.

## At a glance

| Item     | Value                                                                                                                                                          |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Audience | Managers / approvers and administrators                                                                                                                        |
| Purpose  | Configure Time Off types and approval methods, allocate leave balances, approve requests, maintain public holidays and mandatory days, and monitor the reports |
| Module   | Time Off                                                                                                                                                       |

:::info[How to use this guide]
This page covers the administrator tasks. The employee-facing steps are described in the [Employee Guide](./Time_Off_Manual-Employee.md).
:::

## Administrator responsibilities

Administrators are responsible for:

1. Defining leave types.
2. Setting approval workflows.
3. Allocating leave balances.
4. Managing leave approvals.
5. Maintaining public holidays.
6. Maintaining mandatory days.
7. Monitoring leave reports.

## Configure Time Off types

Time Off Types define the leave categories available to employees, such as **Casual Leave**, **Sick Leave** and **Paid Leave**.

**Navigation:** Time Off ▸ Configuration ▸ Time Off Types ▸ New

### Basic information

| Field                  | Purpose                    |
| ---------------------- | -------------------------- |
| **Time Off Type Name** | Name visible to employees. |
| **Leave Code**         | Internal reference code.   |

### Approval method

| Approval method                                 | Behaviour                                               |
| ----------------------------------------------- | ------------------------------------------------------- |
| **No Validation**                               | Leave is automatically approved.                        |
| **By Employee's Approver**                      | Reporting manager approves the request.                 |
| **By Time Off Officer**                         | Administrator approves the request.                     |
| **By Employee's Approver and Time Off Officer** | Two-level approval: manager, then final admin approval. |

### Allocation requirement

| Option                  | Behaviour                                            |
| ----------------------- | ---------------------------------------------------- |
| **Requires Allocation** | Employee must have an approved leave balance.        |
| **No Limit**            | Leave can be requested without a predefined balance. |

### Additional options

| Option                          | Purpose                                                          |
| ------------------------------- | ---------------------------------------------------------------- |
| **Employee Extra Days Request** | Allows or restricts leave requests beyond the available balance. |
| **Allow Supporting Documents**  | Enables document upload, such as a medical certificate.          |
| **Negative Cap**                | Allows the leave balance to go negative.                         |
| **Take Time Off In**            | Defines whether leave is recorded in days, half-days or hours.   |

Click **Save** after configuration.

:::warning[Configuration impact]
The Approval Method and Allocation Requirement control how employees can request leave and how the request is validated.
:::

## Manage leave allocations

When a Time Off Type requires allocation, the administrator must assign leave balances to employees.

**Navigation:** Time Off ▸ Management ▸ Allocations ▸ New

![My Allocations in the Time Off menu](./images/my-allocations.png)

### Allocation process

1. Select the **Employee**.
2. Select the **Time Off Type**.
3. Enter the **Number of Days**.
4. Click **Save**.
5. Click **Approve**.

![New allocation request for an employee](./images/new-allocation.png)

Once approved, the leave balance is credited to the employee.

![Allocation with the Approved status](./images/allocation-list.png)

:::tip[Allocation check]
Before approving, verify the employee, leave type, allocation amount and applicable validity period.
:::

## Leave approval management

Administrators may be responsible for final approval depending on the configured workflow.

**Navigation:** Time Off ▸ Management ▸ Time Off

![All Time Off filtered by Waiting For Me, with the Validate and Refuse actions](./images/management.png)

### Approval actions

- **Approve** — confirms the leave and deducts the balance when this is the required final approval.
- **Refuse** — rejects the leave request.

### Two-level approval

1. Manager provides the first approval.
2. Administrator provides the final validation.
3. Leave balance is deducted only after final approval.

## Configure public holidays

Public holidays are predefined non-working days.

**Navigation:** Time Off ▸ Configuration ▸ Public Holidays

![Public Holidays list for the selected period](./images/public-holiday.png)

Administrators can:

- Define the holiday name.
- Set the holiday date.

:::info[Maintenance]
Keep the public holiday calendar updated so leave planning reflects the defined non-working days.
:::

## Configure mandatory days

Mandatory Days restrict leave applications on specific dates.

**Navigation:** Time Off ▸ Configuration ▸ Mandatory Days

![Mandatory Days list showing a restricted date](./images/mandatory.png)

Administrators define the dates on which leave cannot be applied.

## Reporting and monitoring

Administrators can review leave data for oversight and compliance.

**Navigation:** Time Off ▸ Reporting

Available reports:

- **Leave by Employee**
- **Leave by Type**
- **Leave Balance Overview**
- **Pending Approval Summary**

:::tip[Monitoring]
Use the reporting views to review balances, monitor pending approvals and oversee leave data.
:::

## Role-based checklists

### Manager or approver — review checklist

- [ ] Review the employee's requested dates.
- [ ] Review leave type and duration.
- [ ] Approve or refuse according to policy.
- [ ] Complete first-level approval when two-level approval is configured.

### Administrator — control checklist

- [ ] Configure Time Off Types.
- [ ] Define approval methods.
- [ ] Allocate leave balances where required.
- [ ] Review final approvals.
- [ ] Maintain Public Holidays.
- [ ] Maintain Mandatory Days.
- [ ] Monitor Time Off reports.

## Quick reference

| Task                       | Navigation                                     |
| -------------------------- | ---------------------------------------------- |
| Configure Time Off Types   | **Time Off ▸ Configuration ▸ Time Off Types**  |
| Allocate leave             | **Time Off ▸ Management ▸ Allocations**        |
| Approve leave              | **Time Off ▸ Management ▸ Time Off**           |
| Configure holidays         | **Time Off ▸ Configuration ▸ Public Holidays** |
| Configure restricted dates | **Time Off ▸ Configuration ▸ Mandatory Days**  |
| Review reports             | **Time Off ▸ Reporting**                       |

## Complete leave workflow

```mermaid
flowchart LR
    A[Administrator: Configure Time Off Type] --> B[Set Approval Method]
    B --> C[Allocate Leave Balance when required]
    C --> D[Employee: Check Balance]
    D --> E[Create Leave Request]
    E --> F[Submit]
    F --> G[Manager / Administrator: Review and Approve]
    G --> H[Final Validation when required]
    H --> I[Leave Approved / Validated]
    I --> J[Balance Updated]
```

## Best practices

### Managers

- Review requests promptly.
- Verify dates, duration and leave type.
- Follow the configured approval structure.
- Provide appropriate feedback when refusing a request.

### Administrators

- Configure leave types carefully.
- Keep leave allocations accurate.
- Maintain public holidays and mandatory days.
- Monitor pending approvals.
- Review leave reports regularly.
- Ensure the approval structure matches organisational policy.

## Related pages

- [Time Off Management — Employee Guide](./Time_Off_Manual-Employee.md)
- [Employee Records](./employee-records.md)
- [Payroll India — User Manual](../payroll/running-a-payroll.md)
- [Attendance Regularization — User Manual](../attendance/Attendance_Regularization.md)
