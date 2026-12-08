---
title: Manager — Tracking Progress
sidebar_label: Manager — Tracking Progress
sidebar_position: 4
description: How a manager assigns field visits, turns on Geo Tagged tracking, and follows an installer's progress from the Field Visit Dashboard and the visit form.
---

# Manager — Tracking Progress

This page is for team managers who assign Field Visits and need to know
where an installer actually is relative to the customer site.

## Creating and assigning a visit

A manager can create a visit the same way an installer does (see
[Installer: Logging a Field Visit](./logging-a-field-visit.md)) — the only
difference is **Work Source** is set to **Manager Assigned** and it's
auto-approved (see [Approvals & Work Source](./approvals-and-work-source.md)).

![New Field Visit form created by the manager, with Work Source showing "Manager Assigned" and Approval Status "Not Required"](./images/new-field-visit-manager-assigned.png)

_Figure 1 — creating the visit as the manager. Fill in Customer &
Location, Planning and Assignment exactly as an installer would. The red
boxes mark the **Manager** field and the **Work Source** / **Approval
Status** pair._

As soon as it's saved, the assigned installer(s) get an in-app
notification that they've been assigned to the visit.

## Turning on location tracking

:::info[The tracking rule]
Location is tracked **only when Geo Tagged is switched on** for the visit.
When it is on, the installer's **phone GPS location is tracked once they
check in from the mobile app**. When Geo Tagged is off, no location is
tracked.
:::

In **Geo / Tracking Configuration**, switch on **Geo Tagged** to reveal
two extra fields:

![Geo Tagged toggle switched on, revealing Allowed Radius (m) set to 100 and Monitoring Interval (minutes) set to 5, both marked with red boxes and arrows](./images/geo-tracking-config-fields.png)

| Field                             | What it controls                                                                |
| --------------------------------- | ------------------------------------------------------------------------------- |
| **Allowed Radius (m)**            | How close (in metres) an installer must be to the site to count as **on site**  |
| **Monitoring Interval (minutes)** | How often the installer's location is refreshed while their location is tracked |

A read-only map (**Field Visit Location & Installer Tracking**) shows
the site's pin, with a dashed circle drawn at the **Allowed Radius**. Use
**Change Location** if the pin needs correcting — the site location
itself can't be dragged directly.

### Geo Tagged changes go through approval too

Because this field decides whether an installer's location gets tracked
at all, flipping **Geo Tagged** — on or off — isn't a silent edit. It
updates the visit and re-runs the same approval check described in
[Approvals & Work Source](./approvals-and-work-source.md). If you're the
one making the change and you're already an eligible approver, it's
approved automatically the instant you save, and the chatter records
both the field change and the approval:

> No → Yes (Geo Tagged)
> Approval APR-00044 was automatically approved after Gurdev, an
> eligible approver, updated the related document.
> Approval APR-00044 was approved.

If someone who isn't an eligible approver makes the change instead, it
follows the normal **Pending** approval flow — a manager still has to
approve it before tracking takes effect.

## What the installer has to do

For a Geo Tagged visit, the installer simply **checks in from the mobile
app** (see the
[Attendance App (Android) User Manual](../hrms/attendance/ERP_Attendance_App-Android_User_Manual.md)).
From that point their phone's GPS location is tracked and appears on the
visit. An installer who hasn't checked in yet shows as **Offline** with
**No Location Yet**.

The stage control at the top of the form shows **New › In Progress ›**
with a **…** menu for **Hold** and **Completed**, so you can move the
visit forward without leaving the record:

![Field Visit stage control open on the "..." menu showing Hold, with the chatter logging each Stage change](./images/visit-stage-hold-completed.png)

_Figure 2 — the stage menu and chatter together. Every stage change (New →
In Progress → Completed, and so on) is timestamped in the chatter, so it's
always clear who moved the visit and when. A **Live Tracking** button sits
at the top of the form for Geo Tagged visits. Red boxes mark the stage bar,
the Live Tracking button and the stage entries in the chatter._

## Following the installer's status

The **Installer Status** section shows a live row per assigned installer:

![Installer Status panel showing sanya as Online, 9.56 km from site, Outside Site, with Last GPS 38 seconds ago, and a map below](./images/installer-status-single.png)

_Figure 3 — one installer who has checked in. **Online/Offline** reflects
whether the installer's phone is currently reporting; the distance and the
**Outside Site / On Site** label update on the Monitoring Interval you set
above. The red boxes mark the installer's row, the site pin and the
installer's position on the map._

| Column                     | Meaning                                                                     |
| -------------------------- | --------------------------------------------------------------------------- |
| **Online/Offline**         | Whether the installer's app has reported a location recently                |
| **Distance from site**     | Straight-line distance from the installer's last known position to the site |
| **Outside Site / On Site** | Whether that distance is within the **Allowed Radius**                      |
| **Last GPS**               | How long ago that position was recorded                                     |

With more than one installer assigned, each gets their own row, and the
map plots everyone who has reported a position alongside the site pin:

![Installer Status panel showing two installers: odoo (Offline, No Location Yet) and sanya (Online, 9.56 km from site, Outside Site), with a map showing the site pin and sanya's position](./images/installer-status-two-map.png)

_Figure 4 — two installers on the same visit. Here one installer has
checked in and is being tracked, while the other shows **Offline — No
Location Yet** because no location has been reported. A stale **Last GPS**
is a quick way to spot an installer whose phone has stopped reporting.
The red boxes mark each installer's row and the two map markers._

:::tip[Reading distance vs. "On Site"]
Distance alone doesn't tell you if someone is late or just hasn't started
moving — cross-check it against the visit's **Proposed Start** time and
the **Last GPS** freshness. A large distance close to the proposed start
time is worth a quick call.
:::

### The Live Tracking view

The **Live Tracking** button at the top of the visit opens a full-screen
map for that visit, so you can follow installers without scrolling the
form:

![Live Tracking view with a Back to Field Visit link, an installer filter, the list of installers with their status, and a full-screen map showing the site pin and the tracked installer](./images/live-tracking-view.png)

_Figure 5 — the Live Tracking view. Use the **Installer** filter to focus
on one person, and **Back to Field Visit** to return to the record. The red boxes mark
those controls, the installer list and the two map markers._

## The team Field Visit Dashboard

**Navigation:** Field Visit ▸ Field Visit Dashboard

For a rollup across an entire team rather than one visit at a time:

![Field Visit Dashboard showing North Team and South Team cards, each with Done, Pending, Members, On Site and Available counts, plus member avatars and an Open Field Visits button, with the counts and the button marked by red boxes](./images/dashboard-team-cards.png)

Each team card shows:

| Metric        | Meaning                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| **Done**      | Field Visits completed by this team                                     |
| **Pending**   | Field Visits still pending                                              |
| **Members**   | Number of installers on the team                                        |
| **On Site**   | How many team members are currently within their visit's Allowed Radius |
| **Available** | Members available for work                                              |

Click **Open Field Visits** on a team's card to jump straight to that
team's filtered list of visits.

## Verification checklist

| Step | Check                                                                                                           |
| ---- | --------------------------------------------------------------------------------------------------------------- |
| 1    | Visit has a Manager and at least one Installer assigned                                                         |
| 2    | **Geo Tagged** is on (tracking only happens when it is), with a sensible Allowed Radius and Monitoring Interval |
| 3    | Visit's Approval Status is Approved (or Not Required)                                                           |
| 4    | Installer **checks in from the mobile app** when they actually start                                            |
| 5    | Installer Status panel shows Online with a recent Last GPS                                                      |
| 6    | Distance drops and status flips to **On Site** once they're within the Allowed Radius                           |
| 7    | If work stalls partway through, move the visit to **Hold**                                                      |
| 8    | Visit is moved to **Completed** once the work is finished                                                       |

## Related pages

- [Installer: Logging a Field Visit](./logging-a-field-visit.md)
- [Approvals & Work Source](./approvals-and-work-source.md)
- [Field Visit — Overview](./overview.md)
