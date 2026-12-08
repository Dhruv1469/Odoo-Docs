---
title: Teams and Members
sidebar_label: Teams and Members
sidebar_position: 6
description: How administrators create or edit a Helpdesk Team, add members, and view the check-in / check-out log.
---

# Teams and Members

This page is for administrators. Administrators see all tickets. A regular
user sees only their own tickets (the ones assigned to them), and dashboard
cards only for the teams they belong to.

**Navigation:** Helpdesk Support ▸ Configuration ▸ Helpdesk Team

## The team list

The list shows each team with its **Responsible**, **Team Leader**, **Parent
Team** and **Level**.

![Helpdesk Team list showing Responsible, Team Leader, Parent Team and Level](./images/team-list.png)

_Figure 1 — the **Helpdesk Team** list._

## Creating or editing a team

Click **New** to create a team, or open an existing one.

| Field             | Notes                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------- |
| **Helpdesk Team** | The team name, shown on the dashboard card                                                |
| **Team Leader**   | The leader of the team                                                                    |
| **Responsible**   | The default responsible user                                                              |
| **Level**         | Level of the team                                                                         |
| **Parent Team**   | Optional parent for a team hierarchy                                                      |
| **Email Alias**   | The email address for the team. Use **Configure domain name** if the domain is not set up |
| **Aliased Model** | What an incoming email creates. Defaults to **Support Ticket**                            |

![Helpdesk Team form with the team name, leader, responsible user, email alias and the Team Members tab](./images/team-form.png)

_Figure 2 — a team form, with the **Team Members** tab at the bottom._

## Adding members

The **Team Members** tab lists each member's **Name**, **Login** and
**Role** (Administrator or User).

1. Click **Add a line**.
2. In the **Add: Team Member** window, tick one or more users.
3. Click **Select**.
4. Save the team.

![Add: Team Member window listing users with a Select button](./images/team-add-member.png)

_Figure 3 — the **Add: Team Member** window. Tick the users you want, then click **Select**._

The new member can now see the team's card on the dashboard. To remove a
member, click the **x** at the end of their row.

:::tip[User sees "You are not assigned to any support team"?]
Add that user to a team here. See [Getting Started](./getting-started.md).
:::

Create the user account first under
[User Creation](../../administration/user-creation.md) if it does not exist.

## Check-in Status

**Navigation:** Helpdesk Support ▸ Check-in Status

This menu is shown to administrators. It lists every check-in recorded when
users click **Check In** and **Check Out** on the dashboard — see
[Getting Started](./getting-started.md).

![Check-in Status list showing ID, user, check in time, check out time and record details](./images/check-in-status.png)

_Figure 1 — the **Check-in Status** list. A row with no **Check Out At** time (shown in green) is a user who is still checked in._

| Column                           | Meaning                                                         |
| -------------------------------- | --------------------------------------------------------------- |
| **ID**                           | Record number                                                   |
| **User**                         | Who checked in                                                  |
| **Check In At**                  | When they checked in                                            |
| **Check Out At**                 | When they checked out. Empty while the user is still checked in |
| **Created by / Last Updated by** | The user behind the record                                      |
| **Created on / Last Updated on** | Record timestamps                                               |
