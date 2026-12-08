---
title: Creating a Ticket
sidebar_label: Creating a Ticket
sidebar_position: 3
description: How to create a support ticket and what each field on the ticket form means.
---

# Creating a Ticket

**Navigation:** Helpdesk Support ▸ Tickets ▸ Support Tickets ▸ New

You can also click **Create Ticket** on a team's card on the dashboard.

## Filling in the form

Type a short description in **Ticket Subject**, then complete the form.

![Blank new ticket form with Ticket Subject, Customer, Internal Workflow and Support Team sections](./images/ticket-new-form.png)

_Figure 1 — a new ticket. The form is split into **Customer**, **Internal Workflow** and **Support Team** sections, with the stage bar and the chatter on the right._

| Section               | Field             | Notes                                                                                                           |
| --------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------- |
| **Customer**          | Customer          | Type to search. Pick a customer from the list or use the search window to browse all customers                  |
|                       | Related Locations | Link a site or contact to the customer. You can create a new one from this field                                |
|                       | Ticket Type       | The kind of request, for example Maintenance — see [Stages, Types and Categories](./stages-types-categories.md) |
|                       | Phone             | The customer's phone number                                                                                     |
|                       | AI Mode           | Defaults to **Manual**                                                                                          |
|                       | Block Customer    | Toggle on to block this customer                                                                                |
|                       | Email             | Required. The customer's email address                                                                          |
|                       | Priority          | Click the stars to set the priority                                                                             |
|                       | Ticket Category   | Groups tickets by subject                                                                                       |
| **Internal Workflow** | Internal Stage    | Optional internal tracking stage                                                                                |
| **Support Team**      | Helpdesk Team     | The team that owns the ticket                                                                                   |
|                       | Responsible       | The agent handling it                                                                                           |
|                       | Team Leader       | Filled from the team                                                                                            |
|                       | Company           | The company the ticket belongs to                                                                               |

![Search: Customer window listing customers with email, phone and country](./images/ticket-customer-search.png)

_Figure 2 — choosing **Search More...** in the **Customer** field opens the **Search: Customer** window. Click a customer to select it._

:::tip[Customer details autofill]
Choosing a customer fills in details such as email and phone from the
customer record when they exist. Check them before saving.
:::

## Saving

The ticket saves automatically as you work. After the first save it receives
a number such as **TICK-00231**, and the history on the right shows
"Support Ticket created".

The team's dashboard card updates: the **New** count goes up by one.

![Saved ticket TICK-00231 with the Support Ticket created entry in the history](./images/ticket-saved.png)

_Figure 3 — the ticket after the first save. It now has a number (**TICK-00231**) and the history shows "Support Ticket created"._

## Automatic assignment

When a ticket is created, the **Responsible** agent can be filled in
automatically. The ticket history records this as an assignment by
**OdooBot** using **Assignment Rotation**, and the chosen agent receives a
notification: "New Support Ticket. You have been assigned a new support
ticket."

![Ticket form showing the Responsible field filled in and the OdooBot assignment entry in the history](./images/ticket-auto-assignment.png)

_Figure 4 — **Responsible** is filled in and the history shows the assignment made by **OdooBot**._

![Dashboard with New Support Ticket notifications stacked at the top right](./images/ticket-assignment-notification.png)

_Figure 5 — the agent who is assigned a ticket sees a "New Support Ticket" notification with the ticket number._

Continue with [Working a Ticket](./working-a-ticket.md).
