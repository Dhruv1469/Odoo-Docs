---
title: Managing the Pipeline
sidebar_position: 3
description: Move opportunities between pipeline stages and review the current pipeline.
---

# Managing the Pipeline

The CRM Pipeline provides a visual view of opportunities and their current
sales stage.

## Pipeline overview

Open **CRM ▸ Pipeline** to view opportunities organized by stage.

![CRM Pipeline](./images/pipeline.png)

_Figure 1 — CRM Pipeline showing opportunities organised by sales stage._

The current pipeline contains the following stages:

- **New** — newly created opportunities.
- **Qualified** — opportunities that have been qualified.
- **Proposition** — opportunities where a proposition is being considered.
- **Won** — successfully closed opportunities.

## Moving an opportunity

As an opportunity progresses, move it to the appropriate pipeline stage.

### Step 1 — Select the opportunity

Locate the opportunity that needs to be moved.

### Step 2 — Move the opportunity

Drag the opportunity card from its current stage to the required stage.

![Moving Opportunity](./images/drag.png)

### Step 3 — Confirm the new stage

Release the opportunity in the required stage.

The opportunity is now displayed under the new stage.

![Opportunity Moved](./images/move.png)

_Figure 2 — the opportunity has been moved from **New** to **Qualified**._

## Pipeline workflow

```mermaid
flowchart LR
    A[New] --> B[Qualified]
    B --> C[Proposition]
    C --> D[Won]
```

## Related pages

- [CRM Overview](./overview.md)
- [Leads & Opportunities](./leads-opportunities.md)
- [Won & Lost Opportunities](./won-lost.md)
