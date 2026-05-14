---
title: "Column-level permission"
sidebar_label: "Column-Level Permission"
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

## Use case
In this post, we'll share with you how to implement the PII access example above where:

- Managers have full PII access.
- At staff-level, PII access is granted on a case-by-case basis.

Once set up, whenever a user views the Orders report or dataset, appropriate PII check will take place to determine the user can see the customer information.

## Implementation
The key idea is to make the dimension's SQL definition dynamic based on user attributes. We achieve this using [AML If-else expression](/reference/aml/if-else) and [string interpolation](/reference/aml/string-interpolation) directly in a [Table Model](/docs/table-models).

Here's how it works:

1. **Create a user attribute** to determine PII access for each user
2. **Create a user group** and assign the attribute to grant access to specific users
3. **Use an AML expression** to check the user's PII access and return either the actual column reference or a redacted string literal
4. **Inject this expression** into the dimension's SQL definition via string interpolation

### Step 1: create user attribute `pii_access`
Create a [user attribute](/docs/admin/user-attributes) called `pii_access` with Number type. 0 will mean no access, and 1 will mean access.

<img alt="Column-level Permission for PII" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/clp-create-attr.png" width="772" height="464" />

### Step 2: create user group and assign attribute
Create a usergroup 'Managers'. Also set `pii_access` to 1 for this usergroup.

Add all manager-level users to this group.

<img alt="Column-level Permission for PII" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/clp-create-group.png" width="916" height="489" />

### Step 3: define the PII logic using an AML expression
Create a constant that checks the user's `pii_access` attribute and returns either a redacted string literal or the actual column reference.

```aml title="users.model.aml"
//highlight-start
const pii =
  if (H.current_user.pii_access != 1) {
    '\'(redacted)\''
  } else {
    '{{ #SOURCE.email }}'
  }
//highlight-end

Model users {

  type: 'table'
  label: 'Users'
  description: ''
  data_source_name: 'demodb'

  ...

  dimension id {
    label: 'Id'
    type: 'number'
    definition: @sql {{ #SOURCE.id }};;
  }

  dimension email {
    label: 'Email'
    type: 'text'
    definition: @sql {{ #SOURCE.email }};;
  }

  // Other dimensions...

  table_name: 'ecommerce.users'
}

```

- If the user **doesn't have** PII access, the expression returns a string literal `'(redacted)'`
- If the user **has** access, it returns `{{ #SOURCE.email }}` which references the actual column

### Step 4: use the expression in the table model dimension
Apply the constant directly in the dimension's SQL definition using string interpolation.

```aml title="users.model.aml"
//highlight-start
const pii =
  if (H.current_user.pii_access != 1) {
    '\'(redacted)\''
  } else {
    '{{ #SOURCE.email }}'
  }
//highlight-end

Model users {

  type: 'table'
  label: 'Users'
  description: ''
  data_source_name: 'demodb'

  ...

  dimension id {
    label: 'Id'
    type: 'number'
    definition: @sql {{ #SOURCE.id }};;
  }

  //highlight-start
  dimension email {
    label: 'Email'
    type: 'text'
    definition: @sql ${pii};;
  }
  //highlight-end

  // Other dimensions...

  table_name: 'ecommerce.users'
}
```

### Result
Done. Now when a user explores the `email` field, or views a chart/dashboard that uses this field, the system checks their PII access and shows the customer email only when they have been granted permission.

<img alt="Column-level Permission for PII" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/clp-pii-dataset.png" width="1117" height="547" />

This way:

- The dimension's SQL definition is dynamically generated based on the user's `pii_access` attribute
- For users without PII access, the SQL resolves to just `'(redacted)'`
- For users with PII access, the SQL resolves to `{{ #SOURCE.email }}` which fetches the actual column value
- This approach works for all users, including those with Dataset access