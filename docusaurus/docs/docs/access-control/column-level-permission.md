---
title: "Column-level Permission"
description: "Restrict access control at the column level with Holistics' Column-level Permission feature"
---

_(Or restricting user access control at the column level)_

## Introduction

Sometimes in a report/dashboard, you want to restrict access control at the column level, allow/disallow certain users to see certain columns. In Holistics, we call this Column-level Permission.

Consider some of these real-world use cases:

- **Restrict access based on users:** In a department (e.g sales), you want each salesperson to see others' data, but they can only see customer's information on the deals they own.
- **Restrict PII Data Access:** For reports with PII (personally identifiable information) data, you want to grant access to selected set of users. Other users can still see report data, but cannot see the PII-related columns.

<img alt="Column-level Permission for PII" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/clp-pii-context.png" width="1025" height="532" />

Unlike [Row-level Permission](row-level-permission.md), this approach doesn't completely remove the rows for the users. Instead, it masks the column values (e.g., showing "(redacted)") for users who shouldn't see them.

:::warning Important Limitation
Column-level Permission is **only effective for users who don't have access to the underlying Dataset**. This includes users who only view pre-built dashboards and reports.

**Users with Dataset access can bypass this protection** because they can access the original (non-masked) fields directly or create ad-hoc calculations that reference raw data.

If you need to protect sensitive data from users with Dataset access, consider:
- Not granting Dataset access to those users
- Removing sensitive columns from the Dataset entirely
:::

## Use Case

In this post, we'll share with you how to implement the PII access example above where:

- Managers have full PII access.
- At staff-level, PII access is granted on a case-by-case basis.

Once set up, whenever a user views the Orders report or dataset, appropriate PII check will take place to determine the user can see the customer information.


## High-level Approach

To determine if a user can see PII data, we create a user attribute (e.g `pii_access`). We create a `Managers` group with default `pii_access` turned on. All manager-level users will be added to this group.

In the data model, we create a custom field (e.g `customer_email_pii`) with logic to check on PII. We use this field as the main email going forward. The custom field's logic will look like (pseudocode):

```
if $user.pii_access == true
  then model.customer_email
  else '(redacted)'
end
```

So when a manager (with `pii_access = true`) views a dashboard, s/he will see the full data. When a non-manager views, s/he will see the customer email redacted.

## Implementation Steps

Let's walk through the detailed steps below.

### 1. Create user_attribute `pii_access` 

Create a [user attribute](/docs/user-attributes) called `pii_access` with Number type. 0 will mean no access, and 1 will mean access.

<img alt="Column-level Permission for PII" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/clp-create-attr.png" width="772" height="464" />


### 2. Create group 'Managers' and add all managers to the group

Create a usergroup 'Managers'. Also set `pii_access` to 1 for this usergroup.

Add all manager-level users to this group. 

<img alt="Column-level Permission for PII" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/clp-create-group.png" width="916" height="489" />

### 3. Create custom field with PII-aware logic

Go to your `users` model (`users` is the model that contains list of users in your system), and create a custom field `email_pii` using [AQL expression](/as-code/reference/expression):

```aml
Model users {
  
  dimension email { // this is your original email dimension
    label: 'Email'
    type: 'text'
    hidden: true  // Note: This only hides from the field picker UI.
                  // It is NOT a security control - users with Dataset access
                  // can still reference this field in custom calculations.
    definition: @sql {{ #SOURCE.email }};;
  }

  // define your Email PII field below
  dimension email_pii { 
    label: 'Email PII'
    description: 'The email for the user. [sensitive data may be restricted]'
    type: 'text'
    hidden: false
    definition: @aql 
      case(
        when:
          in(1, H.current_user.pii_access),
        then: users.email,
        else: '(redacted)'
      )
    ;;
  }

}
```


### 4. Profit

Done. Now that when a customer explores `customer_email_pii`, or view a chart/dashboard that's generated from this dataset, the system checks and make sure to show customer email only when he has been granted PII Access permission.

<img alt="Column-level Permission for PII" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/clp-pii-dataset.png" width="1117" height="547" />


<!-- ### How-to

There are 3 main steps
  1. Create [User Attribute](https://holistics.io/docs/user-attributes) Level and assign approriate level (*Executive*, *Regional Manager*, *Staff*, etc.) to each user
  2. Create custom field `email_censored` which only allows users who have Level assigned with *Executive* or *Regional Manager* to view, hide the original email field
  3. Test your setup


**1\. Setup User Attributes**

You need to create **[User Attribute](https://holistics.io/docs/user-attributes)** `level` and set an appropriate level for each user.

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-ceo-attributes.png" width="1232" height="449" />
CEO User Attributes

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-staff-attributes.png" width="1217" height="421" />
Staff User Attributes

**2\. Create `email_censored` field**

In Data Model `users`, create a new field `email_censored` which only allows the logged-in users to see the email if 'Executive' or 'Regional Manager' matches one of the values in their User Attribute `level`. Then hide or delete the original `admin_email` field, so Explorers or Viewers won't be able to access it.


<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-email-censored-based-on-user-level.png" width="2560" height="1440" />


**3\. Test**

Finally, test your setup in your datasets and dashboards using [View and Edit](https://holistics.io/docs/manage-users/#impersonation-view-and-edit-as-other-users) as feature.

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-ceo-view.png" width="1280" height="720" />
CEO's view


<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-staff-view.png" width="1280" height="689" />
Normal staff's view


 -->
