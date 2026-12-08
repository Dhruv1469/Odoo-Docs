---
title: Activities & Follow-ups
sidebar_position: 4
description: Schedule and manage activities to follow up on opportunities.
---

# Activities & Follow-ups

Activities help sales users schedule and track follow-ups for opportunities.

## Schedule an activity

### Step 1 — Open the activity menu

From the CRM Pipeline, locate the required opportunity and click the
**Activity** icon.

![Activity Menu](./images/activity.png)

The activity menu allows you to schedule a follow-up activity.

### Step 2 — Schedule the activity

Click **Schedule an activity**.

![Schedule Activity](./images/scheduling-activity2.png)

Select the required activity type and enter the activity details.

Available activity types include:

- **To-Do**
- **Email**
- **Call**
- **Meeting**
- **Document**

### Activity details

| Field             | Description                                              |
| ----------------- | -------------------------------------------------------- |
| **Activity Type** | Select the type of activity to schedule.                 |
| **Summary**       | Enter a short description of the activity.               |
| **Due Date**      | Set the date by which the activity should be completed.  |
| **Assigned to**   | Select the user responsible for completing the activity. |
| **Notes**         | Add additional information or instructions.              |

### Step 3 — Save the activity

After entering the required information, click **Save**.

The activity is then added to the opportunity and appears as a planned
activity.

![Planned Activity](./images/activity-save.png)

_Figure 1 — a planned follow-up activity displayed on an opportunity._

## Activities on won opportunities

Marking an opportunity as **Won** does not close its planned activities. They stay available so that post-sale follow-ups are not lost. You can mark them as done, reschedule them or cancel them at any time.

![Planned activity on a won opportunity](./images/planned-activity-won.png)

_Figure 2 — a planned activity still open on an opportunity that has been marked **Won**._

## Activity workflow

```mermaid
flowchart LR
    A[Opportunity] --> B[Activity Icon]
    B --> C[Schedule Activity]
    C --> D[Enter Details]
    D --> E[Save]
    E --> F[Activity Planned]
```

## Related pages

- [Leads & Opportunities](./leads-opportunities.md)
- [Managing the Pipeline](./pipeline.md)
- [CRM Overview](./overview.md)
