---
title: "Dimensions & Measures"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';


## Introduction

Each data model contains fields (similar to data table and their respective columns).  There are 3 types of fields:

- **Base Dimension**: the "original" fields in your source data.
- **Custom Dimension**: created by using **non-aggregate functions** to transform one or multiple dimensions.
- **Custom Measure**: created by using **aggregate functions** (SUM, COUNT, etc)


![](https://cdn.holistics.io/docs/readme/405776e-Data_Model_Explained_-_v2.png)

## Base Dimension

Base Dimensions are the "original" dimensions that you got when you first create your model. Think of this as, when you "load" your database table into a model, the table's columns become base dimensions.

Base dimensions can only be hidden, and cannot be removed via the UI.


## Adding Custom Dimensions to data model

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

  <TabItem value="3.0">

  ### Adding 3.0 Dimension to Data Model

To extend on base dimensions, you can create Custom Dimensions by supplying a formula. Custom dimensions are created using SQL syntax with **non-aggregate operations** (e.g `CASE WHEN`, `CONCAT()`, `field_a + field_b`, etc)

To add a custom dimension:

1. Go to the model view UI, click **Add -> Custom Dimension**,
2. Input field name and SQL formula.
3. Click **Create**, and a new column named will be created

<!-- ![calculated fields](https://res.cloudinary.com/holistics/image/upload/v1586770996/calculated1_lmb7ko.gif "calculated fields") -->

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/model-fields/create-measure.mp4" autoplay="autoplay" muted loop controls></video>
</figure>

I can also make use of my aforementioned fields by creating another field named **Age Group** based on their age: 

<!-- ![calculated field](https://res.cloudinary.com/holistics/image/upload/v1586771225/calculated2_o9azai.gif "calculated field") -->

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/model-fields/create-measure-2.mp4" autoplay="autoplay" muted loop controls></video>
</figure>

<!--### Important Notes

- Custom dimensions can only refer to fields within the same model. If you need to create a cross-model dimension, you can create a transform(SQL) model that joins the related models and includes the necessary fields, then create the custom dimension within the model's code or as a custom dimension.
- You can use your SQL DB's equivalent of the `CAST()` operation in a custom field to create a new field with the new datatype. e.g. `CAST( {{ #THIS.field_a }} AS INTEGER )`.
:::info What is {{ #THIS.field_a }} syntax?
This is a [**Model Field Expression**](modeling/query-syntax) used to refer to a custom dimension/measure defined within the same model. For more information, refer to [**{{ THIS.field_a}} usage**](modeling/query-syntax#thisfield-syntax-usage).
:::
- When you use Persistence settings, Custom Dimensions will not be persisted to the database.-->


  </TabItem>

  <TabItem value="4.0">

  ### Adding 4.0 Dimension to Data Model

  <Admonition type="info">
        <p>  Please refer to <a href="as-code/aml/field#dimension">AML Dimension Reference</a> to learn more about all available parameters and their example usage.</p>
  </Admonition>
  
To add a Custom Dimension in your Data Model: 
<br/>
<br/>

  1. Go to your AML Data Model file.
  2. Add the dimension using AML Dimension syntax.
  3. (Optional) Click *Preview* to enter Preview mode. This is useful to verify that your Dimension behaves correctly. 
  4. Click *Save*.
  5. Click *Deploy to production* to make your new dimension live.
   
![](https://cdn.holistics.io/docs/aml/add_new_dimension.png)

  #### Dimension Syntax 

  ```jsx
  dimension dimension_name {
    label: 'Dimension Label'
    type: 'text' | 'number' | 'date' | 'datetime' | 'truefalse'
    description: 'Field Description'
    hidden: true|false
    definition: @sql {{ dimension }};;
  }
  ```

<!-- ### Important Notes

- Custom dimensions can only refer to fields within the same model. If you need to create a cross-model dimension, you can create a transform(SQL) model that joins the related models and includes the necessary fields, then create the custom dimension within the model's code or as a custom dimension.
- You can use your SQL DB's equivalent of the `CAST()` operation in a custom field to create a new field with the new datatype. e.g. `CAST( {{ #SOURCE.field_a }} AS INTEGER )` or `CAST( {{ field_a }} AS INTEGER )`.
 :::info What is {{ #SOURCE.field_a }} syntax?
This is a [**Model Field Expression**](modeling/query-syntax) used to refer to a custom dimension/measure defined within the same model. For more information, refer to [**{{SOURCE.field_a}} usage**](modeling/query-syntax#thisfield-syntax-usage).
::: 
- When you use Persistence settings, Custom Dimensions will not be persisted to the database. -->



  </TabItem>
</Tabs>


## Adding Measures to data model

Measures are similar to Custom Dimensions, except that they're created using aggregate functions/operations. 

Think of Measures as the aggregate expression of your typical SQL statement. They do not need a table to be aggregated beforehand and will automatically apply `GROUP BY` clauses based on the reports you build.

<!-- Metric formula is one of the main sources of headaches when different departments report on the same metrics. With Holistics, you can pre-define your calculations in Measures so everyone can have the same definition, and can get insights without writing SQL by themselves. -->

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

<TabItem value="3.0">

### Adding 3.0 Measure to Data Model

Similarly, I can create a simple Measure on **contestants** model to count the number of winners:

<!-- ![measures](https://res.cloudinary.com/holistics/image/upload/v1586771605/measure1_spw0lw.gif "measures") -->

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/model-fields/add-measure-to-model.mp4" autoplay="autoplay" muted loop controls></video>
</figure>


Or something more interesting, like the average gift value of young winners (this will combine a base field **Gift Price** and the **Age Group** field I created earlier):

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/model-fields/add-measure-to-model-2.mp4" autoplay="autoplay" muted loop controls></video>
</figure>

<!-- ![measures](https://res.cloudinary.com/holistics/image/upload/v1586771677/measure2_dq9vcw.gif "measures") 

### Important Notes
- Custom measures do not accept pre-defined `GROUP BY` clauses as the generated report will modify and include the required `GROUP BY` clauses, allowing them to be reused across a variety of use cases.
- Custom measures can only refer to fields within the same model. If you need to create a cross-model measure, you can create a transform(SQL) model that joins the related models and includes the necessary fields, then create the pre-aggregate and define the measure within the model's code, or create a custom measure.
- You can use your SQL DB's equivalent of the `CAST()` operation in a custom field to create a new field with the new datatype. e.g. `COUNT(CAST( {{ #THIS.field_a }} AS INTEGER ))`
:::info What is {{ #THIS.field_a }} syntax?
This is a [**Model Field Expression**](modeling/query-syntax) used to refer to a custom dimension/measure defined within the same model. For more information, refer to [**{{THIS.field_a}} usage**](modeling/query-syntax#thisfield-syntax-usage).
- When you use Persistence settings, Custom Measures will not be persisted to the database.
:::-->



</TabItem>

<TabItem value="4.0">

### Adding 4.0 Measure to Data Model

<Admonition type="info">
    <p>  Please refer to <a href="as-code/aml/field#measure">AML Measure Reference</a> to learn more about all available parameters and their example usage.</p>
</Admonition>
  
  To add a Measure in your Data Model: 
  <br/>
  <br/>

  1. Go to your AML Data Model file.
  2. Add the measure using AML Measure syntax.
  3. (Optional) Click *Preview* to enter Preview mode. This is useful to verify that your Dimension behaves correctly. 
  4. Click *Save*.
  5. Click *Deploy to production* to make your new dimension live.


![](https://cdn.holistics.io/docs/aml/add-measure-to-model.png)


#### Measure Syntax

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


  </TabItem>

</Tabs>



<!-- ## Using custom dimension to change datatypes

Custom dimensions can also be used to convert datatypes. Simply use your SQL DB's equivalent of the `CAST()` operation on the field that needs to be modified and a new field with the new datatype will be created. You can also hide the original field in the Data Model so users will only see the new field when creating reports. -->

## Getting the best out of Holistics Custom Measures and Dimensions

If your base data doesn't include all of the fields you need to answer your questions, you can create custom fields in Holistics and then re-use them easily across all reports with central definitions.

### Best practices for creating Custom Dimension

- Use custom dimension that transforms existing model fields when the new field is created from **non-aggregate** functions.
- Some common scenarios you might use custom dimensions include:
    - To segment or categorize data
    
    ```sql
    CASE
        WHEN {{ #THIS.quantity }} > 30 then 'The quantity is greater than 30'
        WHEN {{ #THIS.quantity }} = 30 then 'The quantity is 30'
        ELSE 'The quantity is under 30'
    END
    ```
    
    - To convert the data type of a field, such as converting a string to a date.
        
        You can use your SQL DB's equivalent of the `CAST()` operation in a custom dimension to create a new field with the new data type. e.g. `COUNT(CAST( {{ #THIS.field_a }} AS INTEGER ))`
        
        :::info What is {{ #THIS.field_a }} syntax?
        This is a [**Model Field Expression**](modeling/query-syntax) used to refer to a custom dimension/measure defined within the same model. For more information, refer to [**{{THIS.field_a}} usage**](modeling/query-syntax#thisfield-syntax-usage).
        :::
    - To perform the calculation at the row level of the data source (e.g `field_a + field_b`)
    
    ```sql
    {{ #THIS.price }} - {{ #THIS.discount }}
    ```
    

### Best practices for creating Custom Measure

- Use custom measure when the new field is created from Basic Aggregation functions likes SUM, COUNT, MIN, MAX… that summarizes your data across some dimensions.
    
    Basic aggregations are provided in Holistics's Data Exploration UI, but with **Custom Measure**,  you can specify more complicated calculations like `conditional SUM`
    
- Some common scenarios you might use custom measures include:
    - To aggregate data
    - To calculate ratios or a value based on several other measures. For example, if you need to show a profit for an order, you might create a formula similar to the following: 
    SUM (`Sales`) - SUM (`Cost`).

- Custom measures do not accept pre-defined `GROUP BY` clauses.
    
    Our thinking behind custom measures is to allow for a global definition of the desired aggregation on column fields that can be reused across a variety of use cases. When you drag a measure into the visualization combined with a dimension, Holistics automatically applies an aggregation to that measure (by default) grouping by the dimension. 
    

#### How to convert a SQL statement to a custom measure?

Holistics also has the **SQL Editor** to run SQL queries for ad-hoc analysis. After perfectly executing SQL queries to do a calculation, you want to put it into a custom measure. Please see how to do it via the below example:

**Use-case:** You want to create a custom measure to find the total number of rows created in the last 30 days from a specific table.

Here's the SQL query written and executes perfectly,

```sql
SELECT COUNT(*) FROM company_checklists 
WHERE created_at between (NOW() - INTERVAL 1 MONTH) AND NOW()
```

But when putting it into a **custom measure** (without the SELECT word) gives you an error:

![](https://cdn.holistics.io/docs/best-practices/modeling/create_measure.png)

**Solution**: 

The Custom Measure can only be **an expression** that will be put in the SELECT ****clause of the Model's query. Therefore, you should use this expression:

```sql
COUNT(
  CASE {{ #THIS.created_at }} BETWEEN (NOW() - INTERVAL '1 MONTH') AND NOW()
  WHEN TRUE THEN 1
  ELSE NULL END  
)
```

### Important Notes

- Custom fields can only refer to fields within the same model. If you need to create a cross-model field, you can create a [transform (SQL) model](https://docs.holistics.io/docs/transform-models) to join the related models first, then create the custom fields within the model's code or as a custom field.
- If you want to do complex transformation, pre-aggregation, or some window functions, we suggest using [transform models](https://docs.holistics.io/docs/transform-models) instead of custom fields.
- When you use Persistence settings, Custom Fields will not be persisted to the database.