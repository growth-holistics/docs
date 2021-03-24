---
title: Adding Custom Dimensions & Measures
---
**Custom Dimensions** (or Calculated Fields) and **Measures** are virtual fields created on a model to combine existing fields/measures: 

* [Custom Dimensions](https://docs.holistics.io/docs/model-fields#custom-dimensions) are created by using **non-aggregate functions** to transform one or multiple columns, for example `CASE ... WHEN`, `CONCAT()`, or `field_a + field_b`...
* [Measures](https://docs.holistics.io/docs/model-fields#measures) are created from **SQL's aggregate functions** and operations such as `COUNT()`,`SUM()`, `AVG()`, `SUM(field_a) + SUM(field_b)`...

## Add Custom dimensions

Here I'm adding a field that calculate contestants' ages on **contestants** model by selecting **Add > Calculated Column**, inputting field name and SQL snippet. Then I click **Create**, and a new column named **Age** will be created: 

![calculated fields](https://res.cloudinary.com/holistics/image/upload/v1586770996/calculated1_lmb7ko.gif "calculated fields")

I can also make use of my aforementioned fields by creating another field named **Age Group** based on their age: 

![calculated field](https://res.cloudinary.com/holistics/image/upload/v1586771225/calculated2_o9azai.gif "calculated field")

## Add Measures

Metric formula is one of the main sources of headaches when different departments report on the same metrics. With Holistics, you can pre-define your calculations in Measures so everyone can have the same definition, and can get insights without writing SQL by themselves.

Similarly, I can create a simple Measure on **contestants** model to count the number of winners:

![measures](https://res.cloudinary.com/holistics/image/upload/v1586771605/measure1_spw0lw.gif "measures")

Or something more interesting, like the average gift value of young winners (this will combine a base field **Gift Price** and the **Age Group** field I created earlier):

![measures](https://res.cloudinary.com/holistics/image/upload/v1586771677/measure2_dq9vcw.gif "measures")

## Changing datatypes

Custom dimensions can also be used to convert datatypes. Simply use your SQL DB's equivalent of the `CAST()` operation on the field that needs to be modified and a new field with the new datatype will be created. You can also hide the original field in the Data Model so users will only see the new field when creating reports.

For more information, please refer to our docs: [Model Fields](https://docs.holistics.io/docs/model-fields)

See you in the next guide!
