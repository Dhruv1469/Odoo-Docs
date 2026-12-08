---
title: Field Visit — Overview
sidebar_label: Field Visit Overview
sidebar_position: 1
description: How on-site field visits are logged, assigned, approved and tracked, from the installer's visit to the manager's dashboard.
---

# Field Visit — Overview

The **Field Visit** app is where on-site visits to a customer's premises
are logged, assigned and tracked — from the moment an installer starts a
visit to the manager confirming it was completed at the right place.

Every visit is a **Field Visit** record. It carries the customer and site
address, who is doing the work, the proposed time window, and — if
**Geo Tagged** is switched on — the installer's GPS location, tracked from
their phone once they check in from the mobile app.

:::note[Formerly called Installation]
This app was previously named **Installation**, and its records were
called **Installation Visits**. The name is now **Field Visit** everywhere
in the app. Older notes or screenshots that mention Installation refer to
the same thing.
:::

## At a glance

| Item     | Value                                                                  |
| -------- | ---------------------------------------------------------------------- |
| Module   | Field Visit (custom build)                                             |
| Audience | Installers/technicians, team managers                                  |
| Covers   | Logging visits, manager approval, geo/location tracking, the dashboard |
| Menus    | Field Visit Dashboard, Field Visits, My Field Visits, Configuration    |

## How a visit flows, end to end

1. An installer (or their manager) creates a **Field Visit** for a
   customer — see [Installer: Logging a Field Visit](./logging-a-field-visit.md).
2. Depending on how the record was created, an **approval request** is
   raised automatically and sent to the manager — see
   [Approvals & Work Source](./approvals-and-work-source.md).
3. Once approved, the installer works through the stages **New ▸ In
   Progress ▸ Completed** as the visit actually happens — with **Hold**
   available at any point if work needs to pause partway through.
4. Location tracking works only when **Geo Tagged** is switched on for the
   visit. In that case, once the employee **checks in from the mobile
   app**, the phone's GPS location is tracked. The manager can then see
   how far each installer is from the site, whether they're online, and
   their last known position on a map — see
   [Manager: Tracking Progress](./manager-tracking-progress.md). If Geo
   Tagged is off, no location is tracked.
5. Managers get a rollup of all of this per team on the **Field Visit
   Dashboard**.

## Where things live

| Menu                      | Who uses it     | What's there                                                         |
| ------------------------- | --------------- | -------------------------------------------------------------------- |
| **Field Visit Dashboard** | Managers        | Per-team cards: completed/pending visits, members, who's on-site now |
| **Field Visits**          | Everyone        | The full list of Field Visit records, with their Stage               |
| **My Field Visits**       | Installers      | The visits assigned to the logged-in installer                       |
| **Configuration**         | Admins/managers | Field Visit Teams and other setup (visible to managers/admins)       |

## Related pages

- [Installer: Logging a Field Visit](./logging-a-field-visit.md)
- [Approvals & Work Source](./approvals-and-work-source.md)
- [Manager: Tracking Progress](./manager-tracking-progress.md)
- [Attendance App (Android) User Manual](../hrms/attendance/ERP_Attendance_App-Android_User_Manual.md)
- [PBX Calls Overview](../helpdesk-support/pbx/overview.md)
- [Access Rights](../administration/access-rights.md)
