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

Each opportunity is displayed as a card under its current stage.

The pipeline in this system contains nine stages, in this order:

1. **New Enquiry**
2. **Qualified**
3. **Site Survey**
4. **Solution Design**
5. **Technical Presentation**
6. **Quotation**
7. **Negotiation**
8. **PO / LOI Received**
9. **Won**

![CRM pipeline stages](./images/pipeline-stages.png)

_Figure 2 — the **Pipeline** with each stage shown as a column. Scroll to the right to see the remaining stages._

:::info[Stages are configurable]
Pipeline stages follow the company's sales process and can be added, renamed or reordered under **CRM ▸ Configuration ▸ Stages** whenever the process changes. The stages above are the ones currently configured.
:::

## CRM workflow

The basic opportunity workflow is:

```mermaid
flowchart LR
    A[New Enquiry] --> B[Qualified]
    B --> C[Site Survey]
    C --> D[Solution Design]
    D --> E[Technical Presentation]
    E --> F[Quotation]
    F --> G[Negotiation]
    G --> H[PO / LOI Received]
    H --> I[Won]
```

An opportunity can be marked as **Won** when the deal is successfully closed
or **Lost** when the opportunity is no longer progressing.

:::note[Stages are for tracking]
Stages show how far a deal has progressed. They are not mandatory checkpoints, so an opportunity can be moved to any stage, or marked **Won**, directly.
:::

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
