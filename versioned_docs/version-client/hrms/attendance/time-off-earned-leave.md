---
title: Time Off — Earned Leave Setup and Use
sidebar_label: Time Off — Earned Leave
sidebar_position: 5
description: How administrators create the Earned Leave type, set up a monthly accrual plan and allocate it to employees, and how employees apply for Earned Leave.
---

# Time Off — Earned Leave Setup and Use

Earned Leave is a leave type that employees build up over time. This page shows how an administrator creates the leave type, creates a monthly accrual plan, and allocates the leave to employees. It also shows how an employee applies for Earned Leave.

## At a glance

| Item         | Value                                                           |
| ------------ | --------------------------------------------------------------- |
| Module       | Time Off                                                        |
| Audience     | Administrators (setup) and employees (applying)                 |
| Example plan | 1.5 days every month, starting 1 January (13.5 days by October) |
| Covers       | Leave type, accrual plan, allocation, applying for leave        |

:::info[How it works]
The leave type defines the rules for Earned Leave. The accrual plan defines how many days employees earn and how often. The allocation connects the two and gives the leave to employees.
:::

## Part 1 — Create the Earned Leave type

**Navigation:** Time Off ▸ Configuration ▸ Time Off Types

### Step 1 — Start a new leave type

Open **Configuration ▸ Time Off Types** and click **New**.

### Step 2 — Enter the leave details

1. Enter the name **Earned Leave**.
2. Set **Duration Type** to **Day**.
3. Set **Count as** to **Worked Time**.
4. In **Notify HR**, select the person who should be notified, for example **Administrator**.
5. Under **Time Off Requests**, set **Approval** to **By Time Off Officer**.
6. Under **Allocation Requests**, tick **Requires allocation** and set **Approval** to **By Time Off Officer**.

![Earned Leave type form with duration, approval and allocation settings](./images/earned-leave-type-form.png)

### Step 3 — Set the configuration options

Scroll down to **Configuration** and tick:

- **Ignore Public Holidays**
- **Eligible for Accrual Rate**

![Configuration options with Ignore Public Holidays and Eligible for Accrual Rate ticked](./images/earned-leave-type-config.png)

### Step 4 — Save

Click the save icon (cloud) next to the record name.

**Result:** the **Earned Leave** type is created and appears in the list of Time Off Types.

## Part 2 — Create the accrual plan

An accrual plan decides how many days employees earn and how often.

**Navigation:** Time Off ▸ Configuration ▸ Accrual Plans

### Step 1 — Start a new plan

Open **Configuration ▸ Accrual Plans** and click **New**.

![Accrual Plans list before any plan is created](./images/earned-leave-accrual-plans.png)

### Step 2 — Enter the plan details

1. Enter the **Title**, for example **Earned Leave Monthly**.
2. Under **Configuration**, set **When the time is accrued** to **At the end of the accrual period**.
3. Set **It is based on worked time** to **No, always consider the entire accrual period (whole calendar days)**.

### Step 3 — Add a milestone

A milestone sets the amount and the frequency.

1. Click **Create a milestone**.
2. Set the accrual frequency to **1.5** day(s), **Monthly**, on day **1** of the month.
3. Leave **This milestone will be reached** as **At allocation creation**.
4. Click **Save**.

![New Milestone window with 1.5 days accrued monthly on the 1st](./images/earned-leave-milestone.png)

### Step 4 — Save the plan

Click the save icon to save the accrual plan.

**Result:** the plan lists the milestone as an accrual of 1.5 days every month on the 1st.

![Saved Earned Leave Monthly accrual plan with its milestone](./images/earned-leave-accrual-plan-saved.png)

## Part 3 — Allocate Earned Leave to employees

**Navigation:** Time Off ▸ Management ▸ Allocations

### Step 1 — Open a group allocation

Open **Management ▸ Allocations** and click **New Group Allocation**.

### Step 2 — Fill in the allocation

1. Set **Grant** to **By Company**. You can also grant by employee, department or employee tag.
2. Select the **Company**.
3. Set **Time Off Type** to **Earned Leave**.
4. Set **Allocation Type** to **Based on Accrual Plan**.
5. Select **Accrual Plan**: **Earned Leave Monthly**.
6. Set the **Start Date**, for example **Jan 1**.

![New Group Allocation form using the Earned Leave Monthly accrual plan](./images/earned-leave-group-allocation.png)

### Step 3 — Allocate

Click **Allocate Time Off**.

**Result:** an allocation is created for each employee in the selected group with the status **Approved**. In the example, each employee has **13.5 days** by October (1.5 days a month from January).

![Generated allocations for Earned Leave with the Approved status](./images/earned-leave-allocations-generated.png)

:::note
Employees earn more Earned Leave as each month passes, so the balance grows automatically on the 1st of every month.
:::

## Part 4 — Apply for Earned Leave (employees)

**Navigation:** Time Off ▸ Dashboard

### Step 1 — Check your balance

Open the **Time Off** dashboard. Your **Earned Leave** balance is shown at the top.

![Time Off dashboard showing the Earned Leave balance](./images/earned-leave-balance.png)

### Step 2 — Start a new request

Click **New**, or click a date on the calendar. In **Time Off Type**, select **Earned Leave**. The list shows how many days you have remaining.

![Time Off Type list showing Earned Leave with the remaining days](./images/earned-leave-type-select.png)

### Step 3 — Enter the dates and submit

1. Check the **Dates**.
2. Optionally add a description or attach a file.
3. Click **Submit Request**.

![Time Off Request form for Earned Leave with the dates entered](./images/earned-leave-request-form.png)

:::warning
You cannot apply for leave on a date in the past. Choose today or a later date.
:::

**Result:** the request is created with the status **To Approve** and shown on your calendar. Your manager or HR approves or refuses it.

![Earned Leave request shown on the calendar](./images/earned-leave-calendar-request.png)

For the approval steps and request statuses, see [Time Off — Apply for Leave](./time-off-apply-leave.md).

## Related pages

- [Time Off — Apply for Leave](./time-off-apply-leave.md)
- [Attendance Overview](./overview.md)
- [Time Off Management — Administrator Guide](../employee/Time_Off_Manual-Administrator.md)
