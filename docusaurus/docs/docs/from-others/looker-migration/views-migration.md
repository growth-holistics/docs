---
title: "View (LookML to AMQL)"
description: "Learn how Looker View and Holistics Model are different on each other, and how to convert from Looker view to Holistics model"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## High-level Comparison

Looker View represents a database table or a derived table. In Holistics, this is equivalent to a [Table Model or Query Model](/as-code/aml/model).
Holistics Model has the equivalent common concepts like table name, dimension, and measure, so that you can create the corresponding models in Holistics 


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

## Detailed Comparison

To migrate a Looker View to Holistics Model, we suggest:
- Using our below automatic tool to convert similar parameters
- Then, manually adjust the converted result based on the detailed comparison table below

<br/>

<div class="table-condensed" />

| LookML Parameter | Purpose | Support | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| sql_table_name | Specify the schema and table name for the View | ✅ | - `data_source_name`: for specifying the data source name<br/>- `table_name`: for specifying the table name in TableModel<br/>- Holistics supports dynamic data source and dynamic schema, see [Dynamic DataSource](docs/embedded-analytics/dynamic-data-sources)|
| dimension | list of dimensions | ✅ | [Dimension migration guide](/docs/from-others/looker-migration/dimension-migration) |
| measure | list of measures | ✅ | [Measure migration guide](/docs/from-others/looker-migration/measure-migration) |
| dimension_group | | ❌ | |
| derived_table | A table based on a query | ✅ | [Query Model](/as-code/aml/model) |
| sets | Group of fields with a name for reusability | ✅ | Holistics doesn't have the exact set concept, but we a wide range of reusability features such as: [Constant, Function, Extend and String Interpolation](/as-code/aml/constant) |
| drill_fields | Control which fields to show when drilling/clicking a field | ❌ | Holistics currently supports drilling between dashboards as in [Drill Through](/docs/drill-through), but we haven't supported field-level control yet |
| extend | Build a new View based on an existing View | ✅ | [Extend](/as-code/aml/extend) |
| parameter, filter for Templated filters | Pass a user selection value via a filter to the SQL query | ✅ | [Query Parameter](/docs/query-parameters) |
| extension | Force using `extends` on a view | 🧪 (partial) | Holistics doesn't support this exact concept but we can rebuild this via [Function](/as-code/aml/func) |
| fields_hidden_by_default | Hide fields by default | 🧪 (partial) | Holistics doesn't support this exact concept but we can [extend](/as-code/aml/extend#override-nested-properties) a Model to hide fields |
| suggestions | | ❌ ||
| required_access_grants | | ❌ ||
| sql_create | Custom Data Definition Language (DDL) for persistent derived tables | ✅ | [Custom Persistence DDL](docs/persistence#persistence-table-optimizations)
(*) Looker Parameters that are not mentioned in this table are generally not supported