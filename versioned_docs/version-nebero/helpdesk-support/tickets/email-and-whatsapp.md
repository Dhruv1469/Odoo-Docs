---
title: Email and WhatsApp Messaging
sidebar_label: Email and WhatsApp
sidebar_position: 4.5
description: How tickets are created and handled over email and WhatsApp, the automatic WhatsApp updates, the 24-hour rule, templates, feedback links and the messages you may see.
---

# Email and WhatsApp Messaging

A ticket can talk to the customer in two ways: **email** and **WhatsApp**.
Both are on the ticket itself, so the whole conversation stays with the ticket.

**Navigation:** Helpdesk Support ▸ Tickets ▸ Support Tickets ▸ open a ticket

| Channel      | Where on the ticket                                    | Used for                                                |
| ------------ | ------------------------------------------------------ | ------------------------------------------------------- |
| **Email**    | **Send message** on the right-hand history ("chatter") | Messages to the customer's **Email** address            |
| **WhatsApp** | The **WhatsApp Messages** area further down the ticket | A chat with the customer's **Phone** number on WhatsApp |

Use **Log note** for anything the customer should not see, and **Activity** to
schedule a follow-up.

## Email

Click **Send message** on the right side of the ticket, write your message
and send it. The message goes to the customer's email address and is recorded
in the history.

The customer receives your message as an email. The subject is the ticket
subject, your message is shown with your name below it, and a **View Support
Ticket** button links to the ticket.

![Email sent to the customer with the ticket subject, a View Support Ticket button and the agent's message](./images/ticket-email-to-customer.png)

_Figure 1 — an email sent from a ticket, as it appears in the customer's inbox._

An email sent to the team's email alias also creates a ticket — see
[Teams and Members](./teams-and-members.md).

## WhatsApp

### How a WhatsApp ticket starts

A ticket is created when a customer writes to the company's WhatsApp number
and has no open ticket:

1. The customer sends a message.
2. The system creates a ticket and sends the customer a confirmation with the
   ticket number.
3. The ticket is given to a team and an agent. If the customer's message does
   not show which team they need, the customer receives a message asking
   **Which team would you like to connect to?**, with a button for each team.
   The ticket is created for the team they tap.
4. When the customer writes again while the ticket is open, the message is
   added to the same ticket.

The customer can also send images, documents, audio and video. They appear in
the chat on the ticket.

When the customer sends a message, the assigned agent gets a notification that
there is an update on the ticket.

### The WhatsApp Messages area

The **WhatsApp Messages** area shows the chat with the customer. Your
messages are on the right, in green, with the time sent. Below the chat you
have:

| Control             | What it does                                                          |
| ------------------- | --------------------------------------------------------------------- |
| **Choose Files**    | Attaches a file to your message. You can attach one file per message  |
| **Write a message** | The box where you type your message                                   |
| **Send Template**   | Sends one of the approved WhatsApp templates                          |
| **Send Message**    | Sends the message you typed                                           |
| **Fullscreen**      | Opens the chat in a larger window (use **Exit Fullscreen** to return) |

![Ticket showing the WhatsApp Messages area with the invitation message sent, and the Send Template and Send Message buttons](./images/whatsapp-ticket-invitation-sent.png)

_Figure 2 — the **WhatsApp Messages** area on a ticket, with the invitation message sent from a template._

The same chat also appears in **Discuss**, in a conversation named **Chat with**
followed by the customer's number and name.

Your first reply on a ticket that is still in **New** moves it to **Assigned**.

### Moving a conversation to WhatsApp

If you have been talking to the customer by email and want to carry on in
WhatsApp, click **Send Template** and choose **whatsapp_conversation_invitation**.
The customer receives this message on WhatsApp:

> Hi there! For your convenience, we can move our ongoing conversation to
> WhatsApp. Please reply here to connect.

When the customer replies, their message appears in the **WhatsApp Messages**
area of the ticket, and you can chat from there.

![The customer's WhatsApp showing the invitation message and the customer's reply](./images/whatsapp-customer-invitation-reply.png)

_Figure 3 — what the customer sees on their phone: the invitation, and their reply._

### Automatic WhatsApp updates

The customer is kept informed on WhatsApp without you doing anything.
A message is sent when:

| When                                     | What the customer is told                                                               |
| ---------------------------------------- | --------------------------------------------------------------------------------------- |
| The ticket is created                    | Their request is received, with the ticket number                                       |
| The ticket moves to **Assigned**         | A technical expert has been assigned                                                    |
| The ticket moves to **Work In Progress** | The expert has started working on the ticket                                            |
| The ticket is **Closed**                 | The ticket has been resolved                                                            |
| A feedback request is sent               | A link to rate the support — see [Feedback links](#feedback-links-by-whatsapp-or-email) |

These messages also appear in the **WhatsApp Messages** area of the ticket.

![Ticket with the automatic assigned, resolved and feedback messages shown in the WhatsApp Messages area](./images/whatsapp-ticket-auto-messages.png)

_Figure 4 — the automatic updates in the ticket's **WhatsApp Messages** area._

![The customer's WhatsApp showing the assigned and resolved updates](./images/whatsapp-customer-auto-messages.png)

_Figure 5 — the same updates on the customer's phone._

## The 24-hour rule

WhatsApp only lets you send a normal message while the customer's conversation
is active. You can send messages **within 24 hours of the customer's last
message**. After that, sending a message gives an error.

To get the conversation going again, send a template with **Send Template**
(for example the conversation invitation above). A template is allowed at any
time. Once the customer replies, you can send normal messages again for the
next 24 hours.

The rule applies to every message the system sends on your behalf as well. For
example, a ticket update is not delivered by WhatsApp if the customer has not
written for more than 24 hours.

:::note
If a message will not send, check when the customer last wrote to you on
WhatsApp. If it was more than 24 hours ago, use **Send Template** instead.
:::

## Feedback links by WhatsApp or email

When a ticket is closed, the feedback link is sent in the way the customer
contacted you:

- if the ticket has a WhatsApp chat, the link is sent by WhatsApp;
- otherwise it is sent by email.

If the ticket has neither, no request is sent and a note says so in the
history. To choose whether the request is sent automatically, and after how
long, see [Helpdesk Settings](./helpdesk-settings.md#customer-feedback). To
send it by hand, use **Send Feedback Request** — see
[Working a Ticket](./working-a-ticket.md#after-a-ticket-is-closed).

WhatsApp feedback links follow the 24-hour rule. If the customer has not
written in the last 24 hours, the link is **not** sent by WhatsApp and you do
not get an error, so check the **Feedback Requests** list if a customer says
they did not receive it. A reminder, if one is sent, says the company would
still like their feedback.

If the customer has already rated the ticket, sending the request again shows
**The customer has already submitted feedback for this ticket**.

### What the customer sees by email

When the feedback request goes by email, the customer receives a message with
the subject **Rate your experience** followed by the ticket subject. It says
the ticket has been resolved and asks for a moment of their time. The
**Rate Your Experience** button opens the feedback form.

![Email on a phone with the subject Rate your experience and a Rate Your Experience button](./images/feedback-request-email.png)

_Figure 6 — the feedback request email on the customer's phone._

The form is titled **How did we do?**. The customer picks a rating from
**Poor**, **Fair**, **Average**, **Good** or **Excellent**, can add comments
under **Share your thoughts**, and taps **Submit Feedback**.

![Support ticket feedback form with five rating buttons from Poor to Excellent, a comments box and the Submit Feedback button](./images/feedback-form.png)

_Figure 7 — the feedback form, with **Excellent** selected._

After the customer submits, a page thanks them for their feedback and offers a
**Back to the Homepage** link. The rating and comment then appear in the
**Feedback Requests** list — see [Working a Ticket](./working-a-ticket.md#the-ticket-lists).

![Thank you for your feedback page with a Back to the Homepage link](./images/feedback-thank-you.png)

_Figure 8 — the page the customer sees after submitting._

## Messages you may see

| Message                                                                                    | What it means                                  | What to do                                       |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------ |
| **Cannot reply. Last message was received more than 24 hours ago. Send template instead.** | The customer last wrote more than 24 hours ago | Click **Send Template**                          |
| **Cannot send message. No message is received from the user yet. Send template instead.**  | The customer has not written on WhatsApp yet   | Click **Send Template** and wait for their reply |
| **No open ticket found for the user. Please send template to open a ticket.**              | The chat has no open ticket                    | Send a template to start again                   |
| **Partner … is blocked for sending and recieving whatsapp messages.**                      | **Block Customer** is on for this customer     | Ask your team manager to unblock the customer    |
| **Cannot attach more than one file.**                                                      | You attached more than one file to a message   | Send the files one at a time                     |

## Related pages

- [Working a Ticket](./working-a-ticket.md): stages, buttons and closing a ticket.
- [Creating a Ticket](./creating-a-ticket.md): the customer's email and phone fields, **AI Mode** and **Block Customer**.
- [Helpdesk Settings](./helpdesk-settings.md#customer-feedback): sending the feedback form by WhatsApp or email.
