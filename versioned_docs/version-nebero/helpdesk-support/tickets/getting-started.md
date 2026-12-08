---
title: Getting Started
sidebar_label: Getting Started
sidebar_position: 2
description: How to open Helpdesk Support, read the dashboard, and use Check In and Check Out.
---

# Getting Started

**Navigation:** App menu ▸ Helpdesk Support

## Opening the module

Click the app menu (the grid icon at the top left) and choose **Helpdesk
Support**, or click its tile on the home screen.

![Odoo home screen with the Helpdesk Support tile highlighted](./images/helpdesk-app-tile.png)

_Figure 1 — the **Helpdesk Support** tile on the home screen._

The menu bar at the top shows: **Dashboard, Tickets, PBX, Configuration,
SLA, Scheduled Tickets, Check-in Status**. Your access level decides which of
these you see — see [Helpdesk Support Overview](../overview.md).

## The dashboard

The dashboard is titled **Support Teams** and shows one card for each team
you belong to.

![Support Teams dashboard with a card for each team and the green Check In button at the top right](./images/helpdesk-dashboard.png)

_Figure 2 — the **Support Teams** dashboard. Each team card shows the period tabs, the New / Assigned / Closed counts, and the **Create Ticket** and **Jump to Tickets** buttons._

| Part of the card                               | What it shows                         |
| ---------------------------------------------- | ------------------------------------- |
| **Today / This Week / This Month / This Year** | The period the counts below refer to  |
| **New**                                        | Tickets not yet picked up             |
| **Assigned**                                   | Tickets assigned to an agent          |
| **Closed**                                     | Tickets that have been closed         |
| **Total Tickets**                              | All tickets in the period             |
| **Create Ticket**                              | Opens a new ticket form for that team |
| **Jump to Tickets**                            | Opens the ticket list                 |

The counts update as tickets are created, assigned and closed.

## Check In and Check Out

The button at the top right of the dashboard records when you start and stop
handling support work.

1. Click the green **Check In** button. A "Checked in." message appears and
   the button turns red and reads **Check Out**.
2. When you finish, click **Check Out**.

While you are checked in, you can be given tickets automatically — see
[Automatic assignment](./creating-a-ticket.md#automatic-assignment).

![Dashboard showing the Checked in message at the top right](./images/helpdesk-checked-in.png)

_Figure 3 — after you click **Check In**, a "Checked in." message appears at the top right._

### Checking out with open tickets

Whether you have to hand over your open tickets before you check out is not
fixed. An administrator chooses it with **Require Ticket Handover on Check
Out** in the [Helpdesk Settings](./helpdesk-settings.md#ticket-handover-policy).

| Setting | What happens when you click **Check Out** with open tickets                                                                     |
| ------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **On**  | A **Pending Support Tickets** window opens. You must reassign every open ticket to a teammate before the check-out goes through |
| **Off** | You check out straight away. Your open tickets stay in your name                                                                |

If you have no open tickets, you check out straight away either way.

#### When handover is required

The **Pending Support Tickets** window lists each ticket with its number,
subject, stage and priority, and a **Reassign to** dropdown.

![Pending Support Tickets window listing three open tickets, each with a Reassign to dropdown](./images/helpdesk-pending-tickets.png)

_Figure 4 — the **Pending Support Tickets** window lists every open ticket you still hold, each with a **Reassign to** dropdown._

1. For each ticket, choose a teammate in **Reassign to**.
2. Once every ticket is handed over, click **Proceed to Checkout**.

If tickets are still with you, the window shows "You still have open tickets.
Reassign them to a teammate before checking out." and the check-out does not
go through.

![Pending Support Tickets window showing one ticket reassigned, two still pending, and the Reassign to list of teammates open](./images/helpdesk-checkout-blocked.png)

_Figure 5 — the window keeps count ("1 reassigned · 2 still pending with you") and shows a warning until every ticket has been handed over._

## "You are not assigned to any support team"

If the dashboard shows this message, your user is not a member of any team,
so no tickets or team cards are available to you.

Ask an administrator to add you as a member of a team — see
[Teams and Members](./teams-and-members.md).
