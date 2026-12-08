---
title: Employee Creation
sidebar_position: 3
description: Create an employee record for a user account, send the invitation and open the Employees application.
---

# Employee Creation

An employee record stores the HR-related information of a person in the
company, such as personal details, job position, department, and
contracts. A user account, on the other hand, only controls access to
Odoo.

After the user account is created and the password is set, an employee
record can be created for the same person and linked to the user account.
This page covers the invitation email, creating the employee, and how the
employee signs in and opens the application.

## Overview

| Record       | Purpose                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------ |
| **User**     | Controls the sign-in credentials and the applications and records the person can access in Odoo. |
| **Employee** | Stores the person's HR information, such as job position, department, and contracts.             |

The two records can be linked, so the employee can sign in with the user
account and access the applications assigned to it.

---

## Step 1 — Send the invitation email

1. Go to **Settings ▸ Users & Companies ▸ Users**.
2. Open the user record.
3. Click **Send an Invitation Email**.

![Send an Invitation Email](./images/invitation.png)

The employee receives an email with a link to set the password and sign
in to Odoo.

:::info

The user record shows **Invited** while the invitation has not been
accepted, and **Confirmed** once the employee has signed in.

:::

## Step 2 — Create the employee

1. Open the user record under **Settings ▸ Users & Companies ▸ Users**.
2. Click **Create employee**.

![Create Employee](./images/create-employee.png)

The employee form opens for the new employee. The employee is linked to
the user account, so the same person is not created twice.

## Step 3 — The employee signs in

1. Open the link from the invitation email.
2. Set a password for the user account.
3. On the login page, enter the email address and the password.
4. Click **Log in**.

![Employee Login](./images/login.png)

:::tip

If the password is not known, click **Reset Password** on the login page
to receive a link for setting a new password. When a passkey is
configured, the employee can click **Use a Passkey** to sign in instead.

:::

## Step 4 — Open the applications

After signing in, the employee lands in Odoo and can open the applications
assigned to the user account, such as **Discuss** and **Calendar**.

![Open Odoo](./images/open.png)

:::tip

The applications available to the employee are the ones granted on the
**Access Rights** tab of the user record. See
[Access Rights](./access-rights.md) for details.

:::

## Step 5 — Open the Employees application

1. Click the applications menu in the top-left corner.
2. Select **Employees**.

![Go to Employees](./images/goto.png)

## Step 6 — View the employee record

The employee is displayed as a card in the Employees application, along
with the contact details of the employee. The employee record can be
opened from this list.

![Employee Created](./images/created.png)

---

## Open the employee record

The employee record can be opened from two places:

- **From the user record** — open the user under **Settings ▸ Users &
  Companies ▸ Users** and use the link to the related employee.
- **From the Employees application** — go to **Employees ▸ Employees** and
  open the employee from the list, or search for the employee by name.

---

## Related pages

- [Employee Records](../hrms/employee/employee-records.md) — employee fields, contracts and HR settings.
- [User Creation](./user-creation.md) — the user account creation process, including the password and access rights.
