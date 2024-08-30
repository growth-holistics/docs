---
title: "Dynamic Data Sources"
description: "Learn how to setup Dynamic Data Sources in Holistics"
image: "https://cdn.holistics.io/product/modeling-dynamic-source-intro-20240830-213.png"
---

:::warning Coming Soon
This feature is under development and will be coming soon!
:::

## Introduction

When creating dashboards for multiple clients who share the same modeling and dashboard setup but have different underlying data sources (or schemas), you can utilize Holistics' dynamic data source feature through user attributes to address this challenge effectively.

![dynamic data source introduction](https://cdn.holistics.io/product/modeling-dynamic-source-intro-20240830-213.png)

## High-level Solution

![dynamic data source high-level solutions](https://cdn.holistics.io/product/modeling-dynamic-source-high-level-20240830-214.png)

The data source for your models and datasets will dynamically update based on the user's attribute value.

Holistics offers a global dynamic variable, `H.current_user.user_attribute_name`, which retrieves the attribute value of the user currently viewing the data on the Dashboard.

By integrating this global dynamic variable into the `data_source_name` property of your models and datasets, the data source name will automatically adjust according to the specific user accessing the data.

## Detailed Setup

### 0. Pre-requisite: Connect to all of your Client Data Sources

Note that the pre-requisite of the flow is that you need to connect to all of your databases first. Please refer to **[this link](/docs/connect/)** for more information

### 1. Define User Attribute for your Users (and/or User Group)

Go to Users Management (or Group Management) in Holistics to define User Attribute for your users (or your user Group) 

You will then be able to define value for the user attribute for specific users (or user group)

For more information, please refer to our [User Attributes Doc](/docs/user-attributes)

![user attributes setup](https://cdn.holistics.io/product/modeling-user-attribute-setup-20240830-215.png)

![user attributes values](https://cdn.holistics.io/product/modeling-user-attribute-values-20240830-216.png)

### 2. Add user_attribute to the data_source_name property of model/dataset

```tsx
Dataset dynamic_client_dataset {
	label: 'Dynamic Client Dataset'
	description: 'Dynamic Data Source Dataset '
	
	// The underlying data source will be dynamically switched based on who use it 
	// highlight-next-line
    data_source_name: H.current_user.data_source
	
	models: [ revenue ]
	relationships: [ ]
	owner: 'admin@domain.com'
}

Model revenue {
	label: 'Revenue'
	description: ' '
	
	// The underlying data source will be dynamically switched based on who use it
	// highlight-next-line
    data_source_name: H.current_user.data_source
	
	// The underlying schema will be dynamically switched based on who use it
	// highlight-next-line
    table_name: '${H.current_user.schema}.revenue'

}
```

### 3. Test your setup by using our View As feature

![view as option](https://cdn.holistics.io/product/modeling-view-as-20240830-217.png)

In this step, you can test how a specific group of users will view your dashboard by using the `View As` feature. 

By selecting a particular user or user group, the corresponding value of their user attribute (in this case, the data source name) will be applied to the `data_source_name` property of the dataset (and model). This allows the same dashboards to display different data for different users.

:::info

The list of users and user groups available in the `View As` option is directly retrieved from the [User Management page](/docs/user-management).

:::

### 4. If you want to setup dynamic Data Source for your Embedded Dashboards

![dynamic data source embed](https://cdn.holistics.io/product/modeling-dynamic-source-embed-20240830-218.png)

In the Embed Payload, you need to add another property for `user_attribute`. 

And from there, you can pass value from your platform to the user attribute defined in Holistics

For more information, please refer to our doc about [Embedded Analytics](/docs/embedded-analytics/how-to-embed-your-holistics-dashboard)

```tsx
// Embedded payload
embedded_payload = {
  permissions: {},
  user_attribute: {
    data_source: 'Vietnam'
    schema: 'Hanoi'
  }
}
```