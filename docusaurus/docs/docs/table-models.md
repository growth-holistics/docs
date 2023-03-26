---
title: "Table Model"
description: "Discover how to create a Table Model in Holistics, a data model that makes SQL tables available in the modeling layer for easier analysis"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

## Definition

Table Model is a data model **created directly from an existing database table**. This is like an abstract representation of your underlying table which you can easily manipulate, annotate, add custom dimensions and measures. With Table Models, you can extend on the original data without affecting the physical table.

The goal of creating table models is to make an existing SQL table available in the Holistics modeling layer.

![](https://cdn.holistics.io/guidebook/data-model-concept.png)


![](https://cdn.holistics.io/docs/readme/5c3fa09-Selection_269.png)


## Creating Table Model

:::caution Note 
It is important to note that Holistics only allows at most **100 Table Models to be created at the same time.** 

There is **no limit** on how many Table Models you can create on your account.
:::

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

<TabItem value="3.0">

### Creating 3.0 Table Model

To create Table Models, at the Data Modeling page, click Create (or the **+** button next to the folders on the left panel) → Add Data Model From Database Table

The model structure will reflect the table structure:

- Columns in the table will be added into models as Base Dimensions.
- Data type of the table columns will be scanned and mapped to one of [Holistics's data types](/docs/data-types.md).

![](https://cdn.holistics.io/docs/readme/c54f189-create_base_model.gif)

</TabItem>

<TabItem value="4.0">

### Creating 4.0 Table Model

<Admonition type="info">
        <p>  Please refer to <a href="as-code/aml/table-model">AML Table Model Reference</a> to learn more about all available parameters and their example usage.</p>
  </Admonition>

Go to **Modeling 4.0** tab and create a new table model in your AML project. Your AML Table Model file will typically have the format `my_table_model.model.aml.`. 


#### Table Model Syntax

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
```

</TabItem>

</Tabs>

## Refreshing Table Model

If there are any changes in the schema of the underlying table (columns are deleted, renamed, or added...), you can refresh the model to reflect the changes.

![](https://cdn.holistics.io/docs/readme/e761b75-refresh_base.png)

When refreshing a model, take note:

- If the Database Table has new columns added/removed, corresponding fields will also be added to/removed from the model.
- If any columns got renamed in the Database Table, the corresponding fields in the model will be replaced by new fields.
- If a column's data type is changed, the data type of the corresponding field will also change.
- For now, if the underlying Database Table is renamed or removed, the model will be broken and you have to manually re-create the model.
