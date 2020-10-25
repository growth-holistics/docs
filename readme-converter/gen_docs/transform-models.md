---
title: "Transform Models"
id: transform-models
---
# What is Transform Model?
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/aaf626f-Selection_179.png",
        "Selection_179.png",
        868,
        587,
        "#f5f8fa"
      ]
    }
  ]
}
[/block]
Transform Models (or Derived Models) are created from `SELECT` statements that perform **data transformations** on other tables and models. This feature is essential for analysts to create reusable data components, do complex data cleaning and standardizing operations on their raw data.

At the moment, you can create Transform Models from SQL. More methods to create Transform Models will be available in the future.

# When to use?

- When raw data in your [Base Models](base-models.md) are not in usable state, and need to be cleaned
- When you have a complicated transformation that involve many steps
- When your data is large and need pre-aggregation to improve query performance

# Different states of the Transform Model

After creating the Transform Models, you can write (**persist**) the data back into a table in your data warehouse. 

## Persisted
If you select this option, the Transform Model will be backed by a physical table in your data warehouse (Think of this similar to "materialized view" concept in standard SQL databases). The table will be updated with new data following a schedule of your choice.

When you refer to a persisted model in another transformation, you will be querying from the table instead of rerunning the whole transformation sequence. The final query will look like this:

```sql
select
  field_1
  , field_2
  , calculation_1
from persisted_model_a
```

- **Pros: ** Reduce the amount of actual data scanned when you explore data from this model -> lighter load on your system, and shorter query time.
- **Cons:** Data can be staled or persistence schedule between models can be mismatch, which produces wrong results. (Flow-based persistence will be available in the future)

**Advise:** persist your transform model when
- It is an upstream model that runs slowly (due to complex query, or large amount data is scanned)
- It is a downstream model that your end users will explore frequently. This way they can have a faster exploration experience.

## Not persisted
If you choose to not persist your Transform Model, the model will resemble a "view" in your database. When you refer to a non-persistence model, the model's full SQL will be inserted in the final SQL and you will rerun the whole transformation sequence. 

```sql
with model_a as (
  select
    field_1
    , field_2
    , some_calculation as calculation_1
  from source_table
)

select
  field_1
  , field_2
  , calculation_1
from model_a
```

- **Pros:** Have visibility of the whole transformation sequence 
- **Cons:** Possible higher load to your database, and slower query.

**Advise:** keep your model not persisted when
- The transformation makes little changes to the data (mostly renaming, concatenating...)
- You need to ensure a series of data transformation use and produce absolutely up-to-date data.

# Create Transform Models
Simply go to **Data Modeling** page, click **Create -> Add Data Model from SQL**

```
select 
    o.user_id
    , {{#oi.orders_count}} as total_orders_count
    , {{#oi.aov}} as average_order_value
    , min( {{#o.order_created_date}}) as first_order_date
  from {{ #orders_master oi }}  
  left join {{ #ecommerce_orders o }} on o.id = oi.order_id
  group by 1
```

When running the query above, Holistics will compile it into valid SQL syntax of your database. For more details on the syntax, please visit [Data Modeling Syntax](data-modeling-syntax.md).

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/66ef5d4-cfd982b-edit_model_from_sql.gif",
        "cfd982b-edit_model_from_sql.gif",
        1364,
        768,
        "#fafafa"
      ]
    }
  ]
}
[/block]
To edit a Transform Data Model, click on Custom SQL under Source to open the SQL editor window.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/17e7023-5dc6d24-create_model_from_SQL.gif",
        "5dc6d24-create_model_from_SQL.gif",
        1364,
        768,
        "#f1f1f0"
      ]
    }
  ]
}
[/block]

# Model Dependencies 

Holistics uses the modeling syntax to know the dependencies between SQL models and determine the sequence of transformation.

For example, when you run the following query, Holistics knows that model `order_master`, `ecommerce_orders` and `ecommerce_users` must be executed first.

```sql
with base as (
  select 
    o.user_id
  
    , {{#oi.orders_count}} as total_orders_count
    , {{#oi.delivered_orders_count}}  as delivered_orders_count
    , {{#oi.gmv}} as gmv
    , {{#oi.nmv}} as nmv
    , min( {{#o.order_created_date}}) as first_order_date
    , max( {{#o.order_created_date}}) as last_order_date
    , current_date - max( {{#o.order_created_date}}) as days_from_last_order
  from {{ #orders_master oi }}  
  left join {{ #ecommerce_orders o }} on o.id = oi.order_id
  group by 1
)

select
    u.id as user_id
    , total_orders_count
    , delivered_orders_count
    , gmv
    , nmv
    , first_order_date
    , last_order_date
    , days_from_last_order
    
from {{#ecommerce_users u}}
left join base on u.id = base.user_id
```

If you save the query to a model called `user_facts_aggr`, Holistics can generate a dependency map for that model.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3c61855-dependencies.png",
        "dependencies.png",
        1499,
        876,
        "#f9faf9"
      ]
    }
  ]
}
[/block]
Changes you made in the parent model will be carried over subsequent models. If in model `orders_master` we changed the definition of `gmv` field and got different values, this change will reflect to `user_facts_aggr`.

# Troubleshooting 

## Effects when changing model structure

When editing a Transform Model, if you change the structure of the result set (add fields, remove fields...), there will be side effects:

- If your Transform Model has persistence, the persistence will be reset
- Removing/renaming a field will:
    - Invalidate any custom dimensions or measures that are referring to it in their formulas
    - Invalidate any relationships that are pointing to that field
    - Break any Transform Model or report that refers to that field
- Merely changing a field's data type will not reset the persistence setting. However, it can cause unforeseen issues in custom dimensions, measures and models using that field.

## Broken downstream models

Transform Model can be broken when the structure of an upstream model is changed. For example:

- When the model's query refers to fields/measures that are no longer available, or invalid in the upstream model.
- When the upstream model is invalid.
