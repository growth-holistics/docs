---
title: "Table Model Reference"
sidebar_label: 'Table Model Reference'
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Table Model](../../table-models)
- [Create an AML Table Model](../../table-models#creating-a-40-table-model)
:::

<!-- ## Intro

[Table Model](/docs/table-models.md) defines a data model that sits on top of a database table.

## Syntax Construct

```jsx
Model model_name {
  type: 'table'
  label: "Model Label"
  description: ""
  owner: 'user@your-domain.com'
  data_source_name: 'data_source_name'
  
  table_name: '"schema"."table_name"'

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
    label: 'Measure Name 1'
    type: 'number | date | datetime'
    definition: @sql {{#SOURCE.column_name}};;
    aggregation_type: 'count | count_distinct | sum | avg'
  }

}
``` -->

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

## Example Code


```jsx
Model users {
  type: 'table'
  label: "Users"
  data_source_name: 'bigquery_dw'
  table_name: 'users'

  dimension id {
    label: 'ID'
    type: 'number'
    hidden: false // optional
    definition: @sql {{#SOURCE.id}};; // optional
  }

  dimension email {
    label: 'Email'
    type: 'number'
    // without "definition", it automatically uses the same column name as the dimension name ('email')
  }

  measure user_count {
    type: 'number'
    label: 'Count Users'
    definition: @sql count({{#SOURCE.id}});;
  }
}
```
