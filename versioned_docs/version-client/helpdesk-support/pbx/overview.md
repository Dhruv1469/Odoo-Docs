---
title: PBX Calls — Overview
sidebar_label: PBX Calls Overview
sidebar_position: 1
description: How Odoo connects to the phone system (PBX) — live call cards, the dashboard, call history and who sees what.
---

# PBX Calls — Overview

Odoo is connected to our phone system (PBX). Every call — to us or from us —
raises a **live call card** in Odoo and is saved to a call history you can
review afterwards. Think of it as a call-center screen built into Odoo: you
see the call come in, talk, and see the wrap-up, all without leaving the
app or switching to a separate phone system dashboard.

The integration is built around one idea: the PBX is the source of truth
for what's happening on the phones, and it tells Odoo about it as it
happens. Odoo doesn't poll the PBX every few seconds — the PBX pushes each
state change (ringing, answered, ended) to Odoo the moment it occurs, which
is why the cards feel instant.

## At a glance

| Item         | Value                                                               |
| ------------ | ------------------------------------------------------------------- |
| Module       | Helpdesk Support ▸ PBX                                              |
| Audience     | Agents, team leads, administrators                                  |
| Covers       | Live call cards, wrap-up notes, dashboard, call history, recordings |
| Phone client | Zoiper (softphone) — handles the audio; Odoo tracks the call        |
| Data source  | PBX webhook events, plus a once-a-minute safety sync                |

## How it works

1. A call happens (incoming or outgoing) on the PBX.
2. The PBX sends Odoo a webhook event for every stage of the call — routed,
   ringing, answered, ended — and Odoo shows a live card in the top-right
   corner within about a second, updating in real time as the call
   progresses.
3. After the call ends, a short **wrap-up window** lets you add notes
   before the record locks itself for good.
4. Every call — with timing, duration, notes and recording (if available)
   — is saved under **PBX ▸ Calls**, and rolled up into the **PBX
   Dashboard** for reporting.

If the internet lags or a webhook is missed, a background sync job runs
every minute and catches up automatically — so the card might appear a
moment late, but the call is always recorded in the history either way.

![PBX Dashboard showing today's total, answered and missed calls, answer rate, calls per hour and recent call history](./images/pbx-dashboard.png)

_Figure 1 — the PBX Dashboard gives a quick overview of today's call
volume, answer rate and recent calls._

## Reading the dashboard

The dashboard (**PBX ▸ Dashboard**) is the first place to check call
volume and quality for a period. It's built from five KPI tiles, a calls
per hour chart, a disposition breakdown, a per-extension table and a
recent-calls feed.

### KPI tiles

Each tile is also a filter — click one to highlight only that segment on
the chart below it.

| Tile                | What it shows                                                                           |
| ------------------- | --------------------------------------------------------------------------------------- |
| **Total Calls**     | All calls logged for the selected period, incoming and outgoing combined                |
| **Answered**        | Calls that reached someone (agent picked up, or the customer answered an outbound call) |
| **Missed**          | Calls that rang but were never answered, on either side                                 |
| **Answer Rate**     | Answered ÷ Total, as a percentage                                                       |
| **Avg Call Length** | Average duration of answered calls (minutes:seconds)                                    |

### Period filters

| Filter         | Range covered                    |
| -------------- | -------------------------------- |
| **Today**      | From midnight to now             |
| **This Week**  | Current calendar week            |
| **This Month** | Current calendar month           |
| **Last Month** | The full previous calendar month |

### Chart and panels

| Panel                    | What it's for                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Calls per Hour / Day** | Bar chart of answered vs. missed calls, by hour for short periods or by day for longer ones                                                             |
| **By Disposition**       | Breakdown of the exact reason each call ended a certain way — see [Call dispositions](./call-history.md#call-dispositions) for the full list of reasons |
| **Top Extensions**       | Which extensions handled the most calls, and their individual answered/missed split                                                                     |
| **Recent Calls**         | The latest calls (last 2 days), with a shortcut to the full call history                                                                                |

## The PBX menu

![PBX menu open showing Events, Calls, Dashboard, Make Outbound Call, Gateways, Extensions and Call Form Fields](./images/pbx-menu.png)

| Menu item              | What it's for                                                                 | Who typically uses it     |
| ---------------------- | ----------------------------------------------------------------------------- | ------------------------- |
| **Dashboard**          | KPI overview — total/answered/missed calls, answer rate, calls per hour       | Everyone                  |
| **Calls**              | Full call history with all details, filters and recordings                    | Everyone (scoped by role) |
| **Make Outbound Call** | Place a call from Odoo through your own extension                             | Agents                    |
| **Events**             | Raw PBX webhook events, one row per state change — useful for troubleshooting | Admins                    |
| **Gateways**           | The trunks the PBX can send calls out through, synced automatically           | Admins                    |
| **Extensions**         | Every extension known to the PBX, synced automatically                        | Admins                    |
| **Call Form Fields**   | Customize the fields agents fill in on the wrap-up form                       | Admins                    |

## Who sees what

| Role                  | What they see                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| **Agent (Own Calls)** | Only calls involving their own extension (or queues they belong to), plus any calls **they** placed |
| **Manager**           | Every call in the system, and can wrap up any agent's call on their behalf                          |

:::note[Your "own extension"]
This is what the admin set on your user record (PBX tab) or your
employee's **Work Phone**. Odoo uses it for two things at once: matching
incoming calls to your card, and choosing which line your outgoing calls
are placed from. See [PBX Setup & Administration](./setup-admin.md#per-user-setup)
for how it's configured.
:::

## Calling a customer from a ticket

You can also start a call from a ticket: open it and click **Call Customer**. The call is placed to the **Phone** number on the ticket, from your own extension.

:::note[Extension not registered]
If your extension is missing or not registered on the PBX, a window appears: "Validation Error — Extension is not registered." Ask an administrator to set your extension — see [PBX Setup & Administration](./setup-admin.md#per-user-setup).
:::

See [Working a Ticket](../tickets/working-a-ticket.md) for the other ticket buttons.

## Related pages

- [Incoming Calls](./incoming-calls.md) — the live card, wrap-up and recording, step by step.
- [Outgoing Calls](./outgoing-calls.md) — placing a call from Odoo.
- [Call History & Recordings](./call-history.md) — the full Calls list, filters, columns and disposition reasons.
- [PBX Setup & Administration](./setup-admin.md) — one-time configuration and per-user setup.
