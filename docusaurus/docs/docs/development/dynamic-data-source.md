---
title: "Dynamic Data Sources"
description: "Point your dashboards/reports to different data source dynamically."
image: "https://cdn.holistics.io/product/modeling-dynamic-source-intro-20240830-213.png"
---

:::warning Coming Soon
This feature is under active development and will be coming soon!
:::

## Use Case

In some scenario, you want to **point the dashboards to different data source (database or data warehouse) dynamically**, based on who's viewing the report or whether it's in production or dev mode.

![Dynamically pointing dashboards to different data sources](https://cdn.holistics.io/product/modeling-dynamic-data-sources-20240910-263.png)

Thanks to its programmable nature, Holistics can support this capability natively. This will enable popular use cases such as:
- **[Clients Dashboarding](#client-dashboarding)**: Build the same set of models/datasets/dashboards for clients but different data source for each client underneath.
- **[Dev/Prod environment](/docs/continuous-integration/dynamic-dev-prod-environment.md)**: Dynamically switch the underlying data sources (from dev → prod and vice versa) based on the environment that analysts are working on
- **[Dynamic data sources for embedded analytics](#embedded)**: Embedded analytics but different customers use different databases.

## Approach

In Holistics, you can **specify a function/expression in the data source definition** (of dataset or data model).

```tsx
// In a dataset
Dataset sales {
  models: [ orders ]
  // highlight-next-line
  data_source_name: function_or_expression_here
}

// Or in a data model
Model orders {
  // highlight-next-line
  data_source_name: function_or_expression_here

  dimension order_id { ... }
  dimension user_id { ... }
  ...
}
```

The below example use an "if expression" to tell Holistics to use different database when doing development vs when deployed.

```tsx
Dataset sales {
	label: 'Dynamic Client Dataset'
	models: [ ... ]
	relationships: [ ... ]
	
	// highlight-start
	data_source_name:
		if (H_ENV.git.current_branch == 'master') {
			'production'
		} else if (H_ENV.git.current_branch == 'staging') {
			'staging'
		} else {
			'develop'
		}
	// highlight-end
}
```

Notes:
- **Ensure data sources connected:** You need to make sure you have defined the 3 data sources named `production`, `staging`, and `develop`.
- **Run-time evaluation:** The expression is evaluated at run-time (i.e when dashboard is viewed, or queries are generated to send to database.
- `data_source_name` is only available when defining data model or dataset, not dashboard. The dataset's data source will override whatever defined in data model.

## Available Variables

While not exhaustive, here are some common system variables you can use:

* `H.current_users.user_attribute` → this will return the **user_attribute** value of the current user. You can use this to set data source dynamically by the user's viewing the dashboard.
* `H.env.git.current_branch`  → this will return the name of the current branch

## Example: Dynamical Data Source at User Level {#client-dashboarding}

Suppose you have many different customers who want the same set of reports. You maintain different data source for each customer. You want each customer when logging in to Holistics will be able to see the same reports but pointing to their respective database.

Here's how you can utilize user attributes in Holistics to achive that.

![dynamic data source high-level solutions](https://cdn.holistics.io/product/modeling-dynamic-source-high-level-20240830-214.png)

### 1. Connect databases

First, **[connect](/docs/connect/)** to all of your customers' databases.

### 2. Define new user attribute & set values for each user

Go to Users (or Group Management) in Holistics, define a new attribute name `data_source`. You can do this either at the user level, or usergroup's level.

![user attributes setup](https://cdn.holistics.io/product/modeling-user-attribute-setup-20240830-215.png)

Once done, to go each user and set the corresponding `data_source` value for them. For more information, refer to [User Attributes](/docs/user-attributes)

### 3. Write dynamic code to set data source

```tsx
Dataset dynamic_client_dataset {
	label: 'Dynamic Client Dataset'
	
	// The underlying data source will be dynamically switched based on who use it 
	// highlight-next-line
    data_source_name: H.current_user.data_source
	
	models: [ revenue ]
	relationships: [ ]
}
```

### 4. Test your setup by using our View As feature

![view as option](https://cdn.holistics.io/product/modeling-view-as-20240830-217.png)

In this step, you can test how a specific group of users will view your dashboard by using the `View As` feature. 

By selecting a particular user or user group, the corresponding value of their user attribute (in this case, the data source name) will be applied to the `data_source_name` property of the dataset (and model). This allows the same dashboards to display different data for different users.

:::info

The list of users and user groups available in the `View As` option is directly retrieved from the [User Management page](/docs/user-management).

:::

## Example: Dynamic data sources for Embedded Analytics {#embedded}

![dynamic data source embed](https://cdn.holistics.io/product/modeling-dynamic-source-embed-20240830-218.png)

If you want to set up dynamic data sources when using Embedded Analytics, here's one way to do so.

Similar to above, create a `data_source` custom attribute in users (note: the name can be anything since it's a custom user attribute).

Modify the dataset code to use this attribute from the user.

```tsx
Dataset dynamic_client_dataset {
  label: 'Dynamic Client Dataset'

	// highlight-next-line
  data_source_name: if (H.current_user.data_source) { H.current_user.data_source } else { 'dev_datasource')

  models: [ orders ]
  relationships: [ ]
}
```

When generating the embedded token from your backend, you can calculate and pass the correct value to Holistics.

```tsx
// Embedded payload
embedded_payload = {
  permissions: {},
  user_attribute: {
    data_source: your_variable_here // set this value here from your backend when generating the token.
    schema: 'Hanoi'
  }
}
```

