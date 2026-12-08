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

The current pipeline contains nine stages: **New Enquiry**, **Qualified**,
**Site Survey**, **Solution Design**, **Technical Presentation**,
**Quotation**, **Negotiation**, **PO / LOI Received** and **Won**.

![CRM pipeline stages](./images/pipeline-stages.png)

_Figure 1 — the **Pipeline** with each stage shown as a column. Scroll to the right to see the remaining stages._

:::info[Stages are configurable]
Stages can be added, renamed or reordered under **CRM ▸ Configuration ▸ Stages** whenever the sales process changes. The stages shown here are the ones configured for the current workflow.
:::

### Column totals and card amounts

The total above each column uses short labels such as **k** (thousand) and **M** (million), for example **₹900M**, to keep the heading easy to scan. This changes only how the total is displayed, not the amount. Each opportunity card, and the opportunity form, shows the full amount in the Indian number format.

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

_Figure 2 — an opportunity moved to the next stage. Stage names in your pipeline may differ from this example._

:::note[Stages are for tracking]
Stages show the progress of a deal. They are not mandatory checkpoints, so an opportunity can skip stages, or be marked **Won** directly, without a quotation or purchase order being recorded first.
:::

### Probability

The **Probability** shown on an opportunity is calculated automatically from past won and lost opportunities. When there is little deal history, the value can be unreliable and may be very high even at early stages. It becomes more reliable as more won and lost deals are recorded.

## Pipeline workflow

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

## Related pages

- [CRM Overview](./overview.md)
- [Leads & Opportunities](./leads-opportunities.md)
- [Won & Lost Opportunities](./won-lost.md)
