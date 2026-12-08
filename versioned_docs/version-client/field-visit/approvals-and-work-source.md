---
title: Approvals & Work Source
sidebar_label: Approvals & Work Source
sidebar_position: 3
description: How Work Source is set, when an approval request is raised, and how a manager approves or refuses a Field Visit.
---

# Approvals & Work Source

Every Field Visit records **who asked for the work** (Work Source) and,
where relevant, routes an **approval request** to the manager through
Odoo's standard Approvals app before the visit is treated as authorized.

## Work Source is set automatically

You don't pick this yourself — it's set based on who creates the record:

| Who creates the visit | Work Source          | Approval Status                                                                                                     |
| --------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| An installer          | **Self Assigned**    | Requires the manager's approval                                                                                     |
| A manager             | **Manager Assigned** | **Not Required** — a manager creating or updating the record is already an eligible approver, so it's auto-approved |

**Work Description** is a free-text field either side can fill in with
extra context (e.g. what exactly needs to be done, special access
instructions).

## When an installer creates the visit

Saving a self-assigned visit raises an approval request straight away.
The visit's **Approval Status** shows **Pending**, and the manager gets a
notification.

The approval request opens in the Approvals app in the **To Approve**
state. It shows the **Requester** (the installer), the **Approver** (the
manager) and, under **Changes to Review**, the related Field Visit. The
manager reviews the related document before deciding — clicking **Open
Document** shows the visit exactly as the installer saved it.

The manager approves or refuses from there (or from **Approvals ▸ My
Approvals**):

| Button      | Effect                                                                                |
| ----------- | ------------------------------------------------------------------------------------- |
| **Approve** | Approval status becomes **Approved**; the visit's Approval Status updates to match    |
| **Refuse**  | Approval status becomes **Refused**; raise this with the installer before work starts |

Once approved, the chatter on both the approval and the linked visit
records the decision (_Approval Request created → Request approved → state
To Approve to Approved_), so there's a clear audit trail of who approved
what and when.

## When a manager creates the visit

If the manager creates (or edits) the visit themselves, Odoo still logs an
approval request for consistency — but since the manager is already an
eligible approver, it's **approved automatically** the moment they save.
This isn't limited to the initial creation — editing any field on an
existing visit re-triggers the same check, most notably switching **Geo
Tagged** on or off (see [Manager: Tracking
Progress](./manager-tracking-progress.md#geo-tagged-changes-go-through-approval-too)).
You'll see this in the chatter as:

> Approval APR-00030 was automatically approved after Gurdev, an eligible
> approver, updated the related document.

Nothing further to do here — the visit's Approval Status shows **Not
Required** and the visit is ready to be worked on.

## Where to check approval state

| Where                                       | What it shows                                                                   |
| ------------------------------------------- | ------------------------------------------------------------------------------- |
| The visit form, **Approval Status** field   | The status — Pending / Approved / Refused / Not Required — on the record itself |
| The **Approvals** smart button on the visit | Opens the full approval request (requester, approver, decision history)         |
| **Approvals ▸ My Approvals**                | A manager's queue of everything waiting on their decision                       |

## Related pages

- [Installer: Logging a Field Visit](./logging-a-field-visit.md)
- [Manager: Tracking Progress](./manager-tracking-progress.md)
- [Access Rights](../administration/access-rights.md)
