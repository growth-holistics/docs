---
title: "Dynamic Data Sources"
description: "Point your dashboards/reports to different data source dynamically."
image: "https://cdn.holistics.io/product/modeling-dynamic-ds-new-20241021-332.png"
---

:::info Requesting for beta
We are kicking off a beta and would love for you to be involved! **[Sign up here](https://form.jotform.com/230511857392457/prefill/67039d093162304208b4f2c22b48)** if you want to join in.
:::

## Use Case

In some scenario, you want to **point the dashboards to different data source (database or data warehouse) dynamically**, based on who's viewing the report or whether it's in production or dev mode.

![Dynamically pointing Holistics to different data sources](https://cdn.holistics.io/product/modeling-dynamic-ds-new-20241021-332.png)

Thanks to its programmable nature, Holistics can support this capability natively. This will enable popular use cases such as:
- **[Clients Dashboarding](#client-dashboarding)**: Build the same set of models/datasets/dashboards for clients but different data source for each client underneath.
- **[Dev/Prod environment](/docs/continuous-integration/dynamic-dev-prod-environment.md)**: Dynamically switch the underlying data sources (from dev → prod and vice versa) based on the environment that analysts are working on
- **[Dynamic data sources for embedded analytics](/docs/embedded-analytics/dynamic-data-sources.md)**: Embedded analytics but different customers use different databases.

<figure class='video-container'>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/_rS7fXbuS2g?si=x-HoEzUjKbMDbJ4p" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>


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

The below example use an "if expression" to tell Holistics to use different database when doing development vs when being published.

```tsx
Dataset sales {
  label: 'Dynamic Client Dataset'
  models: [ ... ]
  relationships: [ ... ]
  
  // highlight-start
  data_source_name:
    if (H.git.is_production) {
      'production_data_source'
    } else if (H.git.current_branch == 'staging') {
      'staging_data_source'
    } else {
      'development_data_source'
    }
  // highlight-end
}
```

### Some notes

- **Ensure data sources connected:** You need to make sure you have defined the 3 data sources named `production_data_source`, `staging_data_source`, and `development_data_source`.

  ![](https://cdn.holistics.io/product/modeling-connected_source-20250124-563.png)

- **Run-time evaluation:** The expression is evaluated at run-time (i.e when dashboard is viewed, or queries are generated to send to database.

- `data_source_name` is only available when defining data model or dataset, not dashboard. The dataset's data source will override whatever defined in data model.

- It is recommended to create a **separate file named `database.aml`** to store your dynamic data sources' logic, rather than defining it directly within your dataset or model file. 
  ```typescript
  // database.aml file
  const dynamic_db = if (H.git.is_production) {
                     'production_data_source'
                   } else if (H.git.current_branch == 'staging') {
                     'staging_data_source'
                   } else {
                     'development_data_source'
                   }
  ```

  ```tsx
  // your model file
  Model users {
    // highlight-next-line
	  data_source_name: dynamic_db
  }

  // your dataset file
  Dataset ecommerce {
    // highlight-next-line
	  data_source_name: dynamic_db
  }
  ```

## Available Variables

While not exhaustive, here are some common system variables you can use:

### User Attributes

* `H.current_user.data_source` → this will return the `data_source` user attribute value of the current user. You can use this to set data source dynamically by the user's viewing the dashboard.
* Currently, only `H.current_user.data_source` attribute is supported. We plan to support more attributes in the future.
* Note that you need to define this user attribute first in the [**Users Management**](https://docs.holistics.io/docs/user-attributes#add-new-user-attributes) (/manage/users) before you can use it.

### Holistics built-in variables
* `H.git.current_branch`  → this will return the name of the current branch
* `H.git.is_production`  → this will return `true` when in Reporting tab, or in Development workspace with production mode enabled.

<br />

For example, this is a sample setup that:
- In Production: use the `data_source` user attribute value of the current user
- In Development: use the data source `develop`
```tsx
Dataset sales {
  // highlight-start
  data_source_name:
    if (H.git.is_production) {
      H.current_user.data_source
    } else {
      'development_data_source'
    }
  // highlight-end
}
```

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

### 4. Making sure that it works as expected

To make sure your setup work correctly, go to **"Organization Settings > View and Edit as"** under App Settings to test with each account.
For more details, please refer to [Log In As Another User](/docs/log-in-as-another-user)

![](https://cdn.holistics.io/product/modeling-view-edit-as-20241009-310.png)

By selecting a particular user or user group, the corresponding value of their user attribute (in this case, the data source name) will be applied to the `data_source_name` property of the dataset (and model). This allows the same dashboards to display different data for different users.

:::info Important note
Please be aware that testing this setup in the Development environment is not possible, particularly for users without access to the Modeling layer (such as Explorers or Viewers). 

Therefore, you must first publish your changes to the Production environment before utilizing the **"View and Edit as"** option.
:::
