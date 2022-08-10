---
title: 'Dataset'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:

- [Data Model concept in Holistics](data-model)
- [Create Relationships between Data Models](relationships)
:::

## Introduction

In Holistics, a **Dataset** is a "container" holding several [data models](/docs/data-model.md) together so they can be explored together, and dictating which join path to be used in a particular analytics use case.

In other words, Dataset is like a mini **data mart** that enables two things:

- **Data Exploration:** Dataset can be shared to Explorers (non-technical users) to do self-service exploration of the data.
- **Creating Charts:** All Charts in Holistics have to be created from a dataset. This is done either by the Analyst or the Explorer

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/q3zWtNqtUnw" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

![](https://cdn.holistics.io/features/datasets.gif)
_UI of a dataset exploration_

<!--
In Holistics, a **dataset** is a collection of related [data models](data-model.md) (and their [relationships](relationships.md)). A dataset has 2 main purposes:
- **Data exploration:** Datasets can be shared to end users for self-service exploration
- **Report/chart creations**: In Holistics, charts can only be created from datasets. -->

<!-- ![](https://cdn.holistics.io/guides/full-data-flow.png) -->

<!-- A dataset can be thought of as a **virtual datamart**. A datamart is a physical database with a curated set of database tables shared for a specific department/business unit for analytics purpose. A dataset can achieve similar results with a datamart, while no physical database being created. -->

<!-- ![](https://cdn.holistics.io/docs/readme/75381a7-Holistics_work_flow.png) -->

<!-- ![](https://cdn.holistics.io/docs/readme/7bb2550-data_explore_3.0.1.gif) -->


## Creating a dataset

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

  <TabItem value="3.0">

  ### Creating 3.0 Dataset
  
  To create a Dataset, you can go to <b>Datasets</b> section under Reporting. From here you can either create datasets directly or create a folder to organize your datasets.

  First, start with selecting all the Data Models that you want to add to your Dataset. Then, activate or deactivate relationships that enable the join paths you need.
  
![](https://cdn.holistics.io/docs/readme/a2332a0-docs_-_create_dynamic_root_model_dataset.gif)

In this example, since model Users, Orders and Order Items have relationships with each other, if you choose Order Items as root model, you will be able to select Users and Orders as peripheral models.

You also have the option to create a Dataset directly from Data Models to explore it

![](https://cdn.holistics.io/docs/readme/fdefb6b-Annotation_2019-09-07_163151.png)

  </TabItem>
  <TabItem value="4.0">

  ### Creating 4.0 Dataset

  <Admonition type="info">
    <p>  Please refer to <a href="as-code/aml/dataset">AML Dataset Reference</a> to learn more about all available parameters and their example usage.</p>
  </Admonition>

Your AML Dataset file will typically have the format `my_dataset_name.dataset.aml.`. 


#### Dataset syntax

The syntax of Dataset includes 4 main components:

- Dataset metadata: dataset labels, descriptions, owners
- Data Source reference: users' exploration activities will use this source
- Data models included
- Relationship

```jsx

// 1. Import relevant AML model files to your dataset
import 'path/to/model_a.model.aml' { model_a }
import 'path/to/model_b.model.aml' { model_b }

// 2. Define your dataset's metadata
Dataset dataset_name {
  label: 'Dataset Label'
  description: "Dataset description here"
  owner: 'your_email@domain.com'

  data_source_name: 'data_source_name'

// 3. Define your Dataset's models
  models: [
    model_a,
    model_b
  ]

  // 4. Define your Dataset's relationships
  relationships: [
    // Relationship syntax go here

    // relationship between model_a and model_b is many to one
    rel(rel_expr: model_a.field_name > model_b.field_name, active: true)

    // relationship between model_a and model_b is one to one
    rel(rel_expr: model_a.field_name - model_b.field_name, active: true)
  ]
}
```

For more information about **relationship syntax**, please go to this [doc](/docs/as-code/aml/relationship.md).

  </TabItem>

</Tabs>

<!-- To create a Dataset, you can go to **Datasets** section under Reporting. From here you can either create datasets directly or create a folder to organize your datasets.

First, start with selecting all the Data Models that you want to add to your Dataset. Then, activate or deactivate relationships that enable the join paths you need.

![](https://cdn.holistics.io/docs/readme/a2332a0-docs_-_create_dynamic_root_model_dataset.gif)

In this example, since model Users, Orders and Order Items have relationships with each other, if you choose Order Items as root model, you will be able to select Users and Orders as peripheral models.

You also have the option to create a Dataset directly from Data Models to explore it

![](https://cdn.holistics.io/docs/readme/fdefb6b-Annotation_2019-09-07_163151.png) -->

## Explore a dataset

With Dataset, business users can ask and answer questions themselves without relying on the analyst to write SQL at every step in their exploration.

If you want to start fresh, simply go to the **Dataset** section on Reporting page and click on a Dataset. You will be presented with the Explore screen where you can start dragging in fields, measures, apply conditions, and tweak the visualizations.

![](https://cdn.holistics.io/docs/readme/7bb2550-data_explore_3.0.1.gif)

When you are satisfied with the exploration result, you can save it as a widget in a dashboard.

You can also explore a report / dashboard widget's result by clicking on it and choose "Explore Data". For more details, please refer to [Explore Data](how-data-exploration-works).

## Share a Dataset

Just like with your reports, dashboard or KPI metric sheets, you can share Datasets to specific users or groups. Sharing a folder will automatically share all items inside.

![](https://cdn.holistics.io/docs/readme/614d7f0-share_ds.png)

<!-- ## Relationships in Dataset

### Combining data from different models

In an exploration, users can drag fields from different data models in a single explore. Based on the relationships metadata, Holistics figures out the correct JOINs statements to apply to the SQL query.

**Example:** Given a dataset created from the following models: `orders`, `users`, `merchants`, `cities`, `countries`

![](https://cdn.holistics.io/docs/readme/7edf137-ambiguous1.png)

**You want to calculate:** "Total orders broken down by countries". You will need access to `countries.name` and `orders.total_orders` fields.

Simply drag in Country Name and Total Orders field (from 2 different models):

![](https://cdn.holistics.io/docs/readme/cfc2e2e-docs_-_new_dataset_create_report.gif)


The generated query will be:

```sql
SELECT
  T3."name" AS "name",
  count(1) AS "total_orders"
FROM
  "ecommerce"."orders" T0
  LEFT JOIN "ecommerce"."users" T1 ON T0."user_id" = T1."id"
  LEFT JOIN "ecommerce"."cities" T2 ON T1."city_id" = T2."id"
  LEFT JOIN "ecommerce"."countries" T3 ON T2."country_code" = T3."code"
GROUP BY 1
ORDER BY 2 DESC
```

### Ambiguity in join paths

Sometimes, based on the relationships metadata, there are more-than-once possible paths to combine fields between two models.

**Example:** you have some models with relationships as below

![](https://cdn.holistics.io/docs/readme/f92fc30-ambiguous2.png)

To answer the question *"Total order values placed by countries",*  you drag in Country Name from `countries` and Orders Count from `orders`. As you can see, there are two ways to go from `countries` to `orders`:

- A: countries → cities → **users → orders → order items**
- B: countries → cities → **merchants → products → order items**

Each JOIN path will produce a different result with different meanings (total values by users' countries vs. by merchant's origin countries.)


To prevent this, when creating datasets, Holistics automatically detects and disable relationships that introduce **ambiguity** in the JOIN paths. However, you could also browse the Relationship list and adjust your active relationship as your needs.

![](https://cdn.holistics.io/docs/readme/0c4fc65-docs_-_rel_path.gif)


![](https://cdn.holistics.io/docs/readme/587bbe6-disabled.png)

**Duplicating into 2 different models:** In these situation, it is also recommended that you duplicate Cities and Countries models into dedicated models for Users and Merchants. This makes your dataset clearer to the end-user:

![](https://cdn.holistics.io/docs/readme/c2cb672-Selection_566.png)



### Which JOIN types (left, right, full) does Holistics use?

The JOINs are constructed following some simple rules:

- If the relationship between A and B is **n - 1**, then valid JOIN path is **from n to 1** (`A LEFT JOIN B` or `B RIGHT JOIN A`)
- If the relationship is **1 - 1**, the path is valid both ways (`A LEFT JOIN B` or `B LEFT JOIN A` are OK) so we apply **FULL JOIN** in this case.


### Why do I sometimes see 'SELECT DISTINCT' in the SQL?

In some cases, you will see we apply SELECT DISTINCT in the underlying query for two reasons.

![](https://cdn.holistics.io/docs/readme/b3b5250-Screenshot_4.png)

First, this is part of our mechanism to avoid fan-out issue. For more information, please refer to our document about [fan-out issue](/faqs/fan-out-issue.md)

Second, we see no value to display all records (even duplicated records) so we have applied SELECT DISTINCT to prevent showing redundant data. Our aim is to provide dataset's explorers an overview of their data. -->

## Show items with no data

### How to set up?

By default, Holistics will not present items with no data when exploring dataset.

For example, you have 2 models users and orders, the relationship between them is 1 to many. If you want to understand how many orders each user has, you will add in 2 fields: `users.name` and `count(orders.id)`. However, we will exclude users that have not made any purchases.

![](https://cdn.holistics.io/docs/v3/datasets/users-orders.png)

In order to include items with no data, you can toggle on the option `Show rows with no data` under `STYLE` > `Others` in our Visualization Settings. Please refer to the video below:

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/datasets/demo-include-empty-row.mp4" autoplay="autoplay" muted loop controls></video>
</figure> 

### Show rows with no data when applying filter

To understand the result when applying both **“Filter”** and **“Show rows with no data”**, let’s expand the above example.

Now, we have 3 models: `Users`, `Orders` and `Products`.

The relationship between them is: Users (1) - (N) Orders (N) - (1) Products.

![](https://cdn.holistics.io/docs/dataset/order-user-product.jpg)

Suppose that you want to understand how many orders each user has belonged to “Jeans” products, you will add in 3 fields: `products.name`, `users.name` and `count(orders.id)`
And the filter here is: `products.name`  contains ”Jeans”

First, our current mechanism will find a join path (LEFT JOIN by default) from the data model with aggregations (measures) to the data model without. Therefore, the join paths are from N -> 1, and we have 3 notable paths:

- (1) Orders -> Users: to get the "`users.name`"
- (2) Orders -> Products, Users: to get the "`products.name`" - "`users.name`" mapping
- (3) Orders -> Products, Users: to get the COUNT

And then a big join to gather results of (1), (2), (3).

**"Show rows with no data"** affects 3 joins, but most importantly the join (1). It would include users that have not made any purchases.

However, for joins (2) and (3), the filter "**non-null**" applies (`products.name` contains ”Jeans”), thus it clears out the null values that are generated from the "**Show rows with no data**". The filter is applied because these joins include the "Products" table, which is the table that contains the filter itself.

**To summary**: If both **"Show rows with no data" + "Filters on Products"** are enabled

- Empty rows on the "Products"-related joins are cleared
- Empty rows from "Users" that don't have relevant "Orders" still appear. Therefore, the final result may still show users that have not made any purchases and have **null** product names although we’ve already had a **non-null** filter on “Product”.