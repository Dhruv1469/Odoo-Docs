---
title: Quotation Approval
sidebar_position: 7
description: Review the configured order lines, send the quotation for approval and review the approval request.
---

# Quotation Approval

After the LED screen configuration is applied, review the quotation and submit it for approval.

:::info[Pricing approval is mandatory]
Every quotation goes through pricing approval, including quotations at the standard price with 0% discount. Until the approval is granted, **Send**, **Print**, **Confirm** and **Send PRO-FORMA Invoice** are not available.
:::

## Review the quotation

After you click **Apply to Quotation**, the quotation form shows the configured items. Only the actions you can use are shown: **Preview**, **Cancel**, **Send for Approval** and **Discard Approval Draft**, together with the **Approvals** indicator at the top. A **+ Add Screen Configuration** button appears next to **AI Configure** so another screen configuration can be added.

![Quotation form after the configuration has been applied](./images/quotation-before-approval.png)

Scroll to **Order Lines**. The configuration creates the following lines:

| Order line                     | What it contains                                                                                                                                                                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LED screen line**            | The LED product with a description of the configuration, such as the number of screens, installation type, cabinet or module size and matrix, screen size and resolution, area, brightness, refresh rate and per sqft cost. For several identical screens, the quantity is the number of screens. |
| **Media controller line**      | The selected controller with its features and the capacity and compatibility details.                                                                                                                                                                                                             |
| **Additional component lines** | One line for each additional component, for example **Shipping** and **Installation Charges**.                                                                                                                                                                                                    |

![Order lines created by the screen configuration, starting with the LED screen line](./images/order-lines.png)

Check these details on each line:

| Order line detail | Information                          |
| ----------------- | ------------------------------------ |
| **Product**       | Product included in the quotation.   |
| **Quantity**      | Quantity of the product.             |
| **Unit**          | Unit used for the product quantity.  |
| **Unit Price**    | Price per unit.                      |
| **Taxes**         | Taxes applied to the quotation line. |
| **Tax Amount**    | Calculated tax amount.               |
| **Disc.%**        | Discount applied to the line.        |
| **Amount**        | Resulting line amount.               |

:::tip[Before requesting approval]
Verify the products, quantities, prices, taxes, discounts and the total amount.
:::

---

## Send the quotation for approval

Click **Send for Approval**.

![Send for Approval](./images/send-for-approval-buttons.png)

**Result:** an approval request is created for the people who can approve it, and the quotation stays pending until the approval process is completed. The chatter logs the request, for example "Approval APR-00066 is waiting for approval".

### Previewing before approval

If you click **Preview** before the quotation has been submitted, the system shows: _"Approval submission is required before you can preview the quotation. Send the approval draft for review."_

![Preview blocked before approval](./images/preview-approval-required.png)

### While the approval is pending

While the approval is pending, only **Preview** and **Cancel** are available. There is no **Create Invoice**, **Confirm** or **Send** option.

![Quotation waiting for approval with only Preview and Cancel](./images/quotation-before-approval-refused.png)

### If the approval is refused

If the approver refuses the request, the chatter shows that the approval was refused. The quotation again shows only **Preview** and **Cancel**. Update the quotation and send it for approval again. Until it is approved, the quotation cannot be marked as sent and the Pro Forma Invoice cannot be printed.

### If the quotation changes after it was submitted

If you change a protected part of the quotation after sending it for approval, for example by applying a discount, the approval is returned to draft. The chatter logs that the approval was returned to draft because the quotation changed after submission, and you have to click **Send for Approval** again.

![Chatter showing the approval returned to draft after the quotation changed](./images/returned-to-draft.png)

_Figure 1 — the approval is returned to draft when the quotation changes after submission._

While the draft has not been sent, the quotation shows a notice that approval submission is required and that the quotation actions remain blocked.

---

## Review the approval request

The approver opens the approval request in **Discuss**. A notification with a **View Approval** link is also shown, and the request appears as an activity on the approver's side.

![Approval request opened in Discuss](./images/approval-request-discuss.png)

_Figure 2 — the approval request with its status bar, request details and decision status._

The request shows the following:

| Section               | Information                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| **Status bar**        | **Draft — Not Sent**, **To Approve**, **Approved**, **Refused** and **Needs Review**.              |
| **Request Details**   | **Requester**, **Requested At**, **Approver** and **Request Reason**.                              |
| **Decision Status**   | **Target Count**, **Apply State**, **Approved By** and, after a refusal, the **Rejection Reason**. |
| **Changes to Review** | The related quotation, its state, **Open Document** and **Review Diff**.                           |
| **Decision History**  | The approval decisions taken on the request.                                                       |

The available actions are:

| Action                    | Purpose                                                       |
| ------------------------- | ------------------------------------------------------------- |
| **Approve**               | Approves the quotation request.                               |
| **Refuse**                | Refuses the quotation request.                                |
| **Review Quotation Diff** | Compares the quotation before and after the requested change. |

### Review the quotation changes

Click **Review Quotation Diff** (or **Review Diff** next to the quotation) to compare the quotation **Before Approval** with **Proposed After Approval**.

![Quotation approval review comparing before and after](./images/approval-review-diff.png)

_Figure 3 — the quotation review._

- Changes that need approval are highlighted in amber and other quotation changes in blue.
- A summary shows how many approval-controlled changes and other changes there are, and the **Total impact** of the proposed quotation.
- From this screen you can **Approve**, **Refuse** or **Open Current Quotation**.

### Approve the request

Click **Approve**. The request becomes **Approved** and your name appears under **Approved By**. The approval activities assigned to the other approvers are closed, so one approval is enough.

![Approved approval request](./images/approval-approved.png)

_Figure 4 — an approved request, with the approver shown under **Approved By**._

### Refuse the request

Click **Refuse**. A **Refuse Approval** window asks for the reason.

![Refuse Approval window](./images/approval-refuse-dialog.png)

_Figure 5 — the **Refuse Approval** window._

Enter the reason and click **Refuse**. The request is marked **Refused** and the reason is shown as the **Rejection Reason**. The chatter on the quotation logs that the approval was refused.

![Refused approval request showing the rejection reason](./images/approval-refused.png)

_Figure 6 — a refused request._

:::note[Who can approve]
Approval permission is assigned to each person by an administrator. Only people with that permission can approve or refuse quotation requests.
:::

---

## View the approvals of a quotation

The **Approvals** button at the top of the quotation opens the list of approval requests for that quotation.

![Approvals list for a quotation](./images/approvals-list.png)

_Figure 7 — the approvals of a quotation, with **Approve** and **Refuse** on each request._

The list can include the following information:

| Approval detail  | Information                                                       |
| ---------------- | ----------------------------------------------------------------- |
| **Approval**     | Reference and type of the request.                                |
| **Change**       | What was changed, for example _Related quotation pricing change_. |
| **Requested By** | User who submitted the request.                                   |
| **Approvers**    | Users who can approve the request.                                |
| **Requested At** | Date and time of the request.                                     |
| **Records**      | Number of records in the request.                                 |
| **State**        | Current approval status, for example **To Approve**.              |

---

## Approval completed

After the request is approved, the chatter shows that the approval was approved, and the restricted actions become available.

![Approval entries in the chatter](./images/approval-chatter.png)

![Quotation actions available after approval](./images/quotation-approved-buttons.png)

**Result:** **Confirm**, **Print**, **Send PRO-FORMA Invoice** and **Send** are now available, and the quotation can proceed to the customer-sending stage.

:::note
If a quotation is cancelled, the approval buttons are hidden. A cancelled quotation shows only **Preview** and **Set to Quotation**.
:::

---

## Related pages

- [Sending & Confirming the Quotation](./sending-confirming-quotation.md) — send the quotation to the customer and confirm the sales order.
- [LED Screen Configuration](./led-screen-configuration.md) — configure the quotation before approval.
- [Sales Quotations](../crm/quotation.md) — the CRM-side quotation process.
