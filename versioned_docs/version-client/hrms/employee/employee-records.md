---
title: Employee Records
sidebar_position: 1
description: Open an employee record, review the information it holds, and configure the HR settings behind it.
---

# Employee Records

An employee record stores the HR-related information of a person in the
company, such as the department, job position, manager, and contracts. A user
account, on the other hand, only controls access to Odoo.

This page covers how to open an employee record in the Employees application,
review the information it holds, and use the **Configuration** menu that manages
the HR settings behind the record.

## Employee record vs user account

| Record       | Purpose                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| **Employee** | Stores the person's HR information, such as department, job position, job title, manager, and contracts. |
| **User**     | Controls the sign-in credentials and the applications and records the person can access in Odoo.         |

Both records can be linked, so the employee signs in with the user account and
the HR information is kept on the employee record. See
[Employee Creation](../../administration/employee-creation.md) for the step that
creates the employee record from the user record.

## Step 1 — Open the Employees application

1. Click the applications menu in the top-left corner.
2. Select **Employees**.
3. Go to **Employees ▸ Employees**.

![Employees application showing employee cards](./images/open-employee.png)

Employees are displayed as cards in the kanban view. Each card shows the
employee name, the contact details, and the current attendance status.

| Element              | Purpose                                                               |
| -------------------- | --------------------------------------------------------------------- |
| **New**              | Creates an employee record directly from the Employees application.   |
| **DEPARTMENT** panel | Filters the list by department, or shows every employee with **All**. |
| Search bar           | Finds an employee by name or by contact details.                      |
| View switcher        | Changes between the kanban view and the list view.                    |

Open an employee card to display the employee record.

## Step 2 — Review the employee record

![Employee record](./images/employee-page.png)

The record header displays the employee name, the contact details, the current
attendance status, and the actions available on the record.

| Item              | Purpose                                                                |
| ----------------- | ---------------------------------------------------------------------- |
| Attendance status | Displays the current status of the employee, for example **Present**.  |
| **Launch Plan**   | Starts the onboarding or offboarding plan configured for the employee. |
| **Time Off**      | Opens the leave requests of the employee.                              |
| **Timesheets**    | Opens the timesheet entries recorded by the employee.                  |
| **Monthly Hours** | Displays the hours recorded for the current month.                     |
| **Contacts**      | Displays the contacts linked to the employee.                          |
| **History**       | Displays the historical information of the employee record.            |
| **Send message**  | Posts a message to the chatter of the record.                          |
| **Log note**      | Posts an internal note that is not sent to the employee.               |
| **Activity**      | Schedules an activity for the employee record.                         |

### Tabs

The record is organized into tabs.

| Tab          | Contents                                                                            |
| ------------ | ----------------------------------------------------------------------------------- |
| **Work**     | Department, job position, job title, manager, location, and the organization chart. |
| **Resume**   | Resume lines, skills, and the sections configured for the employee.                 |
| **Personal** | Personal and private contact details of the employee.                               |
| **Payroll**  | Salary and payroll information of the employee.                                     |
| **Settings** | Employee-specific settings, such as the related user and attendance options.        |

The **WORK** section holds the **Department**, **Job Position**, **Job Title**,
and **Manager** fields. The **ORGANIZATION CHART** shows the reporting structure
of the employee, and displays the message _Set a manager or reports to show in
org chart_ until a manager or direct reports are configured.

Every change made to the record is recorded in the chatter, for example the
creation of the employee record or an update to the time zone.

## Step 3 — Configure the HR settings

The **Configuration** menu of the Employees application groups the settings that
the employee records depend on.

![Employee Configuration menu](./images/configuration.png)

| Configuration item           | Purpose                                                                            |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| **Settings**                 | Opens the configuration settings of the Employees application.                     |
| **Onboarding / Offboarding** | Defines the onboarding and offboarding plans used for new and departing employees. |
| **Work Locations**           | Defines the locations where employees can be assigned.                             |
| **Working Schedules**        | Defines the working schedules used for attendance and time off.                    |
| **Departure Reasons**        | Defines the reasons available when an employee leaves the company.                 |
| **Skill Types**              | Defines the skill types used to categorize employee skills.                        |
| **Tags**                     | Defines the tags used to categorize employees, for example **Founder**.            |
| **Resume**                   | Defines the resume types used on the **Resume** tab.                               |
| **Sections**                 | Defines the sections used to organize the resume of an employee.                   |
| **Job Positions**            | Defines the job positions that can be assigned to an employee.                     |
| **Contract Templates**       | Defines the templates used to create employee contracts.                           |

:::tip
Keep the configuration items up to date, because the values available on an
employee record, such as the department, job position, and working schedule, are
taken from this menu.
:::

## Related pages

The employee record can also be opened from the user account: go to **Settings ▸ Users & Companies ▸ Users**, open the user, and use the link to the related employee. Access to the record depends on the applications granted on the **Access Rights** tab of the user record.

- [Employee Creation](../../administration/employee-creation.md) — create the employee record from the user account.
- [Access Rights](../../administration/access-rights.md) — the applications and records a user can open.
- [Time Off Management — Employee Guide](./Time_Off_Manual-Employee.md) — the leave requests of an employee.
- [Time Off Management — Administrator Guide](./Time_Off_Manual-Administrator.md) — Time Off configuration, allocations and reporting.
- [Payroll India — User Manual](../payroll/running-a-payroll.md) — the payroll information used on the employee record.
