---
title: "Looker to Holistics: Key Differences"
description: "If you come from Looker background, learn the difference and similarities between Looker and Holistics."
---

:::caution
Whenever Looker is mentioned in this document, we are talking about [Looker Core](https://cloud.google.com/looker/docs/looker-core-overview), which is a BI product [acquired by Google in 2020](https://techcrunch.com/2020/02/13/google-closes-2-6b-looker-acquisition/), and **not about** [Looker Studio](https://lookerstudio.google.com/u/0/) (previously known as Google Data Studio).
:::

## Understand the key conceptual difference

### Models and Datasets vs. Views and Explores

In principle, a single view in Looker corresponds to a model in Holistics, while an explore in Looker aligns with a dataset in Holistics.

However, there are certain nuances that prevent them from being exactly equivalent on a conceptual level, which I will clarify with an example later on.

![Looker View to Holistics Models](https://cdn.holistics.io/product/modeling-looker-view-holistics-model-20250211-611.png)

![Looker Explore to Holistics Dataset](https://cdn.holistics.io/product/modeling-looker-explore-holistics-dataset-20250211-610.png)

### Dynamic Root Models vs. Root Models

Looker's explore feature is a SQL generation interface that creates a series of JOINs based on the fields you select. The first table in the FROM clause of the generated query represents the initial view in Looker’s explore (or in Holistics, we call it root model).

![Looker root model](https://cdn.holistics.io/product/modeling-looker-root-model-20250211-612.png)

This means that, even when you only select fields in `users` view (via Field Picker UI), Looker will always generate the SQL starting from the root model `events` to `users` via your specified joins.

<video src="https://cdn.holistics.io/product/modeling-looker-root-model-20250211-614.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/modeling-looker-root-model-20250211-614.mp4">download it</a>
  and watch it with your favorite video player!
</video>

<br/><br/><br/>
In Holistics, the table in the from clause is dynamic based on which fields are selected in the our Explore UI

<video src="https://cdn.holistics.io/product/modeling-holistics-dynamic-root-model-20250211-615.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/modeling-holistics-dynamic-root-model-20250211-615.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### Relationships over Joins

A key distinction between Looker and Holistics lies in how they handle joins. Holistics uses relationships to automatically generate appropriate joins, whereas Looker requires users to pre-define the joins in advance within their explores.

![Relationships over Joins](https://cdn.holistics.io/product/modeling-relationship-over-join-20250211-613.png)

## Step-by-Step Migration Process

### Prepration

List down all the objects that you want to replicate in Holistics (views, explores, lookml dashboard, etc.)

### Create Holistics Models from Looker Views

<br/>

**Table View**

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

<br/>

**Derived View**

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

- your **data_source_name** is: `demodb`
- the list of **views** in this explore are: `order_items`, `orders`, `products`, `merchants`, `users`
- the **relationship** among them
    - `order_items` n-1 `orders`
    - `orders` n-1 `users`
    - `order_items` n-1 `products`
    - `products` n-1 `merchants`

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