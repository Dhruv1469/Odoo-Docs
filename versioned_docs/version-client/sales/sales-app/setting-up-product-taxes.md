---
title: Setting Up Product Taxes
sidebar_position: 3
description: Set the sales tax on a product, check how it appears on a quotation line and change the tax on a line when needed.
---

# Setting Up Product Taxes

The tax on a quotation line comes from the **Sales Taxes** field of the product. Set the tax once on the product so that every new quotation line for that product gets the correct tax and **Tax Amount**.

## At a glance

| Item           | Value                                                                   |
| -------------- | ----------------------------------------------------------------------- |
| Module         | Sales ▸ Products                                                        |
| Where to set   | **Sales Taxes** field on the **General Information** tab of the product |
| Where it shows | **Taxes** and **Tax Amount** columns of the quotation order lines       |
| Applies to     | LED modules, media controllers and any other product you quote          |

:::info[Before you start]
You need access to edit products. The taxes you can choose from (for example **9% SGST S**, **9% CGST S** and **18% GST S**) are the sales taxes already created in your accounting setup.
:::

---

## Set the sales tax on a product

### Step 1 — Open the product

**Navigation:** Sales ▸ Products ▸ Products ▸ select the product

1. Open the product, for example **Osel 4 (256x128) - INDOOR MODULE**.
2. Stay on the **General Information** tab.

You can also open the product directly from a quotation by clicking the product link on the order line.

### Step 2 — Select the sales tax

1. Click the **Sales Taxes** field.
2. Select the tax from the list, for example **18% GST S**.
3. If the tax you need is not listed, click **Search more…** to see all available taxes.

![Sales Taxes dropdown on the product form](./images/product-sales-taxes-dropdown.png)

**Result:** the tax appears as a tag in the field. The price including tax is shown next to it, for example **(₹ 1.18 Incl. Taxes)** for a sales price of ₹ 1.00.

![Product with the 18% GST S sales tax selected](./images/product-sales-taxes-selected.png)

For example, the LED product **EDGESTER Indoor OSEL - 3** has **18% GST S** in **Sales Taxes**. Its sales price of ₹ 6,000.00 therefore shows ₹ 7,080.00 including taxes, and the tax is applied on the quotation line.

![LED product with 18% GST set in Sales Taxes](./images/led-product-sales-taxes.png)

### Step 3 — Save the product

Click the **Save** (cloud) icon next to the product name.

:::warning[Do not leave Sales Taxes empty]
If a product has no **Sales Taxes**, its quotation line is created without a tax and **Tax Amount** shows **₹ 0.00**. Set the tax on every product you quote, including the LED module products.
:::

:::note
**Sales Taxes** is used on quotations and sales orders. **Purchase Taxes**, shown below it, is used on purchases and is a separate field.
:::

---

## Check the tax on a quotation

Tax set on a product is picked up when the product is added to a quotation line.

1. Create a quotation and add the product to the **Order Lines**.
2. Check the **Taxes** column and the **Tax Amount** column on the line.

![Quotation line with the tax filled in from the product](./images/quotation-line-tax-default.png)

:::note[The tax on the line can differ from the product]
The tax shown on a line can be different from the tax on the product. In the example above, the product tax is **18% GST S**, but the line for a customer in Delhi shows **18% IGST S**. Confirm with your accounts team which tax applies to each customer.
:::

:::tip
Tax changes on a product apply to new quotation lines. Lines already on an existing quotation keep the tax they already have, so review them and change the tax on the line if needed.
:::

---

## Change the tax on a quotation line

Use this when a single line needs a different tax from the product default.

1. Click the **Taxes** field on the order line.
2. Click the **x** on the existing tax tag to remove it.
3. Open the **Taxes** dropdown and select the required tax.

![Taxes dropdown on the quotation line](./images/quotation-line-tax-dropdown.png)

| Tax available in the list | Use                                     |
| ------------------------- | --------------------------------------- |
| **18% IGST S**            | Integrated GST at 18%.                  |
| **9% SGST S**             | State GST at 9%.                        |
| **9% CGST S**             | Central GST at 9%.                      |
| **18% GST S**             | GST at 18%, split into SGST and CGST.   |
| **Search more…**          | Opens the full list of available taxes. |

**Result:** the **Tax Amount** on the line updates, and the totals at the bottom of the quotation show the tax split, for example **SGST/UTGST**.

![Quotation line with 18% GST S applied and the tax amount updated](./images/quotation-line-tax-applied.png)

:::tip[Check the totals]
Scroll to the bottom of the quotation and confirm the **Untaxed Amount**, the tax lines and the **Total** before sending the quotation for approval.
:::

---

## Related pages

- [LED Additional Components](./led-additional-components.md) — set up the extra charges that can be added to a screen configuration.
- [Creating a Quotation](./creating-a-quotation.md) — create a quotation from an opportunity.
- [LED Screen Configuration](./led-screen-configuration.md) — configure the screen; taxes are calculated on the resulting order lines.
- [Quotation Approval](./quotation-approval.md) — review taxes and amounts on the order lines before approval.
