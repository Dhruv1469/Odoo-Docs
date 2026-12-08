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

Select the appropriate **Lost Reason**.

The available reasons shown in the system are:

- **Too expensive**
- **We don't have people/skills**
- **Not enough stock**

You can also enter additional information in the **Closing Note** field.

![Lost Reason](./images/loss-reason.png)

### Step 6 — Mark as lost

Click **Mark as Lost** to complete the process.

The opportunity is marked as **Lost**, the probability becomes **0%**, and the
selected **Lost Reason** is displayed on the opportunity.

![Lost Opportunity](./images/lost-result.png)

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
Before marking an opportunity as Lost, select the correct **Lost Reason** and
add a useful **Closing Note** when additional information is required.
:::

## Related pages

- [Managing the Pipeline](./pipeline.md)
- [Sales Quotations](./quotation.md)
- [CRM Overview](./overview.md)
