---
title: Installer — Logging a Field Visit
sidebar_label: Installer — Logging a Field Visit
sidebar_position: 2
description: How an installer creates a Field Visit record for a customer site.
---

# Installer — Logging a Field Visit

This page is for installers/technicians creating a new **Field Visit** for
work at a customer site.

**Navigation:** Field Visit ▸ Field Visits ▸ New

## The Field Visits list

Every visit you can see is listed here, with its current stage at a
glance. Installers also have a **My Field Visits** menu that shows only the
visits assigned to them.

![Field Visits list showing Field Visit No., Manager, Installers, Stage, Visit Date, Customer, City, Field Visit Subject, Proposed Start and Proposed End columns](./images/field-visits-list.png)

_Figure 1 — the Field Visits list. The **Stage** column (New / In Progress /
Hold / Completed) is the first thing worth scanning; **Proposed Start** and
**Proposed End** show the planned window. Both are marked in red._

## Creating a visit

Click **New**, then work through the form top to bottom:

![Blank New Field Visit form with Customer & Location, Planning, Assignment, Geo / Tracking Configuration and Work Source & Approval sections empty](./images/new-field-visit-empty.png)

_Figure 2 — the empty form. The title field ("Field Visit at Customer
Site") is a plain text field — type something identifiable, e.g. "Product
setup at ICICI Bank". The red boxes mark the title field and the **Geo
Tagged** toggle, which is off by default._

| Section                          | Field(s)                                                                            | Notes                                                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **(title)**                      | e.g. "Product setup at ICICI Bank"                                                  | Free text — name it after the customer/site so it's easy to find later                                            |
| **Customer & Location**          | Customer, Street, Street2, City, Customer Site/Branch, State, ZIP/PIN Code, Country | Pick the **Customer** first — City, State and Country autofill from the customer record if set                    |
| **Planning**                     | Proposed Start, Proposed End                                                        | Date/time pickers — this is the planned visit window. **Proposed End cannot be earlier than Proposed Start**      |
| **Assignment**                   | Team, Installers, Manager                                                           | **Team** decides who's available to assign; **Manager** approves the visit (see below)                            |
| **Geo / Tracking Configuration** | Geo Tagged (toggle)                                                                 | Off by default. Switch on to track the installer's phone location after they check in from the app — see below    |
| **Work Source & Approval**       | Work Source, Work Description, Approval Status                                      | Set automatically based on who created the record — see [Approvals & Work Source](./approvals-and-work-source.md) |

Once **Customer**, dates and assignment are filled in, the form looks like
this:

![Field Visit form filled in with customer, address, proposed dates, North Team, two installers and the manager, with Geo Tagged switched on](./images/field-visit-filled-fields.png)

_Figure 3 — a fully filled-in visit after saving. It now has a Field Visit
number (FV-0003 here), and the **Create Support Ticket** and **Create
Expense** buttons appear at the top. The red boxes mark those buttons, the
visit number and title, and the Assignment section._

:::tip[Naming and City autofill]
Typing a few letters in **Customer** offers matching customer records —
picking one can autofill City/State/Country if that data exists on the
customer. Double check City/ZIP if the visit is at a **branch** address
different from the customer's main office; use **Customer Site / Branch**
for that.
:::

## What happens when you save

Saving the record (the cloud/save icon next to the breadcrumb) does two
things automatically:

1. It's logged in the chatter on the right: _"Field Visit created"_, and
   the visit gets its **Field Visit No.** (for example FV-0003).
2. If your **Work Source** requires it, an **approval request** is raised
   for your **Manager** and the visit stays pending until they act on it.
   See [Approvals & Work Source](./approvals-and-work-source.md) for exactly
   when this happens and what the manager sees.

Assigned installers also get an in-app notification the moment they're
added to a visit ("Field Visit Assigned — you have been assigned to
&lt;Field Visit Subject&gt; for &lt;Customer&gt;.").

## Location tracking and the mobile app

If the **Geo Tagged** toggle is on for the visit, your phone's GPS
location is tracked **once you check in from the mobile app**. If **Geo
Tagged** is off, no location is tracked.

- Check in from the mobile app as usual — see the
  [Attendance App (Android) User Manual](../hrms/attendance/ERP_Attendance_App-Android_User_Manual.md).
- Keep location access allowed for the app on your phone, otherwise your
  position can't be reported.
- Your manager sees your status, distance from the site and last GPS time
  on the visit — see [Manager: Tracking Progress](./manager-tracking-progress.md).

## Moving the visit through its stages

The stage bar at the top of the form (**New ▸ In Progress ▸ …**) is how
the visit's real-world progress is reflected in Odoo. Clicking the **…**
at the end of the bar opens a dropdown with **Hold** and **Completed** —
so the full set of stages is:

| Stage           | Meaning                                                                                                                                  |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **New**         | Visit is planned/assigned but work hasn't started                                                                                        |
| **In Progress** | Installer has started the visit                                                                                                          |
| **Hold**        | Work is paused partway through (e.g. waiting on the customer or blocked on-site) — available from the **…** dropdown, not just Completed |
| **Completed**   | Work is finished                                                                                                                         |

Click the stage name in the bar to move the visit forward as you actually
start and finish the work on site, or use the **…** dropdown to put a
visit **On Hold** or mark it **Completed** without stepping through every
stage in between. Every stage change is timestamped in the chatter.

## Other actions on a visit

Two buttons are available directly from a visit record:

| Action                    | What it does                                                                                                   |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Create Support Ticket** | Opens a new Helpdesk ticket pre-filled with the customer, linked back to this visit                            |
| **Create Expense**        | Opens a new expense pre-filled with the customer and description, for visit-related costs (travel, food, etc.) |

## Related pages

- [Approvals & Work Source](./approvals-and-work-source.md)
- [Manager: Tracking Progress](./manager-tracking-progress.md)
- [Field Visit — Overview](./overview.md)
