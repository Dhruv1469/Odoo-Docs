---
title: Time Off — Apply for Leave
sidebar_label: Time Off — Apply for Leave
sidebar_position: 4
description: How to apply for leave from the Odoo web portal and the mobile app, the available leave types, and how requests are approved.
---

# Time Off — Apply for Leave

This page explains how employees apply for leave and track their requests, from the Odoo web portal and from the mobile app. It also lists the leave types you can choose from and shows how managers approve requests.

## At a glance

| Item     | Value                                                       |
| -------- | ----------------------------------------------------------- |
| Module   | Time Off                                                    |
| Channels | Web portal (Odoo) and mobile app                            |
| Audience | Employees and managers                                      |
| Covers   | Leave types, applying for leave, request tracking, approval |

:::info[Before you start]
Leave must be approved by your manager or HR. Leave that is not approved may be treated as absence, so wait for the request to show as **Validated** before relying on it.
:::

## Leave types

When you create a request, choose the leave type that matches your situation. The following types are available:

- **Paid Time Off**
- **Sick Time Off**
- **Unpaid**
- **Compensatory Days**
- **Extra Time Off**
- **Extra Hours**
- **On Duty**
- **Earned Leave** — see [Time Off — Earned Leave](./time-off-earned-leave.md) for how it is set up and allocated.

:::note
**Extra Hours** and **On Duty** are requested for a number of hours on a given day, so you enter a start and end time. The other types are requested by date. Attaching a document to a request is optional.
:::

## Apply for leave on the web portal

**Navigation:** Main menu ▸ Time Off ▸ Dashboard

### Step 1 — Open the Time Off dashboard

Open the **Time Off** module. The dashboard shows a yearly calendar. Your requests appear on it with the legend **Validated**, **To Approve** and **Refused**.

![Time Off dashboard showing the yearly calendar and legend](./images/timeoff-web-dashboard.png)

### Step 2 — Start a new request

Click **New**, or click a date (or drag across several dates) on the calendar. The **Time Off Request** form opens.

![Time Off calendar with a new request created from a date](./images/timeoff-web-calendar-request.png)

### Step 3 — Select the leave type and dates

1. In **Time Off Type**, select the leave type, for example **Sick Time Off**. For leave types with a balance, such as Earned Leave, the list shows the days remaining.
2. Check the **Dates** and the number of days shown next to them.
3. Optionally add a description or click **Attach File** to add a supporting document.

![Time Off Request form with a full-day leave type selected](./images/timeoff-web-request-form.png)

### Step 4 — Enter the hours for hours-based types

When you select **Extra Hours** or **On Duty**, the form shows an **Hours** field. Enter the start and end time, and the total hours are calculated for you.

![Time Off Request form for On Duty with start and end hours](./images/timeoff-web-on-duty-hours.png)

Add a short description such as the reason for the request.

![Time Off Request form for On Duty with a description entered](./images/timeoff-web-on-duty-reason.png)

### Step 5 — Submit the request

Click **Submit Request**. You cannot apply for leave on a date in the past.

**Result:** the request is created with the status **To Approve** and is shown on your calendar. Your manager or HR is notified to review it.

## Apply for leave on the mobile app

**Navigation:** ☰ menu ▸ Time Off

### Step 1 — Open Time Off

Tap the **☰ menu** in the top-left corner and select **Time Off**.

![Mobile app main menu with Time Off selected](./images/timeoff-mobile-menu.jpg)

The Time Off screen shows your available balance, a monthly calendar and the requests for the current month.

![Mobile Time Off screen with balance, calendar and current month requests](./images/timeoff-mobile-calendar.jpg)

### Step 2 — Start a new request

Tap **+ New Request**. The **New Leave Request** form opens.

### Step 3 — Select the leave type

Tap the **Leave Type** field and choose from the list.

![Leave Type list on the New Leave Request form](./images/timeoff-mobile-type-list.jpg)

### Step 4 — Enter the dates and reason

1. Select the **Request Unit**. For **Extra Hours** and **On Duty** the unit is **Hours**.
2. Select the **Date**.
3. For an hours-based request, select the start and end time under **Hours**.
4. Enter a short **Reason**.

![New Leave Request form with On Duty, date, hours and reason filled in](./images/timeoff-mobile-request-form.jpg)

### Step 5 — Submit the request

Tap **Submit Request**. A **Success** message confirms that the request was submitted. Tap **OK** to return to the calendar.

![Success message after submitting a leave request on mobile](./images/timeoff-mobile-success.jpg)

**Result:** the request appears under **Current Month Requests** with the status **To Approve**.

## Track your requests

| Task                    | Navigation (web portal)             |
| ----------------------- | ----------------------------------- |
| See your leave requests | Time Off ▸ My Time ▸ My Time Off    |
| See your balance        | Time Off ▸ My Time ▸ My Allocations |

![My Time Off list showing leave type, dates, duration and status](./images/timeoff-web-my-time-off.png)

![My Allocations list showing the allocated days](./images/timeoff-web-my-allocations.png)

Each request has one of these statuses:

| Status         | Meaning                                        |
| -------------- | ---------------------------------------------- |
| **To Approve** | The request is waiting for your manager or HR. |
| **Validated**  | The request has been approved.                 |
| **Refused**    | The request has been rejected.                 |

## Approve or refuse a request (managers)

**Navigation:** Time Off ▸ Management ▸ Time Off

1. Open **Management ▸ Time Off**. The **Waiting For Me** filter shows the requests that need your decision.
2. Review the employee, leave type, date and duration.
3. Click **Validate** to approve the request, or **Refuse** to reject it.

![Manager approval screen with Validate and Refuse buttons](./images/timeoff-web-approval.png)

**Result:** the request status changes to **Validated** or **Refused** and the employee sees the update.

## Related pages

- [Attendance Overview](./overview.md)
- [Time Off — Earned Leave Setup and Use](./time-off-earned-leave.md)
- [NeberoERP Attendance App — Android User Manual](./ERP_Attendance_App-Android_User_Manual.md)
- [Time Off Management — Employee Guide](../employee/Time_Off_Manual-Employee.md)
- [Time Off Management — Administrator Guide](../employee/Time_Off_Manual-Administrator.md)
