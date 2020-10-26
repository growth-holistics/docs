---
title: "Model Fields"
id: model-fields
---
# What are included in Model Fields?

![](https://cdn.holistics.io/docs/readme/a4cfa82-model_fields2.png)

- [Base Dimensions](model-fields.md#section-base-dimensions)
- [Custom Dimensions](model-fields.md#section-custom-dimensions)
- [Measures](model-fields.md#section-measures)



![](https://cdn.holistics.io/docs/readme/a1ef4b4-fields_calcualtedfields_measures.png)

This way you have more options to present your data without directly modifying the underlying table columns:

- **Name:** This is the true name of the field which analysts will see when managing modeling. Only lowercase alpha-numeric characters (a-z, 0 - 9) and underscores (_) are allowed. If the name starts with a numeric character, the name will be prepended with an underscore (`1abcxy` → `_1abcxy`)
- **Label:** This is what normal users see when exploring a Model/Dataset. You should make the Field Label as descriptive as possible.
- **Field Description:** This provides more context to understand the field, for example how the field is calculated, or what this field should be used for.
- **Visibility:** If an analyst chooses to hide a field or measure, it will not be visible to business users exploring a dataset containing that field, It is still visible in Data Modeling interface and accessible in SQL interfaces (when writing adhoc SQL, SQL report, or creating Calculated Fields / measures)

![](https://cdn.holistics.io/docs/readme/04960b1-b6de25b-field_concept.png)

# Base Dimensions

Base Dimensions are the "original" dimensions that you got when you first create your model.
- In [Base Models](base-models.md), Dimensions map directly to the underlying data table's columns. 
- In [Transform Models](transform-models.md), they map to the resulted fields of the SQL. 
- In [Import Models](import-models.md), they map to the fields that you included in your data import.

Base dimensions can only be hidden, and cannot be removed via the UI. These are the only fields that can be persisted into the database. 


# Custom Dimensions and Measures

To extend on the base dimensions, users can create Custom Dimensions and Measures. Properties of these custom fields:

- Custom Dimensions and Measures are **only calculated when users explore** a dataset, and cannot be persisted (in other words, pre-calculated) into the database.
- If you want to persist the result of Custom Dimensions and Measures, you will have to create a derived SQL model using those fields and persist this model.

From Data Model's Structure tab, simply clicking on **Add**→ **Measure** or **Calculated Field.**

![](https://cdn.holistics.io/docs/readme/d15eadc-787df1e-add.png)

The formula of your Custom Dimensions and Measures depends entirely on your database's SQL flavor. These are the code snippets that are inserted between the `SELECT ... FROM ...` keywords in your final query. 

## Custom Dimensions

Custom Dimensions (or Calculated Fields) are created by using **non-aggregate (scalar) functions and operations** to transform one or multiple columns, for example: `CASE ... WHEN`, `CONCAT()`, or `field_a + field_b`... In the model's structure view, Calculated Fields are represented with the Function Icon **(*fx*)** right next to Field Name.

![](https://cdn.holistics.io/docs/readme/5d601d9-create_cfield.png)

When creating Custom Dimensions (Calculated Fields), you can reuse other dimensions that you created in the same model:

![](https://cdn.holistics.io/docs/readme/d19bce0-reuse_cfield.png)

Aggregate functions and Measures are not allowed within Custom Dimensions.

![](https://cdn.holistics.io/docs/readme/4ac9ed9-invalid_cfield.png)

## Measures

Measures are created from SQL's **aggregate functions and operations** such as `COUNT()`, `SUM()`, `AVG()`, `SUM(field_a) + SUM(field_b)`... Measures have the Sigma (Σ) icon on the left of the Field Name and are colored blue.

In Measures' formula, you can refer to any base dimensions, custom dimensions and measures you created in the same model. For example, in the formula for Cancelled Value Ratio we used measure `cancelled_value` and dimension `item_value`:

![](https://cdn.holistics.io/docs/readme/74141ed-scalar_field.png)



![](https://cdn.holistics.io/docs/readme/d07886b-measure.png)



![](https://cdn.holistics.io/docs/readme/af87f15-measure2.png)

Measures must be aggregated, therefore simply using scalar operations or referring only dimensions are not allowed:

![](https://cdn.holistics.io/docs/readme/3f62a19-invalid_measure.png)

