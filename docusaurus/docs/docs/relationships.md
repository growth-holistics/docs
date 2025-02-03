---
title: "Build Relationship"
description: "Holistics's Relationships feature visualizes connections between your data. Learn how to use this feature to gain valuable insights"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Data Model in Holistics](/docs/data-model)
- [Dimensions and Measures of a Data Model](model-fields)
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

Once you've created your data models, you can specify **how they should be linked together** by setting up Relationships.

This step is needed for Holistics to build the right SQL query when you combine fields from different models to create a report.


## Creating Relationship


<!-- ### Create 3.0 Relationship

In **Holistics 3.0**, a relationship is defined on the Data Model level. To create a relationship:
1. Go to the model view
2. At a Dimension field, click on Context Menu -> Add Relationship
3. Choose the destination model and field you want to link it to.
4. Currently Holistics support **one-to-one (1-1)** and **one-to-many (1-n)** relationships


For example, I will connect **contestants** model and **users** model by adding a relationship on **email** field:

<img alt="relationship" title="relationship" src="https://res.cloudinary.com/holistics/image/upload/v1586769429/rls_pdaqrl.gif" width="1440" height="793" />

Once you define the relationships, Holistics shows you how the models are linked together.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/601d194-relationships.png" width="1154" height="710" /> -->

<!-- When viewing relationship diagram, you can use the mouse wheel to zoom in (roll forward) or zoom out (roll backward) the diagram wherever the mouse pointer is.

<img alt="rls" title="rls" src="https://res.cloudinary.com/holistics/image/upload/v1586770063/Screen_Shot_2020-04-13_at_4.27.16_PM_kbu8vk.png" width="1950" height="1116" /> -->


:::info
Please refer to [AML Relationship](/as-code/aml/relationship) to learn more about all available parameters and their example usage.
:::

In **Holistics 4.0**, a relationship can be defined **within a dataset** or **as separate relationship files**. You can either use the interactive UI to create a relationship, or define them programatically using AML syntax.

### Define Relationship inside Dataset (using Interactive UI)

This option is only available inside a **[Dataset](/docs/datasets)**

<video width="100%" height="100%" controls autoplay autoplay="autoplay" loop muted>
  <source src="https://cdn.holistics.io/product/modeling-demo-relationship-creation-20250103-537.mp4" type="video/mp4" />
</video>

The generated AML syntax will be like below:

```typescript
Dataset ecommerce {

  ...

  models: [
    orders,
    users,
    order_items,
    countries,
    merchants,
    products,
    cities,
    param_model
  ]

  relationships: [
    relationship(order_items.order_id > orders.id, true),
    relationship(order_items.product_id > products.id, true),
    relationship(products.merchant_id > merchants.id, true),
    relationship(merchants.city_id > cities.id, false),
    relationship(orders.user_id > users.id, true),
    relationship(users.city_id > cities.id, true),
    relationship(cities.country_code > countries.code, true)
  ]

}
```

For more details, please refer to [Relationship in Dataset](/docs/relationships-in-dataset)

### Define Relationship in a separated file (using AML syntax)

You can define the relationship in a model file or [define the relationship as a separate file](/as-code/aml/relationship#defining-reusable-relationship).

```typescript
//Relationship defined in relationship file: relationships.aml

Relationship order_items_products {
  type: 'many_to_one'
  from: FieldRef {
    model: 'order_items'
    field: 'product_id'
  }
  to: FieldRef {
    model: 'products'
    field: 'id'
  }
}
```

And then, when you want to add that relationship to the Dataset, simply reference the relationship name and indicate whether you want it enabled or disabled. 

```typescript
Dataset ecommerce {
  ...
  models: [order_items, products]
  relationships: [
    //highlight-next-line
    relationship(order_items_products, true),
  ]
}
```

Learn more about Relationship AML syntax by visiting [AML Relationship](/as-code/aml/relationship).


## Automatic Relationship Creation

In some databases where foreign key constraints are already implemented, Holistics will automatically detect these constraints and turn them into relationships.

Currently, this feature is available for the following databases:
- PostgreSQL
- MySQL
- Microsoft SQL Server
- Redshift

## Relationship on Composite Keys

There are cases where models must be joined on two keys. For example, last year's sales aggregation by cities vs. this year's sales aggregation by cities:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/798f2a6-two_keys.png" width="891" height="226" />

The intended query is:
```sql
select
    ty.city
    , ty.month
    , sales_this_year
    , sales_last_year
from this_year ty
join last_year ly
    on ty.city = ly.city and ty.month = ly.month -- using two keys
```

In Holistics, to replicate this behavior, you can concatenate the individual keys to create compound keys (using [Custom Dimensions](/docs/model-fields)), and add a relationship on these fields.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/457d5db-one_key.png" width="874" height="260" />

With this approach, the generated query will be:
```sql
select
    ty.city
    , ty.month
    , sales_this_year
    , sales_last_year
from this_year ty
join last_year ly
    on concat(ty.city, ty.month) = concat(ly.city, ly.month) -- using one compound key
```

## Handling many-to-many (n-n) relationship

It is not possible to specify a many-to-many (n - n) relationship directly. To join models with n - n relationships, you will need a junction model, which you can create with a [Query Model](/docs/query-models), so that the relationship is interpreted as 1 - n - 1.

Consider the following case where you have two models: `products` and `merchants`. Products can have multiple merchants, and a merchant can provide many products.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/3f72246-many_to_many.png" width="695" height="237" />

To join these two models, you will need a `products_merchants` junction model:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9f76307-junction.png" width="1041" height="242" />

After that, you are good to explore datasets with those 3 data models.

<!--
The query for this junction model would look like this:
```sql
select
    p.id as product_id
    , p.name as product_name
    , p.price
    , m.name as merchant_name
    , m.address as merchant_address
from products_merchants pm
left join products p on pm.product_id = p.id
left join merchants m on pm.merchant_id = m.id
```

For example, you have already added foreign keys for your tables (Users, Orders, Order Items, Products).

<img alt="" title="" src="https://cdn.holistics.io/v3/relationships/fk.png" width="1820" height="342" />

If you create table models from those tables, we will rely on the foreign keys (FK) to apply relationships accordingly.

<img alt="" title="" src="https://cdn.holistics.io/v3/relationships/rls-list.png" width="1266" height="222" /> -->

## Common got-chas

### Fan-out issues

When you set relationships between models (many-to-one or one-to-one ), we assume that the fields at the "one" end is already unique.

If the field is not unique, when you drag in fields from those two models, a fan-out will happen. The result set will be a Cartesian product of the two models and may "explode" into millions of rows.

This would result in the `fan-out error` in the Data Exploration window.

<img alt="" title="" src="https://cdn.holistics.io/docs/explore_data/fan-out.png" width="1538" height="274" />

Visit [Cannot combine fields due to fan-out issues?](/docs/faqs/fan-out-issue) to learn more about this error and how to troubleshoot it.
