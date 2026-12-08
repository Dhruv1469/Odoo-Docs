---
title: Discount, Signature & Shipping
sidebar_position: 9
description: Apply a discount, insert a saved signature and stamp, and add a shipping method to a quotation.
---

# Discount, Signature & Shipping

Below the order lines of a quotation there are three buttons: **Discount**, **Add Signature & Stamp** and **Add shipping**.

![Discount, Add Signature & Stamp and Add shipping buttons](./images/quotation-extra-buttons.png)

_Figure 1 — the buttons below the order lines._

:::warning[Changing the quotation after approval was requested]
A discount changes the price of the quotation. If you apply it after the quotation was sent for approval, the approval is returned to draft and the quotation has to be sent for approval again. See [Quotation Approval](./quotation-approval.md).

![Chatter showing the approval returned to draft](./images/returned-to-draft.png)

_Figure 2 — the approval is returned to draft after a change._
:::

## Apply a discount

1. Click **Discount**.
2. Enter the discount percentage.
3. Choose how it is applied.
4. Click **Apply**.

![Discount window](./images/discount-dialog.png)

_Figure 3 — the **Discount** window._

| Option                 | Meaning                                              |
| ---------------------- | ---------------------------------------------------- |
| **On All Order Lines** | The percentage is applied to every order line.       |
| **Global Discount**    | The discount is applied to the quotation as a whole. |
| **Fixed Amount**       | A fixed amount is deducted instead of a percentage.  |

The **Disc.%** column of the order lines and the quotation totals update. Click **Discard** to close the window without applying a discount.

## Add a signature and stamp

Use **Add Signature & Stamp** to insert a saved signature or stamp into the quotation.

1. Click **Add Signature & Stamp**.
2. Choose **Use Saved Signature** and select a signature from **Saved Signature & Stamp**, or choose **Upload New Signature** to add a new image.
3. Click **Save & Insert**.

![Add Signature & Stamp window](./images/signature-dialog.png)

_Figure 4 — the **Add Signature & Stamp** window._

The window shows how many saved signatures you have. The selected image is copied into the document, so changing a saved image later does not change an existing quotation.

If you click **Save & Insert** without selecting a signature, an **Invalid Operation** message asks you to select a saved signature or upload a new one.

![Message asking to select or upload a signature](./images/signature-error.png)

_Figure 5 — message shown when no signature is selected._

### Manage your signatures

Click **Manage My Signatures** to open **My Signature Library**, where your saved signatures and stamps are kept. Use **New** to add one. Each record has a **Name**, the **Company** and an **Active** option.

![My Signature Library](./images/signature-library.png)

_Figure 6 — **My Signature Library**._

## Add shipping

Use **Add shipping** to add a delivery charge to the quotation.

1. Click **Add shipping**.
2. Select the **Shipping Method**.
3. Check the **Total Order Weight** and click **Get rate** to calculate the **Cost**.
4. Click **Add**.

![Add a shipping method window](./images/shipping-dialog.png)

_Figure 7 — the **Add a shipping method** window._

The shipping methods come from **Sales ▸ Configuration ▸ Delivery Methods**. See [Sales Configuration & Settings](./sales-configuration.md).

:::tip
Shipping can also be added inside the LED Screen Configurator as an additional component. See [LED Screen Configuration](./led-screen-configuration.md).
:::

## Related pages

- [Creating a Quotation](./creating-a-quotation.md)
- [Quotation Approval](./quotation-approval.md)
- [Sending & Confirming the Quotation](./sending-confirming-quotation.md)
