---
title: Working a Ticket
sidebar_label: Working a Ticket
sidebar_position: 4
description: Moving a ticket through its stages, using the ticket buttons, escalating, closing and requesting feedback.
---

# Working a Ticket

**Navigation:** Helpdesk Support ▸ Tickets ▸ Support Tickets

## The ticket lists

The **Tickets** menu has three entries:

| Menu                  | What it lists                                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Support Tickets**   | Tickets you can see and work on, with sequence, subject, customer, create date, priority, responsible and stage                |
| **Closed Tickets**    | Tickets you can see that have been closed                                                                                      |
| **Feedback Requests** | Feedback requests sent to customers: channel (for example Email or WhatsApp), rating value, comment, and sent / received dates |

### Which tickets you see

- **Administrators** see all tickets.
- **Other users** see only their own tickets — the ones assigned to them.

This applies to every ticket list. If a ticket you expect is missing, check
who it is assigned to in the **Responsible** column (an administrator can see
it).

![Tickets menu open showing Feedback Requests, Support Tickets and Closed Tickets](./images/tickets-menu.png)

_Figure 1 — the **Tickets** menu with its three entries._

The Support Tickets list can also be shown in other views using the view
icons at the top right of the list.

![Support Tickets list with sequence, subject, customer, create date, priority, responsible and stage columns](./images/support-tickets-list.png)

_Figure 2 — the **Support Tickets** list. The view icons at the top right switch between list and the other views._

![Feedback Requests list with channel, rating value, comment, sent on and received on columns](./images/feedback-requests-list.png)

_Figure 3 — the **Feedback Requests** list. Rows with a rating are shown in green._

## Stages

The status bar at the top of a ticket shows its stage. Click a stage to move
the ticket there.

**New ▸ Assigned ▸ Work In Progress ▸ Needs More Info ▸ Needs Reply ▸
Solution Suggested ▸ Closed**

Every stage change is written to the history on the right, with who changed
it. For what each stage means and when to use it, see
[Stages, Types and Categories](./stages-types-categories.md).

![Ticket with the Assigned stage highlighted in the status bar and each stage change listed in the history](./images/ticket-stage-history.png)

_Figure 4 — the status bar highlights the current stage, and each change is recorded in the history on the right._

![Status bar scrolled to Work In Progress with the ... menu open showing Solution Suggested and Closed](./images/ticket-more-stages.png)

_Figure 5 — stages that do not fit on the bar are under the **...** menu._

## Buttons at the top of the ticket

| Button                     | What it does                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| **Set To Close**           | Closes the ticket. Only managers can move a ticket to **Closed**                           |
| **Escalate Team**          | Escalates the ticket. Only managers can use it                                             |
| **Schedule Future Ticket** | Creates a repeat ticket on a future date — see [Scheduled Tickets](./scheduled-tickets.md) |

:::note[Escalate Team is for managers]
If an agent without manager rights clicks **Escalate Team**, a window
appears: "Invalid Operation — Only Managers are allowed to escalate this
ticket." Ask a manager to escalate it.
:::

![Invalid Operation window saying only managers are allowed to escalate this ticket](./images/ticket-escalate-invalid.png)

_Figure 6 — the message an agent without manager rights sees after clicking **Escalate Team**._

:::note[Already in the highest team]
If the ticket is already with the highest authority team, **Escalate Team**
shows: "Invalid Operation — You are already in the highest authority
team."
:::

![Invalid Operation window saying you are already in the highest authority team](./images/ticket-escalate-highest-team.png)

_Figure 7 — the message shown when there is no higher team to escalate to._

:::note[Closing is for managers]
If an agent without manager rights moves a ticket to **Closed**, a window
appears: "Not Allowed — Only Managers are allowed to close this ticket." Ask a
manager to close it.
:::

![Not Allowed window saying only managers are allowed to close this ticket](./images/ticket-close-not-allowed.png)

_Figure 8 — the message an agent without manager rights sees after moving a ticket to **Closed**._

## Messages, notes and activities

The right side of the ticket is the history ("chatter"). Tickets use two ways
of communicating with the customer: **email** and **WhatsApp**.

- **Send message** — a message to the customer by email. It is also recorded in
  the history.
- **Log note** — an internal note. The customer does not see it.
- **Activity** — schedule a follow-up.

### WhatsApp messages

The **WhatsApp Messages** area on the ticket holds the WhatsApp conversation
with the customer, with the customer's messages on one side and yours on the
other. Under it you can:

- type a message and click **Send Message**;
- click **Send Template** to send one of the approved WhatsApp templates;
- attach files with **Choose Files**.

If the conversation started by email and you want to carry on in WhatsApp,
send the **whatsapp_conversation_invitation** template. It tells the customer
that the conversation can be moved to WhatsApp and asks them to reply to
connect.

An **Attachments** area sits further down the ticket.

## After a ticket is closed

A closed ticket shows these buttons instead: **Send Feedback Request**,
**Set To Reset**, **Escalate Team** and **Schedule Future Ticket**. The ticket appears under **Tickets ▸ Closed Tickets**, and the
team's **Closed** count on the dashboard goes up.

Feedback can be sent in two ways, depending on the **Auto Send Feedback Form
On Ticket Close** setting in the
[Helpdesk Settings](./helpdesk-settings.md#customer-feedback). When it is on,
the feedback form link is sent to the customer automatically when the ticket
is closed. When it is off, click **Send Feedback Request** to send it
yourself. To see what the customer receives, and what the feedback form looks
like, see
[Feedback links by WhatsApp or email](./email-and-whatsapp.md#feedback-links-by-whatsapp-or-email).

![Closed ticket showing the Send Feedback Request, Set To Reset, Escalate Team and Schedule Future Ticket buttons](./images/ticket-closed-buttons.png)

_Figure 9 — a closed ticket, with its Closed stage and the buttons listed above._

![Closed Tickets list](./images/closed-tickets-list.png)

_Figure 10 — the **Closed Tickets** list._

## Time spent in each stage

Scroll down on a ticket to the **SLA Log** tab to see how long it spent in
each stage — see [SLA Log on a Ticket](../sla/sla-log.md).

## Reassigning tickets

When you finish your shift, use **Check Out**. Whether you must hand your open
tickets to a teammate first is an administrator's choice — see
[Getting Started](./getting-started.md#checking-out-with-open-tickets).
