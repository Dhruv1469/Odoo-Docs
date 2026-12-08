---
title: Won & Lost Opportunities
sidebar_position: 6
description: Mark an opportunity as won or lost and record the reason for the loss.
---

# Won & Lost Opportunities

Once an opportunity reaches the final stage of the sales process, it can be
marked as **Won** or **Lost**.

---

## Mark an opportunity as won

### Step 1 — Open the opportunity

Go to **CRM ▸ Pipeline** and open the opportunity that you want to close.

![Select Opportunity](./images/select-won.png)

### Step 2 — Click Won

On the opportunity form, click **Won**.

![Click Won](./images/won.png)

The opportunity is marked as **Won**, and the probability is updated to
**100%**.

![Won Opportunity](./images/won-selected.png)

The opportunity is then displayed in the **Won** stage of the pipeline.

:::tip
Mark an opportunity as **Won** when the sales opportunity has been
successfully completed.
:::

:::note
An opportunity can be marked **Won** from any stage. Stages are for tracking progress and are not mandatory checkpoints.
:::

### Won workflow

```mermaid
flowchart LR
    A[Opportunity] --> B[Click Won]
    B --> C[Opportunity Won]
    C --> D[Won Stage]
```

---

## Mark an opportunity as lost

### Step 3 — Open the opportunity

Go to **CRM ▸ Pipeline** and open the opportunity that you want to mark as lost.

![Select Opportunity](./images/select-loss.png)

### Step 4 — Click Lost

On the opportunity form, click **Lost**.

![Click Lost](./images/loss.png)

### Step 5 — Select the lost reason

The **Mark Lost** window appears.

Select the appropriate **Lost Reason**. Whether a lost reason is **required**
is decided by your administrator (see [Lost reason setting](#lost-reason-setting)).
When it is required, the opportunity cannot be marked as lost until one is
selected.

The available reasons shown in the system are:

- **Too expensive**
- **We don't have people/skills**
- **Not enough stock**
- **Not interested**
- **Fake Lead**
- **Already Won By Other Company**

An administrator can view and add reasons under **CRM ▸ Configuration ▸ Lost Reasons**.

![Lost Reasons list](./images/lost-reasons-list.png)

You can also enter additional information in the **Closing Note** field.

![Lost Reason](./images/loss-reason.png)

### Step 6 — Mark as lost

Click **Mark as Lost** to complete the process.

The opportunity is marked as **Lost**, the probability becomes **0%**, and the
selected **Lost Reason** is displayed on the opportunity.

![Lost Opportunity](./images/lost-result.png)

### Review lost opportunities

To see lost deals together with the reason they were lost, open **CRM ▸ Pipeline**
and apply the **Lost With Reason** filter in the search options.

![Lost With Reason filter](./images/lost-with-reason-filter.png)

_Figure 1 — the pipeline with the **Lost With Reason** filter applied._

### Lost workflow

```mermaid
flowchart LR
    A[Opportunity] --> B[Click Lost]
    B --> C[Select Lost Reason]
    C --> D[Add Closing Note]
    D --> E[Mark as Lost]
    E --> F[Opportunity Lost]
```

---

## Won vs lost

| Status   | Meaning                                                              |
| -------- | -------------------------------------------------------------------- |
| **Won**  | The sales opportunity has been successfully closed.                  |
| **Lost** | The sales opportunity could not be converted into a successful sale. |

:::warning
Select the correct **Lost Reason** and add a useful **Closing Note** when
additional information is required, so that lost-reason reports stay meaningful.
:::

## Lost reason setting

Whether a **Lost Reason** must be selected before an opportunity can be marked
as lost is an administrator choice. It is controlled by **Require Lost Reason**
in **CRM ▸ Configuration ▸ Settings**. See [CRM Settings](./crm-settings.md).

The list of reasons itself (for example **Too expensive**) is maintained under
**CRM ▸ Configuration ▸ Pipeline ▸ Lost Reasons**.

## Related pages

- [Managing the Pipeline](./pipeline.md)
- [Sales Quotations](./quotation.md)
- [CRM Overview](./overview.md)
- [CRM Settings](./crm-settings.md)
