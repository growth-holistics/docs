---
title: "Data Model"
---
## What is Data Model?

In Holistics, a data model is like a view, a "virtual table" that sits on top of your actual data table. You can easily manipulate Data Models to add or remove semantic information without touching the underlying data.


![](https://cdn.holistics.io/guidebook/data-model-concept.png)

## What does a model consist of?

![](https://cdn.holistics.io/docs/readme/405776e-Data_Model_Explained_-_v2.png)

From a model structure's view we can see the following components:

- **Source:** Each Model could be generated from Database Table, SQL or Exploration Result.
- **Dependencies:** A map to visualize the dependencies between current models and other models.
- **[Fields](model-fields.md):** Including Base Dimensions, Custom Dimensions and Measures
- **Relationships:** Defining how the model connects to other models by specifying the join key and relationship type
- **Persistence:** Improve model loading performance by turning your logical data model into a physical table in your database.

![](https://cdn.holistics.io/docs/readme/0503391-dm_example.png)

To fully grasp the concept of Data Model, let's go through the following points:

- Types of Data Model: 
    - [Table Models](table-models.md) 
    - [Import Models](import-models.md) 
    - [Transform Models](transform-models.md) 
- [Dependencies](transform-models.md#model-dependencies) 
- [Relationships](relationships.md) 
- [Persistence/Storage settings](storage-settings.md) 

## Types of Data Model

There are 3 types of data models in Holistics:

- **Table models:** Models created from existing tables in the database. 
- **Import models:** Models created from data coming from other sources (Google Sheet, CSV...)
- **Transform models:** Models created by writing SQL to select from tables or other SQL models

### Table models
Table Models are created directly from your database tables. This is like a "view" of your underlying table which you can easily manipulate, annotate, add custom fields and measures to extend on the original data.

![](https://cdn.holistics.io/docs/readme/93b9ddd-Selection_269.png)

For more details on this, please visit [Table Model](table-models.md) 

### Import Models
Import models are created from sources that are not tables in your databases, but external applications like Google Sheet, Google Analytics, Pipedrive... When creating a model from these sources, you can specify the schedule to pull data and persist it into your own data warehouse.

![](https://cdn.holistics.io/docs/readme/d1cc208-release_-_3rd_party_dm.gif)

### Transform Models
Transform Model is one of Holistics's most powerful features. These Models are created from some SQL transformations, like joining, union, or aggregation. Transform Models query data from other models or tables, and it will inherit all data changes in their parent models. This will be essential for analysts to create a consistent modeling flow.

![](https://cdn.holistics.io/docs/readme/b257c03-derived_model.png)

For more details on this topic, please visit page 

## Dependencies

When a model is derived from other models, we say that these models have **Dependencies.**

![](https://cdn.holistics.io/docs/readme/e01da16-dependencies.png)

Holistics 3.0 can visualize these dependencies in a **Dependency map.** This map will be especially beneficial when you want to:

- Trace the data lineage of a model to have better context of your data
- Trace data inaccuracies to parent models

For more details on how to specify dependencies between models, please visit [Derived Model](transform-models.md).

## Relationship

A relationship between two models specifies how those two models can be joined in a [Dataset](datasets.md). It includes the two fields as join key, and the relationship type between them (one-to-one, one-to-many).

![](https://cdn.holistics.io/docs/readme/aab9bab-relationship.png)

At the model structure tab, you can add relationships directly to Base Dimensions or Custom Dimensions
, but not on Measures.

![](https://cdn.holistics.io/docs/readme/a3a0d94-create_relationship.gif)

For more details on how to specify different types of relationship, please visit page [Relationships](relationships.md).

## Persistence

In the data model view, when you toggle on the persistence setting, a physical data table will be created in your database, which helps to increase model loading performance.

![](https://cdn.holistics.io/docs/readme/5195246-persistence.png)

For more details about Persistence Settings, please check page [Storage settings](storage-settings.md)

## Interacting with Data Model

### Data Model Preview

![](https://cdn.holistics.io/docs/readme/08ffc8c-preview.gif)

After creating the model, you can go to Preview tab, then drag and drop fields to preview result.

### Explore Data Model

![](https://cdn.holistics.io/docs/readme/12f7737-explore.gif)

After successfully creating a Data Model and defining all data knowledge (field description, field label, data model description, relationship, etc), you would want to instantly create insightful reports/dashboards from the model you have created. In that case, simply click Explore Data Model and create a Dataset directly from it with that model as root.

![](https://cdn.holistics.io/docs/readme/ffc4fc4-explore2.png)

If the Data Model you are viewing has already been a part of some Datasets, you also have the option to explore the model from these Datasets.
