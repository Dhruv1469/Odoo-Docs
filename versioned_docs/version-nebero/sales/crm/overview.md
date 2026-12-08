---
title: CRM Overview
sidebar_position: 1
description: 'Overview of the CRM module: opening CRM, the pipeline and the opportunity workflow.'
---

# CRM Overview

CRM helps sales users manage opportunities, track their progress, and follow up with customers throughout the sales process.

## Open CRM

From the main application menu, select **CRM**.

![Open CRM](./images/crm-open.png)

_Figure 1 — main application menu showing the **CRM** option._

After opening CRM, go to **Pipeline** to view and manage sales opportunities.

## CRM pipeline

The CRM Pipeline provides a visual view of all opportunities.

![CRM Pipeline](./images/crm-pipeline.png)

_Figure 2 — CRM Pipeline showing opportunities organised by sales stage._

Each opportunity is displayed as a card under its current stage.

The pipeline in this system contains the following stages:

- **New** — newly created opportunities.
- **Qualified** — opportunities that have been qualified.
- **Proposition** — opportunities where a proposition is being considered.
- **Won** — successfully closed opportunities.

## CRM workflow

The basic opportunity workflow is:

```mermaid
flowchart LR
    A[New] --> B[Qualified]
    B --> C[Proposition]
    C --> D[Won]
    C --> E[Lost]
```

An opportunity can be marked as **Won** when the deal is successfully closed
or **Lost** when the opportunity is no longer progressing.

## Working with opportunities

To work with an opportunity:

1. Open **CRM** from the main application menu.
2. Open the **Pipeline**.
3. Find the required opportunity.
4. Open the opportunity to view or update its details.
5. Move the opportunity to the appropriate stage as it progresses.

## Related pages

- [Leads & Opportunities](./leads-opportunities.md) — create an opportunity.
- [Managing the Pipeline](./pipeline.md) — move opportunities between stages.
- [Activities & Follow-ups](./activities-followups.md) — schedule follow-up activities.
- [Sales Quotations](./quotation.md) — create a quotation from an opportunity.
- [Won & Lost Opportunities](./won-lost.md) — close an opportunity.
