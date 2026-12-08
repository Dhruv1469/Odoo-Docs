---
title: Call History & Recordings
sidebar_label: Call History
sidebar_position: 4
description: Find past calls, understand every column and state, filter by direction or status, and play or download recordings.
---

# Call History & Recordings

Every call — incoming and outgoing — lands in one list under **PBX ▸
Calls**. It's the same data shown on the [PBX Dashboard](./overview.md#reading-the-dashboard),
just at the level of a single call instead of a rolled-up KPI.

## The Calls list

**Navigation:** PBX ▸ Calls

![PBX Calls list showing direction, caller and destination numbers, state and timings](./images/pbx-calls-list.png)

_Figure 1 — Direction is color-coded: **incoming** (blue) and **outgoing**
(green)._

### Column reference

| Column                                  | Notes                                                                           |
| --------------------------------------- | ------------------------------------------------------------------------------- |
| **Direction**                           | _incoming_ (blue) or _outgoing_ (green); blank for internal/unclassified events |
| **Caller Number**                       | The number that initiated the call                                              |
| **Caller Name**                         | Filled in during wrap-up, if the agent entered one                              |
| **Customer**                            | The linked customer/partner, if one was set or matched                          |
| **Caller User ID / Reference**          | Free-text ID or reference entered by the agent, if used                         |
| **Destination Number**                  | The number or extension that was called                                         |
| **State**                               | Where the call is in its lifecycle — see table below                            |
| **Ringing At / Answered At / Ended At** | Timestamps for each stage the call reached                                      |
| **Duration**                            | Call length in seconds, once known                                              |
| **Wrap-up Window (s)**                  | How long the agent had to complete the wrap-up form                             |
| **Agent**                               | Who handled the call, if matched to a user                                      |

### Call states

| State        | Meaning                                                        |
| ------------ | -------------------------------------------------------------- |
| **Routed**   | The PBX has accepted the call and is deciding where to send it |
| **Ringing**  | The destination extension/number is ringing                    |
| **Answered** | Someone picked up; the call is live                            |
| **Ended**    | The call finished normally, on either side                     |
| **Missed**   | The call rang but was never answered                           |

Use the filters for **Incoming** / **Outgoing**, call state, or **Today**,
and open any call to see its full details, wrap-up notes, recordings and
raw PBX events.

## Opening a single call

![Detail form of a single call showing caller number, destination, timings and status](./images/pbx-call-record-example.png)

_Figure 2 — each record shows the caller, destination, timings and who
handled the call, along with call-flow stages at the top (Routed ▸ Ringing
▸ Answered ▸ Ended / Missed)._

Besides the fields already in the list, the full form also shows:

| Field/section       | Details                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------- |
| **Call UUID**       | The PBX's unique identifier for the call — useful when cross-referencing logs            |
| **Disposition**     | The specific reason the call ended the way it did — see below                            |
| **On Hold / Muted** | Whether either was used during the call                                                  |
| **CDR (from PBX)**  | Call Detail Record; use **Fetch CDR** to pull it manually if it hasn't synced            |
| **Recording**       | Status, plus Play/Download once the file is available                                    |
| **Events**          | The raw sequence of webhook events (routed, ringing, answered, hangup…) behind this call |

## Call dispositions

The **Disposition** field explains, in plain language, exactly why a call
ended the way it did. This is the same data shown in the dashboard's **By
Disposition** panel. The most common reasons seen in practice are:

| Disposition                                                          | What it means                                                              |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Call was terminated normally by either party.                        | A normal, complete call — either side simply hung up                       |
| The call was not answered in time.                                   | Rang out — nobody picked up within the ring timeout                        |
| No response from the called party, phone might not be ringing.       | The destination didn't respond at all; possibly unreachable                |
| The called party is currently busy.                                  | Destination line was busy                                                  |
| Call was canceled by the originator before it was answered.          | The caller hung up before anyone picked up                                 |
| Temporary issue preventing call from completing.                     | A transient PBX/network issue interrupted call setup                       |
| Call attempt lost to another parallel call setup.                    | Two call attempts collided (e.g. simultaneous ring attempts)               |
| The destination number is temporarily unavailable or out of service. | The number itself couldn't be reached at that moment                       |
| Call failed due to a routing problem in the exchange or network.     | A routing/trunk issue on the PBX or carrier side                           |
| Call dropped because the system or server is shutting down.          | The PBX itself restarted or shut down mid-call                             |
| Call could not be completed within the allotted time.                | The call setup exceeded its allowed time window                            |
| auto-ended / auto-missed (not in ongoing calls)                      | Odoo's own safety sync closed out a call the PBX never confirmed ending on |

:::tip
If a particular disposition suddenly spikes on the dashboard — for example
a run of "routing problem" or "shutting down" entries — it usually points
to a PBX-side issue rather than anything agents are doing wrong. Flag it to
an admin.
:::

## Recordings

If the PBX recorded the call, the call form shows **Recording Available**
with **Play** (listen inside Odoo) and **Download**. Recordings can take a
short time to appear after the call ends — a background job keeps retrying
until the PBX has them, so a fresh call will usually show **Recording
Pending** for a little while first. See
[Incoming Calls](./incoming-calls.md#step-4--the-saved-call-record)
for a walkthrough of a recording becoming available.

| Recording status        | Meaning                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Recording Pending**   | The PBX hasn't produced the file yet; Odoo will keep checking                                                          |
| **Recording Available** | The file is ready to play or download                                                                                  |
| **Recording Error**     | The PBX returned an error (for example `HTTP 500`) when Odoo asked for the file — check with an admin if this persists |

## Common questions

| Situation                         | Why                                                                                                  |
| --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| I didn't get the card for my call | Your extension isn't set (ask admin), or the call went to a different extension/queue                |
| Call shows 00:00 duration         | The PBX sometimes reports duration late; the sync fills it in within a minute                        |
| Card stuck on "Calling…"          | The call ended in a way the PBX didn't report; a background job clears it within a couple of minutes |
| I can't see a teammate's call     | Normal — agents only see their own calls; managers see all                                           |
| Wrap-up form is read-only         | The countdown finished, or the form was already submitted                                            |
| Recording Status shows an error   | The PBX failed to return the file — usually resolves on retry; escalate to an admin if it doesn't    |

## Related pages

- [PBX Calls Overview](./overview.md)
- [Incoming Calls](./incoming-calls.md)
- [Outgoing Calls](./outgoing-calls.md)
- [PBX Setup & Administration](./setup-admin.md)
