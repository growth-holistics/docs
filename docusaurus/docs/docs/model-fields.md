---
title: "Dimensions & Measures"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';


## Introduction

Each data model in Holistics has two types of field:

- **Dimensions**: These are non-aggregating fields in a model. Dimensions can be:
  - **Base Dimensions:** created directly from the underlying table's columns
  - **Custom Dimensions:** created by by using **non-aggregate functions** to transform other dimensions
- **Measures**: These are created by using **aggregate functions** (SUM, COUNT, etc) and do not need to pre-define grouping dimension. Instead, the grouping will be added dynamically to the generated SQL when you combine Dimensions and Measures.

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/405776e-Data_Model_Explained_-_v2.png" width="3006" height="1244" /> -->

## Dimensions

<img alt="" title="" src="https://cdn.holistics.io/docs/v4/modeling/model-fields-dimensions.png" width="979" height="318"/>


### Base Dimensions

When creating a new Table Model or Query Model using Holistics's GUI, the model will be initialized with some Base Dimensions.
- In the case of Table Model, the dimensions represent the underlying columns of the table in the database
- In the case of Query Model, the dimensions represent the columns in the result of your SQL

When you add a new column to the underlying table or query, you can click **Refresh Model** to automatically update the model with the new fields.


### Adding new Custom Dimensions

  <Admonition type="info">
        <p>  Please refer to <a href="/as-code/aml/field#dimension">AML Dimension Reference</a> to learn more about all available parameters and their example usage.</p>
  </Admonition>
  
To add a Custom Dimension in your Data Model: 

1. Go to the model view UI, click **Add -> Custom Dimension**,
2. Input field name and SQL formula.
3. Click **Create**, and a new column named will be created
   
<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v4/modeling/demo-custom-dimension.mp4" width="100%" controls autoplay loop>
  </video>
</figure>


```jsx
dimension dimension_name {
  label: 'Dimension Label'
  type: 'text' | 'number' | 'date' | 'datetime' | 'truefalse'
  description: 'Field Description'
  hidden: true|false
  definition: @sql {{ dimension }};;
}
```

### When to use Custom Dimensions

Some common scenarios you might use custom dimensions:

- To discretize a field with continuous value:

  ```sql
  CASE
      WHEN {{ age }} > 30 then 'Older than 30 years old'
      WHEN {{ age }} >= 18 and {{ age }} < 30 then '18 - 30 years old'
      ELSE 'Under 10 years old'
  END
  ```

- To combine values of two fields to create a new value (e.g `field_a + field_b`)

  ```sql
  {{ price }} - {{ discount }}
  ```

- To convert the data type of a field, such as converting an integer to a string: 

  ```sql
  CAST( {{ ranking }} AS STRING )
  ```
        

## Measures

<img alt="" title="" src="https://cdn.holistics.io/docs/v4/modeling/model-fields-measures.png" width="801" height="353"/>

### Adding Measures

<Admonition type="info">
    <p>  Please refer to <a href="/as-code/aml/field#measure">AML Measure Reference</a> to learn more about all available parameters and their example usage.</p>
</Admonition>
  
To add a Measure in your Data Model: 

1. Go to the model view UI, click **Add -> Measure**,
2. Input field name and SQL formula.
3. Click **Create**, and a new measure will be created


<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v4/modeling/demo-measure.mp4" width="100%" controls autoplay loop>
  </video>
</figure>


```jsx
measure measure_name {
	label: 'Measure Name'
	type: 'number' | 'date' | 'datetime'
	definition: @sql count( {{ dimension }} );;
 }

measure measure_name {
	label: 'Measure Name'
	type: 'number | date | datetime'
	definition: @sql {{ dimension }};;
	aggregation_type: 'count' | 'count distinct' | 'sum' | 'avg' | 'max' | 'min'
 }
```

### When to use Measures

Measure is suitable when you have a complicated logic that the basic aggregation in the Exploration UI cannot satisfy. For example: 

- When your aggregation involves conditions:
    
  ```sql
  // Count only delivered orders
  SUM(CASE WHEN {{ status }} == 'delivered' then 1 else 0 end)
  ```
    
- When your aggregation involves multiple fields:

  ```sql
  // Calculate profit
  SUM( {{quantity}} * {{ price }} - {{ cost }})
  ```

<!-- ## How to convert a SQL statement to a custom measure?

Holistics also has the **SQL Editor** to run SQL queries for ad-hoc analysis. After perfectly executing SQL queries to do a calculation, you want to put it into a custom measure. Please see how to do it via the below example:

**Use-case:** You want to create a custom measure to find the total number of rows created in the last 30 days from a specific table.

Here's the SQL query written and executes perfectly,

```sql
SELECT COUNT(*) FROM company_checklists 
WHERE created_at between (NOW() - INTERVAL 1 MONTH) AND NOW()
```

But when putting it into a **custom measure** (without the SELECT word) gives you an error:

<img alt="" title="" src="https://cdn.holistics.io/docs/best-practices/modeling/create_measure.png" width="984" height="730" />

**Solution**: 

The Custom Measure can only be **an expression** that will be put in the SELECT ****clause of the Model's query. Therefore, you should use this expression:

```sql
COUNT(
  CASE {{ created_at }} BETWEEN (NOW() - INTERVAL '1 MONTH') AND NOW()
  WHEN TRUE THEN 1
  ELSE NULL END  
)
``` -->

## Important Notes

- SQL-based custom fields can only refer to fields **within the same model**. If you need to create a cross-model field, you can use a [Query Model](/docs/query-models) to join the related models and combine fields in the SQL. Alternatively, you can use Holistics's [Cross-model Calculation feature](/as-code/guides/aql-cross-model-calculation)
- The value of Custom Dimensions and Measures are calculated **at run time**, and When you use Persistence feature, they are not recorded into your database.