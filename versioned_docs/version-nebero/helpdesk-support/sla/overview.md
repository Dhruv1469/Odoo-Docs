---
title: SLA — Overview
sidebar_label: SLA Overview
sidebar_position: 1
description: 'What SLA tracking does in Helpdesk Support and where to find SLA teams, SLA levels and SLA analysis.'
---

# SLA — Overview

SLA (service level agreement) tracking measures how long tickets spend in each
stage, so you can compare the time a ticket took with the time it was
expected to take.

**Navigation:** Helpdesk Support ▸ SLA

This menu is shown to administrators.

## How the pieces fit together

| Piece                    | What it is                                                                                                 | Where you set it up                                     |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **SLA level**            | A named level of service, such as "Gold"                                                                   | [SLA Levels](./sla-levels.md)                           |
| **SLA team**             | Rules for one helpdesk team: for a given level, ticket type, category and stage, how much time is expected | [SLA Teams](./sla-teams.md)                             |
| **Customer's SLA level** | The level that applies to a customer's tickets                                                             | The **Helpdesk SLA Level** field on the customer record |
| **SLA log**              | The same timing lines, shown on each ticket in the **SLA Log** tab                                         | [SLA Log on a Ticket](./sla-log.md)                     |
| **SLA analysis**         | One line per ticket stage, with the estimated, working, overtime and delay times                           | [SLA Analysis](./sla-analysis.md)                       |

## Setting up SLA

1. Create the levels you offer. See [SLA Levels](./sla-levels.md).
2. Create an SLA team for your helpdesk team, with a service agreement line
   for each combination you want to time. See [SLA Teams](./sla-teams.md).
3. Give each customer an SLA level on their customer record.
4. Check a single ticket in its [SLA Log](./sla-log.md), or review all tickets in
   [SLA Analysis](./sla-analysis.md).

## The three menu items

![SLA menu open showing Helpdesk SLA Team, Helpdesk SLA Analysis and Helpdesk SLA Levels](./images/sla-menu.png)

_Figure 1 — the **SLA** menu in the Helpdesk Support menu bar, with its three entries._

| Menu                      | What's there                                          |
| ------------------------- | ----------------------------------------------------- |
| **Helpdesk SLA Team**     | SLA teams, with name, user, company and helpdesk team |
| **Helpdesk SLA Analysis** | One line per ticket with its timing figures           |
| **Helpdesk SLA Levels**   | The SLA levels that can be given to a customer        |

## Related pages

- [Stages, Types and Categories](../tickets/stages-types-categories.md): the
  ticket types, categories and stages that service agreement lines refer to.
- [Teams and Members](../tickets/teams-and-members.md): the helpdesk teams an
  SLA team belongs to.
