---
title: Sales Menu Overview
sidebar_position: 1
description: 'A tour of the Sales menus: quotations, orders, invoicing, products and pricelists.'
---

# Sales Menu Overview

The **Sales** app holds quotations, sales orders, products and reports. The top menu has these entries:

| Menu              | What it contains                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| **Quotations**    | All quotations and their status.                                                                  |
| **Orders**        | Confirmed sales orders.                                                                           |
| **To Invoice**    | Orders waiting to be invoiced and orders to upsell.                                               |
| **Products**      | Products, product variants and pricelists.                                                        |
| **Reporting**     | Sales analysis by salesperson, product and customer. See [Sales Reporting](./sales-reporting.md). |
| **Configuration** | Settings and master data. See [Sales Configuration & Settings](./sales-configuration.md).         |

## Quotations

**Sales ▸ Quotations** lists the quotations. By default only **My Quotations** are shown.

![Quotations list](./images/sales-quotations-list.png)

_Figure 1 — the quotations list._

| Column              | Information                                           |
| ------------------- | ----------------------------------------------------- |
| **Number**          | Quotation reference, for example S00101.              |
| **Creation Date**   | When the quotation was created.                       |
| **Customer**        | Customer of the quotation.                            |
| **Salesperson**     | Person who owns the quotation.                        |
| **AMC Coordinator** | Person coordinating the annual maintenance contract.  |
| **Activities**      | Planned activities.                                   |
| **Total**           | Total amount of the quotation.                        |
| **Status**          | **Quotation**, **Quotation Sent** or **Sales Order**. |

Use the view buttons at the top right to switch between list, kanban, calendar, pivot and graph views. To create a quotation, see [Creating a Quotation](./creating-a-quotation.md).

## Orders

**Sales ▸ Orders** lists the confirmed sales orders with their order date, customer, salesperson, total and **Invoice Status**.

![Sales orders list](./images/sales-orders-list.png)

_Figure 2 — the sales orders list._

## To Invoice

The **To Invoice** menu has two lists:

| List                  | Purpose                                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Orders to Invoice** | Confirmed orders that are ready to be invoiced.                                                                                               |
| **Orders to Upsell**  | Orders where more was delivered than ordered, so extra items can be offered to the customer. The list is empty when there are no such orders. |

![Orders to Invoice](./images/sales-to-invoice.png)

_Figure 3 — orders waiting to be invoiced._

![Orders to Upsell, empty list](./images/sales-orders-to-upsell.png)

_Figure 4 — the **Orders to Upsell** list when there is nothing to upsell._

This documentation ends at the creation of the sales order. The invoicing steps are not covered here.

## Products

**Sales ▸ Products** shows the products that can be sold, by default with the **Sales** filter applied. The list includes LED screens, media controllers, installation and mounting items, and the **OSEL Display - Creative** placeholder used for Creative orders.

![Products](./images/sales-products.png)

_Figure 5 — the products list._

Open a product to see its details.

![Product form, General Information tab](./images/product-form-general.png)

_Figure 6 — a product form._

| Tab                                                                | What it contains                                                                                                                                                                                  |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **General Information**                                            | Product type (**Goods**, **Service** or **Combo**), **Sales Price**, **Sales Taxes**, invoicing policy and internal reference. For some LED products a note shows the price range of the product. |
| **Attributes & Variants**                                          | Technical attributes of the product, such as cabinet size, resolution, weight, brightness, refresh rate and cabinet type.                                                                         |
| **Sales**, **Prices**, **Purchase**, **Inventory**, **Accounting** | Standard product information.                                                                                                                                                                     |
| **LED Configurator**                                               | Settings used by the LED Screen Configurator. These are maintained by administrators.                                                                                                             |

![Attributes of a product](./images/product-attributes-list.png)

_Figure 7 — the attributes of a media controller._

:::warning
Adding or deleting attributes recreates the existing variants and removes their customizations. Ask your administrator before changing the attributes of a product.
:::

Every LED product needs its **Sales Taxes** set. See [Setting Up Product Taxes](./setting-up-product-taxes.md).

### Product Variants and Pricelists

**Products ▸ Product Variants** lists each product variant with its internal reference, sales price and cost.

![Product variants](./images/sales-product-variants.png)

_Figure 8 — product variants._

**Products ▸ Pricelists** lists the pricelists. The system has one **Default** pricelist in INR.

![Pricelists](./images/sales-pricelists.png)

_Figure 9 — pricelists._

## Related pages

- [Creating a Quotation](./creating-a-quotation.md)
- [Sales Reporting](./sales-reporting.md)
- [Sales Configuration & Settings](./sales-configuration.md)
