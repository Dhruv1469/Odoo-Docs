---
title: NeberoERP Attendance App — Android User Manual
sidebar_label: Android App Manual
sidebar_position: 3
description: Employee guide for the NeberoERP mobile Attendance, Time Off, Expenses and Payslips features on Android.
---

import TOCInline from '@theme/TOCInline';

# NeberoERP Attendance App — Android User Manual

This guide walks you through the day-to-day HR tasks available in the NeberoERP mobile app on Android: attendance, check in and check out, time off, expenses and payslips.

## At a glance

| Item     | Value                                                  |
| -------- | ------------------------------------------------------ |
| Audience | Employees                                              |
| Platform | Android                                                |
| Version  | 1.2                                                    |
| Modules  | Attendance, Check In/Out, Time Off, Expenses, Payslips |

## What you can do

| Feature                  | Purpose                                                        |
| ------------------------ | -------------------------------------------------------------- |
| **Attendance**           | View monthly attendance, statistics and attendance status.     |
| **Check In / Check Out** | Record your daily attendance from your phone.                  |
| **Time Off**             | Check leave balances and submit leave requests.                |
| **Expenses**             | Create and track business expense claims.                      |
| **Payslips**             | View monthly payslips published by HR.                         |
| **Regularization**       | Request correction of missing or incorrect attendance punches. |

## On this page

<TOCInline toc={toc} minHeadingLevel={2} maxHeadingLevel={2} />

## Quick start

For your first use, complete the setup below. After that, your daily routine is usually **Check In ▸ Work ▸ Check Out**, with **Attendance** and **Time Off** used for review and requests.

1. Install **Nebero ERP**.
2. Choose your login method — QR Code or Manual Login.
3. Allow location access when prompted.
4. **Check In** at the start of your day.
5. **Check Out** at the end of your day.
6. Use **Attendance Regularization** when an attendance punch needs correction.

:::tip[Quick navigation]
Use the **☰ menu** in the top-left corner to move between Attendance, Time Off, Check In, Expenses, Payslips and Profile.
:::

## Introduction

The NeberoERP mobile app allows employees to manage their daily HR and attendance-related tasks directly from their smartphone. The app includes the following modules:

- **Attendance** — view your monthly attendance calendar and statistics.
- **Check In / Out** — mark your daily attendance using your mobile device.
- **Time Off** — view leave balances and submit leave requests.
- **Expenses** — submit and track business expense claims.
- **Payslips** — access your monthly salary slips.

### Daily employee flow

```mermaid
flowchart LR
    A[Open App] --> B[Check In]
    B --> C[Work During the Day]
    C --> D[Check Out]
    D --> E[Review Attendance]
    E --> F{Correction Needed?}
    F -->|No| G[Done]
    F -->|Yes| H[Raise Regularization]
    H --> I[Submit for Approval]
```

:::info[Attendance corrections need approval]
Attendance corrections follow an approval process before the approved values are applied to the attendance record.
:::

## Getting started — download and login setup

Before using the app, download it on your Android phone and connect it to your Odoo ERP account using a QR code or your username and password. Complete these steps once before first use.

### What you need

- An Android phone.
- An active internet connection.
- Your Odoo ERP login details, provided by HR.

### Step 1 — Download the app

1. Open the **Google Play Store** on your Android phone.
2. Search for **Nebero ERP**.
3. Tap **Install** to download and install the app, or **Open** if it is already installed.

![Nebero ERP app page in the Google Play Store](./images/Attendance-App-download.jpeg)

### Step 2 — Open your Odoo ERP profile

On a desktop browser:

1. Log in to your Odoo ERP account.
2. Click your profile icon in the top-right corner.
3. Select **My Preferences** from the dropdown.

![Profile menu with the My Preferences option](./images/preferences-navigation.png)

![My Preferences screen with the QR code used for mobile login](./images/preferences-nav-2.png)

### Step 3 — Choose your login method

After opening the Nebero ERP app, the sign-in screen provides two login options:

| Login option     | When to use                                        | What you need                                  |
| ---------------- | -------------------------------------------------- | ---------------------------------------------- |
| **QR Code**      | Recommended for quick first-time setup             | A QR code generated from your Odoo ERP profile |
| **Manual Login** | Use when you want to sign in with your credentials | Your Odoo ERP username and password            |

:::tip[Recommended]
Use **QR Code** when connecting the mobile app for the first time. Use **Manual Login** when you already have your Odoo ERP username and password and want to sign in directly.
:::

#### Option A — Log in with a QR code

1. On the login screen, select **QR Code**.
2. Tap **Scan QR Code**.
3. Point your phone camera at the QR code displayed on your Odoo ERP profile.
4. Once the QR code is recognized, the app connects to your Odoo ERP account and logs you in automatically.

![QR code login screen in the mobile app](./images/Login-via-QR-Code.jpeg)

#### Option B — Log in with a username and password

1. On the login screen, select **Manual Login**.
2. Enter your **Odoo ERP username**.
3. Enter your **Odoo ERP password**.
4. Tap **Sign In**.
5. After successful authentication, the app opens the **Home Dashboard**.

![Manual login screen with the username and password fields](./images/login-manual-user-pass.jpeg)

:::warning[Login credentials]
Use the same username and password that you use to sign in to your Odoo ERP account. Do not share your password with other users.
:::

### Step 4 — Check in for the first time

1. You land on the **Home Dashboard** after the app connects.
2. Allow location access when the app prompts you.
3. Tap **Check In** from the navigation menu to mark your first attendance.

![Check In button on the mobile dashboard](./images/Check-In-Button.jpeg)

![Confirmation that the check-in was recorded](./images/CheckIn-Sucess.jpeg)

**Result:** your mobile account setup is complete once the app connects successfully, opens the Home Dashboard, and you can access the attendance functions.

### Step 5 — Check out at the end of the day

1. Open the app and tap **Check Out**.
2. Ensure location access is enabled on your device.
3. Add any remarks if needed.
4. Tap **Checkout** to confirm.

![Check Out screen with the confirmation button](./images/Check-Out.jpeg)

## Home dashboard

The Home Dashboard is your starting point after login. It provides your current attendance status and a quick view of recent attendance activity.

### What you will see on the home screen

- **Your name and employee number** at the top.
- **Check In Status** — shows whether you are currently checked in or out.
- **Attendance card** — shows the total days present this month.
- **Recent Check Ins** — shows your latest attendance entries with date and time.

![Mobile home dashboard with the attendance status and recent check-ins](./images/App-Home-Page.jpeg)

## Main navigation menu

Tap the **menu icon (☰)** in the top-left corner to open the main navigation panel. All sections of the app are accessible from here.

![Menu icon in the top-left corner of the app](./images/Main-Menu-Icon.jpeg)

![Main navigation menu with all app sections](./images/Main-Menu-Options.jpeg)

| Menu item  | What it does                                           |
| ---------- | ------------------------------------------------------ |
| Home       | Returns to the main dashboard from anywhere in the app |
| Attendance | Shows your monthly attendance calendar and statistics  |
| Time Off   | View leave balance and submit leave requests           |
| Check In   | Mark your daily check-in or check-out                  |
| Expenses   | Submit and track business expense claims               |
| Payslips   | Access and download your monthly payslips              |
| About Us   | Company or application information                     |
| Profile    | View and manage your user profile                      |

## Check in and check out

Use this screen to mark your attendance for the day. It shows your current check-in time, check-out time, and a list of recent entries.

![Check In and Check Out screen with the location and punch button](./images/Check-In-Button.jpeg)

### How to check in or check out

1. Open the app and tap **Check In** from the main menu.
2. Your current location is shown at the top — make sure it is correct.
3. Tap the large circular button in the centre. It shows **Check In** or **Check Out** depending on your current status.
4. The screen updates to show your recorded time.
5. At the end of the day, repeat the same step to **Check Out**.

### Recent check ins

- The screen lists your latest attendance entries.
- Each entry shows the date, check-in time and check-out time, or **Pending** if you have not checked out yet.

:::warning[Attendance regularization]
If your check-in or check-out time was not recorded correctly, raise an **Attendance Regularization Request** from the Attendance module in the desktop system.
:::

## Attendance

The Attendance screen gives you a monthly calendar view of your attendance along with summary statistics.

Below the calendar you will see four summary cards, which show the total count for the selected month:

- **Present**
- **Partial Leave**
- **On Leave**
- **Absent**

![Mobile attendance dashboard with the monthly calendar and summary cards](./images/mob-attendance-dashboard.jpeg)

### Attendance calendar

Each date on the calendar is colour-coded to show your attendance status for that day.

| Colour | Status                                                            |
| ------ | ----------------------------------------------------------------- |
| Green  | Present — you checked in for the full day                         |
| Red    | Absent — no attendance recorded                                   |
| Orange | On Leave — approved leave for that day                            |
| Blue   | Partial Leave — you worked part of the day and took partial leave |

### Monthly statistics

- Use the **left and right arrows** at the top of the calendar to navigate between months.
- The summary cards display the attendance count for the selected month.

## Attendance regularization

If a punch is missing or incorrect, raise a regularization request from the app. Two methods are available:

- **Method A** — tap the calendar date and then **Raise Regularization** when a punch exists but the recorded time is wrong or incomplete.
- **Method B** — use `+` in **My Regularization Requests** when no punch was recorded for the day.

Requests can be raised from the mobile app or from the Odoo web portal, and follow the same approval process. See the [Attendance Regularization — User Manual](./Attendance_Regularization.md) for the full step-by-step procedure on both channels.

## Time off and leave management

The Time Off screen allows you to check your available leave balance, view the monthly leave calendar, and submit new leave requests. For the full list of leave types and the web steps, see [Time Off — Apply for Leave](./time-off-apply-leave.md).

![Pending leave data on the mobile Time Off screen](./images/Pending-Leave-data.jpeg)

![Monthly leave calendar in the mobile app](./images/Mob-Leave-Data.jpeg)

### Leave balance cards

- **Sick Time Off** — number of sick leave days remaining.
- **Casual Time Off** — number of annual or casual leave days remaining.
- **Earned Time Off** — number of earned leaves.

### Calendar status indicators

- **Validated** — leave that has been approved and confirmed.
- **To Approve** — leave submitted and waiting for manager approval.
- **Refused** — leave that was rejected.

### How to submit a new leave request

1. Tap the **+ New Request** button at the bottom right.
2. Select the **Leave Type**, for example Paid Time Off or Sick Leave.
3. Choose the **Start Date** and **End Date**.
4. Add a **Description or Reason** if required.
5. Tap **Submit**. The request appears in the calendar under **To Approve**.

![New leave request form in the mobile app](./images/Mob-new-time-off.jpeg)

![Leave request window with the leave type and dates](./images/mob-new-leave-window.jpeg)

:::info[Leave status]
Once your manager approves the request, the calendar entry changes from **To Approve** to **Validated**. If the request is refused, it shows as **Refused** and your leave balance is not deducted.
:::

## Expenses

The Expenses module allows you to submit business expense claims and track their approval status.

![New expense claim window in the mobile app](./images/new-expense-window.jpeg)

![Saved expense claim in the mobile app](./images/mob-expense-save.jpeg)

### How to create a new expense claim

1. Tap the **+ New Claim** button at the bottom right of the Expenses screen.
2. Select the **Expense Category** from the dropdown, for example Communication or Travel.
3. Enter a clear **Expense Description**, such as _Client Dinner at XYZ_.
4. Enter the **Total Amount** spent.
5. Add any **Internal Notes** or remarks if needed.
6. Tap the upload area to attach a photo of your receipt or bill.
7. Tap **Save to Drafts** to save, or submit as per your company process.

:::tip[Receipt quality]
Always upload a clear, readable image of your receipt. Blurry or incomplete receipts may cause delays in approval.
:::

## Payslips

The Payslips section gives you access to your monthly salary slips. Payslips are made available here once your HR team processes and publishes them.

![Payslip list in the mobile app](./images/payslip-view.jpeg)

### How to view your payslips

1. Tap **Payslips** from the main navigation menu.
2. Your payslips are listed once they are published by HR.
3. Use the **All** filter at the top right to filter by month or status.
4. Tap any payslip to open and view the full details.

:::info[No payslips available]
If the screen shows **No payslips available**, HR has not yet published your payslip for the current period. Contact your HR team if you believe this is an error.
:::

## Troubleshooting

### I cannot complete check in or check out

- Confirm that your phone has an active internet connection.
- Confirm that location services are enabled when the app requests location access.
- Verify that you are using the correct Nebero ERP account.

### My attendance time is incorrect or missing

Use **Attendance Regularization**. Choose **Method A** when an existing punch needs correction and **Method B** when no punch was recorded for the day.

### My leave request is not approved

A submitted leave request remains **To Approve** until the manager approves it. An approved request becomes **Validated**; a rejected request shows as **Refused**.

### My payslip is not visible

Payslips appear after HR processes and publishes them. If the current period is still unavailable, contact HR.

### Need HR or system support?

Contact your HR team or system administrator when information appears missing or incorrect.

## Tips and best practices

Follow these recommendations to maintain accurate records and get the most out of the NeberoERP mobile app.

- Always check in and check out every day to maintain an accurate attendance record.
- If you forget, raise a **Regularization Request** from the desktop system within the allowed time window, currently 2 days.
- Submit leave requests in advance wherever possible so your manager has time to approve them.
- Attach clear, complete receipts to all expense claims before submitting.
- Keep your login credentials private and do not share them with others.
- Check your attendance and leave balance regularly to avoid discrepancies.
- Contact your HR team or system administrator if any data appears missing or incorrect.
- Ensure your phone's location services and internet connection are active when checking in.

### One-minute reference

| Need to...                | Go to...                             |
| ------------------------- | ------------------------------------ |
| Mark attendance           | **☰ ▸ Check In**                    |
| Check today's status      | **Home Dashboard**                   |
| Review monthly attendance | **☰ ▸ Attendance**                  |
| Submit leave              | **☰ ▸ Time Off ▸ + New Request**    |
| Submit an expense         | **☰ ▸ Expenses ▸ + New Claim**      |
| View salary slip          | **☰ ▸ Payslips**                    |
| Correct attendance        | **☰ ▸ Attendance ▸ Regularization** |

## Related pages

- [Attendance Overview](./overview.md)
- [Attendance Regularization — User Manual](./Attendance_Regularization.md)
- [Time Off — Apply for Leave](./time-off-apply-leave.md)
- [Time Off Management — Employee Guide](../employee/Time_Off_Manual-Employee.md)
- [Expense Management — Admin and User Guide](../expenses/Expense_User_Manual-Admin_and_User.md)
- [Payroll India — User Manual](../payroll/running-a-payroll.md)
