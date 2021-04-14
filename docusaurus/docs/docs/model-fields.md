---
title: "Model Fields"
---
## Introduction

Each data model contains fields (similar to data table and their respective columns). This page describe the fields in details.

As mentioned in [Modeling](modeling/intro.md#data-model) section, Data Model is abstract representation of database table with additional metadata. Similarly, Model's Fields can be thought of an abstract representation of table's columns with additional metadata.

![](https://cdn.holistics.io/docs/readme/405776e-Data_Model_Explained_-_v2.png)

## Model Field's Attributes

These are the attributes of a data model's field:

- **Name:** True, unique name of the field which analysts will see when managing modeling. Think of this as variable names.
  - Only lowercase alpha-numeric characters (a-z, 0 - 9) and underscores (_) are allowed. If the name starts with a numeric character, the name will be prepended with an underscore (`1abcxy` → `_1abcxy`)
- **Label:** Nice name of the field (what viewers see). You should make the Label as descriptive as possible.
- **Description:** This provides more context to understand the field, for example how the field is calculated, or what this field should be used for.
- **Visibility:** Whether this field should be visible or hidden to the end business users.
  - It is still visible in Data Modeling interface and accessible in SQL interfaces (when writing SQLs or creating calculated fields)

![](https://cdn.holistics.io/docs/readme/04960b1-b6de25b-field_concept.png)



## Types of Model Field

There are 3 types of model fields:

- **Base Dimension**
- **Custom Dimension**
- **Custom Measure**


<!-- ![](https://cdn.holistics.io/docs/readme/a4cfa82-model_fields2.png) -->


![](https://cdn.holistics.io/docs/readme/a1ef4b4-fields_calcualtedfields_measures.png)


### Base Dimension

Base Dimensions are the "original" dimensions that you got when you first create your model. Think of this as, when you "load" your database table into a model, the table's columns become base dimensions.

Base dimensions can only be hidden, and cannot be removed via the UI.

<!-- - For [Table Model](table-models.md), Dimensions map directly to the underlying data table's columns. 
- For [Transform Model](transform-models.md), they map to the resulted fields of the SQL. 
- For [Import Model](import-models.md), they map to the fields that you included in the import process. -->

### Custom Dimension

To extend on base dimension, you can create Custom Dimension by supplying a formula. For example, given a `birth_date` field, you can create custom dimension `age` to determine how old a user is.

```
Model users {
  type: 'table'
  label: 'Users'
  table_name: 'public.users'

  // .. other basic fields

  dimension birth_date {
    label: 'Birth Date'
    type: 'datetime'
    definition: @sql{{ birth_date }};;
  }

  dimension age {
    label: 'Age'
    type: 'number'
    definition: @sql {{ date_part('year', current_date) -
                        date_part('year', {{ #THIS.birth_date }}) }};;
  }

}
```


![](https://cdn.holistics.io/docs/readme/5d601d9-create_cfield.png)

Custom dimensions are created using SQL syntaxes with **non-aggregate operations** (e.g `CASE WHEN`, `CONCAT()`, `field_a + field_b`, etc)

When creating Custom Dimensions (Calculated Fields), you can reuse other dimensions that you created in the same model:

![](https://cdn.holistics.io/docs/readme/d19bce0-reuse_cfield.png)


Notes:
- When you use Persistence setting, Custom Dimensions will not be persisted to the database.
- You can use your SQL DB's equivalent of the `CAST()` operation in a custom dimension to create a new field with the new datatype.


### Custom Measure

Measures are similar to Custom Dimension, except that they're created using only **aggregate functions/operations**. Think of Measure as the aggregate expression of your typical SQL statement.

In Measures' formula, you can refer to any base dimension, custom dimension and measures you created in the same model.

<!-- For example, in the formula for Cancelled Value Ratio we used measure `cancelled_value` and dimension `item_value`: -->

![](https://cdn.holistics.io/docs/readme/d07886b-measure.png)




<!-- Measures have the Sigma (Σ) icon on the left of the Field Name and are colored blue. -->

<!-- 
![](https://cdn.holistics.io/docs/readme/74141ed-scalar_field.png)




![](https://cdn.holistics.io/docs/readme/af87f15-measure2.png) -->

<!-- Measures must be aggregated, therefore simply using scalar operations or referring only dimensions are not allowed:

![](https://cdn.holistics.io/docs/readme/3f62a19-invalid_measure.png) -->

