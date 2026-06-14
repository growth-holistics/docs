---
title: "AML Query Model"
description: "Define a data model on top of a custom SQL query in AML, referencing other models, declaring dimensions and measures, and configuring query persistence."
sidebar_label: "AML Query Model"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Query Model](/docs/query-models)
:::

## Introduction

[Query Model](/docs/query-models) defines a data model that sits on top of a query.

## Parameter definition

Parameter name      | Description
--------------      | ------------
type                | Model type: `'table'` for Table Model, `'query'` for Query Model
label               | User-friendly name for the model that appears in the Dataset exploration UI
description         | Description of the model. Support Markdown.
data_source_name    | The database on which Holistics will execute the SQL generated from this model
owner               | Define who should be in charge of managing the current model
models              | Add models to be used in the querying
query               | The query of the model
dimension           | Define a dimension.
measure             | Define a measure.
param               | Define [Query Parameters](/docs/query-parameters) for the model's query.
persistence         | Define [Persistence](/docs/persistence) settings for the model.


<!-- ## Syntax Construct

```aml
Model model_name {
  type: 'query'
  label: "Model Label"
  description: ""
  owner: 'user@your-domain.com'
  data_source_name: 'data_source_name'

  models: [model_a, model_b]
  query: @sql 
    SELECT 
      {{ #model_a.field_name }} 
    FROM {{ #model_a }};;

  dimension dimension_name_1 {
    // dimension 1 definition
    label: 'Dimension Label 1'
    type: 'text | number | date | datetime | truefalse'
    description: 'Field Description'
    hidden: true|false
    definition: @sql {{#SOURCE.column_name}};;
  }

  dimension dimension_name_2 {
    // dimension 2 definition
  }

  measure measure_name_1 {
    // measure 1 definition
    label: 'Measure Name'
    type: 'number | date | datetime'
    definition: @sql {{#SOURCE.column_name}};;
    aggregation_type: 'count | count_distinct | sum | avg'
  }

}
``` -->

## Query Syntax

The general form of a query is as follows:

```sql
select 
  {{ #model_1.field_name }}         as field_alias_1,
  {{ #model_2_alias.field_name }}   as field_alias_2
from {{ #model_1 }}
left join {{ model_2 as model_2_alias }} 
  on {{ #model_1_alias.field_name }} = {{ model_2.field_name }};;
```

Explanation:

Syntax | Action 
-------|--------
`{{ #model_name }}` | Refer to another model. **REQUIRED** if you want to enforce [model dependency](/docs/query-models#model-dependencies).
`{{ #model_name as alias }}` | Set an alias for a model reference (place alias inside the curly brackets)
`{{ #model_name.field_name }}` or `{{ #alias.field_name }}` | Field selection (dimension or measure) 
`{{ #model_name.* }}` | Get all fields of a model

## Note on Field Selection syntax

:::tip
We recommend you **always use Field Selection syntax** for better query performance
:::

When converting from Holistics's query syntax to the final SQL, if you use the **Field Selection** syntax (`{{ #model_name.field_name }}`), Holistics's engine will be able to select only the table fields you require from the start. 

Without the Field Selection syntax, the default behavior is to select all fields of the underlying table, and then select the required field from the result set. 

<Tabs defaultValue="with"
values={[
  {label: "With Field Selection", value: 'with'},
  {label: "Without Field Selection", value: 'without'},
]}>

<TabItem value="with">

```sql
select
  {{ #l.id }}
  , {{ #l.name }}
  , {{ #l.property_type }}
  , {{ #l.room_type }}
from {{ #homestay_listings as l }}
```

The resulted query includes only necessary fields:

![Query with Field Selection](https://cdn.holistics.io/docs/readme/205ede4-Selection_249.png)

</TabItem>


<TabItem value="without">

```sql
select
  id
  , name
  , property_type
  , room_type
from {{ #homestay_listings }}
```

The resulted query includes all the fields:

![Query without Field Selection](https://cdn.holistics.io/docs/readme/944fc06-Selection_248.png)

</TabItem>

</Tabs>

This is particularly important when you query from "fat tables" with large number of columns.


## Code Example
```aml
Model location {
  type: 'query'
  label: 'Location'
  data_source_name: 'demodb'
  models: [cities, countries]

  query: @sql
    select 
      {{ #ci.id }} as city_id,
      {{ #ci.name }} as city_name,
      {{ #co.code }} as country_code,
      {{ #co.name }} as country_name,
      {{ #co.continent_name }}
    from {{ #cities as ci }}
    left join {{ #countries as co }} on {{ #co.code }} = {{ #ci.country_code }};;

  persistence: FullPersistence {
    schema: 'scratch'
    view_name: 'cities_countries'
  }

  dimension city_id {
    label: 'City Id'
    type: 'number'
    primary_key: true // recommended for query optimization and AQL features
  }

  dimension city_name {
    label: 'City Name'
    type: 'text'
  }

  dimension country_code {
    label: 'Country Code'
    type: 'text'
  }

  dimension country_name {
    label: 'Country Name'
    type: 'text'
  }

  dimension continent_name {
    label: 'Continent Name'
    type: 'text'
  }
}
```

