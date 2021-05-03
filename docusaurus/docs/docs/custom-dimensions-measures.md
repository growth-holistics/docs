---
title: Adding Custom Fields to Model
---

Holistics allows you to add a **custom column (called custom field)** to your data model. These custom fields can be used when building the reports.

There are 2 types of custom fields:

- **Dimension:** is created by using **non-aggregate functions** to transform one or multiple columns, for example `CASE ... WHEN`, `CONCAT()`, or `field_a + field_b`..
- **Measure**: is created from **SQL's aggregate functions** and operations such as `COUNT()`,`SUM()`, `AVG()`, `SUM(field_a) + SUM(field_b)`..


![](https://cdn.holistics.io/docs/readme/405776e-Data_Model_Explained_-_v2.png)


## Adding custom dimensions to data model

To add a custom dimension:

1. Go to the model view UI, click **Add -> Calculated Column**,
2. Input field name and SQL formula.
3. Click **Create**, and a new column named will be created

![calculated fields](https://res.cloudinary.com/holistics/image/upload/v1586770996/calculated1_lmb7ko.gif "calculated fields")

I can also make use of my aforementioned fields by creating another field named **Age Group** based on their age: 

![calculated field](https://res.cloudinary.com/holistics/image/upload/v1586771225/calculated2_o9azai.gif "calculated field")

## Adding measures to data model

Metric formula is one of the main sources of headaches when different departments report on the same metrics. With Holistics, you can pre-define your calculations in Measures so everyone can have the same definition, and can get insights without writing SQL by themselves.

Similarly, I can create a simple Measure on **contestants** model to count the number of winners:

![measures](https://res.cloudinary.com/holistics/image/upload/v1586771605/measure1_spw0lw.gif "measures")

Or something more interesting, like the average gift value of young winners (this will combine a base field **Gift Price** and the **Age Group** field I created earlier):

![measures](https://res.cloudinary.com/holistics/image/upload/v1586771677/measure2_dq9vcw.gif "measures")

## How custom fields work

When defining the custom fields, the structure of the underlying data table will not be changed. No additional columns is created in the database table.

The custom column's logic will only be executed when a report referencing the column is executed.


## Changing datatypes

Custom dimensions can also be used to convert datatypes. Simply use your SQL DB's equivalent of the `CAST()` operation on the field that needs to be modified and a new field with the new datatype will be created. You can also hide the original field in the Data Model so users will only see the new field when creating reports.

For more information, please refer to our docs: [Model Fields](https://docs.holistics.io/docs/model-fields)

See you in the next guide!
