---
title: SLA Teams
sidebar_label: SLA Teams
sidebar_position: 2
description: How administrators create an SLA team and its service agreement lines.
---

# SLA Teams

An SLA team holds the timing rules for one helpdesk team. Each rule is a
**service agreement line**.

**Navigation:** Helpdesk Support ▸ SLA ▸ Helpdesk SLA Team

This page is for administrators.

## The list

The list shows each SLA team with its **Name**, **User**, **Company** and
**Helpdesk Team**.

![Helpdesk SLA Teams list with one team, Helpdesk SLA](./images/sla-teams-list.png)

_Figure 1 — the **Helpdesk SLA Teams** list._

## Creating an SLA team

1. Click **New**.
2. Enter a **Name**.
3. Choose the **User** and the **Helpdesk Team** the rules apply to. The
   **Company** is filled in for you.
4. On the **Service Agreement Lines** tab, click **Add a line** and fill in
   the line (see below).
5. Save the team.

## Service agreement lines

Each line sets the time expected for one situation.

| Column                     | Notes                                                                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **SLA Level**              | The [SLA level](./sla-levels.md) the line applies to                                                                                                  |
| **Ticket Type**            | The ticket type the line applies to                                                                                                                   |
| **Ticket Category**        | The ticket category the line applies to                                                                                                               |
| **Stage Type**             | **Internal** or **External**                                                                                                                          |
| **Internal Stage**         | The stage to time, when the stage type is Internal                                                                                                    |
| **External Stage**         | The stage to time, when the stage type is External, such as **Assigned**, **Work in Progress**, **Needs Reply**, **Solution Suggested** or **Closed** |
| **Estimated Time (HH:MM)** | The time expected, for example `02:30`                                                                                                                |

The **Notes** tab is for free-text notes about the team.

![SLA team form with the Service Agreement Lines tab, listing Gold, Silver and Bronze lines for internal and external stages with their estimated times](./images/sla-team-form.png)

_Figure 2 — an SLA team and its **Service Agreement Lines** tab. Each line sets the expected time for one SLA level, ticket type, category and stage. The total of the estimated times is shown under the last column._

## Lines for an internal stage

A line can time an internal stage instead of an external one.

1. Click **Add a line** and choose the **SLA Level**, **Ticket Type** and
   **Ticket Category**.
2. Set **Stage Type** to **Internal**.
3. In **Internal Stage**, pick an existing internal stage. To add a new one,
   type its name and choose **Create**. The **Create Internal Stage** window
   opens.
4. Fill in the window and click **Save**: a **Name**, a **Sequence**, the
   **Ticket Type**, and the **All Employees**, **Folded in Kanban** and
   **Active** options. **Responsible Employees** appears when **All
   Employees** is off.
5. Enter the **Estimated Time (HH:MM)**. It starts at `00:00`.

The **External Stage** column stays empty on an Internal line. A total of the
estimated times is shown under the **Estimated Time** column.

![Create Internal Stage window with Name, Sequence, Ticket Type, All Employees, Folded in Kanban and Active](./images/sla-create-internal-stage.png)

_Figure 3 — the **Create Internal Stage** window, opened from the **Internal Stage** field of a line._

![SLA team with two lines: gold, External, Solution Suggested, 01:00 and silver, Internal, checking, 00:00](./images/sla-team-internal-line.png)

_Figure 4 — an SLA team with an External line (**Solution Suggested**, `01:00`) and an Internal line (**checking**)._

See [SLA Log on a Ticket](./sla-log.md) for how these lines show up on a ticket.

## Common error

![Validation Error saying External Stage is required when Stage Type is External](./images/sla-team-validation-error.png)

_Figure 5 — the Validation Error shown when you save an External line with no External Stage._

| Message                                                     | What to do                                                                               |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **External Stage is required when Stage Type is External.** | Choose an **External Stage** on the line, or change the **Stage Type**. Then save again. |
