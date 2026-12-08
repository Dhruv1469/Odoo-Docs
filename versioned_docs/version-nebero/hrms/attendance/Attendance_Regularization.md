---
title: Attendance Regularization — User Manual
sidebar_label: Attendance Regularization
sidebar_position: 2
description: Raise, track and approve attendance regularization requests from the Odoo web portal and the mobile Attendance app.
---

# Attendance Regularization — User Manual

The Attendance Regularization feature allows employees to raise correction requests when their check-in or check-out records are incorrect or missing. Requests can be raised from the Odoo web portal or from the mobile Attendance app, and managers or HR administrators review and approve them.

## At a glance

| Item         | Value                                       |
| ------------ | ------------------------------------------- |
| Module       | Attendances                                 |
| Channels     | Web portal (Odoo) and mobile Attendance app |
| Organization | NEBERO SYSTEMS PRIVATE LIMITED              |
| Audience     | HR department and employees                 |
| Version      | 2.0                                         |

## Overview of request types

Employees can raise a regularization request for the following situations:

| Request type                    | When to use it                                         |
| ------------------------------- | ------------------------------------------------------ |
| **Missing Check In**            | Check-in was not recorded.                             |
| **Missing Check Out**           | Check-out was not recorded.                            |
| **Wrong Check In**              | Recorded check-in time is incorrect.                   |
| **Wrong Check Out**             | Recorded check-out time is incorrect.                  |
| **Both Check In and Check Out** | Both check-in and check-out values require correction. |

:::note[Monthly request limit]
Employees have a monthly request limit. The available count is visible on the Attendances dashboard and on the Attendance screen in the mobile app.
:::

## Regularization request workflow

The same approval workflow applies whether the request is raised from the web portal or the mobile app.

```mermaid
flowchart LR
    A[Attendance Record Identified] --> B[Request Raised]
    B --> C[Submitted]
    C --> D{Manager / HR Decision}
    D -->|Approved| E[Regularized]
    D -->|Rejected| F[Rejected]
    D -->|Cancelled| G[Cancelled]
```

## Employee guide — web portal

### Step 1 — Identify the attendance record

**Navigation:** Main Menu ▸ Attendances ▸ Attendance List

1. Open the **Attendances** module.
2. Open the attendance list.
3. Review the check-in, check-out, work-hour and late-time information.
4. Identify the attendance record that requires correction.

![Attendance list in the Attendances module showing check-in and check-out values](./images/Attendance_Navigation.png)

**Result:** the required attendance record is identified and ready for regularization.

### Step 2 — Raise a regularization request

**Navigation:** Attendance List ▸ Raise Regularization

Click **Raise Regularization** next to the attendance record that needs correction.

![Raise Regularization action next to an attendance record](./images/Regularisation-navigation.png)

The dialog displays:

- Attendance details, including the current check-in and check-out.
- Employee name.
- **Request Type**.
- **Requested Values**, pre-filled from the original record.
- **Differences** for Check In and Check Out.
- **Reason** for the correction.

### Step 3 — Select the request type

**Navigation:** Raise Regularization Request ▸ Request Type

Select the option that best describes the attendance issue:

- **Missing Check In**
- **Missing Check Out**
- **Wrong Check In**
- **Wrong Check Out**
- **Both Check In and Check Out**

![Request Type options in the regularization request dialog](./images/Regularisation-dialogue-box.png)

:::note[Differences]
The **Differences** section automatically calculates the time difference between the current and requested values. Positive and negative differences are visually distinguished.
:::

### Step 4 — Submit the request

**Navigation:** Raise Regularization Request ▸ Reason ▸ Submit Request

1. Enter a clear reason for the correction.
2. Review the current and requested values.
3. Click **Submit Request**.

![Completed regularization request ready for submission](./images/Request-Submit.png)

**Result:** the system creates a regularization record and changes the request status to **Submitted**.

## Employee guide — mobile app

### Step 5 — Open the mobile attendance screen

1. Open the mobile Attendance app.
2. Review the current check-in status and recent attendance.
3. Tap the menu icon at the top-left.
4. Select **Attendance**.

![Mobile attendance navigation from the main menu](./images/mob-main-menu.jpeg)

![Attendance screen reached from the mobile menu](./images/mob-attendance-navigation.jpeg)

**Result:** the Attendance screen opens.

### Step 6 — Review the attendance dashboard

**Navigation:** Mobile app ▸ Attendance

Scroll through the Attendance screen to review:

- Monthly calendar.
- Monthly attendance statistics.
- Regularization Requests summary.
- **Available** requests.
- **Monthly Request Limit**.
- **Submitted** requests.
- **Approved** requests.
- **Regularize Within Days** limit.

![Mobile attendance dashboard showing the calendar and statistics](./images/mob-attendance-dashboard.jpeg)

![Regularization summary showing the available request count](./images/mob-regul-summary.jpeg)

Tap **View** next to **My Regularization Requests** to open the request list.

:::tip[Choose the correct mobile method]
Use **Method A** when a punch exists but the recorded time is wrong or incomplete. Use **Method B** when no punch was recorded at all for that day.
:::

| Scenario                                                 | Recommended method                                               |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| Recorded check-in/check-out time is wrong                | **Method A** — tap the calendar date, then Raise Regularization. |
| Check-in exists but check-out is missing (or vice versa) | **Method A** — tap the calendar date, then Raise Regularization. |
| No punch exists for the day                              | **Method B** — use the `+` button on My Regularization Requests. |

## Method A — Correct an existing check-in or check-out

Use Method A when a punch exists but the recorded time is wrong or incomplete.

### Step 7 — Open the punch history

**Navigation:** Attendance Calendar ▸ Select Date

1. Tap the date that needs correction.
2. Review the **Punch History** panel at the bottom of the screen.
3. Confirm the existing Check-In and Check-Out values.
4. Tap **Raise Regularization**.

![Attendance calendar with the Punch History panel open](./images/Mob-raise-regularisation.jpeg)

**Result:** the regularization form opens with the Request Type and current attendance values pre-filled.

### Step 8 — Enter the corrected values

**Navigation:** Punch History ▸ Raise Regularization

1. Review the pre-filled current values.
2. Enter the corrected **Requested Check-In** and/or **Requested Check-Out** date and time.
3. Enter a clear **Reason**.

![Regularization form with the requested check-in and check-out values](./images/mob-reg-fill.jpeg)

**Result:** the request contains the corrected attendance information and reason.

### Step 9 — Submit the Method A request

**Navigation:** Regularization Form ▸ Submit

Tap **Submit**.

![Regularization request submitted successfully](./images/mob-reg-submit.jpeg)

**Result:** a confirmation message — **Regularization request submitted successfully** — appears, and the Punch History shows the status as **Submitted**.

## Method B — Raise a new request

Use Method B when no check-in or check-out is recorded for the date, or when a fresh request needs to be created from the request list.

### Step 10 — Start a new request

**Navigation:** Attendance ▸ My Regularization Requests ▸ `+`

Tap the **+** button in the bottom-right corner.

![My Regularization Requests list with the add button](./images/mob-raise-new-regularisation-req.jpeg)

![Add button on the mobile regularization request list](./images/mob-add-nav.jpeg)

**Result:** a new regularization request form opens.

### Step 11 — Select the request type

**Navigation:** New Regularization Request ▸ Request Type

Select one of:

- **Missing Check In**
- **Missing Check Out**
- **Wrong Check In**
- **Wrong Check Out**
- **Both Check In and Check Out**

![Request Type options in the mobile regularization request](./images/Mob-reg-request-type.jpeg)

### Step 12 — Select the attendance date

**Navigation:** Regularization Request ▸ Attendance Date

Tap the **Attendance Date** field and select the date that needs correction.

![Attendance date selection in the mobile regularization request](./images/Mob-reg-req-date-select.jpeg)

**Result:** the selected attendance date is populated in the request.

### Step 13 — Set the exact time

**Navigation:** Regularization Request ▸ Current or Requested Check-In/Check-Out ▸ Clock Icon

1. Tap the clock icon on the relevant field.
2. Select the correct hour.
3. Select the correct minute.
4. Confirm the selected time.

![Time selection dialog for the requested check-in or check-out](./images/Mob-reg-req-time-select.jpeg)

**Result:** the requested attendance date and time are populated in the form.

### Step 14 — Review and submit the new request

**Navigation:** Regularization Request ▸ Review ▸ Submit

Review the following values:

- Attendance Date.
- Current Values.
- Requested Values.
- Reason.

Then tap **Submit**.

![Completed regularization request ready for submission](./images/mob-reg-submit.jpeg)

**Result:** the new request is submitted for approval.

## Track mobile regularization requests

### Step 15 — View the request status

**Navigation:** Attendance ▸ My Regularization Requests

![My Regularization Requests list showing references, request types and statuses](./images/Reg-req-overview.png)

Use the request list to track:

- Request reference number.
- Attendance date.
- Request type.
- Current status.

Possible statuses include **Submitted**, **Approved** and **Rejected**.

## After HR or manager approval

Once the request is approved, the corrected check-in and check-out values are automatically applied to the attendance record and the status changes to **Regularized**.

:::tip[After approval]
The correction is applied to the attendance record. The employee can verify that the corrected attendance has been reflected.
:::

:::warning[Rejected request]
Rejected requests show a **Rejected** status. The employee can review the rejection reason in the web chatter or on the mobile request card and may raise a new request if needed.
:::

## Approval process — Manager or HR administrator

The approval process is identical regardless of whether the request was raised from the web portal or the mobile app.

### Step 16 — Review the submitted request

**Navigation:** Attendances ▸ Regularization Requests

You can also open the request from the direct link in the email or system notification.

![Regularization Requests list in the Attendances module](./images/Admin-reg-req-navigation.png)

![Regularization request showing the approval details and applied values](./images/admin-req-overview.png)

The approver reviews:

- Employee and attendance record.
- Company.
- Request Type.
- Current attendance values.
- Requested attendance values.
- Check-In and Check-Out differences.
- Employee-provided reason.

### Step 17 — Approve the request

**Navigation:** Regularization Request ▸ Approve

1. Review all request details.
2. Confirm that the requested correction is appropriate.
3. Click **Approve**.

![Approve action on the regularization request](./images/admin-approve-req.png)

**Result:** the status changes from **Submitted** to **Approved**, and the system records the change in the chatter.

### Step 18 — Verify the result after approval

**Navigation:** Attendances ▸ Attendance List

![Attendance list showing the Regularized badge on the corrected record](./images/Regularised-req.png)

**Result:** the corrected check-in and check-out values are reflected in the attendance record, and the attendance list shows a **Regularized** badge next to the affected record.

:::info[Payroll control]
Managers should review requests promptly to avoid delays to downstream payroll processing.
:::

## Request status descriptions

| Status          | Description                                                                            |
| --------------- | -------------------------------------------------------------------------------------- |
| **Submitted**   | The employee has submitted the request and it is pending approval.                     |
| **Approved**    | The approver has reviewed and approved the request; attendance values will be updated. |
| **Rejected**    | The approver has rejected the request. Review the reason provided.                     |
| **Cancelled**   | The employee or administrator cancelled the request before approval.                   |
| **Regularized** | The approved correction has been applied to the attendance record.                     |

## Important notes and best practices

:::tip[Best practice]
Always provide a clear and accurate reason when raising a regularization request. Vague reasons may lead to rejection.
:::

- Raise regularization requests as soon as possible after noticing an attendance discrepancy.
- Track the monthly request limit from the Attendances dashboard (web) or the Attendance screen (mobile app).
- The **Regularize Within Days** field indicates the maximum number of days after the attendance date within which a request can be raised.
- Once a request is approved and regularized, the attendance record cannot be re-regularized for the same entry.
- On mobile, use the calendar date and **Raise Regularization** for existing punches; use `+` in **My Regularization Requests** when a punch is missing entirely.
- Employees can track submitted requests from the web Regularization Requests list or from mobile **My Regularization Requests**.
- Managers should review requests promptly to support timely payroll processing.

## End-to-end quick reference

```mermaid
flowchart LR
    A[Identify Attendance Issue] --> B{Web or Mobile?}
    B -->|Web Portal| C[Raise Regularization]
    B -->|Mobile| D{Existing Punch?}
    D -->|Yes| E[Tap Calendar Date then Raise Regularization]
    D -->|No| F[My Regularization Requests then +]
    C --> G[Select Request Type]
    E --> G
    F --> G
    G --> H[Enter Requested Values]
    H --> I[Enter Reason]
    I --> J[Submit]
    J --> K[Manager / HR Review]
    K --> L{Decision}
    L -->|Approve| M[Attendance Regularized]
    L -->|Reject| N[Review Reason or Raise New Request]
    L -->|Cancel| O[Request Cancelled]
```

## Validation checklist

### Employee — before submission

- [ ] Correct attendance record and date selected.
- [ ] Correct request type selected.
- [ ] Current values reviewed.
- [ ] Requested values are correct.
- [ ] Reason is clear and accurate.
- [ ] Request-limit availability checked.

### Manager or HR — before approval

- [ ] Employee and attendance record verified.
- [ ] Request type reviewed.
- [ ] Current and requested values compared.
- [ ] Differences reviewed.
- [ ] Reason reviewed.
- [ ] Approval decision recorded.

### After approval

- [ ] Attendance values updated.
- [ ] Regularized status or badge visible.
- [ ] Chatter history reflects the decision.
- [ ] Payroll-impacting correction completed in time.

## Related pages

- [Attendance Overview](./overview.md)
- [NeberoERP Attendance App — Android User Manual](./ERP_Attendance_App-Android_User_Manual.md)
- [Time Off Management — Employee Guide](../employee/Time_Off_Manual-Employee.md)
- [Payroll India — User Manual](../payroll/running-a-payroll.md)
