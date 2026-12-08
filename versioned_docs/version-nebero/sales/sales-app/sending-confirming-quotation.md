---
title: Sending & Confirming the Quotation
sidebar_position: 6
description: Send the quotation to the customer and confirm the sales order.
---

# Sending & Confirming the Quotation

Once the quotation is ready, it can be sent to the customer and later confirmed as a sales order.

:::note

If your quotation needs approval, complete [Quotation Approval](./quotation-approval.md) first.

:::

## Send the quotation

Return to the quotation and click **Send**.

![Send Quotation](./images/send-quotation.png)

The email composition window opens.

Before sending, review the following details:

| Email Detail             | What to Check                             |
| ------------------------ | ----------------------------------------- |
| **Recipient**            | Customer receiving the quotation.         |
| **Subject**              | Email subject.                            |
| **Message**              | Email content.                            |
| **Quotation Attachment** | Quotation document attached to the email. |

![Quotation Email](./images/letter.png)

The quotation PDF is attached automatically.

Click **Send** to send the quotation to the customer.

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

Review the preview to make sure the quotation information is correct before finalizing it with the customer.

:::

---

## Quotation sent

After the quotation is sent, its status changes from **Quotation** to **Quotation Sent**.

The quotation is then ready to be confirmed after customer acceptance.

---

## Confirm the quotation

After the customer accepts the quotation, return to the quotation and click **Confirm**.

![Confirm Quotation](./images/confirm.png)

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
| **Order Lines**        | Products and services included in the order. |
| **Quantity**           | Ordered quantity.                            |
| **Delivered Quantity** | Quantity delivered.                          |
| **Invoiced Quantity**  | Quantity invoiced.                           |
| **Unit Price**         | Price per unit.                              |
| **Taxes**              | Taxes applied to the order.                  |

![Sales Order Created](./images/created-order.png)

The quotation has now been successfully converted into a **Sales Order**.

:::tip

This documentation ends at the creation of the Sales Order. The **Create Invoice** option is not covered in this section.

:::

---

## Complete quotation workflow

The complete quotation process is:

```mermaid
flowchart LR
    A[New quotation] --> B[Add products]
    B --> C[Review totals]
    C --> D[Send]
    D --> E[Quotation Sent]
    E --> F[Confirm]
    F --> G[Sales Order]
```

## Related pages

- [Creating a Quotation](./creating-a-quotation.md)
- [Quotation Approval](./quotation-approval.md) — optional, when a quotation needs approval.
- [Sales Quotations](../crm/quotation.md)
