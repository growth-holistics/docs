---
title: "Query Model"
sidebar_label: 'Query Model'
---

:::tip Knowledge Checkpoint
Related docs:
- [Query Model](/docs/query-models.md)
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Intro

[Query Model](/docs/query-models.md) defines a data model that sits on top of a SQL query.

## Syntax Construct
```jsx
Model model_name {
  type: 'query'
  label: "Model Label"
  description: ""
  owner: 'user@your-domain.com'
  data_source_name: 'data_source_name'

  models: [model_a, model_b]
  query: @sql SELECT {{ #model_a.field_name }} FROM {{ #model_a }};;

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
```

## Query Model Syntax Example
```jsx
Model location {
  type: 'query'
  label: 'Location'
  data_source_name: 'demodb'
  models: [cities, countries]

  query: @sql
    select {{ #ci.id }} as city_id
        , {{ #ci.name }} as city_name
        , {{ #co.code }} as country_code
        , {{ #co.name }} as country_name
        , {{ #co.continent_name }}
    from {{ #cities as ci }}
    left join {{ #countries as co }} on {{ #co.code }} = {{ #ci.country_code }};;

  persistence: FullPersistence {
    schema: 'scratch'
    view_name: 'cities_countries'
  }

  dimension city_id {
    label: 'City Id'
    type: 'number'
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

## Parameter definition

Parameter name      | Description
--------------      | ------------
import              | Add files to a model
models              | Add models to be used in the querying
type                | Model type (whether it is Table model or SQL model)
label               | Specifies how the model will appear in the Ready-to-explore Dataset
description         | Add model description
owner               | Define who should be in charge of managing the current model
table_name          | Changes the SQL table on which a model is based
data_source_name    | Specify the database that Holistics will execute the generated query against (in the current model)
dimension           | Define a dimension.
measure             | Define a measure.
param               | Define [Query Parameters](/docs/query-parameters) for the model's query.
persistence         | Define [Persistence](/docs/persistence) settings for the model.
