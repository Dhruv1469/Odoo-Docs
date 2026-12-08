---
title: Comparative Quotation
sidebar_position: 5.5
description: Offer the customer alternative configurations on one quotation using the Comparative layout, choose the comparison that counts, and see how it prints.
---

# Comparative Quotation

Use the **Comparative** quotation layout when you want to show the customer more than one option on the same quotation, for example two different LED products for the same screen area. Each option is a **comparison**. The comparisons are alternatives: only the comparison you select is included in the quotation total.

:::info[Before you start]
Complete the customer, address, **Sale Order Type** and payment details first. See [Creating a Quotation](./creating-a-quotation.md).
:::

---

## Select the Comparative layout

**Navigation:** Sales ▸ Orders ▸ Quotations ▸ open or create a quotation

1. In the **Quotation Layout** field, click the field and select **Comparative**.
2. Save the quotation.

![Quotation Layout field with Comparative selected](./images/comparative-layout-select.png)

_Figure 1 — selecting **Comparative** in **Quotation Layout**._

**Result:** the **Order Lines** tab shows **Comparative Options** instead of the usual order lines. A message reminds you that comparisons are alternatives and that only the selected comparison is included in the quotation total.

:::warning[Existing product lines]
If the quotation already has product lines that are not part of a comparison, **Comparative** cannot be selected until you delete them. See [Select the quotation layout](./creating-a-quotation.md#select-the-quotation-layout).
:::

---

## Add the comparisons

Each comparison is shown as a card under **Comparative Options**. A new quotation starts with **Comparison 1**, which shows **No screens configured yet** until you configure it.

### Configure a comparison

1. On the comparison card, click **AI Configure**.
2. In the **Configure Screens** window, enter how many screens you want to configure for this comparison. The default is **1**.
3. Click **Continue**.

![Configure Screens window asking how many screens to configure](./images/comparative-configure-screens.png)

_Figure 2 — the **Configure Screens** window for **Comparison 1**._

4. Complete the **LED Screen Configurator** in the same way as for a normal quotation. See [LED Screen Configuration](./led-screen-configuration.md).

**Result:** the comparison card is filled with the product, screen details, controller and pricing of the configuration you chose.

### Add another comparison

1. Click **+ Add Comparison**.
2. Click **AI Configure** on the new card and configure it as above.

Repeat for every option you want to show the customer. Each card is named **Comparison 1**, **Comparison 2** and so on.

---

## Read a comparison card

Every card shows the same rows, so the options can be compared side by side.

![Two comparison cards side by side](./images/comparative-cards.png)

_Figure 3 — **Comparison 1** and **Comparison 2** side by side._

| Section                   | Rows shown by default                                          |
| ------------------------- | -------------------------------------------------------------- |
| **Product**               | Product, Environment, Pixel Pitch, Number of Screens           |
| **Screen Specifications** | Fitted Size, Resolution, Screen Area, Cabinets / Modules       |
| **Performance**           | Brightness, Refresh Rate, Max Power                            |
| **Controller**            | Controller, Controller Qty, Controller Amount                  |
| **Pricing**               | LED Screen Amount, Screens + Controllers, **Comparison Total** |

Each card also has two buttons:

| Button                | Purpose                                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Select Comparison** | Makes this comparison the one that counts in the quotation total. The selected card shows a **Selected** label. |
| **Manage Screens**    | Opens the screens of this comparison so you can review or change them.                                          |

---

## Select the comparison that counts

1. Click **Select Comparison** on the option the customer is going to take.

![Select Comparison and Manage Screens buttons on the comparison cards](./images/comparative-select-comparison.png)

_Figure 4 — choosing the selected comparison._

**Result:** the quotation total changes to the **Comparison Total** of the selected card. The change is recorded in the chatter as **Selected Comparison**, together with the old and new **Total** and **Untaxed Amount**.

:::warning[Changing the selection needs approval again]
The total follows the selected comparison. If you select a different comparison from the one that was approved, the price changes, so you have to click **Send for Approval** again. Until it is approved, the quotation cannot be confirmed.

If you select the approved comparison again, the original price is restored and you do not need to send it for approval again. See [Quotation Approval](./quotation-approval.md).
:::

---

## Choose the rows to show — Customize Fields

Click **Customize Fields** at the top right of **Comparative Options** to choose which rows are shown for each comparison.

![Customize Fields window with rows grouped by section](./images/comparative-customize-fields.png)

_Figure 5 — the **Customize Fields** window._

The rows are grouped as **Product**, **Screen Specifications**, **Performance**, **Controller** and **Pricing**. Tick the rows you want and click **Save**.

| Button               | Purpose                             |
| -------------------- | ----------------------------------- |
| **Save**             | Applies your selection.             |
| **Reset to Default** | Returns to the default set of rows. |
| **Show All**         | Ticks every row.                    |
| **Cancel**           | Closes the window without changes.  |

:::note
The same choice applies to the comparison cards, the customer preview and the PDF. Rows such as **Weight**, **Viewing Distance**, **Available Area** and **Screen Configuration** are not ticked by default.
:::

---

## Quotation charges and summary

Below the comparison cards, **Quotation Charges** holds the charges that are common to all comparisons: **Mounting Frame**, **Installation Charges** and **Shipping**. They are added once, whichever comparison is selected, and shown as **Common Charges Total**.

![Comparison cards, quotation charges and quotation summary](./images/comparative-charges-summary.png)

_Figure 6 — **Quotation Charges** and **Quotation Summary**._

The **Quotation Summary** shows the **Selected Comparison**, its **Screens + Controllers** amount, the **Common Charges**, and the **Untaxed Amount** and taxes that follow from them.

The **Discount**, **Add Signature & Stamp** and **Add shipping** buttons work as described in [Discount, Signature & Shipping](./quotation-extras.md).

---

## Print the quotation

Click **Print** to download the quotation as a PDF. The PDF starts with the customer, invoice and delivery details, then the quotation number, date, expiration and salesperson. The **End Customer** appears when **Show End Customer in Exported PDF** is ticked on the **Other Info** tab.

![First page of the printed comparative quotation](./images/comparative-pdf-first-page.png)

_Figure 7 — customer details at the top of the PDF._

Under **Technical & Commercial Comparison**, the PDF shows one column per comparison, using the rows chosen in **Customize Fields**.

![Technical and commercial comparison table in the PDF](./images/comparative-pdf-comparison.png)

_Figure 8 — the comparison table in the PDF._

The table ends with the **Comparison Total** of every option. **Quotation Charges** follow, with the **Total Quotation Charges**, and then the **Terms and Conditions**.

![Comparison totals, quotation charges and terms in the PDF](./images/comparative-pdf-charges.png)

_Figure 9 — totals, charges and terms in the PDF._

:::tip[Check before you send]
Open **Preview** or **Print** and confirm that the rows, totals and the selected comparison are what you want the customer to see. Then continue with [Sending & Confirming the Quotation](./sending-confirming-quotation.md).
:::

---

## Related pages

- [Creating a Quotation](./creating-a-quotation.md) — quotation details and the **Quotation Layout** field.
- [LED Screen Configuration](./led-screen-configuration.md) — configure each comparison with **AI Configure**.
- [Quotation Approval](./quotation-approval.md) — approval of the quotation price.
- [Sending & Confirming the Quotation](./sending-confirming-quotation.md) — send the quotation and confirm the sales order.
