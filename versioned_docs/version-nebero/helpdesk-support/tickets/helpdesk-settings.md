---
title: Helpdesk Settings
sidebar_label: Helpdesk Settings
sidebar_position: 9
description: The administrator settings that decide how tickets are assigned, whether agents must hand over tickets when they check out, when customer feedback is sent, and how check-in syncs with attendance.
---

# Helpdesk Settings

This page is for administrators. These settings change how Helpdesk Support
behaves for everyone, so they are not fixed: you choose each option to suit
your team.

**Navigation:** App menu ▸ Settings ▸ Helpdesk (in the list on the left)

Change the options, then click **Save** at the top left.

## Ticket Assignment

**Ticket Assignment Method** decides how the **Responsible** agent is chosen
when a ticket is created and not assigned by hand. Automatic assignment only
considers users who are checked in — see
[Getting Started](./getting-started.md#check-in-and-check-out).

![Helpdesk settings showing Ticket Assignment, Ticket Handover Policy and the start of Customer Feedback](./images/helpdesk-settings-assignment.png)

_Figure 1 — the first sections of the Helpdesk settings: **Ticket Assignment** and **Ticket Handover Policy**._

| Option                           | What it does                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Least Loaded User**            | Assigns the ticket immediately to the checked-in user with the fewest open tickets                      |
| **Keep Rotating Until Assigned** | Rotates the ticket between checked-in users until someone takes ownership                               |
| **Rotate Then Escalate**         | Automatically assigns the ticket to the team leader after the configured time if it is still unassigned |

Pick one. The agent who receives the ticket gets a notification — see
[Automatic assignment](./creating-a-ticket.md#automatic-assignment).

## Ticket Handover Policy

**Require Ticket Handover on Check Out** is a choice you make, not a fixed
rule.

| Setting | What happens when an agent checks out with open tickets                                               |
| ------- | ----------------------------------------------------------------------------------------------------- |
| **On**  | The agent must reassign every open ticket to a teammate (a "buddy") before the check-out goes through |
| **Off** | The agent can check out with the tickets still in their name                                          |

Turn it **On** if tickets must never be left with someone who has gone off
shift. Turn it **Off** if agents may keep their own tickets until their next
shift. What agents see in each case is described in
[Checking out with open tickets](./getting-started.md#checking-out-with-open-tickets).

## Customer Feedback

![Helpdesk settings showing Customer Feedback and Attendance Sync](./images/helpdesk-settings-feedback-attendance.png)

_Figure 2 — the **Customer Feedback** and **Attendance Sync** sections._

| Setting                                     | What it does                                                                                                                                                                                                   |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Auto Send Feedback Form On Ticket Close** | When on, the customer's feedback form link is sent automatically (WhatsApp or email) every time a ticket is closed. When off, agents use the **Send Feedback Request** button on the ticket to send it by hand |
| **Send Feedback After (HH:MM)**             | Delays the automatic request by this interval after the ticket is closed, for example `00:10` for 10 minutes or `01:30` for 1 hour 30 minutes. Set it to `00:00` to send immediately                           |

## Website Support Tickets

Two settings in the **Website** section decide who can see support tickets on
the website and which team is used by default.

**Navigation:** App menu ▸ Settings ▸ Website ▸ General

![Website General settings showing Visible Support Ticket with two options and Default Support Team](./images/settings-website-support-ticket.png)

_Figure 3 — the **Visible Support Ticket** and **Default Support Team** settings._

| Setting                    | What it does                                                                                          |
| -------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Visible Support Ticket** | Choose **Support Ticket For All Public User** or **Support Ticket For Login User**. Pick one          |
| **Default Support Team**   | The team used by default for support tickets from the website, for example **Technical Support Team** |

## Attendance Sync

**Auto Sync Helpdesk Check-In/Out with Attendance** links Helpdesk
check-in and check-out with the attendance record, in both directions:
punching in or out on the attendance machine checks the user in or out in
Helpdesk, and checking in or out in Helpdesk marks the attendance.

Choose which events are synced:

- **Disabled**
- **Check-In Only**
- **Check-Out Only**
- **Check-In and Check-Out**

You can review the resulting log under
[Check-in Status](./teams-and-members.md#check-in-status).
