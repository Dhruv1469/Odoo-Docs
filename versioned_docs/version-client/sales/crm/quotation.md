---
title: Sales Quotations
sidebar_position: 5
description: Create a quotation from a CRM opportunity, send it for pricing approval, review the order lines and confirm the sales order.
---

# Sales Quotations

A sales quotation can be created directly from a CRM opportunity. It contains
the customer information, products, pricing, taxes, and other details required
to prepare an offer for the customer.

:::info[Pricing approval is mandatory]
Every quotation must be approved before it can be sent, printed or confirmed. See [Pricing approval](#pricing-approval).
:::

## Create a quotation

### Step 1 — Open the opportunity

Go to **CRM ▸ Pipeline** and open the required opportunity.

Click **New Quotation**.

![Opportunity](./images/selected.png)

The quotation form opens with the customer information and other quotation
details.

![New Quotation](./images/quotation-form.png)

## Quotation information

Review the quotation information before adding products.

| Field                | Description                                                                                                                                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Customer**         | Customer for whom the quotation is being prepared.                                                                                                                         |
| **Expiration**       | Date until which the quotation remains valid.                                                                                                                              |
| **Pricelist**        | Pricelist used to calculate product prices.                                                                                                                                |
| **Payment Terms**    | Payment conditions applicable to the quotation. Drives invoicing.                                                                                                          |
| **End Customer**     | End customer information, when applicable.                                                                                                                                 |
| **Invoice Address**  | Address used for invoicing.                                                                                                                                                |
| **Delivery Address** | Address used for delivery. It can affect the tax applied to the quotation.                                                                                                 |
| **Sale Order Type**  | Type or category of the sales order.                                                                                                                                       |
| **Quotation Layout** | Layout used when the quotation document is printed or sent. **Comparative** shows alternative options; see [Comparative Quotation](../sales-app/comparative-quotation.md). |

:::tip
Verify the customer, addresses and quotation details before adding products.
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

![Quotation Order Lines](./images/order-lines-columns.png)

The order lines contain the following information:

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

The tabs below the quotation header are **Order Lines**, **Helpdesk Support** and **Other Info**.

### Sale order type

**Sale Order Type** is used to identify the type or category of sales order
being prepared.

Select the appropriate sales order type when applicable. The type decides how **AI Configure** works: **Fixed** and **Rental** use the full configurator, while **Creative** lets you add products manually. See [Creating a Quotation](../sales-app/creating-a-quotation.md#select-the-sale-order-type) for the details.

:::note
Changing the **Customer** clears the **Sale Order Type**. Select the type again for the new customer before saving.
:::

### AI Configure

**AI Configure** is an AI-assisted option available on the quotation screen
to help with product configuration.

Use **AI Configure** when AI-assisted product configuration is required.

![Sale Order Type and AI Configure](./images/order-type.png)

## Terms and Conditions

The **Terms and Conditions** table below the order lines is editable text. It is not linked automatically to other fields on the quotation, so keep it consistent with them.

![Terms and Conditions table in the quotation editor](./images/terms-conditions-editor.png)

_Figure 1 — the editable **Terms and Conditions** table._

| Row in the table | What it contains                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Valid Period** | New quotations start with **15 Days**. After selecting the **Expiration** date, edit this row so it shows the same validity.                                        |
| **Delivery**     | Delivery time, for example within 3–4 weeks from the date of receipt of a technically and commercially clear order and the advance.                                 |
| **Payment Term** | Default text: 50% advance and balance 50% after installation. Select the correct **Payment Terms** on the quotation, then edit this row so both say the same thing. |
| **Warranty**     | Default text: 1 year warranty.                                                                                                                                      |
| **Client Scope** | What the client provides, for example PDU, power cable and data cable near the screen, and scaffolding or a lift if required.                                       |
| **Our Scope**    | Default text: supply of the quoted product and installation at site.                                                                                                |

![Expiration date selected on the quotation](./images/quotation-expiration-date.png)

_Figure 2 — selecting the **Expiration** date._

- The default text for new quotations is maintained under **Sales ▸ Configuration ▸ Settings ▸ Default Quotation Note**.
- To change the table, use the column menu: **Insert left/right**, **Delete**, **Reset column size** and **Reset table size**.
- In the editor the table can be wider than the form. Use the horizontal scroll bar to see long lines such as **Delivery** and **Client Scope**. The complete text appears in the printed PDF.

:::warning
Before sending the quotation, confirm that **Expiration** and **Payment Terms** match what is written in **Terms and Conditions**.
:::

### Discount, signature and shipping

Below the order lines, the buttons **Discount**, **Add Signature & Stamp** and **Add shipping** let you apply a discount, insert a saved signature and stamp, and add a shipping charge. See [Discount, Signature & Shipping](../sales-app/quotation-extras.md).

## Review the quotation total

After reviewing the order lines, check the quotation totals.

The quotation displays:

- **Untaxed Amount**
- **IGST**
- **Total**

:::warning
Before sending or confirming the quotation, verify the products, quantities,
prices, discounts, taxes, and total amount.
:::

## Pricing approval

Pricing approval is a mandatory control. Every new quotation goes through it, including quotations at the standard price with 0% discount. Until the approval is granted, the system blocks **Send**, **Print**, **Confirm** and **Send PRO-FORMA Invoice**.

### Step 1 — Send for approval

Save the quotation and click **Send for Approval**. Before approval, only **Preview**, **Cancel**, **Send for Approval** and **Discard Approval Draft** are available.

![Quotation before approval](./images/quotation-before-approval.png)

_Figure 3 — a quotation before approval; only the actions that can be used are shown._

The chatter logs the request, for example "Approval APR-00066 is waiting for approval".

### Step 2 — The approver reviews the request

The approval request is opened in **Discuss** by the person who has been given approval permission. It shows the requester, the approvers, the decision status and the quotation to review.

![Approval request opened in Discuss](./images/approval-request-discuss.png)

_Figure 4 — the approval request (APR-…) with **Approve**, **Refuse** and **Review Quotation Diff**._

The approver can click **Review Quotation Diff** to compare the quotation **Before Approval** with **Proposed After Approval**. Changes that need approval are highlighted in amber and other quotation changes in blue, and the total impact is shown.

![Review Quotation Diff screen](./images/approval-review-diff.png)

_Figure 5 — the quotation review with the changes highlighted._

When one approver approves the request, the request becomes **Approved**, the approval activities of the other approvers are closed, and the chatter on the quotation shows that the approval was approved.

![Approval entries in the chatter](./images/approval-chatter.png)

_Figure 6 — the chatter shows the approval request and its approval._

:::note
Approval permission is assigned to each person by an administrator. Only people with that permission can approve or refuse quotation requests.
:::

### If the approver refuses the request

When the approver clicks **Refuse**, a **Refuse Approval** window asks for the reason. The request is then marked **Refused** and the reason is shown as the **Rejection Reason**.

![Refuse Approval window](./images/approval-refuse-dialog.png)

_Figure 7 — the **Refuse Approval** window._

![Refused approval request with the rejection reason](./images/approval-refused.png)

_Figure 8 — a refused approval request._

On the quotation, only **Preview** and **Cancel** remain. Correct the quotation, for example the price or discount, and click **Send for Approval** again.

### If the quotation changes after it was submitted

If you change a protected part of the quotation, such as the discount, after sending it for approval, the approval is returned to draft and the quotation has to be sent for approval again. The chatter logs that the approval was returned to draft because the quotation changed after submission. While the draft is not submitted, a notice on the quotation says that approval submission is required and that the quotation actions stay blocked.

![Quotation notice asking for approval submission](./images/quotation-approval-banner.png)

_Figure 9 — notice shown on the quotation until the draft is sent for approval._

### Step 3 — Send, print or confirm

After approval, **Confirm**, **Print**, **Send PRO-FORMA Invoice**, **Send**, **Preview** and **Cancel** are available.

![Quotation actions after approval](./images/quotation-approved-buttons.png)

_Figure 10 — the quotation after approval, with all actions available._

### Previewing before approval

If you click **Preview** on a quotation that has not been submitted for approval, a message explains what to do: _"Approval submission is required before you can preview the quotation. Send the approval draft for review."_

![Preview blocked before approval](./images/preview-approval-required.png)

_Figure 11 — message shown when **Preview** is clicked before approval._

After approval, **Preview ▸ View Details** opens the quotation document.

:::note
The customer portal preview can show a placeholder logo and a **Connect with your software!** button. These belong to the portal preview only and do not appear in the printed quotation PDF.
:::

## Quotation actions

The quotation provides several actions at the top of the form.

| Action                     | Purpose                                                     | Available       |
| -------------------------- | ----------------------------------------------------------- | --------------- |
| **Send for Approval**      | Submit the quotation for pricing approval.                  | Before approval |
| **Discard Approval Draft** | Discard the approval draft.                                 | Before approval |
| **Send**                   | Send the quotation to the customer.                         | After approval  |
| **Print**                  | Print or generate a printable quotation.                    | After approval  |
| **Send PRO-FORMA Invoice** | Send a pro-forma invoice to the customer.                   | After approval  |
| **Confirm**                | Confirm the quotation and proceed to the sales order stage. | After approval  |
| **Preview**                | Preview the quotation. Before approval a message is shown.  | Always          |
| **Cancel**                 | Cancel the quotation.                                       | Always          |

## Cancelled quotations

When a quotation is cancelled, the approval buttons are hidden. A cancelled quotation shows only **Preview** and **Set to Quotation**, so it cannot be sent to approvers.

![Cancelled quotation](./images/quotation-cancelled.png)

_Figure 12 — a cancelled quotation shows only **Preview** and **Set to Quotation**._

## Quotation status

The quotation progresses through the following stages:

```mermaid
flowchart LR
    A[Quotation] --> B[Send for Approval]
    B --> C[Approved]
    C --> D[Quotation Sent]
    D --> E[Sales Order]
```

---

## Related pages

- [Sales Quotations & Orders](../sales-app/creating-a-quotation.md) — the full quotation and sales order process.
- [Quotation Approval](../sales-app/quotation-approval.md) — the approval process in detail.
- [CRM Overview](./overview.md)
- [Managing the Pipeline](./pipeline.md)

:::info

**Create Invoice** becomes available only after the quotation is approved and confirmed. The invoicing steps are not covered in this CRM quotation section.

:::
