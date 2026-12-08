---
title: Creating a Quotation
sidebar_position: 5
description: Create a quotation from an opportunity, review the quotation details and select the sale order type.
---

# Creating a Quotation

A sales quotation can be created directly from a CRM opportunity. It holds the customer, address, pricing, payment and sales details needed to prepare an offer.

## Create a quotation

### Step 1 — Open the opportunity

**Navigation:** CRM ▸ Pipeline ▸ select the opportunity

1. Open the required opportunity.
2. Click **New Quotation**.

![Opportunity with the New Quotation button](./images/selected.png)

**Result:** the quotation form opens with the customer details filled in from the opportunity.

![New quotation form with customer, address and payment details](./images/quotation-form-addresses.png)

---

## Review the quotation information

Before configuring the quotation, review the details already available on the form.

| Field                | Purpose                                                     |
| -------------------- | ----------------------------------------------------------- |
| **Customer**         | Customer for whom the quotation is being prepared.          |
| **Expiration**       | Date until which the quotation remains valid.               |
| **Pricelist**        | Pricelist used to calculate product prices.                 |
| **Payment Terms**    | Payment conditions applicable to the quotation.             |
| **End Customer**     | End customer information, when applicable.                  |
| **Invoice Address**  | Address used for invoicing.                                 |
| **Delivery Address** | Address used for delivery.                                  |
| **Sale Order Type**  | Type or category of the sales order.                        |
| **Quotation Layout** | Layout used when the quotation document is printed or sent. |

:::tip[Check before you continue]
Confirm the customer, addresses, payment terms and sale order type before opening the configurator.
:::

### Invoice and delivery addresses

The **Invoice Address** and **Delivery Address** are shown on the quotation form so you can check them before you configure the quotation. The address can affect which tax is applied, so review both, especially when the customer has separate invoice and delivery addresses.

:::note[For administrators]
If these fields are not visible on the quotation form, enable the **Customer Addresses** option in the system settings.

![Address options in the system settings](./images/customer-addresses-settings.png)

_Figure 1 — address-related options in the system settings._
:::

---

## Select the sale order type

The **Sale Order Type** identifies the category of the sales order being prepared.

| Available type | Use                                                         | How AI Configure works                                                                                   |
| -------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Fixed**      | Select when the order is a fixed type.                      | Full configurator (**Standard**).                                                                        |
| **Rental**     | Select when the order is related to a rental.               | Full configurator (**Standard**). Customers are checked for rental eligibility.                          |
| **Creative**   | Select when the order is related to a creative requirement. | Manual: only the LED product and number of screens are chosen, and the rest is entered on the quotation. |

1. Click the **Sale Order Type** field.
2. Select **Fixed**, **Rental** or **Creative**.

![Sale Order Type dropdown showing Fixed, Rental and Creative](./images/order-type.png)

**Result:** the selected type is saved on the quotation and is shown again at the top of the **LED Screen Configurator**.

### How the types are set up

The available types are listed in **Sales ▸ Configuration ▸ Sale Order Types**. Each type has these settings:

![Sale Order Types list with the configurator mode of each type](./images/sale-order-types-list.png)

_Figure 2 — the Sale Order Types list._

| Setting                        | Meaning                                                                                                                                                                                                                                                                                                                |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name** and **Code**          | Name shown on the quotation and the short code of the type.                                                                                                                                                                                                                                                            |
| **Configurator Mode**          | **Standard (full engineering configurator)** keeps the full Environment → Pixel Pitch → Brightness → LED Product → Fit / Controller / Pricing configurator. **Manual (LED product only)** shows only an LED Product picker, and the screen dimensions, quantities and commercial details are entered on the quotation. |
| **Check Customer Eligibility** | When selected, the quotation shows an advisory warning if the customer does not have this type in its **Allowed Sales Types**.                                                                                                                                                                                         |
| **Sequence**                   | Order in which the types are listed.                                                                                                                                                                                                                                                                                   |
| **Active**                     | Inactive types are not offered on quotations.                                                                                                                                                                                                                                                                          |

![Sale order type with the Configurator Mode explanation](./images/sale-order-type-configurator-mode.png)

_Figure 3 — **Configurator Mode** on a sale order type._

![Check Customer Eligibility explanation](./images/sale-order-type-eligibility.png)

_Figure 4 — **Check Customer Eligibility** on a sale order type._

See [Sales Configuration & Settings](./sales-configuration.md) for the administrator view.

:::note[Rental warning]
If you select **Rental** for a customer that is not set up for Rental sales, a warning is shown on the form. The warning is advisory and does not block the quotation. Review it and make sure the customer and **Sale Order Type** are correct before you continue.

The warning appears because **Check Customer Eligibility** is selected for the **Rental** type and **Rental** is not in the customer's **Allowed Sales Types**. Allowed types are set on the customer (company) record.

![Warning that the customer is not allowed for Rental sales](./images/rental-warning.png)

_Figure 5 — the Rental eligibility warning._
:::

:::note[Changing the customer clears the type]
When you change the **Customer**, the **Sale Order Type** is cleared so that a type chosen for the previous customer is not carried over by mistake. **Sale Order Type** is mandatory, so select the type that suits the new customer before you save.
:::

---

## Select the quotation layout

**Quotation Layout** controls how the quotation document is laid out when it is printed or sent.

Choose **Comparative** when you want to show the customer more than one option on the same quotation. See [Comparative Quotation](./comparative-quotation.md) for how to add, select and print the comparisons.

If you choose **Comparative**, every product line must be part of a comparison. When product lines that are not part of a comparison already exist, the system shows a **Delete these lines first** message listing them. **Comparative** cannot be selected until those lines are deleted.

![Delete these lines first message](./images/comparative-delete-lines-warning.png)

_Figure 6 — message shown when **Comparative** is chosen while other product lines exist._

1. Click **Close** on the message.
2. Delete the listed product lines from **Order Lines**.
3. Choose **Comparative** again.

:::warning
**Comparative** cannot be selected while those lines remain. This ensures the quotation total always matches the comparisons you can see.
:::

---

## Open the configurator

When the quotation details are complete, click **AI Configure** at the top right of the form.

![AI Configure button on the quotation form](./images/ai-configure.png)

The next page explains how to use the configurator. With the **Creative** type, the configurator is shorter; see [Creative orders](./led-screen-configuration.md#creative-orders).

---

## Related pages

- [LED Screen Configuration](./led-screen-configuration.md) — configure the quotation using **AI Configure**.
- [Comparative Quotation](./comparative-quotation.md) — offer alternative configurations on one quotation.
- [Quotation Approval](./quotation-approval.md) — submit the quotation for approval when required.
- [Sending & Confirming the Quotation](./sending-confirming-quotation.md) — send the quotation and confirm the sales order.
