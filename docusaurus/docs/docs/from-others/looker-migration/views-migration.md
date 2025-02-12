---
title: "Views"
description: "Learn how Looker View and Holistics Model are different on each other, and how to convert from Looker view to Holistics model"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## High-level Comparison

Looker View represents a database table or a derived table. In Holistics, this is equivalent to a [TableModel or QueryModel](/as-code/aml/model)

<Tabs defaultValue="looker"
values={[
  {label: "Looker View", value: 'looker'},
  {label: "Holistics Table Model", value: 'holistics'}
]}>

<TabItem value = "looker">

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

</TabItem>

<TabItem value = "holistics">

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

</TabItem>


</Tabs>

Holistics has the equivalent concept for table name, dimension, and measure, so that you can create the corresponding models in Holistics 

Unlike Looker, Holistics incorporates the data source directly within its model, allowing you to preview data from the model itself. In contrast, Looker requires adding the view to an explore for data preview.

<Tabs defaultValue="looker"
values={[
  {label: "Looker Derived View", value: 'looker'},
  {label: "Holistics Query Model", value: 'holistics'}
]}>

<TabItem value = "looker">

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

</TabItem>

<TabItem value = "holistics">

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

</TabItem>

</Tabs>


## Details Comparison

| LookML Parameter | Purpose | Supported in Holistics | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
