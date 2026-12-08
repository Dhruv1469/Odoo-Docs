---
title: User Creation
sidebar_position: 1
description: Create an Odoo user account and configure its access rights, preferences, calendar and security settings.
---

# User Creation

Odoo allows administrators to create user accounts and control what each
user can access. When creating a user, you can provide their basic
information, configure application access rights, and set their preferences.

## Create a user

### Step 1 — Open Settings

Go to **Settings** from the main Odoo menu.

The Settings application provides access to system configuration, users,
companies, and other administrative options.

![Open Settings](./images/settings.png)

### Step 2 — Open Users

Go to **Users & Companies ▸ Users**.

The Users page displays the users currently configured in the Odoo
database. From here, you can create a new user or edit an existing user.

![Open Users](./images/users.png)

### Step 3 — Create a new user

Click **New** to create a new user.

![Create User](./images/new-user.png)

### Step 4 — Enter the user details

Enter the basic information for the user.

![User Details](./images/users.png)

| Field           | Description                                       |
| --------------- | ------------------------------------------------- |
| Name            | Enter the name of the user.                       |
| Email           | Enter the email address associated with the user. |
| Phone           | Enter the user's contact number, if required.     |
| Related Partner | Displays the contact associated with the user.    |

### Step 5 — Configure access rights

Open the **Access Rights** tab to define what the user can access in
Odoo.

Access rights determine which applications and features are available
to the user.

![Access Rights](./images/access-rights.png)

#### Roles

Select the appropriate role for the user.

| Role          | Description                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------- |
| User          | Provides standard user access based on the permissions assigned to the user.                       |
| Administrator | Provides administrative access and allows the user to manage system configuration and permissions. |

#### Application access

The Access Rights section contains permissions for different Odoo
applications and features.

| Section      | Example Access             |
| ------------ | -------------------------- |
| Master Data  | Products, Contacts, Export |
| Sales        | Sales                      |
| Subscription | Subscription               |
| Website      | Website                    |
| Services     | Project, Timesheets        |
| Accounting   | Accounting, Bank           |

Select the required access level according to the user's responsibilities.
Avoid assigning unnecessary administrative permissions.

### Step 6 — Configure preferences

Open the **Preferences** tab to configure the user's personal settings.

![Preferences](./images/preferences.png)

| Setting         | Description                                                                   |
| --------------- | ----------------------------------------------------------------------------- |
| Language        | Defines the language used in the Odoo interface for the user.                 |
| Email Signature | Adds the configured signature to emails sent by the user.                     |
| Notification    | Defines how the user receives notifications, such as by email or inside Odoo. |
| OdooBot Status  | Displays the user's OdooBot-related status.                                   |

### Step 7 — Configure calendar

Open the **Calendar** tab to configure the user's scheduling preferences.

![Calendar](./images/calendar.png)

| Setting       | Description                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Timezone      | Defines the time zone used for the user's calendar events, working hours, and activity dates.      |
| Privacy       | Defines who can see the user's calendar events, for example **Public by default**.                 |
| Out-of-office | Defines a planned out-of-office period along with the automatic reply message shown to colleagues. |

### Step 8 — Configure security

Open the **Security** tab to manage the user's password and two-factor
authentication settings.

![Security](./images/security.png)

| Setting                   | Description                                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Change Password           | Opens the password change dialog. Use it to assign a new password to the user.                                        |
| Two-factor Authentication | Displays whether 2FA is **Disabled** or **Enabled**. Click **Invite to use 2FA** to send the user a setup invitation. |

#### Change a user's password

Click **Change password** to open the password change dialog.

![Change Password](./images/change-password.png)

| Field        | Description                                                          |
| ------------ | -------------------------------------------------------------------- |
| User Login   | Displays the login the password belongs to. This field is read-only. |
| New Password | Enter the new password for the user.                                 |

Click **Change Password** in the dialog to apply the change, or **Cancel**
to close it without saving. The new password is effective immediately.

:::tip
Enable two-factor authentication for users with administrative access.
:::

### Step 9 — Save the user

After entering the required information and configuring the access rights,
preferences, calendar, and security settings, save the user record.

The user account is then available in the Users list with the configured
permissions.

---

## Related pages

- [Access Rights](./access-rights.md) — each role and application access option.
- [Employee Creation](./employee-creation.md) — create the employee record for the user account.
