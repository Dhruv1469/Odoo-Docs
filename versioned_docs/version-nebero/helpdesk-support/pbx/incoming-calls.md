---
title: Incoming Calls
sidebar_label: Incoming Calls
sidebar_position: 2
description: What happens in Odoo when a customer calls in — the live call card, the wrap-up form and the recording, field by field.
---

# Incoming Calls

When a customer calls our number, a live call card pops up in Odoo at the
same moment your phone (Zoiper) rings — no need to refresh or switch
screens. The card follows the call through four stages automatically:
**Ringing**, **Answered**, **Wrap-up**, and finally **Saved**. This page
walks through each stage and what you're expected to do at each one.

## Call stages at a glance

| Stage                      | What triggers it                               | What you do                                               |
| -------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| **Ringing**                | The PBX starts ringing your extension          | Pick up on your phone client (Zoiper)                     |
| **Answered / In progress** | You (or the customer, for outbound) pick up    | Talk; optionally fill in caller details as you go         |
| **Ended**                  | Either side hangs up                           | Nothing — Odoo switches the card to wrap-up automatically |
| **Wrap-up**                | The call has ended                             | Finish the notes before the countdown runs out            |
| **Submitted / locked**     | The wrap-up window closes, or you submit early | Nothing — the record is now read-only                     |

## Step 1 — The call rings

The customer calls our number. Your Zoiper client rings, and a dark
**Incoming call** card appears top-right in Odoo showing the caller number
and a **Ringing...** status.

![Incoming call card next to the Zoiper softphone, both showing the same incoming call](./images/pbx-incoming-call-card.png)

_Figure 1 — the card appears the moment the call starts ringing, matching
what Zoiper shows._

| Field on the card  | Meaning                                                                  |
| ------------------ | ------------------------------------------------------------------------ |
| Caller name/number | Who's calling, if known, or otherwise the raw caller ID number           |
| Destination        | Which of our numbers/extensions the call is ringing on                   |
| Status             | **Ringing...** until it's picked up                                      |
| Hang Up            | Rejects the call from Odoo — normally you'll answer on the phone instead |

Pick up the call **on your phone client**, not from the card — the card
tracks and displays the call, it doesn't answer it for you. Only the owner
of the called extension (plus managers) sees the card for that call; if a
queue is set up, everyone in the queue sees it at once, and whoever picks
up first "claims" it.

## Step 2 — The call connects

Once you pick up, the card switches to **Call in progress** with a live
timer, plus **Mute**, **Hold** and **Hang Up** buttons — so you can control
the call from Odoo as well as from Zoiper. Click **Full details** to open
the call form and fill in caller information while the call is still live.

![Live PBX Call form open during an ongoing call, with the in-progress mini card top right](./images/pbx-call-in-progress.png)

_Figure 2 — the call form can be filled in while the call is still going;
the mini card keeps tracking duration and can hang up from Odoo too._

The full call form is split into two halves:

| Section    | Fields                                                                                                                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Call**   | Destination Number, Answered At, Live Duration (sec), On Hold, Muted                                                          |
| **Caller** | Caller Name, Caller User ID/Reference, Caller Phone (confirmed), Partner, Handled By, plus any custom fields your admin added |

Fill in whatever fields your admin has configured — Caller Name, Caller
User ID/Reference, any custom fields, and free-text notes. None of this is
required to keep the call going; it's purely for your own record-keeping
and for whoever looks the call up later.

![Wrap-up fields being filled in while the call is still live](./images/pbx-wrapup-filling.png)

_Figure 3 — fields and notes can be entered before the call even ends. Each
change is saved as you go, so nothing is lost if the call ends abruptly._

## Step 3 — Wrap-up

When the call ends, the card switches to **Wrap-up** with a countdown (2
minutes by default, configurable by an admin per call type). Use this time
to finish the notes — the form **auto-saves** while you type, so there's no
separate "save" step to remember during this window.

![Wrap-up card showing a countdown timer](./images/pbx-wrapup-countdown.png)

_Figure 4 — the countdown gives you time to complete the wrap-up notes
before the form locks. The green bar shrinks as time runs out._

When the countdown finishes (or you submit early), the form locks and
shows **Saved**.

![Wrap-up saved confirmation card](./images/pbx-wrapup-saved.png)

_Figure 5 — once saved, the wrap-up form becomes read-only._

:::note[Locked forms]
A submitted wrap-up form is read-only to protect the call record from
being edited after the fact. If a correction is genuinely needed, ask a
manager — managers can wrap up or reopen any call.
:::

:::tip[Don't worry about the clock]
If you close the browser tab or navigate away during wrap-up, your notes
already typed are kept — the auto-save already wrote them. You only lose
notes you haven't typed yet once the countdown reaches zero.
:::

## Step 4 — The saved call record

The call is now saved under **PBX ▸ Calls**, with Form Status **Submitted

- form locked (read-only)**.

![Call record showing the locked wrap-up form, CDR section and recording status](./images/pbx-call-record-locked.png)

| Section            | What it contains                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| **Call**           | Timings (First Event, Ringing At, Answered At, Ended At), Duration, Disposition, Wrap-up Window, Form Status |
| **Caller Details** | Everything filled in during wrap-up, now locked                                                              |
| **Notes**          | The free-text notes entered during the call/wrap-up                                                          |
| **CDR (from PBX)** | Call Detail Record data — a **Fetch CDR** button if it hasn't synced yet                                     |
| **Recording**      | Recording Status, and Play/Download once available                                                           |
| **Events**         | The raw sequence of PBX webhook events behind this call                                                      |

If the PBX recorded the call, the recording appears shortly after — a
background job keeps checking until it's ready, so it's normal to see
**Recording Pending** immediately after the call ends.

![Call record with Recording Available, Play and Download buttons](./images/pbx-recording-available.png)

_Figure 6 — once fetched, recordings can be played inline or downloaded as
a `.wav` file._

## Incoming call flow

```mermaid
flowchart LR
    A[Customer calls] --> B[Zoiper rings + card appears]
    B --> C[Agent picks up]
    C --> D[Call in progress]
    D --> E[Call ends]
    E --> F[Wrap-up countdown]
    F --> G[Form locked + saved]
    G --> H[Recording attached later]
```

## Troubleshooting

| Situation                              | Likely reason                                                                                                                    |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| No card appeared for a call I answered | Your PBX Extension (or Work Phone) isn't set, or the call went to a different extension/queue                                    |
| Card stayed on "Calling…" indefinitely | The PBX didn't report the end of the call; a background job clears stuck calls within a couple of minutes                        |
| Wrap-up form won't accept edits        | The countdown already finished and the form is locked — ask a manager if a correction is needed                                  |
| Recording never shows up               | Recording may not be enabled on that extension/queue, or the PBX hasn't produced the file yet — check back later or ask an admin |

## Related pages

- [PBX Calls Overview](./overview.md)
- [Outgoing Calls](./outgoing-calls.md)
- [Call History & Recordings](./call-history.md)
