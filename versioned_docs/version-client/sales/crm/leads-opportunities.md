---
title: Leads & Opportunities
sidebar_position: 2
description: Create an opportunity from the CRM pipeline and complete its details.
---

# Leads & Opportunities

An opportunity represents a potential sales deal or customer requirement.

## Create an opportunity

New opportunities can be created directly from the CRM Pipeline.

### Step 1 — Open the new opportunity form

From the CRM Pipeline, click **New**.

![New Opportunity](./images/new-opportunity.png)

### Step 2 — Enter the opportunity details

Enter the required information:

| Field                  | Description                                                                                                                                                                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Company**            | Select the company related to the opportunity.                                                                                                                                                                                                                               |
| **Contact**            | Select the relevant contact.                                                                                                                                                                                                                                                 |
| **Opportunity's Name** | Enter a name that identifies the opportunity.                                                                                                                                                                                                                                |
| **Contact Email**      | Enter the contact's email address.                                                                                                                                                                                                                                           |
| **Contact Phone**      | Enter the contact's phone number.                                                                                                                                                                                                                                            |
| **Expected Revenue**   | Enter the estimated value of the opportunity. It cannot be negative when the negative-revenue check is enabled. After a quotation is confirmed, this value is updated automatically (see [Expected Revenue updates automatically](#expected-revenue-updates-automatically)). |

The email, phone number and revenue are checked when you save. See
[Validation rules](#validation-rules).

### Step 3 — Create the opportunity

Click **Add** to create the opportunity.

![Opportunity Record](./images/opportunity-record.png)

The new opportunity is added to the CRM Pipeline.

```mermaid
flowchart LR
    A[CRM Pipeline] --> B[Click New]
    B --> C[Enter Opportunity Details]
    C --> D[Click Add]
    D --> E[Opportunity Created]
```

## Working with the opportunity record

Open an opportunity from **CRM ▸ Pipeline** to work on it.

![Opportunity form with its action buttons and smart buttons](./images/opportunity-form-actions.png)

_Figure 1 — the opportunity form._

| Item               | What it does                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------- |
| **New Quotation**  | Creates a quotation for this opportunity. See [Sales Quotations](./quotation.md).                           |
| **Won** / **Lost** | Closes the opportunity. See [Won & Lost Opportunities](./won-lost.md).                                      |
| **Enrich**         | Looks up company information from the contact's email address.                                              |
| **Stage bar**      | Shows the current stage and how long the opportunity has been in it. Click a stage to move the opportunity. |
| **Meetings**       | Meetings linked to the opportunity (**No Meeting** when there are none).                                    |
| **Quotations**     | Number of quotations created from this opportunity.                                                         |
| **Orders**         | Total of the sales orders created from this opportunity.                                                    |
| **Similar Leads**  | Other leads or opportunities that look similar.                                                             |

### Enrich

Click **Enrich** to fetch company details based on the email address. The result is logged in the chatter. If no company data is found, for example because the email belongs to a public email provider, the chatter says so and no credit is used.

Administrators can choose whether leads are enriched on demand or automatically. See [CRM Settings](./crm-settings.md).

### Expected Revenue updates automatically

When a quotation created from the opportunity is confirmed as a sales order, **Expected Revenue** is updated from the linked sales order (the untaxed amount in the example in this guide). The chatter records the change with the message _Expected revenue has been updated based on the linked Sales Orders._

:::note
You do not need to type the revenue again after confirming the order. Check that the value on the opportunity matches the order.
:::

## Existing contacts and companies

### Changing the details of an existing contact

If you select an existing **Company** and **Contact** and then change the **Contact Email** or **Contact Phone**, the system asks you to confirm before saving.

![Existing contact confirmation](./images/existing-contact-warning.png)

_Figure 2 — the **Existing contact** confirmation shown when the email or phone of an existing contact is changed._

The message states that on saving, the CRM will update the contact details.

- Click **Save** to update the saved contact with the new email or phone.
- Click **Cancel** to stop without changing anything.

:::warning
The contact's email and phone are shared with every other opportunity, quotation and invoice for that contact. Confirm the update only when the new details are correct.
:::

### Creating a new company

When you type the name of a company that already exists and choose **Create**, the system checks for an existing company with the same name (capital letters are ignored) and shows a **Possible duplicate company** warning.

![Possible duplicate company warning](./images/duplicate-company-warning.png)

_Figure 3 — the **Possible duplicate company** warning shown before a duplicate is created._

- Click **Save** to continue and create the company anyway.
- Click **Cancel** to stop, then select the existing company instead.

Companies that were already duplicated can be cleaned up with the **Merge** feature in Contacts.

### Entering the company details and GSTIN

In the **Create Company** form, enter the company name and, if you have it, the **GSTIN**. As soon as the GSTIN is entered, the system fills in the company **address** and **PAN** automatically.

![Create Company form after the GSTIN has been entered and the address filled in](./images/gstin-create-company.png)

_Figure 4 — the **Create Company** form after entering the GSTIN._

| Field                                             | Description                                                                                                                                            |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **GSTIN**                                         | Optional. Entering it fills the address and PAN.                                                                                                       |
| **Address**                                       | Street, city, ZIP, state and country. Filled from the GSTIN, or typed manually.                                                                        |
| **PAN** / **TAN**                                 | Tax registration numbers of the company.                                                                                                               |
| **Is Branch**                                     | Select this when the company is a branch.                                                                                                              |
| **Tags**                                          | Optional labels for grouping companies.                                                                                                                |
| **Helpdesk SLA Level** / **Default Support Team** | Helpdesk defaults for this customer.                                                                                                                   |
| **Allowed Sales Types**                           | The sale order types that can be quoted to this customer. See [Creating a Quotation](../sales-app/creating-a-quotation.md#select-the-sale-order-type). |

:::note[GSTIN is optional]
You can leave **GSTIN** empty and enter the address and other details manually.
:::

:::tip[Email can be added later]
If you do not know the company's email when you create it, leave it empty. When you later send a quotation, the system asks for the email address and saves it on the company. See [Sending & Confirming the Quotation](../sales-app/sending-confirming-quotation.md#if-the-customer-has-no-email-address).
:::

## Validation rules

The system checks contact and revenue details when an opportunity is saved. The checks apply to quick create, the full form, imports and the API. An invalid value is not saved.

| Field                | Rule                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| **Contact Email**    | Must be a valid email address.                                                                          |
| **Contact Phone**    | Digits, spaces, parentheses, dots or hyphens, with an optional leading **+**. Letters are not accepted. |
| **Expected Revenue** | Must be zero or a positive amount, when the negative-revenue check is enabled by your administrator.    |

![Invalid phone number error](./images/invalid-phone-error.png)

_Figure 5 — validation error shown when the phone number is not valid._

![Negative Expected Revenue error](./images/negative-revenue-error.png)

_Figure 6 — validation error shown for a negative **Expected Revenue**._

### Adjust the accepted formats (administrators)

Go to **Settings ▸ CRM ▸ Lead Contact Validation**.

![Lead Contact Validation settings](./images/lead-contact-validation-settings.png)

_Figure 7 — **Lead Contact Validation** settings._

| Setting                   | Purpose                                                                                                                |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Email Regex**           | Pattern that email addresses must match.                                                                               |
| **Phone Regex**           | Pattern that phone numbers must match.                                                                                 |
| **Allowed Email Domains** | Optional, comma-separated list of domains leads may use, for example gmail.com. Leave empty to allow any valid domain. |

## Good to know

:::note[The opportunity name is independent of the customer]
The opportunity name is a title that you enter and can change at any time. It is not taken from the customer, and changing the **Contact** does not rename the opportunity. Edit the name yourself if you want it to reflect a different customer.
:::

:::tip[Large amounts]
If a large **Expected Revenue** looks cut off in the field, click into the field or scroll within it to see the full amount, for example ₹ 10,00,00,000.00.
:::

## Related pages

- [Managing the Pipeline](./pipeline.md)
- [Activities & Follow-ups](./activities-followups.md)
- [Sales Quotations](./quotation.md)
- [CRM Settings](./crm-settings.md)
