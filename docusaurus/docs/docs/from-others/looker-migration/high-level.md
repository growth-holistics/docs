---
title: "From Looker to Holistics"
description: "If you come from Looker background, learn the difference and similarities between Looker and Holistics."
---

## Introduction

## Understand the key conceptual difference

### **Models and Datasets vs. Views and Explores**

In principle, a single view in Looker corresponds to a model in Holistics, while an explore in Looker aligns with a dataset in Holistics.

However, there are certain nuances that prevent them from being exactly equivalent on a conceptual level, which I will clarify with an example later on.

![image.png](https://prod-files-secure.s3.us-west-2.amazonaws.com/33813f80-b032-46c8-9f05-eb8db1160d6d/2155d74c-a966-4f1a-a59b-5ee024072aee/image.png)

![image.png](https://prod-files-secure.s3.us-west-2.amazonaws.com/33813f80-b032-46c8-9f05-eb8db1160d6d/0569f738-6db0-4ed6-9e09-b0dd7b2513fc/image.png)

### **Dynamic Root Models vs. Root Models**

Looker's explore feature is a SQL generation interface that creates a series of JOINs based on the fields you select. The first table in the FROM clause of the generated query represents the initial view in Looker’s explore (or in Holistics, we call it root model).

![image.png](https://prod-files-secure.s3.us-west-2.amazonaws.com/33813f80-b032-46c8-9f05-eb8db1160d6d/b048c24a-68d2-4661-aa68-c3fc39b88d44/image.png)

This means that, even when you only select fields in `users` view (via Field Picker UI), Looker will always generate the SQL starting from `order_items` to `users` via your specified joins.

[Screen Recording 2025-01-14 at 11.59.21.mov](https://prod-files-secure.s3.us-west-2.amazonaws.com/33813f80-b032-46c8-9f05-eb8db1160d6d/a5913ee4-3b9c-4883-90fa-321ec4e3fd59/Screen_Recording_2025-01-14_at_11.59.21.mov)

In Holistics, the table in the from clause is dynamic based on which fields are selected in the our Explore UI

[Screen Recording 2025-01-14 at 12.04.15.mov](https://prod-files-secure.s3.us-west-2.amazonaws.com/33813f80-b032-46c8-9f05-eb8db1160d6d/c2a3bc30-f5ce-4843-aa28-2bc45b22ceac/Screen_Recording_2025-01-14_at_12.04.15.mov)

### **Relationships over Joins**

A key distinction between Looker and Holistics lies in how they handle joins. Holistics uses relationships to automatically generate appropriate joins, whereas Looker requires users to pre-define the joins in advance within their explores.

![image.png](https://prod-files-secure.s3.us-west-2.amazonaws.com/33813f80-b032-46c8-9f05-eb8db1160d6d/a89740a7-4ee4-40d7-9111-7010b19fce10/image.png)

## **Step-by-Step Migration Process**

### Prepration

List down all the objects that you want to replicate in Holistics (views, explores, lookml dashboard, etc.)

### Create Holistics Models from Looker Views

**#### Table View**

For example, you have a Looker view like below

```tsx
view: countries {
  sql_table_name: ecommerce.countries ;;

  dimension: code {
    type: string
    sql: ${TABLE}.code ;;
  }

  dimension: continent_name {
    type: string
    sql: ${TABLE}.continent_name ;;
  }

  dimension: name {
    type: string
    sql: ${TABLE}.name ;;
  }

  measure: count {
    type: count
    drill_fields: [name, continent_name]
  }
}

```

Holistics has the equivalent concept for table name, dimension, and measure, so that you can create the corresponding models in Holistics 

```tsx
Model countries {
  type: 'table'
  label: 'Countries'
  data_source_name: 'demodb'
 
  dimension code {
    label: 'Code'
    type: 'text'
    definition: @sql {{ #SOURCE.code }};;
  }
  dimension name {
    label: 'Name'
    type: 'text'
    definition: @sql {{ #SOURCE.name }};;
  }
  dimension continent_name {
    label: 'Continent Name'
    type: 'text'
    definition: @sql {{ #SOURCE.continent_name }};;
  }
  
  measure count {
	  label: 'Count'
	  type: 'number'
	  definition: @sql count({{ code }}) ;;
  }

  owner: 'your_email@domain.com'
  table_name: '"ecommerce"."countries"'
}
```

Unlike Looker, Holistics incorporates the data source directly within its model, allowing you to preview data from the model itself. In contrast, Looker requires adding the view to an explore for data preview.

**#### Derived View**

If you have the derived view built from a SQL, like below

```tsx
view: customer_order_summary {
  derived_table: {
    sql:
      SELECT
        o.user_id as user_id,
        MIN(DATE(o.created_at)) AS first_order,
        SUM(oi.quantity) AS total_amount
      FROM
        ecommerce.order_items oi
      LEFT JOIN ecommerce.orders o on oi.order_id = o.id
      GROUP BY
        o.user_id ;;
  }
  dimension: user_id {
    type: number
    primary_key: yes
    sql: ${TABLE}.user_id ;;
  }
  dimension_group: first_order {
    type: time
    timeframes: [date, week, month]
    sql: ${TABLE}.first_order ;;
  }
  dimension: total_amount {
    type: number
    value_format: "0.00"
    sql: ${TABLE}.total_amount ;;
  }
}
```

It can still easily be replicated in Holistics like below

```tsx
Model customer_order_summary {
  type: 'query'
  label: 'Customer Order Summary'
  data_source_name: 'demodb'

  dimension user_id {
    label: 'User Id'
    type: 'number'
    definition: @sql {{ #SOURCE.user_id }};;
  }
  dimension first_order {
    label: 'First Order'
    type: 'date'
    definition: @sql {{ #SOURCE.first_order }};;
  }
  dimension total_amount {
    label: 'Total Amount'
    type: 'number'
    definition: @sql {{ #SOURCE.total_amount }};;
  }

  owner: 'your_email@domain.com'
  
  query: @sql
    SELECT
      o.user_id as user_id,
      MIN(DATE(o.created_at)) AS first_order,
      SUM(oi.quantity) AS total_amount
    FROM
      ecommerce.order_items oi
    LEFT JOIN ecommerce.orders o on oi.order_id = o.id
    GROUP BY
      o.user_id;;
  
  models: [ ]

}

```

### Create Holistics Datasets from Looker Explores

Holistics Dataset consists of 3 main components: metadata, list of models, and list of relationships (connection among the models in dataset).

As mentioned in the previous section, the main difference between Holistics Dataset and Looker’s explore are

- Holistics has no root model concept
- Holistics uses relationship concept instead of joins

Therefore, if you have a Looker explore like this

```tsx
connection: "demodb"

# include all the views
include: "*.view"

explore: ecommerce {
  view_name:  order_items
  join: products {
    type: left_outer
    sql_on: ${order_items.product_id} = ${products.id} ;;
    relationship: many_to_one
  }

  join: orders {
    type: left_outer
    sql_on: ${order_items.order_id} = ${orders.id} ;;
    relationship: many_to_one
  }

  join: merchants {
    type: left_outer
    sql_on: ${products.merchant_id} = ${merchants.id} ;;
    relationship: many_to_one
  }

  join: users {
    type: left_outer
    sql_on: ${orders.user_id} = ${users.id} ;;
    relationship: many_to_one
  }
}
```

To break down this explore, you find out that

- your data_source_name is: demodb
- the list of views in this explore are: order_items, orders, products, merchants, users
- the relationship among them
    - order_items n-1 orders
    - orders n-1 users
    - order_items n-1 products
    - products n-1 merchants

With the above breakdown, you can create the Dataset in Holistics as below

```tsx
Dataset ecommerce {

  label: 'Ecommerce'
  description: "This is Dataset for AQL testing"
  data_source_name: "demodb"
  models: [
    orders,
    users,
    order_items,
    merchants,
    products,
  ]

  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(order_items.order_id > orders.id, true),
    relationship(order_items.product_id > products.id, true),
    relationship(products.merchant_id > merchants.id, true),
  ]

  owner: 'your_email@domain.com'
}
```