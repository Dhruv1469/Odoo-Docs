---
title: SLA Analysis
sidebar_label: SLA Analysis
sidebar_position: 5
description: How to read the Helpdesk SLA Analysis list.
---

# SLA Analysis

The analysis shows how long each ticket took, stage by stage, next to the time
that was expected.

**Navigation:** Helpdesk Support ▸ SLA ▸ Helpdesk SLA Analysis

This page is for administrators.

## Reading the list

Lines are grouped by ticket number. Click a group to expand it and see the
ticket's lines, one per stage. Use the search box to find a ticket.

![Helpdesk SLA Analysis list grouped by ticket number with start, end, estimated, working, overtime and delay time columns](./images/sla-analysis.png)

_Figure 1 — the **Helpdesk SLA Analysis** list, grouped by ticket._

| Column                                     | Meaning                                                   |
| ------------------------------------------ | --------------------------------------------------------- |
| **Name**                                   | The ticket number                                         |
| **Helpdesk Team / Customer / Responsible** | Who the ticket belongs to                                 |
| **Ticket Type / Ticket Category / Stage**  | What the ticket is and where it is                        |
| **Start At / End At**                      | When the SLA clock started and stopped                    |
| **Estimated Time**                         | The target time, from the [SLA team](./sla-teams.md) line |
| **Working Time**                           | Time actually worked                                      |
| **Overtime Time**                          | Time over the target                                      |
| **Delay Time**                             | Delay against the target                                  |

Times are shown as hours and minutes. The number in brackets after a ticket
is the number of lines it has.

## Opening a line

Click a line to see its details on a form. The pager at the top right (for
example **3 / 4**) moves between the lines of the same ticket.

![SLA Analysis record for TICK-0001 showing name, helpdesk team, start, estimated, overtime, working and delay time, stage, responsible, ticket type and customer](./images/sla-analysis-form.png)

_Figure 2 — one line of the analysis opened on its form._

| Field                                               | Meaning                                                                                      |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Name**                                            | The ticket number                                                                            |
| **Record**                                          | The record number of the line                                                                |
| **Helpdesk Team**                                   | The team the ticket belongs to                                                               |
| **Stage**                                           | The stage the line is about                                                                  |
| **Start At / End At**                               | When the stage started and ended. **End At** is empty while the ticket is still in the stage |
| **Estimated Time (HH:MM)**                          | The target time                                                                              |
| **Working Time (HH:MM)**                            | Time actually worked                                                                         |
| **Overtime Time (HH:MM)**                           | Time over the target                                                                         |
| **Delay Time (HH:MM)**                              | Delay against the target                                                                     |
| **Responsible / Customer**                          | Who handles the ticket and who it is for                                                     |
| **Ticket Type / Ticket Category / Support Product** | What the ticket is                                                                           |

The same lines also appear on the ticket itself — see
[SLA Log on a Ticket](./sla-log.md).
