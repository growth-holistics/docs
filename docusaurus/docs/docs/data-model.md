---
title: "What is a Data Model?"
description: "A data model is an abstract representation on top of a database table/SQL query that you may manipulate without directly affecting the underlying data"
---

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


<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/0503391-dm_example.png" width="1486" height="870" /> -->


## Types of Data Model

There are two types of data models in Holistics:

- **[Table models](table-models.md):** Models created from existing tables in the database. 
- **[Transform models](query-models.md):** Models created by writing SQL to select from tables or other SQL models

To learn more about each Data Model type, click on the corresponding link.

<!-- ### Table models
Table Models are created directly from your database tables. This is like a "view" of your underlying table which you can easily manipulate, annotate, add custom fields and measures to extend on the original data.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/93b9ddd-Selection_269.png" width="1527" height="824" />

For more details on this, please visit [Table Model](table-models.md) 

### Import Models
Import models are created from sources that are not tables in your databases, but external applications like Google Sheet, Google Analytics, Pipedrive... When creating a model from these sources, you can specify the schedule to pull data and persist it into your own data warehouse.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/d1cc208-release_-_3rd_party_dm.gif" width="1364" height="768" />

### Query Models
Query Model is one of Holistics's most powerful features. These Models are created from some SQL transformations, like joining, union, or aggregation. Query Models query data from other models or tables, and it will inherit all data changes in their parent models. This will be essential for analysts to create a consistent modeling flow.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b257c03-derived_model.png" width="1557" height="770" />

For more details on this topic, please visit page  -->


<!-- ## Relationship between Data Models

A relationship between two models specifies how those two models can be joined in a [Dataset](datasets.md). It includes the two fields as join key, and the relationship type between them (one-to-one, one-to-many).

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/aab9bab-relationship.png" width="1154" height="710" />

At the model structure tab, you can add relationships directly to Base Dimensions or Custom Dimensions
, but not on Measures.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/a3a0d94-create_relationship.gif" width="1364" height="768" />

For more details on how to specify different types of relationship, please visit page [Relationships](relationships.md).

## Dependencies between Data Models

When a model is derived from other models, we say that these models have **Dependencies.**

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/e01da16-dependencies.png" width="1499" height="876" />

Holistics 3.0 can visualize these dependencies in a **Dependency map.** This map will be especially beneficial when you want to:

- Trace the data lineage of a model to have better context of your data
- Trace data inaccuracies to parent models

For more details on how to specify dependencies between models, please visit [this documentation](query-models.md). -->


<!-- ## Interacting with Data Model

### Data Model Preview

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/08ffc8c-preview.gif" width="1364" height="768" />

After creating the model, you can go to Preview tab, then drag and drop fields to preview result.

### Explore Data Model

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/12f7737-explore.gif" width="1364" height="768" />

After successfully creating a Data Model and defining all data knowledge (field description, field label, data model description, relationship, etc), you would want to instantly create insightful reports/dashboards from the model you have created. In that case, simply click Explore Data Model and create a Dataset directly from it with that model as root.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ffc4fc4-explore2.png" width="1489" height="874" />

If the Data Model you are viewing has already been a part of some Datasets, you also have the option to explore the model from these Datasets. -->
