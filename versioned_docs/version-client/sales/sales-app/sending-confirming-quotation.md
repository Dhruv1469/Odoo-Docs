---
title: Sending & Confirming the Quotation
sidebar_position: 8
description: Send the quotation to the customer and confirm the sales order.
---

# Sending & Confirming the Quotation

Once the quotation is approved, it can be sent to the customer and later confirmed as a sales order. These actions are not available before approval. See [Quotation Approval](./quotation-approval.md).

## Send the quotation

Return to the quotation and click **Send**.

![Send Quotation](./images/quotation-approved-buttons.png)

The email composition window opens.

![Send window with recipients, subject, message and the attached quotation PDF](./images/send-email-dialog.png)

_Figure 1 — the **Send** window._

Before sending, review the following details:

| Email Detail             | What to Check                                                          |
| ------------------------ | ---------------------------------------------------------------------- |
| **Recipient** (**To**)   | Customer receiving the quotation. The sender is also added by default. |
| **Cc**                   | Optional people to copy on the email.                                  |
| **Subject**              | Email subject.                                                         |
| **Message**              | Email content.                                                         |
| **Quotation Attachment** | Quotation document attached to the email.                              |

![Quotation Email](./images/letter.png)

The quotation PDF is attached automatically.

Click **Send** to send the quotation to the customer.

### If the customer has no email address

If the customer was created without an email address, the **Send** window asks _What's the email address of …?_ Type the address and click **Set Email**. The email address is saved on the customer, so you do not need to enter it again.

![Prompt asking for the customer's email address](./images/quotation-set-email.png)

_Figure 2 — the **Set Email** prompt._

:::note
Your browser can also suggest saved addresses while you type, for example through its own **Manage addresses…** link. This is a browser feature and not part of the CRM. Type or paste the correct address instead.
:::

### Mark as sent and PRO-FORMA Invoice

**Mark Quotation as Sent** and **Send PRO-FORMA Invoice** (or printing the Pro Forma Invoice) work only on an approved quotation. If the approval was refused, an **Invalid Operation** message asks you to update the quotation and send it for approval again.

![Mark as sent blocked after a refused approval](./images/mark-as-sent-blocked.png)

_Figure 3 — **Invalid Operation** message when marking an unapproved quotation as sent._

![PRO-FORMA Invoice blocked after a refused approval](./images/proforma-blocked.png)

_Figure 4 — **Invalid Operation** message when printing the Pro Forma Invoice before approval._

The status stays **Quotation** and nothing is logged as sent until the quotation is approved.

---

## Print the quotation

Click **Print** on an approved quotation to create the quotation PDF. The PDF contains the order lines with the full screen configuration, the totals and the **Terms and Conditions**. Check that the **Valid Period**, **Payment Term** and the other terms match the quotation before you share it.

---

## Preview the customer quotation

The quotation can be previewed before or after sending to verify how it is presented to the customer.

![Quotation Preview](./images/priview.png)

The customer preview includes information such as:

| Quotation Detail         | Information                                   |
| ------------------------ | --------------------------------------------- |
| **Quotation Number**     | Unique quotation reference.                   |
| **Customer Information** | Customer details.                             |
| **Quotation Date**       | Date of the quotation.                        |
| **Expiration Date**      | Date until which the quotation remains valid. |
| **Products**             | Products included in the quotation.           |
| **Quantity**             | Quantity of each product.                     |
| **Unit Price**           | Price per unit.                               |
| **Taxes**                | Applicable taxes.                             |
| **Amount**               | Quotation amount.                             |

:::tip

Review the preview to make sure the quotation information is correct before finalizing it with the customer. **View Details** opens the quotation document only after the quotation is approved.

:::

---

## Quotation sent

After the quotation is sent, its status changes from **Quotation** to **Quotation Sent**.

The quotation is then ready to be confirmed after customer acceptance.

---

## Confirm the quotation

After the customer accepts the quotation, return to the quotation and click **Confirm**.

![Confirm Quotation](./images/quotation-approved-buttons.png)

The quotation is converted into a **Sales Order**.

---

## Sales order created

After confirmation, the document moves to the **Sales Order** stage.

| Sales Order Detail     | Information                                  |
| ---------------------- | -------------------------------------------- |
| **Sales Order Number** | Sales order reference.                       |
| **Customer**           | Customer associated with the order.          |
| **Order Date**         | Date of the sales order.                     |
| **Pricelist**          | Pricelist used for the order.                |
| **Payment Terms**      | Payment conditions for the order.            |
| **Sale Order Type**    | Type or category of the sales order.         |
| **Order Lines**        | Products and services included in the order. |
| **Quantity**           | Ordered quantity.                            |
| **Delivered Quantity** | Quantity delivered.                          |
| **Invoiced Quantity**  | Quantity invoiced.                           |
| **Unit Price**         | Price per unit.                              |
| **Taxes**              | Taxes applied to the order.                  |

![Sales Order Created](./images/sales-order-create-invoice.png)

The quotation has now been successfully converted into a **Sales Order**.

:::tip

**Create Invoice** appears only after the quotation has been approved and confirmed. It is not available while the approval is pending or refused. This documentation ends at the creation of the Sales Order, and the invoicing steps are not covered in this section.

:::

---

## Complete quotation workflow

The complete quotation process is:

![Workflow](./images/work.png)

## Related pages

- [Creating a Quotation](./creating-a-quotation.md)
- [LED Screen Configuration](./led-screen-configuration.md)
- [Quotation Approval](./quotation-approval.md)
- [Sales Quotations](../crm/quotation.md)
