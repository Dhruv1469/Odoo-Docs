---
title: Sales Quotations
sidebar_position: 5
description: Create a quotation from a CRM opportunity, review the order lines and confirm the sales order.
---

# Sales Quotations

A sales quotation can be created directly from a CRM opportunity. It contains
the customer information, products, pricing, taxes, and other details required
to prepare an offer for the customer.

## Create a quotation

### Step 1 — Open the opportunity

Go to **CRM ▸ Pipeline** and open the required opportunity.

Click **New Quotation**.

![Opportunity](./images/selected.png)

The quotation form opens with the customer information and other quotation
details.

![New Quotation](./images/quotation.png)

## Quotation information

Review the quotation information before adding products.

| Field             | Description                                        |
| ----------------- | -------------------------------------------------- |
| **Customer**      | Customer for whom the quotation is being prepared. |
| **Expiration**    | Date until which the quotation remains valid.      |
| **Pricelist**     | Pricelist used to calculate product prices.        |
| **Payment Terms** | Payment conditions applicable to the quotation.    |
| **End Customer**  | End customer information, when applicable.         |

:::tip
Verify the customer and quotation details before adding products.
:::

## Add products

### Step 2 — Add a product

Under **Order Lines**, click **Add a product**.

![Add Product](./images/add-product.png)

Search for and select the required product.

Enter the required quantity. The system will populate the applicable pricing
and tax information based on the selected product and pricelist.

## Review the order lines

After adding the required products, review the order lines.

![Quotation Order Lines](./images/order-list.png)

The order lines may contain the following information:

| Column         | Purpose                                       |
| -------------- | --------------------------------------------- |
| **Product**    | Product or service included in the quotation. |
| **Quantity**   | Number of units being quoted.                 |
| **Unit**       | Unit of measure for the product.              |
| **Unit Price** | Price per unit.                               |
| **Taxes**      | Tax applied to the order line.                |
| **Tax Amount** | Tax amount calculated for the order line.     |
| **Disc.%**     | Discount percentage applied to the line.      |
| **Amount**     | Final amount for the order line.              |

## Review the quotation total

After reviewing the order lines, check the quotation totals.

The quotation displays:

- **Untaxed Amount**
- **Taxes** (for example SGST and CGST)
- **Total**

:::warning
Before sending or confirming the quotation, verify the products, quantities,
prices, discounts, taxes, and total amount.
:::

## Quotation actions

The quotation provides several actions at the top of the form.

| Action      | Purpose                                                     |
| ----------- | ----------------------------------------------------------- |
| **Send**    | Send the quotation to the customer.                         |
| **Print**   | Print or generate a printable quotation.                    |
| **Confirm** | Confirm the quotation and proceed to the sales order stage. |
| **Preview** | Preview the quotation before sending or printing.           |

## Quotation status

The quotation progresses through the following stages:

```mermaid
flowchart LR
    A[Quotation] --> B[Quotation Sent]
    B --> C[Sales Order]
```

---

## Related pages

- [Creating a Quotation](../sales-app/creating-a-quotation.md) — create a quotation from the Sales app or an opportunity.
- [Sending & Confirming the Quotation](../sales-app/sending-confirming-quotation.md) — send the quotation and confirm the sales order.
- [CRM Overview](./overview.md)
- [Managing the Pipeline](./pipeline.md)

:::info

The **Create Invoice** process is not covered in this CRM quotation section.

:::
