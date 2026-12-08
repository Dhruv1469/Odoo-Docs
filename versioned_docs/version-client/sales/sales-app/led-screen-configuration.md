---
title: LED Screen Configuration
sidebar_position: 6
description: Configure an LED screen from the AI Configure dialog, check the fit, choose a media controller, review pricing and apply the configuration to the quotation.
---

# LED Screen Configuration

The **LED Screen Configurator** opens from the quotation form and guides you through four sections: product selection, screen requirement and fit, media controller, and pricing. When you finish, the configuration is added to the quotation as order lines.

## At a glance

| Item             | Value                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Module           | Sales ▸ Quotations                                                                                                              |
| Opens            | **AI Configure** button on the quotation form                                                                                   |
| Sections         | Product Selection, Screen Requirement & Fit, Media Controller, Pricing & Summary                                                |
| Result           | Screen, controller and additional component lines on the quotation                                                              |
| Sale order types | **Fixed** and **Rental** use the full configurator. **Creative** is entered manually (see [Creative orders](#creative-orders)). |

:::info[Before you start]
Create the quotation and select the **Sale Order Type**. See [Creating a Quotation](./creating-a-quotation.md).
:::

## Open the LED screen configurator

On the quotation form, click **AI Configure**.

The **LED Screen Configurator** opens. The **Sale Order Type** appears at the top, followed by a notice that all dimensions are shown as **Width × Height**.

![LED Screen Configurator opened from the quotation, showing the sale order type and the product selection section](./images/configurator-open.png)

:::warning[Verify the calculated values]
All dimensions, fit results, quantities, resolution, pricing and compatibility values are system-calculated. Review them for accuracy before applying the configuration to the quotation.
:::

Each section can be expanded or collapsed. A collapsed section shows a one-line summary of your choices.

---

## Configure the LED screen

### Step 1 — Select the LED product

Open **1 Product Selection** and complete the fields under **Select LED Product**.

| Field                        | Description                                                                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Environment**              | Where the screen will be used: **Indoor** or **Outdoor**.                                                                                           |
| **Light Condition**          | **Normal** or **High Ambient Light**. High Ambient Light also includes outdoor products with higher brightness.                                     |
| **Installation Type**        | **Cabinet Based** or **Module Based**.                                                                                                              |
| **Cabinet Type**             | **MS** or **Die Cast**. Shown for cabinet-based installations.                                                                                      |
| **Die Cast Material**        | **Aluminium** or **Magnesium**. Shown when the cabinet type is **Die Cast**.                                                                        |
| **Minimum Viewing Distance** | Closest distance, in metres, from which the screen will be viewed. The **Pixel Pitch** list then shows only the pitches suitable for that distance. |
| **Pixel Pitch**              | Pixel pitch options that suit your earlier choices, for example 4 mm, 3 mm, 2.5 mm, 2 mm, 1.86 mm or 1.538 mm.                                      |

![Installation Type dropdown showing Cabinet Based and Module Based](./images/installation-type.png)

For a cabinet-based installation, choose the **Cabinet Type** and, for **Die Cast**, the **Die Cast Material**.

![Cabinet Type options](./images/cabinet-type-options.png)

_Figure 1 — **MS** and **Die Cast** cabinet types._

![Die Cast Material options](./images/die-cast-material.png)

_Figure 2 — **Aluminium** and **Magnesium** die cast materials._

Under **Display Performance**, the configurator shows the **Brightness** range (in nits) and the **Refresh Rate** that match your selection.

Finally, choose the **LED Product**. The field shows how many matching products are available.

![LED Product field showing the matching product](./images/select-product.png)

**Result:** the **Selected Product** panel on the right shows the product details.

![Selected product panel with matched specifications](./images/product-selected.png)

![Selected product panel for a cabinet-based product, showing the cabinet size and service access](./images/selected-product-cabinet.png)

_Figure 3 — the **Selected Product** panel for a cabinet-based product._

| Selected product detail            | Information shown                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| **Product name**                   | Name and internal reference of the product.                                          |
| **Matched specifications**         | Environment, pixel pitch, brightness and refresh rate that matched.                  |
| **Pixel Pitch**                    | Pixel-pitch value of the product.                                                    |
| **Module Size** / **Cabinet Size** | Size of one module, or of one cabinet for a cabinet-based installation.              |
| **Resolution**                     | Resolution of one module or cabinet.                                                 |
| **Weight**                         | Module or cabinet weight.                                                            |
| **Service Access**                 | How the screen is serviced, for example **Front**. Shown for cabinet-based products. |
| **Max Power**                      | Maximum power requirement.                                                           |

---

### Step 2 — Enter the customer and site requirements

Open **2 Screen Requirement & Fit**.

1. Choose the unit with the **mm** / **feet** switch.
2. Enter the **Number of Identical Screens**.
3. Enter the **Available Area / Screen** (width and height).
4. Enter the **Required Screen Area / Screen** (width and height).

| Requirement                       | Details                                            |
| --------------------------------- | -------------------------------------------------- |
| **Number of Identical Screens**   | How many screens with the same size are required.  |
| **Available Area / Screen**       | Width and height of the space available on site.   |
| **Required Screen Area / Screen** | Width and height of the screen the customer needs. |
| **Unit**                          | **mm** or **feet**.                                |

![Customer and site requirement fields with the Check Fit button ready](./images/site-requirement.png)

:::note[Number of screens]
**Number of Identical Screens** must be at least **1**. If you enter zero or a negative value and click **Check Fit**, a validation error is shown straight away and you cannot continue until a valid number is entered.

![Validation error for a negative number of screens](./images/number-of-screens-validation.png)

_Figure 4 — "Number of Identical Screens must be at least 1."_
:::

:::note[Available area]
The **Available Area / Screen** width and height must also be greater than zero. If the width is zero when you click **Check Fit**, an **Invalid Operation** message says _Available Width must be greater than 0_.

![Invalid Operation message for a zero available width](./images/check-fit-width-error.png)

_Figure 5 — message shown when the available width is zero._
:::

When all values are entered, the message **Ready to calculate fit** appears.

---

### Step 3 — Check the screen fit

Click **Check Fit**.

If the exact size cannot be built with the selected product, the configurator shows **Screen Fit Options** and asks you to choose the configuration you want to quote.

![Screen fit options with the best smaller and best larger fit](./images/fit-options.png)

| Option               | Details                                                                                                          |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Best Smaller Fit** | Closest configuration that is slightly smaller than requested. The best overall option is marked **Best Match**. |
| **Best Larger Fit**  | Closest configuration that is slightly larger than requested.                                                    |

Each option shows the **Fitted Size**, **Module Matrix** (or **Cabinet Matrix**), **Total Modules** (or **Total Cabinets**), **Resolution**, **Area** and **Difference** from the requested size.

![Screen fit options for a cabinet-based product](./images/fit-options-cabinet.png)

_Figure 6 — fit options showing the cabinet matrix and total cabinets._

Click **Select** on the option you want to quote.

---

### Step 4 — Review the fit preview

The **Fit Preview** compares the **Available** area, the **Requested** area and the **Selected** configuration.

![Selected fit highlighted in the fit preview](./images/fit-selected.png)

Below the options, a badge such as **Valid fit — slightly smaller** or **Valid fit — slightly larger** confirms the result, followed by the full details.

![Detailed fit results for the selected configuration](./images/fit-details.png)

![Detailed fit results for a cabinet-based configuration](./images/fit-details-cabinet.png)

_Figure 7 — detailed fit results for a cabinet-based configuration._

| Detail                                                             | Information shown                                    |
| ------------------------------------------------------------------ | ---------------------------------------------------- |
| **Fitted Size**                                                    | Calculated screen dimensions.                        |
| **Resolution**                                                     | Resolution of one screen.                            |
| **Module Matrix** / **Cabinet Matrix**                             | Arrangement of modules or cabinets (columns × rows). |
| **Total Modules** / **Total Cabinets**                             | Modules or cabinets in one screen.                   |
| **Difference**                                                     | Difference between requested and fitted size.        |
| **Fitted Aspect Ratio**                                            | Aspect ratio of the fitted screen.                   |
| **Total Pixels**                                                   | Pixel count of one screen.                           |
| **Screen Area**                                                    | Area of one screen.                                  |
| **Power**                                                          | Power requirement of one screen.                     |
| **Weight**                                                         | Weight of one screen.                                |
| **Total Modules (All Screens)** / **Total Cabinets (All Screens)** | Modules or cabinets for all identical screens.       |
| **Total Screen Area**                                              | Combined area of all screens.                        |
| **Total Weight**                                                   | Combined weight of all screens.                      |

---

### Step 5 — Select a media controller

Open **3 Media Controller**. The list ranks controllers by the pixel capacity your screen needs, and you can search by name. Controllers that can drive the screen are listed first, then controllers that would need more than one unit, then controllers with insufficient capacity.

![Media controller list with compatibility and best value labels](./images/media.png)

![Controller list showing Insufficient capacity statuses](./images/media-controller-statuses.png)

_Figure 8 — controllers that are too small show **Insufficient capacity**._

![Controller that needs 2 units for pixel capacity](./images/controller-needs-units.png)

_Figure 9 — a controller that needs 2 units._

| Column           | Information shown                                                                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Model**        | Controller model.                                                                                                                                                                                                                            |
| **Capacity**     | Controller pixel capacity.                                                                                                                                                                                                                   |
| **Max Res.**     | Maximum supported resolution.                                                                                                                                                                                                                |
| **Price**        | Controller price.                                                                                                                                                                                                                            |
| **Status**       | **Compatible**, and **Best Value** for the recommended option. A controller that is too small shows **Insufficient capacity**. A controller that works with more than one unit shows a message such as **Needs 2 units for pixel capacity**. |
| **Qty / Action** | **Add** button, then **−** and **+** to change the quantity.                                                                                                                                                                                 |

1. Click **Add** on the required controller.
2. Use **−** and **+** if more than one controller is needed.

**Result:** the **Selected Controllers** summary shows the controller, the **Total Units**, **Total Capacity Required**, **Selected Capacity**, **Remaining Capacity** and a **Sufficient** status when the capacity is enough.

![Selected controllers summary showing a sufficient status](./images/selected-controllers-capacity.png)

| Capacity item               | How it is calculated                                                    |
| --------------------------- | ----------------------------------------------------------------------- |
| **Total Capacity Required** | Based on the resolution **and the number of screens**.                  |
| **Selected Capacity**       | Capacity of the controllers you selected, multiplied by their quantity. |
| **Remaining Capacity**      | **Selected Capacity** minus **Total Capacity Required**.                |

For example, for 2 screens the required capacity is 17,69,472 px. With a selected capacity of 46,00,000 px, the remaining capacity is +28,30,528 px and the status is **Sufficient**.

:::note[More than one controller unit]
When the selection has more than one controller unit, a notice reminds you that the maximum-resolution distribution across the selected controllers requires manual verification. Check it before you apply the configuration.

![Two controller units selected with the manual verification notice](./images/multi-screen-controllers.png)

_Figure 10 — two controller units selected for two screens._
:::

---

### Step 6 — Review the pricing and add components

Open **4 Pricing & Summary**.

| Pricing item                   | Description                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| **Screen Area / Screen**       | Area of one screen in square feet.                                                                                  |
| **Per Sqft Cost**              | Cost per square foot. It is filled from the LED product and can be edited, unless your administrator has locked it. |
| **LED Screen Amount / Screen** | Amount for one screen.                                                                                              |
| **Number of Screens**          | Number of identical screens.                                                                                        |
| **LED Screens Total**          | Total amount for all screens.                                                                                       |
| **Media Controller**           | Controller name, quantity, unit price and controller amount.                                                        |

Check or change the **Per Sqft Cost**. The totals update immediately.

:::note[Per Sqft Cost can be locked]
Administrators can turn on **Per Sqft Cost Read Only** in **Sales ▸ Configuration ▸ Settings ▸ LED Screen Configurator**. When it is on, the **Per Sqft Cost** always comes from the Sales Price of the selected LED product and cannot be edited in the configurator. See [Sales Configuration & Settings](./sales-configuration.md).
:::

#### Add additional components

Use **Additional Components** for extra charges such as shipping or installation.

1. Click **Add Component**.
2. Select the component, for example **MS Structure / Mounting Frame**, **Installation Charges**, **Shipping**, **MS Structure (by weight)**, **PDU (Power Distribution Unit)** or **Media Player**.
3. Adjust the **Rate** if needed.

To add, remove or change the components available in this list, see [LED Additional Components](./led-additional-components.md).

![Additional components list with a component being selected](./images/additional-components.png)

| Column                | Information shown                                                   |
| --------------------- | ------------------------------------------------------------------- |
| **Component**         | Name of the extra item.                                             |
| **Calculation Basis** | How it is calculated, for example **Fixed Amount** or **Per Sqft**. |
| **Default Rate**      | Standard rate for the component.                                    |
| **Qty / Area**        | Quantity or area used for the calculation.                          |
| **Rate**              | Rate used on this quotation. It can be edited.                      |
| **Apply As**          | Where the amount is applied, for example **Sale Order Line**.       |
| **Amount**            | Resulting amount. Use the bin icon to remove the row.               |

The **Summary** panel shows the **LED Screen Amount**, **Media Controller Amount**, **Additional Components** (with each item listed) and the **Configured Total (Before Tax)**.

![Pricing and summary with shipping added](./images/review.png)

![Pricing and summary for two screens with shipping added](./images/pricing-shipping.png)

_Figure 11 — pricing for two screens, with **Shipping** added as a fixed-amount component._

The controller quantity, unit price and amount in **Pricing & Summary** come from the same selection as the **Media Controller** section, and they update when you change the controller or its quantity. The **Media Controller Amount** in the **Summary** therefore always matches the controller panel.

![Controller panel and Summary showing the same controller amount](./images/pricing-summary-controller.png)

_Figure 12 — controller quantity and amount are the same in the controller panel and the **Summary**._

:::note
Taxes are calculated on the quotation, using the **Sales Taxes** set on each product. Make sure every LED product you quote has its **Sales Taxes** set, otherwise the LED screen line is created without GST and the quotation total is wrong. See [Setting Up Product Taxes](./setting-up-product-taxes.md). Components set to **Grand Total Only** are included in the summary total but do not create an order line.
:::

---

### Step 7 — Apply the configuration

Click **Apply to Quotation** at the bottom of the dialog.

**Result:** the configurator closes and the configured screen, media controller and additional components are added to the quotation order lines.

On the quotation, the quantity of the **LED screen line** equals the **Number of Identical Screens**, and its **Unit Price** is the price of one screen. The **media controller line** shows the number of controller units, and each additional component, such as **Shipping**, is a separate line.

![Order lines for two identical screens, with the controller and shipping lines](./images/order-lines-multi-screen.png)

_Figure 13 — order lines created for two identical screens._

---

## Edit a configuration or add another

| What you want                                             | What to do                                                                                                                                                                                                             |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Change the configuration that is already on the quotation | Click **AI Configure** again. The configurator opens with your earlier choices filled in. Change what you need and click **Apply to Quotation**. The configured lines are replaced and the quotation total is updated. |
| Add another screen to the same quotation                  | Click **+ Add Screen Configuration**. A new, empty configurator opens. The new screen is added as additional order lines.                                                                                              |

When the quotation has more than one configuration, **AI Configure** shows the **LED Screen Configurations** list. It shows the product, sale order type, number of screens, available and fitted size and the number of cabinets for each configuration. Click **Edit** on the configuration you want to change.

![LED Screen Configurations list on a quotation](./images/led-screen-configurations-picker.png)

_Figure 14 — the list of configurations on a quotation._

![Quotation with two screen configurations](./images/quotation-two-configurations.png)

_Figure 15 — a quotation with two configurations (EDGESTER and PRIMEA)._

:::tip
Every configuration is also saved in **Sales ▸ Configuration ▸ LED Configurations**. See [LED Configurations](./led-configurations.md).
:::

---

## Creative orders

When the **Sale Order Type** is **Creative**, **AI Configure** opens a short **Select Creative Product** window instead of the full configurator.

![Select Creative Product window](./images/creative-configurator.png)

_Figure 16 — the Creative configurator._

1. Select the **LED Product**.
2. Enter the **Number of Identical Screens**.
3. Click **Add to Quotation**.

The window states that creative configurations are entered manually on the quotation. Add the products or custom lines you need under **Order Lines** and enter their prices yourself. You can use the **OSEL Display - Creative** product, which has a placeholder price of ₹ 1.00, or add your own products and custom lines.

![Quotation with a Creative order line](./images/creative-quotation-lines.png)

_Figure 17 — a Creative quotation with a manually entered line._

:::note
Creative orders do not use the environment, pixel pitch, fit, controller and pricing steps described above.
:::

---

## Related pages

- [LED Configurations](./led-configurations.md) — review saved configurations.
- [Creating a Quotation](./creating-a-quotation.md) — create the quotation and select the sale order type.
- [Quotation Approval](./quotation-approval.md) — review the order lines and submit the quotation for approval.
- [Sending & Confirming the Quotation](./sending-confirming-quotation.md) — send the quotation and confirm the sales order.
