---
title: "Datasets"
---
## Definition

In Holistics, a **dataset** is a collection of related [data models](data-model.md) (and their [relationships](relationships.md)).

A dataset has 2 jobs:
- For end users to perform data exploration
- Report/chart creations

A dataset can be thought of as a **virtual datamart**. A datamart is a physical database with a curated set of database tables shared for a specific department/business unit for analytics purpose. A dataset can achieve similar results with a datamart, while no physical database being created.

A Dataset can also thought as a **tool that generate SQL queries** base on the dimensions, measures and conditions that you selected. 


<!-- ![](https://cdn.holistics.io/docs/readme/75381a7-Holistics_work_flow.png) -->


![](https://cdn.holistics.io/docs/readme/7bb2550-data_explore_3.0.1.gif)
_UI of a dataset exploration_


## Using Dataset

### Creating a dataset

To create a Dataset, you can go to **Datasets** section under Reporting. From here you can either create datasets directly or create a folder to organize your datasets.

First, start with selecting all the Data Models that you want to add to your Dataset. Then, activate or deactivate relationships enable the paths you need.

![](https://cdn.holistics.io/docs/readme/a2332a0-docs_-_create_dynamic_root_model_dataset.gif)

In this example, since model Users, Orders and Order Items have relationships with each other, if you choose Order Items as root model, you will be able to select Users and Orders as peripheral models. 

You also have the option to create a Dataset directly from Data Models to explore it


![](https://cdn.holistics.io/docs/readme/fdefb6b-Annotation_2019-09-07_163151.png)

### Explore a dataset

With Dataset, business users can ask and answer questions themselves without relying on the analyst to write SQL at every step in their exploration. 

If you want to start fresh, simply go to the **Dataset** section on Reporting page and click on a Dataset. You will be presented with the Explore screen where you can start dragging in fields, measures, apply conditions, and tweak the visualizations.

![](https://cdn.holistics.io/docs/readme/7bb2550-data_explore_3.0.1.gif)

When you are satisfied with the exploration result, you can save it as a widget in a dashboard.

You can also explore a report / dashboard widget's result by clicking on it and choose "Explore Data". For more details, please refer to [Explore Data](explore-data.md)

### Share a Dataset

Just like with your reports, dashboard or KPI metric sheets, you can share Datasets to specific users or groups. Sharing a folder will automatically share all items inside.

![](https://cdn.holistics.io/docs/readme/614d7f0-share_ds.png)



## Mechanism: Paths between models

In SQL, joining order between tables determines the result you receive:

![](https://cdn.holistics.io/docs/readme/26fd0d6-JOIN_path.png)

In SQL reporting, you have to define JOIN paths manually. In other words, with every query, you only access a **subset** of tables/models at your disposal, and for every slightly different reporting needs, you will need to rewrite the logic every time. 

With Holistics, you do not have to manually predefine JOIN paths - you just need to define the relationships between models (join on which field, is it 1 - 1 or n - 1 relationship...), drag in your required fields and Holistics's engine will generate valid JOIN paths for you. 

For example, we have a dataset created from the following models: `orders`, `users`, `merchants`, `cities`, `countries`

![](https://cdn.holistics.io/docs/readme/7edf137-ambiguous1.png)

Let's say you are the country manager and want to calculate "Total orders placed by countries", so you will need access to `countries.name` and `orders.total_orders` fields.

![](https://cdn.holistics.io/docs/readme/cfc2e2e-docs_-_new_dataset_create_report.gif)

Simply drag in Country Name and Total Orders field, and the following query will be generated:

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


## How paths are constructed

The paths are constructed following some simple rules:

- If the relationship between A and B is **n - 1**, then valid JOIN path is **from n to 1** (`A LEFT JOIN B` or `B RIGHT JOIN A`)
- If the relationship is **1 - 1**, the path is valid both ways (`A LEFT JOIN B` or `B LEFT JOIN A` are OK) so we apply FULL JOIN in this case.

![](https://cdn.holistics.io/docs/readme/0c4fc65-docs_-_rel_path.gif)

During the creation of Dataset, Holistics will automatically detect and disable relationships that introduce **ambiguity** in the JOIN paths. However, you could also browse the Relationship list and adjust your active relationship as your needs. 

### SELECT DISTINCT when exploring the dataset

In some cases, you will see we apply SELECT DISTINCT in the underlying query for 2 reasons.

![](https://cdn.holistics.io/docs/readme/b3b5250-Screenshot_4.png)

First, this is part of our mechanism to avoid fan-out issue. For more information, please refer to our document about [fan-out issue](/faqs/fan-out-issue.md)

Second, we see no value to display all records (even duplicated records) so we have applied SELECT DISTINCT to prevent showing redundant data. Our aim is to provide dataset's explorers an overview of their data.
Let's say for example, you have a model/table recording each and every customers' orders
<table>
  <thead>
    <th>order_id</th>
<th>created_at</th>
<th>status</th>
  </thead>
  <tbody>
    <tr><td><p>1</p>
</td>
<td><p>2020-01-01</p>
</td>
<td><p>delivered</p>
</td></tr>
<tr><td><p>2</p>
</td>
<td><p>2020-02-01</p>
</td>
<td><p>cancelled</p>
</td></tr>
<tr><td><p>3</p>
</td>
<td><p>2020-03-01</p>
</td>
<td><p>refunded</p>
</td></tr>
<tr><td><p>4</p>
</td>
<td><p>2020-04-01</p>
</td>
<td><p>refunded</p>
</td></tr>
<tr><td><p>5</p>
</td>
<td><p>2020-05-01</p>
</td>
<td><p>refunded</p>
</td></tr>
<tr><td><p>6</p>
</td>
<td><p>2020-06-01</p>
</td>
<td><p>cancelled</p>
</td></tr>
<tr><td><p>7</p>
</td>
<td><p>2020-07-01</p>
</td>
<td><p>delivered</p>
</td></tr>
<tr><td><p>8</p>
</td>
<td><p>2020-08-01</p>
</td>
<td><p>delivered</p>
</td></tr>
  </tbody>
</table>

If you explore `status` field in this `order` table, a single SELECT querry will return
<table>
  <thead>
    <th>status</th>
  </thead>
  <tbody>
    <tr><td><p>delivered</p>
</td></tr>
<tr><td><p>cancelled</p>
</td></tr>
<tr><td><p>refunded</p>
</td></tr>
<tr><td><p>refunded</p>
</td></tr>
<tr><td><p>refunded</p>
</td></tr>
<tr><td><p>cancelled</p>
</td></tr>
<tr><td><p>delivered</p>
</td></tr>
<tr><td><p>delivered</p>
</td></tr>
  </tbody>
</table>

We believe that there is no analytical benefit by showing all the duplicated records. And instead, we will SELECT DISTINCT in order to help you in getting the overview of your data
<table>
  <thead>
    <th>status</th>
  </thead>
  <tbody>
    <tr><td><p>delivered</p>
</td></tr>
<tr><td><p>refunded</p>
</td></tr>
<tr><td><p>cancelled</p>
</td></tr>
  </tbody>
</table>

### Ambiguity in paths

**Ambiguity in paths** means that there are many possible paths to combine fields between two models. 

For example, you have some models with relationships as below:

![](https://cdn.holistics.io/docs/readme/f92fc30-ambiguous2.png)

To answer the question *"Total order values placed by countries",*  you drag in Country Name from `countries` and Orders Count from `orders`. As you can see, there are two ways to go from `countries` to `orders`:

- A: countries → cities → **users → orders → order items**
- B: countries → cities → **merchants → products → order items**

Each JOIN path will produce a different result with different meanings (total values by users' countries vs. by merchant's origin countries.)
To prevent this, Holistics will automatically deactivate the relationship between `cities` and `merchants`, and path B will be disabled

![](https://cdn.holistics.io/docs/readme/587bbe6-disabled.png)

It is recommended that you duplicate Cities and Countries models into dedicated models for Users and Merchants. This makes your dataset clearer to the end-user:

![](https://cdn.holistics.io/docs/readme/c2cb672-Selection_566.png)
