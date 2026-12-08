---
title: Stages, Types and Categories
sidebar_label: Stages, Types and Categories
sidebar_position: 8
description: What external and internal stages are and why they exist, plus the Configuration lists for ticket types and categories.
---

# Stages, Types and Categories

These lists are for administrators and drive the choices on the ticket form.

**Navigation:** Helpdesk Support ▸ Configuration

| Menu                           | What it controls                                                           |
| ------------------------------ | -------------------------------------------------------------------------- |
| **Helpdesk External Stages**   | The stages shown in the status bar of a ticket                             |
| **Helpdesk Ticket Type**       | The values in the **Ticket Type** field                                    |
| **Helpdesk Ticket Categories** | The values in the **Ticket Category** field                                |
| **Helpdesk Internal Stages**   | Optional stages for the team's own tracking (the **Internal Stage** field) |

![Configuration menu open showing Helpdesk Team, External Stages, Ticket Type, Ticket Categories and Internal Stages, over the Helpdesk Stages list](./images/config-menu-stages.png)

_Figure 1 — the **Configuration** menu, with **Helpdesk External Stages** open behind it._

## Two kinds of stage

A **stage** is a step in the life of a ticket. Every ticket carries two
separate stage fields, and they answer different questions.

|                         | External stage                                                                                 | Internal stage                                                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Question it answers** | Where is this ticket in its life, from request to resolution?                                  | What is our team doing about it right now?                                                                             |
| **Where you see it**    | The status bar at the top of the ticket, and the **External Stage** column in the ticket lists | The **Internal Stage** field under **Internal Workflow** on the ticket, and the **Internal Stage** column in the lists |
| **Is it required?**     | Yes. A ticket is always in one external stage, starting at **New**                             | No. It is optional, and you choose which internal stages exist                                                         |
| **Set up in**           | Configuration ▸ Helpdesk External Stages                                                       | Configuration ▸ Helpdesk Internal Stages                                                                               |
| **Can SLA time it?**    | Yes, with an **External** line                                                                 | Yes, with an **Internal** line                                                                                         |

Use the two together: the external stage is the shared, headline status; the
internal stage is the detail behind it.

## External stages

### What they are

External stages are the steps a ticket moves through from the moment it is
logged until it is closed. They appear as the status bar across the top of
every ticket, and an agent moves a ticket forward by clicking the next stage.

### Why they exist

- **One shared picture of progress.** Everyone reads the same stage, so
  nobody has to ask "where is this ticket?".
- **They show who has to act next.** A ticket waiting for the customer looks
  different from one an agent is working on.
- **They drive the dashboard.** The **New**, **Assigned** and **Closed**
  counts on each team's card follow the stages — see
  [Getting Started](./getting-started.md#the-dashboard).
- **They control closing.** Only managers can move a ticket to **Closed**,
  which keeps the final decision with the people responsible for it. A closed
  ticket moves to the **Closed Tickets** list, and customer feedback can be
  requested — see [Working a Ticket](./working-a-ticket.md#after-a-ticket-is-closed).
- **They make time measurable.** [SLA](../sla/overview.md) times a ticket stage
  by stage, so the stages are what you set expected times against.
- **They leave a trail.** Every stage change is written to the ticket's
  history with the name of the user who made it.

### The standard stages

| Order | Stage                  | What it means                                              | Use it when                                                         |
| ----- | ---------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------- |
| 1     | **New**                | The ticket has been logged and nobody has picked it up yet | A ticket has just been created                                      |
| 2     | **Assigned**           | The ticket has been given to an agent                      | An agent has been chosen, automatically or by hand                  |
| 3     | **Work In Progress**   | The agent is working on the ticket                         | The agent starts working on the problem                             |
| 4     | **Needs More Info**    | The agent cannot go further without more details           | You have to ask the customer for details                            |
| 5     | **Needs Reply**        | A reply is outstanding before the ticket can move on       | You are waiting for a response                                      |
| 6     | **Solution Suggested** | The agent has proposed a fix                               | The fix has been offered and you are waiting for it to be confirmed |
| 7     | **Closed**             | The ticket is finished                                     | The problem is solved. Only managers can do this                    |

A ticket usually moves down this list, but you can click any stage in the bar,
for example back to **Work In Progress** if the customer says the fix did not
work.

![Helpdesk Stages list showing New, Assigned, Work In Progress, Needs More Info, Needs Reply, Solution Suggested, Closed and All Pre-Diagnosis with their sequence numbers](./images/external-stages-list.png)

_Figure 2 — the **Helpdesk External Stages** list. Administrators can add stages of their own, such as **All Pre-Diagnosis** here, beside the standard ones._

### The stage form

Click **New** to add a stage, or open an existing one.

![New Helpdesk Stages form with Stage Name, Sequence, Ticket Type, Responsible Employees, All Employees, Message and Folded in Form](./images/stage-form.png)

_Figure 3 — the stage form opened with **New**._

| Field                     | What it is                                                                    |
| ------------------------- | ----------------------------------------------------------------------------- |
| **Stage Name**            | The name shown in the status bar                                              |
| **Sequence**              | The position of the stage in the bar. Lower numbers come first                |
| **Ticket Type**           | Optionally ties the stage to a ticket type                                    |
| **All Employees**         | Tick it so that every employee can use the stage                              |
| **Responsible Employees** | The employees responsible for the stage, when **All Employees** is not ticked |
| **Message**               | Free text kept with the stage                                                 |
| **Folded in Form**        | Shows the stage folded in the status bar                                      |

:::tip[Keep the stage list short]
Each stage is something an agent has to choose and something SLA can time.
Add a stage only when it changes who has to act next or how long a ticket is
expected to spend there.
:::

## Internal stages

### What they are

Internal stages are an optional second set of steps that belong to the team,
not to the ticket's headline status. A ticket can have one in its **Internal
Stage** field, under **Internal Workflow**.

### Why they exist

The external stages are deliberately general, so they stay the same for every
ticket. Internal stages let a team record its own detail without changing the
headline status.

- **Track the team's own steps.** Record something like _checking_ or
  _waiting for a vendor_ while the ticket stays in **Work In Progress**.
  (These two names are examples; create the ones your team needs.)
- **Keep the main status simple.** The external status bar does not grow a new
  stage for every internal step.
- **Time them separately.** An SLA team can have an **Internal** line that
  times an internal stage on its own — see
  [SLA Teams](../sla/sla-teams.md#lines-for-an-internal-stage). The SLA log
  shows it as its own row — see [SLA Log on a Ticket](../sla/sla-log.md).

### Internal stage fields

![Helpdesk Internal Stages list with name, ticket type, all employees, responsible employees, folded in kanban and active columns](./images/internal-stages.png)

_Figure 4 — the **Helpdesk Internal Stages** list. Each internal stage is tied to a ticket type and can be limited to certain employees._

![New Helpdesk Internal Stages form with Name, Sequence, Ticket Type, All Employees, Responsible Employees, Folded in Kanban and Active](./images/internal-stage-form.png)

_Figure 5 — the internal stage form. **Name** is required; the form will not save without it._

| Field                     | What it is                                       |
| ------------------------- | ------------------------------------------------ |
| **Name**                  | The name of the stage. Required                  |
| **Sequence**              | The order of the stage. Lower numbers come first |
| **Ticket Type**           | Optionally ties the stage to a ticket type       |
| **All Employees**         | Tick it so that every employee can use the stage |
| **Responsible Employees** | Shown when **All Employees** is not ticked       |
| **Folded in Kanban**      | Shows the stage folded in the kanban view        |
| **Active**                | Untick to hide the stage without deleting it     |

## External or internal?

| If you want to…                                                   | Use                                                          |
| ----------------------------------------------------------------- | ------------------------------------------------------------ |
| Show the headline progress of the ticket to the whole team        | An **external** stage                                        |
| Finish a ticket (managers only) and move it to **Closed Tickets** | The **Closed** external stage                                |
| Note a step that only your team cares about                       | An **internal** stage                                        |
| Time a step with SLA                                              | An **External** or **Internal** line, depending on the stage |

## Ticket types and categories

Both are simple lists. Click **New** and type a name. Categories also have
an **Active** toggle, so a category can be hidden without being deleted.

![Helpdesk Ticket Type list](./images/ticket-types.png)

_Figure 6 — the **Helpdesk Ticket Type** list._

![Helpdesk Ticket Categories list with an Active toggle](./images/ticket-categories.png)

_Figure 7 — the **Helpdesk Ticket Categories** list, with the **Active** column._

![New Helpdesk Ticket Type form with a single Ticket Name field](./images/ticket-type-form.png)

_Figure 8 — a new ticket type needs only a **Ticket Name**._

![New Helpdesk Ticket Categories form with Category Name and an Active toggle](./images/ticket-category-form.png)

_Figure 9 — a new category has a **Category Name** and an **Active** toggle, which is on by default._
