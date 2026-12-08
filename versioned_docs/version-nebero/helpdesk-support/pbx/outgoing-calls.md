---
title: Outgoing Calls
sidebar_label: Outgoing Calls
sidebar_position: 3
description: Place an outbound call to a customer from Odoo through the PBX, and what the card and wrap-up look like on that side.
---

# Outgoing Calls

Place a call to a customer directly from Odoo instead of dialing manually
on your phone. Outgoing calls use the same PBX trunk, the same live-card
mechanism and the same wrap-up flow as incoming calls — the only real
difference is who starts the call and what the very first second looks
like.

## Two ways to place an outbound call

| Method                       | Where it lives               | Typical use                                        |
| ---------------------------- | ---------------------------- | -------------------------------------------------- |
| **PBX ▸ Make Outbound Call** | PBX app menu                 | Ad-hoc calls to any external number                |
| **Call Customer** button     | On a support ticket / record | Calling the customer already linked to that ticket |

Both go through the exact same settings — same trunk (Gateway UUID), same
API credentials — configured once under
[General Settings](./setup-admin.md#nexbro-pbx-api). Whichever one you
use, the resulting call is recorded the same way in
[PBX ▸ Calls](./call-history.md).

## Step 1 — Open Make Outbound Call

**Navigation:** PBX ▸ Make Outbound Call

Your extension is picked automatically from your login account — nothing
to type for it, same as a phone: you can only call from your own line. If
you see _"Your PBX extension is not set"_, ask an admin to set your
[PBX Extension or Work Phone](./setup-admin.md#per-user-setup).

## Step 2 — Enter the number and call

| Field                  | What to enter                                                          |
| ---------------------- | ---------------------------------------------------------------------- |
| **Destination Number** | The full external number to dial, e.g. `9876543210`. No prefix needed. |

Click **Call**. The call is placed through the PBX exactly like the **Call
Customer** button on a support ticket — same settings, same trunk, same
recording behaviour.

:::warning[Internal calls]
Extension-to-extension calls cannot be placed from here — the PBX doesn't
allow it. Use the desk phone for internal calls.
:::

## Step 3 — Follow the card

A card appears **instantly** — before the other phone even starts ringing
— showing **Outgoing call / Calling...**, the destination number and your
extension.

| Card stage           | What it shows                                                     |
| -------------------- | ----------------------------------------------------------------- |
| **Calling...**       | Waiting for the other party to answer                             |
| **Call in progress** | Live timer, Mute / Hold / Hang Up — identical to an incoming call |
| **Wrap-up**          | Same countdown and auto-save behaviour as an incoming call        |

Once the customer answers, everything behaves exactly like an incoming
call: **Call in progress** with a live timer, then the same **wrap-up**
countdown once the call ends. See
[Incoming Calls](./incoming-calls.md#step-2--the-call-connects) for
screenshots of what those stages look like and which fields the wrap-up
form contains.

:::note[No ringtone]
No ringtone plays in the browser for your own outgoing call — your phone
client (Zoiper) handles the sound, since it's the device actually placing
the call.
:::

## If the call isn't answered

Outbound calls can end up missed just like inbound ones — the customer
doesn't pick up, their line is busy, or the call fails to route. The
resulting record still lands in [PBX ▸ Calls](./call-history.md) with a
**Missed** state and a specific **Disposition** explaining why, for
example _"The call was not answered in time."_ or _"The called party is
currently busy."_ See
[Call dispositions](./call-history.md#call-dispositions) for the full
list of reasons you might see.

## Outgoing call flow

```mermaid
flowchart LR
    A[PBX - Make Outbound Call] --> B[Enter destination number]
    B --> C[Click Call]
    C --> D[Card shows Calling...]
    D --> E{Customer answers?}
    E -->|Yes| F[Call in progress]
    F --> G[Call ends - Wrap-up]
    E -->|No| H[Missed - disposition recorded]
```

## Related pages

- [PBX Calls Overview](./overview.md)
- [Incoming Calls](./incoming-calls.md)
- [Call History & Recordings](./call-history.md)
