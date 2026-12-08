---
title: Helpdesk Support Overview
sidebar_position: 1
description: What the Helpdesk Support module does and where to find each part of it.
---

# Helpdesk Support Overview

The **Helpdesk Support** module is where support requests are logged as **tickets**, assigned to a **team** and an agent, worked through stages and closed. It also tracks response times (SLA) and connects to the phone system (PBX).

## At a glance

| Item     | Value                                                                           |
| -------- | ------------------------------------------------------------------------------- |
| Module   | Helpdesk Support                                                                |
| Audience | Support agents, team leaders and administrators                                 |
| Covers   | Tickets, teams, stages, scheduled tickets, SLA, PBX                             |
| Menus    | Dashboard, Tickets, PBX, Configuration, SLA, Scheduled Tickets, Check-in Status |

## How a ticket flows

1. A ticket is created for a customer — see [Creating a Ticket](./tickets/creating-a-ticket.md).
2. It belongs to a **Helpdesk Team** and is assigned to an agent, either automatically or by hand.
3. The agent moves it through the stages, for example **New ▸ Assigned ▸ Work In Progress ▸ Closed** — see [Working a Ticket](./tickets/working-a-ticket.md).
4. Response and resolution times are tracked under [SLA](./sla/overview.md).

## Where things live

![Helpdesk Support dashboard with the menu bar across the top and one card per team](./tickets/images/helpdesk-dashboard.png)

_Figure 1 — the Helpdesk Support dashboard. The menu bar across the top has one entry for each row in the table below._

| Menu                  | What's there                                                             | Page                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| **Dashboard**         | One card per team with ticket counts and the Check In / Check Out button | [Getting Started](./tickets/getting-started.md)                                                                           |
| **Tickets**           | Support Tickets, Closed Tickets and Feedback Requests                    | [Working a Ticket](./tickets/working-a-ticket.md)                                                                         |
| **Scheduled Tickets** | Tickets that will be created automatically on a future date              | [Scheduled Tickets](./tickets/scheduled-tickets.md)                                                                       |
| **Check-in Status**   | Log of who checked in and out                                            | [Check-in Status](./tickets/teams-and-members.md#check-in-status)                                                         |
| **Configuration**     | Teams, stages, ticket types and categories                               | [Teams and Members](./tickets/teams-and-members.md), [Stages, Types and Categories](./tickets/stages-types-categories.md) |
| **SLA**               | SLA teams, analysis and levels                                           | [SLA Overview](./sla/overview.md)                                                                                         |
| **PBX**               | Phone integration                                                        | [PBX Overview](./pbx/overview.md)                                                                                         |

:::note[What you see depends on your access]
Standard agents see **Dashboard**, **Tickets** and **Scheduled Tickets**.
**Configuration**, **SLA**, **PBX** and **Check-in Status** are shown to administrators.

Administrators see all tickets. A regular user sees only their own tickets —
the ones assigned to them.
:::

## Related pages

- [Helpdesk Settings](./tickets/helpdesk-settings.md) — how tickets are assigned, whether agents must hand over tickets when they check out, and when feedback is sent.
- [PBX Calls Overview](./pbx/overview.md) — live call cards, wrap-up notes and call history for our phone system.
- [Access Rights](../administration/access-rights.md) — the Helpdesk Support access level on the user record.
- [User Creation](../administration/user-creation.md) — create the account for a support agent.
