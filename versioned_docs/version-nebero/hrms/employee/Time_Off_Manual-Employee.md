---
title: Time Off Management — Employee Guide
sidebar_label: Employee Guide
sidebar_position: 3
description: Employee guide to leave balances, leave requests, approval status, notifications and leave history in the Odoo Time Off module.
---

# Time Off Management — Employee Guide

The **Time Off** module is used to manage employee leave, from the initial setup of leave types and balances through employee requests, approval and leave history. This page covers the employee steps.

## At a glance

| Item     | Value                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------ |
| Audience | Employees                                                                                        |
| Purpose  | Check the leave balance, apply for leave, track the approval status and review the leave history |
| Module   | Time Off                                                                                         |

## Role overview

| Role                                 | Main responsibilities                                                                                          |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| **Employee**                         | Check the leave balance, apply for leave, track requests, view the approval status, notifications and history. |
| **Manager / Approver**               | Review and approve leave requests when the configured approval method requires manager approval.               |
| **Administrator / Time Off Officer** | Configure leave types, approval workflows, allocations, holidays, mandatory days, final approvals and reports. |

:::info[How to use this guide]
This page covers the employee steps: checking the leave balance, applying for leave, tracking the approval status and reviewing the leave history. The configuration, allocation, approval, holiday and reporting tasks are described in the [Administrator Guide](./Time_Off_Manual-Administrator.md).
:::

## End-to-end Time Off process

```mermaid
flowchart LR
    A[Configure Time Off Types] --> B[Allocate Leave Balance]
    B --> C[Employee Checks Balance]
    C --> D[Employee Submits Request]
    D --> E{Approval Method}
    E -->|No Validation| F[Approved]
    E -->|Employee Approver| G[Manager Approval]
    E -->|Time Off Officer| H[Admin Approval]
    E -->|Approver + Officer| G
    G -->|Approved| H
    G -->|Refused| I[Refused]
    H -->|Approved| F
    H -->|Refused| I
    F --> J[Leave Validated]
    J --> K[Balance Updated]
```

**Configure ▸ Allocate ▸ Request ▸ Approve ▸ Validate ▸ Update balance**

:::warning[Important control]
Leave balance is deducted only after the required **final approval** is completed.
:::

## What employees can do

- View the available leave balance.
- Apply for leave.
- Track the status of leave requests.
- Understand the approval workflow.
- Review previous leave records.

## Access the Time Off module

**Navigation:** Main Menu ▸ Time Off

![Time Off in the Odoo main menu](./images/time-off.png)

The Time Off area provides visibility of your leave requests and balances. You may see:

- **My Time Off** — leave requests.
- **Calendar View** — leave shown on a calendar.
- **Overview** — team leave information where available.

![Time Off views: dashboard, My Time Off and My Allocations](./images/my-time-off.png)

## Check your leave balance

Before applying for leave, verify your available balance.

**Navigation:** Time Off ▸ My Allocations

![My Allocations selected in the Time Off menu](./images/allocations.png)

| Field                    | Meaning                                   |
| ------------------------ | ----------------------------------------- |
| **Leave Type**           | Type or category of leave.                |
| **Total Allocated Days** | Total leave allocated to you.             |
| **Remaining Balance**    | Leave days still available.               |
| **Validity Period**      | Allocation validity period, when defined. |

:::tip[Before applying]
Check your remaining balance before creating a leave request.
:::

## Apply for leave — form method

The form method is the standard way to create a leave request.

### Step 1 — Create the request

**Navigation:** Time Off ▸ My Time Off ▸ New

![My Time Off list with the New button](./images/new.png)

### Step 2 — Enter the required details

| Field                     | What to enter                                              |
| ------------------------- | ---------------------------------------------------------- |
| **Time Off Type**         | Select the appropriate leave type.                         |
| **Start Date & End Date** | Enter the leave period.                                    |
| **Half Day / Hours**      | Complete when applicable.                                  |
| **Description / Reason**  | Provide the reason for the leave.                          |
| **Supporting Document**   | Attach supporting documentation when required and allowed. |

![Leave request form with the Time Off Type list](./images/leave.png)

### Step 3 — Submit

Click **Save**.

![Save action on the Time Off request form](./images/calendar.png)

The leave request is then sent for approval according to the configured approval method.

:::tip[Final check]
Before saving, verify the leave type, dates, duration, reason and supporting document.
:::

## Apply for leave — calendar method

The calendar method provides a quicker way to create a leave request.

1. Go to **Time Off ▸ My Time Off**.
2. Click the desired date.
3. Select the **Leave Type**.
4. Enter the **Description**.
5. Attach supporting documents when applicable.
6. Save the request.

Your request is now sent for approval.

## Request status and notifications

### Approval workflow

The approval path depends on the **Approval Method** configured for the selected Time Off Type.

#### Single-level approval

```mermaid
flowchart LR
    A[Employee] --> B[Manager or Administrator]
    B --> C[Approved]
```

#### Two-level approval

```mermaid
flowchart LR
    A[Employee] --> B[Manager — first approval]
    B --> C[Administrator — final approval]
    C --> D[Approved]
```

:::info[Balance update]
In a two-level workflow, the leave balance is deducted only after final administrator approval.
:::

### Leave request status

| Status              | Meaning                                   |
| ------------------- | ----------------------------------------- |
| **Draft**           | Request created but not yet submitted.    |
| **To Approve**      | Waiting for manager approval.             |
| **Second Approval** | Waiting for final administrator approval. |
| **Approved**        | Leave has been approved.                  |
| **Refused**         | Leave request has been rejected.          |

### Notifications

Employees receive notifications when:

- A leave request is submitted successfully.
- A leave request is approved.
- A leave request is rejected.

Notifications may appear in the **system notification area** or by **email**.

## View leave history

**Navigation:** Time Off ▸ My Time Off ▸ List View

![My Time Off list view showing previous leave records](./images/list.png)

Employees can review:

- Leave Type
- Dates
- Duration
- Approval Status

## Role-based checklist

### Employee — daily checklist

- [ ] Check your leave balance.
- [ ] Select the correct Time Off Type.
- [ ] Enter correct dates and duration.
- [ ] Add a clear reason or description.
- [ ] Attach supporting documents when required.
- [ ] Save and submit the request.
- [ ] Monitor the approval status.

## Quick reference

| Task                   | Navigation                               |
| ---------------------- | ---------------------------------------- |
| Access Time Off        | **Main Menu ▸ Time Off**                 |
| Check employee balance | **Time Off ▸ My Allocations**            |
| Apply for leave        | **Time Off ▸ My Time Off ▸ New**         |
| Quick leave request    | **Time Off ▸ My Time Off ▸ Select Date** |
| View request status    | **Time Off ▸ My Time Off**               |
| View leave history     | **Time Off ▸ My Time Off ▸ List View**   |

## Troubleshooting

### Employee cannot apply for leave

Check:

1. Whether the Time Off Type requires allocation.
2. Whether the employee has an approved allocation.
3. Whether the selected date is restricted by Mandatory Days.
4. Whether the request is within the configured approval process.

### Leave balance has not changed

The source process specifies that the balance is deducted only after the required final approval. In a two-level workflow, this occurs after the administrator or final validation.

### Request is waiting for approval

- **To Approve** — waiting for manager approval.
- **Second Approval** — waiting for final administrator approval.

### Request was refused

The leave request was rejected. Review the request status and follow the organisation's process for submitting a new request where appropriate.

## Best practices

- Check your balance before requesting leave.
- Use the correct leave type.
- Enter accurate dates and duration.
- Provide a clear reason.
- Attach supporting documents where required.
- Track requests until the final status is reached.

:::tip[Process complete]
A leave request is fully completed when it has passed the required approval workflow, becomes **Approved / Validated**, and the employee's leave balance is updated.
:::

## Related pages

- [Time Off Management — Administrator Guide](./Time_Off_Manual-Administrator.md)
- [Employee Records](./employee-records.md)
- [Attendance Regularization — User Manual](../attendance/Attendance_Regularization.md)
- [NeberoERP Attendance App — Android User Manual](../attendance/ERP_Attendance_App-Android_User_Manual.md)
