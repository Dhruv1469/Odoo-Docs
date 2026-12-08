---
title: SLA Log on a Ticket
sidebar_label: SLA Log on a Ticket
sidebar_position: 4
description: 'How to read the SLA Log tab on a ticket: one row for each stage, with start, done, estimated, working, overtime and delay time.'
---

# SLA Log on a Ticket

Every ticket keeps its own **SLA Log**. It lists each stage the ticket has
been in, with the time spent there next to the time that was expected.

**Navigation:** Helpdesk Support ▸ Tickets ▸ Support Tickets ▸ open a ticket ▸
scroll down to the tabs ▸ **SLA Log**

The tab is shown on the ticket form, including to agents.

## Where to find it

Below **Support Ticket Info** the ticket has four tabs: **Description**,
**Customer Ratings**, **SLA Log** and **Ticket Invoice**.

![Ticket form scrolled to Support Ticket Info, showing Helpdesk SLA Level gold, and the Description, Customer Ratings, SLA Log and Ticket Invoice tabs](./images/ticket-info-and-sla-log-tab.png)

_Figure 1 — the **SLA Log** tab under **Support Ticket Info**. The **Helpdesk SLA Level** field shows the level that applies to the ticket, here **gold**._

## Reading the log

![SLA Log with one row for each stage, including an Internal row for the checking stage](./images/ticket-sla-log-rows.png)

_Figure 2 — the SLA Log of a ticket that has moved through several stages._

| Column             | Meaning                                                                                  |
| ------------------ | ---------------------------------------------------------------------------------------- |
| **Name**           | The ticket number                                                                        |
| **Stage Type**     | **External** for the stages in the status bar, **Internal** for the internal stage       |
| **External Stage** | The stage, for an External row                                                           |
| **Internal Stage** | The internal stage, for an Internal row                                                  |
| **Start At**       | When the ticket entered the stage                                                        |
| **Done At**        | When it left the stage. Empty while the ticket is still in the stage                     |
| **Estimated Time** | The time expected, from an [SLA team](./sla-teams.md) line. `00:00` when no line matches |
| **Working Time**   | Time actually worked in the stage                                                        |
| **Overtime Time**  | Time over the estimate                                                                   |
| **Delay Time**     | Delay against the estimate                                                               |

Times are shown as hours and minutes.

## How the rows appear

- A row starts each time the ticket enters a stage. When the ticket moves on,
  the row gets a **Done At** and a **Working Time**.
- If a ticket goes back to a stage it has already been in, a new row is added
  for it.
- The row for the stage the ticket is in now has no **Done At**.
- An internal stage has its own row, with **Stage Type** set to **Internal**.

## Estimated time

**Estimated Time** is filled in when a service agreement line matches the
ticket and the stage.

For example, take the lines on the [SLA Teams](./sla-teams.md) page: a **gold**
line for ticket type **work**, category **work**, external stage **Solution
Suggested**, `01:00`. A ticket of that type and category, with SLA level
**gold**, shows `01:00` on its open **Solution Suggested** row (the last row in
Figure 2). A ticket of a different type shows `00:00` in this column.

## Related pages

- [SLA Teams](./sla-teams.md): the lines that set the estimated times.
- [SLA Levels](./sla-levels.md): the levels a ticket can have.
- [SLA Analysis](./sla-analysis.md): the same figures for all tickets.
