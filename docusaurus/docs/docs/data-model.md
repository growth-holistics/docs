---
title: "Data Models Basics"
description: "A data model in Holistics is an abstract representation on top of a database table/SQL query that you may manipulate without directly affecting the underlying data"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


## Introduction

A data model is **an abstract representation on top of a database table/SQL query** that you may manipulate without directly affecting the underlying data.

You can also store additional metadata that enrich the underlying data in the data table. Data model contains information about the data itself, such as: model descriptions, field descriptions, and relationships to other models. You can also extend the data model with calculated dimensions and measures.


<img alt="" title="" src="https://cdn.holistics.io/guidebook/data-model-concept.png" width="1024" height="654" />

## Components of a Data Model

A data model consists of:

- **Source of Model:** Whether it's backed by a Database Table, a SQL query or data from another source.
- **Fields:** Including Base Dimensions, Custom Dimensions and Measures
- **Relationships:** Defining how the model connects to other models by specifying the join key and relationship type
- **Persistence:** Improve model loading performance by turning your logical data model into a physical table in your database.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/405776e-Data_Model_Explained_-_v2.png" width="3006" height="1244" />


## Types of Data Model

There are two types of data models in Holistics:

- **[Table models](/docs/table-models):** Models created from existing tables in the database. 
- **[Query models](/docs/query-models):** Models created by writing SQL to select from tables or other query models


## Create a model

To create a new model, go to the Development, click on the `+` symbol next to a folder, and select the type of model you want to create.

<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/create-models-visual.png" width="75%"/>


After that, a new screen will pop up to help you finish with your model creation. Depending on the type of the model, the screen will be different:

<Tabs defaultValue="1.0"
values={[
    {label: "Table Model", value: '1.0'},
    {label: "Query Model", value: '2.0'},
]}>
<TabItem value = "1.0">
<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/modal-table-model.png" width="75%"/>
</TabItem>

<TabItem value = "2.0">
<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/modal-query-model.png" width="2398" height="1382"/>

</TabItem>

</Tabs>

For more details, please refer to the dedicated documents of each model type.


## Model Metadata

After creating a model, it is good practice to add more metadata to help you (in the future) and other developers to understand the model better.

<img alt="Model Metadata" title="" src="https://cdn.holistics.io/docs/v4/modeling/model-metadata.png" width="961" height="620" />

In this section, we will go through the metadata that you can add to a model.

### Model name

**Model name** is the **unique identifier** of your model within a project.

- For [Table Models](/docs/table-models), the model name is automatically generated.    
- For [Query Model](/docs/query-models), you specify the model in the "Input Model Name" box when writing the query. 

:::caution
Model names can be changed later, but look out for potential breakage if you have used the names in downstream models, datasets and reports.

Please check our document about [**File name vs. object name**](/docs/development/aml-studio#file-names-vs-object-names) for more details on this topic.
:::

### Model label

**Model label** is the display name for the model that can be more descriptive, or simply looks nicer comparing to a more verbose model name.

For example, you can set the label of model **ecommerce_users** to **Users** :

<img alt="" title="" src="https://cdn.holistics.io/docs/v4/modeling/model-label.png" width="1614" height="1008"/>

As a result, this model will be displayed as **Users** in a dataset:

<img alt="" title="" src="https://cdn.holistics.io/docs/v4/modeling/model-label-ds.png" width="1300" height="849"/>

### Model description

**Model description** is another way to provide more context for the underlying data. Model description can be written in **Markdown**:

<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/model-description-md.png" width="30%"/>


## Sync schema changes from database table

When you make changes to the schema of the underlying database tables (like adding new columns, delete columns, change column's data type...), you can sync those changes to the model's metadata.

To initiate the sync, navigate to **Development workspace > Your Data Model > <span style= {{ verticalAlign: "middle" }} class="material-icons">refresh</span> Refresh model**.

<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/refresh-model.png" width="2480" height="700"/>

The effect of this sync is as follows:

- When you **add a new table column**, a new corresponding model field will be added in the model
- When you **delete a table column**, the corresponding model field will be still remain, but Holistics will through an error if you include the field in an exploration.
- When you **rename a table column**, a new model field with the new column name will be added. The field with the old column name will remain, so you need to manually remove it.
- **Changing data type of table columns** in the database will change the data type of the model fields.
- When you **delete the underlying table**, the model itself is unaffected. You can change the source table of the model, but make sure the new table's schema is compatible with the model.
