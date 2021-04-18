---
title: "Column-level Permission"
---

## Introduction

Sometimes in a report/dashboard, you want to restrict access control at the column level, allow/disallow certain users to see certain columns. In Holistics, we call this Column-level Permission.

Consider some of these real-world use cases:

- **Restrict PII Data Access:** For example, you only want to grant PII access to a certan group of users, other users can still see other report data, but cannot see the columns related to customer information.
- **Restrict access based on users:** In a department (e.g sales) where you want each salesperson to see other colleagues' sales data, but wanted to mask the customers' information (like email or phone numbers). Each person can only see their own customers' personal information.

Unlike Row-level Permission, this approach doesn't completely remove the rows for the users, only hiding the columns that the user is not supposed to see.

![Column-level Permission for PII](https://cdn.holistics.io/docs/v3/row-level-permission/clp-pii-context.png)


## Use Case

In this post, we'll share with you how to implement the PII access example above where:

- Managers have full PII access.
- At staff-level, PII access is granted on a case-by-case basis.

Once set up, whenever a user views the Orders report or dataset, appropriate PII check will take place to determine the user can see the customer information.


## High-level Approach


This is how we'll implement this:
- Create a user attribute to determine if a user has access to PII data. We call this `pii_access`, and set it as as a boolean (true/false) type.
- Create a usergroup 'Managers' with `pii_access` set to True. All managers will inherit this property from the group.
- Create a custom field `customer_email_pii` with logic to check on PII access. Hide the original `customer_email` field.

## Implementation Steps

Let's walk through the detailed steps below.

### 1. Create user_attribute `pii_access` 

Create a user attribute called `pii_access` with Number type. 0 will mean no access, and 1 will mean access.

![Column-level Permission for PII](https://cdn.holistics.io/docs/v3/row-level-permission/clp-create-attr.png)


### 2. Create group 'Managers' and add all managers to the group

Create a usergroup 'Managers'. Also set `pii_access` to 1 for this usergroup.

Add all manager-level users to this group. 

![Column-level Permission for PII](https://cdn.holistics.io/docs/v3/row-level-permission/clp-create-group.png)

### 3. Create custom field with PII-aware logic

Go to your orders model, and create a custom field `customer_email_pii`, use AML syntax and enter the following:

```jsx
case(
  when:
    in(1, H.current_user.pii_access),
  then: car_orders.customer_email,
  else: '(redacted)'
)
```

Also go ahead and Hide the original `customer_email` so that it won't appear in the Dataset.


### 4. Profit

Done. Now that when a customer explorers `customer_email_pii`, or view a chart/dashboard that's generated from this dataset, the system checks and make sure to show customer email only when he has been granted PII Access permission.

![Column-level Permission for PII](https://cdn.holistics.io/docs/v3/row-level-permission/clp-pii-dataset.png)


<!-- ### How-to

There are 3 main steps
  1. Create [User Attribute](https://holistics.io/docs/user-attributes) Level and assign approriate level (*Executive*, *Regional Manager*, *Staff*, etc.) to each user
  2. Create custom field `email_censored` which only allows users who have Level assigned with *Executive* or *Regional Manager* to view, hide the original email field
  3. Test your setup


**1\. Setup User Attributes**

You need to create **[User Attribute](https://holistics.io/docs/user-attributes)** `level` and set an appropriate level for each user.

![](https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-ceo-attributes.png)
CEO User Attributes

![](https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-staff-attributes.png)
Staff User Attributes

**2\. Create `email_censored` field**

In Data Model `users`, create a new field `email_censored` which only allows the logged-in users to see the email if 'Executive' or 'Regional Manager' matches one of the values in their User Attribute `level`. Then hide or delete the original `admin_email` field, so Explorers or Viewers won't be able to access it.


![](https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-email-censored-based-on-user-level.png)


**3\. Test**

Finally, test your setup in your datasets and dashboards using [View and Edit](https://holistics.io/docs/manage-users/#impersonation-view-and-edit-as-other-users) as feature.

![](https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-ceo-view.png)
CEO's view


![](https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-staff-view.png)
Normal staff's view


 -->
