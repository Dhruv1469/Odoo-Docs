---
title: LED Additional Components
sidebar_position: 4
description: Set up the additional components, such as shipping, installation and mounting frame, that can be added to an LED screen configuration, including pricing type and calculation basis.
---

# LED Additional Components

**LED Additional Components** is the master list of extra charges that can be added to an LED screen configuration, for example **Shipping**, **Installation Charges** or **MS Structure / Mounting Frame**. Each component defines how its amount is calculated, its default rate and how it is applied to the quotation.

Set the components up once. When someone configures a screen, they pick from this list in the **Pricing & Summary** section of the configurator.

## At a glance

| Item    | Value                                                                                  |
| ------- | -------------------------------------------------------------------------------------- |
| Module  | Sales ▸ Configuration                                                                  |
| Menu    | **LED Additional Components**                                                          |
| Used in | **Additional Components** under **4 Pricing & Summary** in the LED Screen Configurator |
| Result  | The selected components become order lines on the quotation                            |

---

## Open the additional components list

**Navigation:** Sales ▸ Configuration ▸ LED Additional Components

![Configuration menu with LED Additional Components](./images/additional-components-open-menu.png)

The list shows every component with its pricing details.

![List of additional components](./images/additional-components-master-list.png)

| Column                                | Information shown                                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Name**                              | Name of the component, as shown in the configurator.                                      |
| **Pricing Type**                      | **Fixed Price** or **Range Price**.                                                       |
| **Calculation Basis**                 | How the amount is calculated: **Fixed Amount**, **Per Sqft**, **Per Unit** or **Per Kg**. |
| **Price**                             | Default rate for a **Fixed Price** component.                                             |
| **Minimum Price** / **Maximum Price** | Lowest and highest rate for a **Range Price** component.                                  |
| **Default Apply As**                  | Where the amount is applied on the quotation, for example **Sale Order Line**.            |
| **Sale Order Line Product**           | Product used for the order line that is created.                                          |

### Components available

| Component                         | Pricing Type | Calculation Basis | Price       | Sale Order Line Product                  |
| --------------------------------- | ------------ | ----------------- | ----------- | ---------------------------------------- |
| **MS Structure / Mounting Frame** | Fixed Price  | Per Sqft          | ₹ 1,500.00  | [OSEL-MOUNTING-FRAME] Mounting Frame     |
| **Installation Charges**          | Fixed Price  | Per Sqft          | ₹ 1,500.00  | [OSEL-INSTALLATION] Installation Charges |
| **Shipping**                      | Fixed Price  | Fixed Amount      | ₹ 35,000.00 | [OSEL-SHIPPING] Shipping                 |
| **MS Structure (by weight)**      | Fixed Price  | Per Kg            | ₹ 0.00      | [OSEL-MOUNTING-FRAME] Mounting Frame     |
| **PDU (Power Distribution Unit)** | Fixed Price  | Per Unit          | ₹ 0.00      | [OSEL-PDU] PDU (Power Distribution Unit) |
| **Media Player**                  | Fixed Price  | Per Unit          | ₹ 0.00      | [OSEL-MEDIA-PLAYER] Media Player         |

:::note
A rate of ₹ 0.00 means no default rate is set. Enter the rate on the quotation, or set a default price on the component.
:::

---

## Open or edit a component

1. Click the component name in the list.
2. The component form opens.

![Additional component form](./images/additional-components-record.png)

| Field                                 | Description                                                                               |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Name**                              | Name of the component.                                                                    |
| **Pricing Type**                      | **Fixed Price** uses one default price. **Range Price** uses a minimum and maximum price. |
| **Calculation Basis**                 | Basis used to calculate the amount.                                                       |
| **Price**                             | Default rate. Shown for **Fixed Price**.                                                  |
| **Minimum Price** / **Maximum Price** | Rate limits. Shown for **Range Price**.                                                   |
| **Default Apply As**                  | How the amount is applied on the quotation, for example **Sale Order Line**.              |
| **Sale Order Line Product**           | Product used to create the order line.                                                    |
| **Sequence**                          | Position of the component in the list.                                                    |
| **Active**                            | Untick to stop the component from being used.                                             |

To add a new component, click **New** and fill in the same fields.

---

## Choose the calculation basis

The **Calculation Basis** decides how the quantity is worked out when the component is added to a screen configuration.

1. Click the **Calculation Basis** field.
2. Select the required option.

![Calculation Basis options](./images/additional-components-calc-basis-options.png)

| Option           | How the amount is calculated                       | Example component                                   |
| ---------------- | -------------------------------------------------- | --------------------------------------------------- |
| **Fixed Amount** | One fixed amount, whatever the screen size.        | Shipping                                            |
| **Per Sqft**     | Rate multiplied by the screen area in square feet. | Installation Charges, MS Structure / Mounting Frame |
| **Per Unit**     | Rate multiplied by the quantity.                   | PDU, Media Player                                   |
| **Per Kg**       | Rate multiplied by the weight in kg.               | MS Structure (by weight)                            |

:::tip
The configurator shows the basis in the **Calculation Basis** column and the quantity or area in **Qty / Area**. See [LED Screen Configuration](./led-screen-configuration.md).
:::

---

## Choose the pricing type

The **Pricing Type** decides whether the component has one default price or a price range.

1. Click the **Pricing Type** field.
2. Select **Fixed Price** or **Range Price**.

![Pricing Type options](./images/additional-components-pricing-type-options.png)

| Pricing type    | Fields shown                         | Use                                                           |
| --------------- | ------------------------------------ | ------------------------------------------------------------- |
| **Fixed Price** | **Price**                            | The rate is the same each time, for example ₹ 1,500 per sqft. |
| **Range Price** | **Minimum Price**, **Maximum Price** | The rate can vary between a lowest and a highest value.       |

When you select **Range Price**, the **Price** field is replaced by **Minimum Price** and **Maximum Price**. Enter both values.

![Range Price with minimum and maximum price](./images/additional-components-range-price.png)

---

## Save the changes

Click the **Save** (cloud) icon to save the component, or the **x** icon next to it to discard your changes.

:::warning[Changes affect new configurations]
Changes to a component's rate or calculation basis apply when the component is added to a screen configuration. Quotations that are already configured keep their existing order lines.
:::

---

## Add the components to a quotation

After the components are set up, add them in the configurator:

1. Open the quotation and click **AI Configure**.
2. Go to **4 Pricing & Summary**.
3. Under **Additional Components**, click **Add Component** and choose the component.
4. Adjust the **Rate** if needed.

The full steps are on the [LED Screen Configuration](./led-screen-configuration.md#step-6--review-the-pricing-and-add-components) page.

---

## Related pages

- [Setting Up Product Taxes](./setting-up-product-taxes.md) — set the tax on the products and order lines these components create.
- [LED Screen Configuration](./led-screen-configuration.md) — add the components while configuring the screen.
- [Quotation Approval](./quotation-approval.md) — review the component order lines before approval.
