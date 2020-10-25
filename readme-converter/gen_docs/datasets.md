---
title: "Datasets"
id: datasets
---
# What is Holistics's Dataset?

Dataset is a collection of [Data Models](data-model.md) that share the same interest and have relationships with one another. It is similar to a set of database tables with join keys and join paths pre-defined by the analyst. Technically, a Dataset is a **tool that generate SQL queries** base on the dimensions, measures and conditions that you selected. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/75381a7-Holistics_work_flow.png",
        "Holistics work flow.png",
        1800,
        1597,
        "#f5f7f3"
      ]
    }
  ]
}
[/block]
# Paths between models

In SQL, joining order between tables determines the result you receive:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/26fd0d6-JOIN_path.png",
        "JOIN_path.png",
        1580,
        660,
        "#f1f3f1"
      ]
    }
  ]
}
[/block]
In SQL reporting, you have to define JOIN paths manually. In other words, with every query, you only access a **subset** of tables/models at your disposal, and for every slightly different reporting needs, you will need to rewrite the logic every time. 

With Holistics, you do not have to manually predefine JOIN paths - you just need to define the relationships between models (join on which field, is it 1 - 1 or n - 1 relationship...), drag in your required fields and Holistics's engine will generate valid JOIN paths for you. 

For example, we have a dataset created from the following models: `orders`, `users`, `merchants`, `cities`, `countries`
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7edf137-ambiguous1.png",
        "ambiguous1.png",
        1143,
        805,
        "#f3f6f8"
      ]
    }
  ]
}
[/block]
Let's say you are the country manager and want to calculate "Total orders placed by countries", so you will need access to `countries.name` and `orders.total_orders` fields.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/cfc2e2e-docs_-_new_dataset_create_report.gif",
        "docs_-_new_dataset_create_report.gif",
        1364,
        768,
        "#fafbf9"
      ]
    }
  ]
}
[/block]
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


# How paths are constructed

The paths are constructed following some simple rules:

- If the relationship between A and B is **n - 1**, then valid JOIN path is **from n to 1** (`A LEFT JOIN B` or `B RIGHT JOIN A`)
- If the relationship is **1 - 1**, the path is valid both ways (`A LEFT JOIN B` or `B LEFT JOIN A` are OK) so we apply FULL JOIN in this case.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/0c4fc65-docs_-_rel_path.gif",
        "docs_-_rel_path.gif",
        1364,
        768,
        "#c3c3c2"
      ]
    }
  ]
}
[/block]
During the creation of Dataset, Holistics will automatically detect and disable relationships that introduce **ambiguity** in the JOIN paths. However, you could also browse the Relationship list and adjust your active relationship as your needs. 

## SELECT DISTINCT when exploring the dataset

In some cases, you will see we apply SELECT DISTINCT in the underlying query for 2 reasons.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/b3b5250-Screenshot_4.png",
        "Screenshot_4.png",
        1359,
        749,
        "#f7f9f9"
      ]
    }
  ]
}
[/block]
First, this is part of our mechanism to avoid fan-out issue. For more information, please refer to our document about [fan-out issue](fan-out-issue.md)

Second, we see no value to display all records (even duplicated records) so we have applied SELECT DISTINCT to prevent showing redundant data. Our aim is to provide dataset's explorers an overview of their data.
Let's say for example, you have a model/table recording each and every customers' orders
[block:parameters]
{
  "data": {
    "h-0": "order_id",
    "h-1": "created_at",
    "h-2": "status",
    "0-0": "1",
    "1-0": "2",
    "2-0": "3",
    "3-0": "4",
    "4-0": "5",
    "5-0": "6",
    "7-0": "8",
    "6-0": "7",
    "0-1": "2020-01-01",
    "1-1": "2020-02-01",
    "2-1": "2020-03-01",
    "3-1": "2020-04-01",
    "4-1": "2020-05-01",
    "5-1": "2020-06-01",
    "6-1": "2020-07-01",
    "7-1": "2020-08-01",
    "0-2": "delivered",
    "1-2": "cancelled",
    "2-2": "refunded",
    "3-2": "refunded",
    "4-2": "refunded",
    "5-2": "cancelled",
    "6-2": "delivered",
    "7-2": "delivered"
  },
  "cols": 3,
  "rows": 8
}
[/block]
If you explore `status` field in this `order` table, a single SELECT querry will return
[block:parameters]
{
  "data": {
    "h-0": "status",
    "0-0": "delivered",
    "6-0": "delivered",
    "7-0": "delivered",
    "1-0": "cancelled",
    "5-0": "cancelled",
    "2-0": "refunded",
    "3-0": "refunded",
    "4-0": "refunded"
  },
  "cols": 1,
  "rows": 8
}
[/block]
We believe that there is no analytical benefit by showing all the duplicated records. And instead, we will SELECT DISTINCT in order to help you in getting the overview of your data
[block:parameters]
{
  "data": {
    "h-0": "status",
    "0-0": "delivered",
    "1-0": "refunded",
    "2-0": "cancelled"
  },
  "cols": 1,
  "rows": 3
}
[/block]
## Ambiguity in paths

**Ambiguity in paths** means that there are many possible paths to combine fields between two models. 

For example, you have some models with relationships as below:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f92fc30-ambiguous2.png",
        "ambiguous2.png",
        1683,
        865,
        "#eff1f2"
      ]
    }
  ]
}
[/block]
To answer the question *"Total order values placed by countries",*  you drag in Country Name from `countries` and Orders Count from `orders`. As you can see, there are two ways to go from `countries` to `orders`:

- A: countries → cities → **users → orders → order items**
- B: countries → cities → **merchants → products → order items**

Each JOIN path will produce a different result with different meanings (total values by users' countries vs. by merchant's origin countries.)
To prevent this, Holistics will automatically deactivate the relationship between `cities` and `merchants`, and path B will be disabled
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/587bbe6-disabled.png",
        "disabled.png",
        1271,
        730,
        "#eef2f5"
      ]
    }
  ]
}
[/block]
It is recommended that you duplicate Cities and Countries models into dedicated models for Users and Merchants. This makes your dataset clearer to the end-user:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/c2cb672-Selection_566.png",
        "Selection_566.png",
        1459,
        600,
        "#e7edf1"
      ]
    }
  ]
}
[/block]
# Creating a dataset

To create a Dataset, you can go to **Datasets** section under Reporting. From here you can either create datasets directly or create a folder to organize your datasets.

First, start with selecting all the Data Models that you want to add to your Dataset. Then, activate or deactivate relationships enable the paths you need.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/a2332a0-docs_-_create_dynamic_root_model_dataset.gif",
        "docs_-_create_dynamic_root_model_dataset.gif",
        1364,
        768,
        "#fafafa"
      ]
    }
  ]
}
[/block]
In this example, since model Users, Orders and Order Items have relationships with each other, if you choose Order Items as root model, you will be able to select Users and Orders as peripheral models. 

You also have the option to create a Dataset directly from Data Models to explore it

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/fdefb6b-Annotation_2019-09-07_163151.png",
        "Annotation_2019-09-07_163151.png",
        1489,
        874,
        "#fafbfb"
      ]
    }
  ]
}
[/block]
# Explore a dataset

With Dataset, business users can ask and answer questions themselves without relying on the analyst to write SQL at every step in their exploration. 

If you want to start fresh, simply go to the **Dataset** section on Reporting page and click on a Dataset. You will be presented with the Explore screen where you can start dragging in fields, measures, apply conditions, and tweak the visualizations.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7bb2550-data_explore_3.0.1.gif",
        "data_explore_3.0.1.gif",
        1058,
        669,
        "#f9faf9"
      ]
    }
  ]
}
[/block]
When you are satisfied with the exploration result, you can save it as an individual report or a widget in a larger dashboard. Saved reports can also be brought into a dashboard as a widget just like any other SQL report.
To learn more about Visualizations, please refer to the [Visualizations](visualizations.md) page.

You can also explore a report / dashboard widget's result by clicking on it and choose "Explore Data". For more details, please refer to [Explore Data](explore-data.md)

# Share a Dataset

Just like with your reports, dashboard or KPI metric sheets, you can share Datasets to specific users or groups. Sharing a folder will automatically share all items inside.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/614d7f0-share_ds.png",
        "share_ds.png",
        786,
        474,
        "#e2e3e3"
      ]
    }
  ]
}
[/block]
