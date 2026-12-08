---
title: Sales Configuration & Settings
sidebar_position: 12
description: Administrator guide to the Sales Configuration menu, sale order types, settings, sales teams and approval permission.
---

# Sales Configuration & Settings

This page is for administrators. It describes the **Configuration** menu of the Sales app and the settings that affect quotations.

## The Configuration menu

![Sales Configuration menu](./images/sales-config-menu.png)

_Figure 1 — the **Configuration** menu._

| Group           | Entries                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------- |
| General         | **Sale Order Types**, **LED Additional Components**, **Settings**, **Sales Teams**          |
| Sales Orders    | **Headers/Footers**, **Delivery Methods**, **Tags**                                         |
| Products        | **Attributes**, **Combo Choices**, **Categories**, **Product Tags**, **Units & Packagings** |
| Online Payments | **Payment Providers**, **Payment Methods**                                                  |
| Activities      | **Activity Plans**                                                                          |
| LED             | **LED Configurations**                                                                      |

## Sale Order Types

**Sales ▸ Configuration ▸ Sale Order Types** lists **Fixed**, **Rental** and **Creative** with their **Configurator Mode**.

![Sale Order Types](./images/sale-order-types-list.png)

_Figure 2 — the sale order types._

| Setting                        | Purpose                                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------- |
| **Configurator Mode**          | **Standard (full engineering configurator)** or **Manual (LED product only)**.                 |
| **Check Customer Eligibility** | Shows an advisory warning when the customer's **Allowed Sales Types** do not include the type. |

See [Creating a Quotation](./creating-a-quotation.md#how-the-types-are-set-up) for the full explanation.

## Settings

Go to **Sales ▸ Configuration ▸ Settings**. The settings used in this guide are described below. Click **Save** after changing a setting.

### Pricing

![Pricing settings](./images/sales-settings-pricing.png)

_Figure 3 — product catalog and pricing settings._

| Setting                                 | Purpose                                                     |
| --------------------------------------- | ----------------------------------------------------------- |
| **Variants** and **Variant Grid Entry** | Sell product variants and add several variants from a grid. |
| **Units of Measure & Packagings**       | Sell products in different units.                           |
| **Discounts**                           | Allow discounts on order lines.                             |
| **Pricelists**                          | Use more than one price per product.                        |
| **Margins**                             | Show margins on orders.                                     |

### LED Screen Configurator

![LED Screen Configurator setting](./images/sales-settings-led-configurator.png)

_Figure 4 — the **Per Sqft Cost Read Only** setting._

| Setting                     | Purpose                                                                                                                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Per Sqft Cost Read Only** | When on, the **Per Sqft Cost** in **AI Configure** always comes from the Sales Price of the LED product and cannot be edited. When off, it is filled in the same way but can be edited. |

### Quotations and orders

![Quotation and shipping settings](./images/sales-settings-shipping-options.png)

_Figure 5 — quotation and order settings._

| Setting                              | Purpose                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------- |
| **Lock Confirmed Sales**             | No longer allow editing of orders once they are confirmed.                |
| **Pro-Forma Invoice**                | Allows sending a pro-forma invoice to customers.                          |
| **Default AMC Coordinator**          | AMC coordinator filled in on new quotations.                              |
| **Hide Subscription and AMC Fields** | Hides the AMC columns on quotations and the subscription tab on products. |
| **Default CC Recipients**            | People copied when a sales order email is sent.                           |
| **Delivery Methods**                 | Compute shipping costs on orders.                                         |
| **Invoicing Policy**                 | Invoice what is ordered or what is delivered.                             |

### Default Quotation Note

The **Default Quotation Note** is the **Terms and Conditions** table that new quotations start with.

![Default Quotation Note](./images/sales-settings-quotation-note.png)

_Figure 6 — the **Default Quotation Note**._

It contains **Valid Period** (15 days by default), **Delivery**, **Payment Term**, **Warranty**, **Client Scope** and **Our Scope**. Changing it affects new quotations only. See [Sales Quotations](../crm/quotation.md#terms-and-conditions).

## Sales Teams

**Sales ▸ Configuration ▸ Sales Teams** lists the teams. Open a team to see its leader, email alias, the people it accepts emails from, the invoicing target and its members. Use **Add Salespersons** to add members.

![A sales team](./images/sales-teams.png)

_Figure 7 — a sales team with its members._

## Headers/Footers, Delivery Methods and Tags

| Entry                | Purpose                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| **Headers/Footers**  | Upload the header and footer pages used on quotations.                                                |
| **Delivery Methods** | Shipping methods offered with **Add shipping**, for example **Standard delivery** with a fixed price. |
| **Tags**             | Labels used to group sales orders.                                                                    |

![Standard delivery method](./images/sales-delivery-methods.png)

_Figure 8 — a delivery method._

![Order tags](./images/sales-tags.png)

_Figure 9 — order tags._

## Approval permission

Quotation approval is limited to people who have been given approval permission. An administrator assigns it on the user record:

1. Go to **Settings ▸ Users & Companies ▸ Users**.
2. Open the user.
3. In **Access Rights**, set the **Approvals** field.
4. Click **Save**.

The role you choose decides what the person can review and decide. The roles are listed in the **Approvals** field, and a description is shown when you point at a role.

## Related pages

- [Sales Menu Overview](./sales-overview.md)
- [Quotation Approval](./quotation-approval.md)
- [LED Additional Components](./led-additional-components.md)
