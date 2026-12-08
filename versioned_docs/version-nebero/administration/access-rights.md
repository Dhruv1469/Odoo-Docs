---
title: Access Rights
sidebar_position: 2
description: Roles, access levels and application groups that control what each user can see and do in Odoo.
---

# Access Rights

Access rights define what each user can see and do inside every installed
Odoo application. They are configured per user on the **Access Rights**
tab and control the applications and features the user can open, as well
as the records the user can work with.

![Access Rights](./images/access-rights.png)

## Overview

Access rights are organized into sections on the user record:

- **Roles** — defines the base level of access for the user.
- **Application groups** — one section for each installed application,
  such as Master Data, Sales, Services, Accounting, and Supply Chain.

Each option inside a section has its own **access level**. An option marked
with a **?** icon displays a tooltip that describes what its access level
controls.

Access rights are applied only when the user record is saved.

## Step 1 — Open the Access Rights tab

Go to **Settings ▸ Users & Companies ▸ Users**, open the user record, and
click the **Access Rights** tab.

The tab displays the Roles section followed by the application groups.

## Step 2 — Select the role

The **Role** field selects the base level of access for the user.

![Roles](./images/roles.png)

| Role          | Description                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| User          | Provides standard user access based on the permissions assigned to the user.                                      |
| Administrator | Provides administrative access and allows the user to manage the system configuration, settings, and permissions. |

Only one role can be selected for a user. Select **User** for regular
users and reserve **Administrator** for users who manage the system.

## Step 3 — Configure application access

The application groups below the Roles section control access to each
installed application. The fields are arranged in two columns, and each
field is set to an access level.

### Access levels

The access level available for a field depends on the application.

| Access Level  | Description                                                                  |
| ------------- | ---------------------------------------------------------------------------- |
| No            | The user has no access to the application.                                   |
| View          | The user can view existing records but cannot create or modify them.         |
| Create        | The user can view and create new records.                                    |
| User          | The user has standard access to the application based on its defined groups. |
| Administrator | The user has full access to the application, including its configuration.    |

Some fields display the access level together with a restriction, for
example **User: own timesheets only**. In this case the user has standard
access to the application but can only see their own records.

### Master data

The Master Data section controls access to the records that are shared
across applications.

![Master Data](./images/master-data.png)

| Field    | Description                               |
| -------- | ----------------------------------------- |
| Products | Access to product records.                |
| Contact  | Access to contact and partner records.    |
| Export   | Allows the user to export data from Odoo. |

### Sales

| Field | Description                                                             |
| ----- | ----------------------------------------------------------------------- |
| Sales | Access to the Sales application, including quotations and sales orders. |

### Subscription

| Field        | Description                                           |
| ------------ | ----------------------------------------------------- |
| Subscription | Access to subscription and recurring revenue records. |

### Website

| Field   | Description                                       |
| ------- | ------------------------------------------------- |
| Website | Access to the website building and editing tools. |

### Services

![Services](./images/services.png)

| Field      | Description                         |
| ---------- | ----------------------------------- |
| Project    | Access to projects and their tasks. |
| Timesheets | Access to timesheet entries.        |

Set **Timesheets** to **User: own timesheets only** when the user should
record their own time but should not see the timesheets of other users.

### Accounting

| Field      | Description                                                   |
| ---------- | ------------------------------------------------------------- |
| Accounting | Access to accounting features, such as invoices and payments. |
| Bank       | Access to bank and cash journal records.                      |

Set **Accounting** to **Invoicing** when the user should only work with
invoices instead of the full accounting features.

### Supply Chain

| Field     | Description                                                        |
| --------- | ------------------------------------------------------------------ |
| Purchase  | Access to purchase orders and their related documents.             |
| Inventory | Access to inventory operations, such as stock moves and transfers. |

### Approvals

| Field     | Description                                                                                    |
| --------- | ---------------------------------------------------------------------------------------------- |
| Approvals | Access to approval requests. **Approval User** allows the user to review and approve requests. |

### Helpdesk Support

| Field            | Description                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Helpdesk Support | Access to helpdesk tickets and the support teams the user belongs to. Administrators see all tickets; other users see only their own. |

### Nebero Tally

| Field        | Description                             |
| ------------ | --------------------------------------- |
| Nebero Tally | Access to the Nebero Tally integration. |

### Productivity

| Field     | Description                                   |
| --------- | --------------------------------------------- |
| Dashboard | Access to dashboards and spreadsheet reports. |

### Marketing

| Field            | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| Canned Responses | Access to the canned responses used in Marketing campaigns. |

### Technical

| Field           | Description                                  |
| --------------- | -------------------------------------------- |
| Custom Helpdesk | Access to the custom Helpdesk configuration. |

### Human Resources

| Field     | Description                 |
| --------- | --------------------------- |
| Employees | Access to employee records. |

## Step 4 — Save the changes

Access rights are applied only after the user record is saved. Click the
**Save manually** icon in the top bar to apply the changes immediately.

![Save Manually](./images/save.png)

:::tip

Assign only the access levels the user needs for their role. Avoid
assigning **Administrator** access unless the user is responsible for the
system configuration.

:::

## Record rules

Access rights are controlled per application through **access groups**,
for example Payroll: Officer/Manager or Sales: User/Manager.

For finer-grained control, **record rules** restrict which records a
group can see, for example a Sales user who only sees their own orders.
Record rules are configured under **Settings ▸ Technical ▸ Record Rules**
in developer mode.

---

## Related pages

- [User Creation](./user-creation.md) — the complete user creation process, including the **Access Rights** tab.
- [Employee Creation](./employee-creation.md) — create the employee record for the user account.
