---
title: PBX Setup & Administration
sidebar_label: Setup & Administration
sidebar_position: 5
description: One-time PBX connection settings, per-user extensions, access rights, reference data, background sync jobs and the wrap-up form fields.
---

# PBX Setup & Administration

This page is for administrators setting up or maintaining the PBX
integration. It covers the one-time company settings, per-user
configuration, access rights, the data that syncs automatically from the
PBX, and how to customize the wrap-up form.

## How the pieces fit together

There are three moving parts, and each has its own settings:

| Part                       | Lives where                         | Purpose                                                                           |
| -------------------------- | ----------------------------------- | --------------------------------------------------------------------------------- |
| **Nexbro PBX API**         | Settings ▸ General Settings         | Lets Odoo call _out to_ the PBX — placing outbound calls, fetching CDR/recordings |
| **PBX Events webhook**     | Settings ▸ PBX Events               | Lets the PBX call _in to_ Odoo — every live card and state change                 |
| **Per-user PBX Extension** | Settings ▸ Users ▸ (user) ▸ PBX tab | Matches calls and cards to the right person                                       |

Get the first two right once at the company level, then set the third for
every employee who takes or makes calls.

## One-time company settings

### Nexbro PBX API

**Navigation:** Settings ▸ General Settings ▸ Nexbro PBX

These are the credentials of the PBX's admin API. They power outbound calls
(both the support-ticket "Call Customer" button and PBX ▸ Make Outbound
Call) and the PBX sync features (CDR, recordings, ongoing-call status).

| Field                             | What to put                                                 |
| --------------------------------- | ----------------------------------------------------------- |
| **API URL**                       | The PBX admin API base address, ending in `/admin/api/`     |
| **Gateway UUID**                  | The outbound trunk (gateway) calls must go through          |
| **API Key**                       | The PBX API key (`X-API-KEY` header)                        |
| **Caller ID Number** _(optional)_ | Number shown to the called party, if overriding the trunk's |
| **Auth Token** _(optional)_       | Bearer token, only if the PBX requires it                   |

:::warning
If these are empty, outbound calls fail with _"Nexbro configuration
missing. Contact administrator."_ — that's the only place to fix it.
:::

### PBX Events settings

**Navigation:** Settings ▸ PBX Events

| Field                         | What it does                                                                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Webhook Token**             | Shared secret the PBX must send with every event, as header `X-PBX-Token` or as `token` in the body. **Set this** — while empty, anyone can POST fake calls  |
| **Webhook Allowed IPs**       | Extra safety: comma-separated IPs allowed to POST (the PBX server's IP, e.g. `10.1.1.144`). Other IPs get `403`. Empty = no restriction                      |
| **Nexbro API base URL + key** | For recordings / ongoing-call sync / CDR import. Falls back to the General Settings values if left empty — usually you don't need to fill this in separately |
| **Skip TLS verification**     | Tick only if the PBX uses a self-signed HTTPS certificate                                                                                                    |

### Tell the PBX where to send events

The PBX must be configured to POST its call events to:

```
http://10.1.1.244:8090/pbx/events
```

with the Webhook Token above, and from the PBX's own IP listed in **Webhook
Allowed IPs**. This is the single wire between the PBX and Odoo — every
live card, state change and wrap-up trigger comes from this webhook. If
this URL, token or IP is wrong, calls still work on the phones but Odoo
shows nothing — until the 1-minute safety sync catches up.

## How the system stays in sync

Two mechanisms keep Odoo's call data current, and it's worth knowing both
so you can tell which one to check when something looks stale.

| Mechanism                    | Frequency              | What it does                                                                                                        |
| ---------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Webhook (instant)**        | Real time, per event   | The PBX notifies Odoo the moment a call is routed, rings, is answered, or ends — this is what drives the live cards |
| **Safety sync (background)** | Every minute           | Syncs ongoing calls, picks up anything the webhook missed, fetches CDR data, and retries missing recordings         |
| **Extensions/Gateways sync** | Hourly, plus on demand | Refreshes the reference lists of extensions and trunks from the PBX                                                 |

Because of the safety sync, a dropped webhook is self-healing — worst case,
a card appears up to a minute late, or a stuck "Calling…" call is
auto-closed a minute or two after it actually ended.

## Per-user setup

**Navigation:** Settings ▸ Users ▸ (open a user) ▸ PBX tab

| Field                       | What to put                                         |
| --------------------------- | --------------------------------------------------- |
| **PBX Extension**           | The extension belonging to this person, e.g. `2020` |
| **PBX Queues** _(optional)_ | Queues/ring-groups this person belongs to (tags)    |

This one field drives three things at once:

| Drives                                                    | How                                                        |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| Which incoming calls raise this person's card             | Odoo matches the destination extension/queue to this field |
| Which calls they can see in PBX ▸ Calls (Own Calls users) | Same matching, applied to the list/history view            |
| Which line their outgoing calls are placed from           | Shown as "from ext. …" on their outgoing card              |

:::tip[Fallback]
If **PBX Extension** is empty, Odoo automatically uses the employee's
**Work Phone** instead (Settings ▸ Employees). Set one or the other — not
both if they differ. A user with neither set sees _"Your PBX extension is
not set"_ when trying to place a call, and gets no cards.
:::

## Access rights

**Navigation:** Settings ▸ Users ▸ (user) ▸ Access Rights

| Group                 | Effect                                                                       |
| --------------------- | ---------------------------------------------------------------------------- |
| **PBX Events ▸ User** | Can see the PBX menus                                                        |
| **User (Own Calls)**  | Only sees calls involving their own extension/queues, plus calls they placed |
| **Manager**           | Sees all calls and events, can wrap up anyone's call                         |

Give agents _User (Own Calls)_; give supervisors/team leads _Manager_. See
[Access Rights](../../administration/access-rights.md) for how this fits into
the rest of Odoo's permission model.

## Reference data — Gateways & Extensions

**Navigation:** PBX ▸ Gateways / PBX ▸ Extensions

These sync automatically from the PBX (hourly cron, plus on demand) and are
rarely edited by hand.

| Used for                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------- |
| Blocking internal extensions in Make Outbound Call (the PBX can't originate internal calls — the desk phone is for that)         |
| Showing which extension a number belongs to, in call records                                                                     |
| Listing available gateways for reference (informational — the actual outbound trunk is the **Gateway UUID** in General Settings) |

![Gateways list showing Dinstar, SipTrunk-Eu and grandstream with Default Gateway toggles](./images/pbx-gateways-list.png)

_Figure 1 — the actual outbound trunk used for calls is the **Gateway
UUID** set in General Settings, not the "Default Gateway" toggle shown
here._

| Gateway field       | Meaning                                                                        |
| ------------------- | ------------------------------------------------------------------------------ |
| **Gateway**         | Display name of the trunk, as configured on the PBX                            |
| **Gateway UUID**    | The PBX's unique ID for this trunk — match this against General Settings       |
| **Default Gateway** | Informational toggle synced from the PBX; not what Odoo actually dials through |
| **Last Seen At**    | Last time the PBX confirmed this gateway was reachable                         |
| **Still On PBX**    | Whether the gateway is currently configured on the PBX                         |

## Customizing the wrap-up form

**Navigation:** PBX ▸ Call Form Fields

Add extra fields to the caller-details form agents fill in during wrap-up —
for example a free-text "caller address" field, specific to how your team
works.

![Call Form Fields list with a new "caller address" text field being added](./images/pbx-call-form-fields.png)

_Figure 2 — new fields appear on every agent's wrap-up form as soon as
they're saved._

| Column               | What it controls                                             |
| -------------------- | ------------------------------------------------------------ |
| **Field Label**      | The label agents see on the wrap-up form                     |
| **Field Type**       | Currently Text; other types may be added over time           |
| **Required**         | Whether the wrap-up can be submitted without a value         |
| **Active (show...)** | Uncheck to hide a field without deleting its historical data |

:::note
Fields you add here apply to every agent's wrap-up form going forward —
there isn't a per-team or per-queue variant. Keep the list short so the
form stays quick to fill in during a live call.
:::

## Verification checklist

| Step | Check                                                                                                   |
| ---- | ------------------------------------------------------------------------------------------------------- |
| 1    | General Settings: API URL, Gateway UUID and API Key filled in                                           |
| 2    | Settings ▸ PBX Events: Webhook Token set, PBX IP in Allowed IPs                                         |
| 3    | PBX side configured to POST events to Odoo with the token                                               |
| 4    | Each user has a PBX Extension (or employee Work Phone) set                                              |
| 5    | Test call to one extension → card appears within ~1 second, updates to "Call in progress", then wrap-up |
| 6    | Test PBX ▸ Make Outbound Call → card appears instantly                                                  |
| 7    | Both test calls appear in PBX ▸ Calls with the correct Direction                                        |

If a test call fails, check the server log
(`/home/navjot/logs/odoo19_navjot.log`):

| Log line prefix                 | What it tells you                                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `PBX webhook: INCOMING …`       | Confirms an event actually arrived from the PBX, and what it contained                                                    |
| Outbound request/response lines | Shows the exact call Odoo made to the PBX and what it answered — useful for diagnosing a bad API key, URL or Gateway UUID |

## Related pages

- [PBX Calls Overview](./overview.md)
- [Call History & Recordings](./call-history.md)
- [Access Rights](../../administration/access-rights.md)
