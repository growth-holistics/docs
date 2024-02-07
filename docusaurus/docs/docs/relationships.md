---
title: "Model Relationship"
description: "Holistics's Relationships feature visualizes connections between your data. Learn how to use this feature to gain valuable insights"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Data Model in Holistics](data-model)
- [Dimensions and Measures of a Data Model](model-fields)
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

Once you've created your data models, you can specify **how they should be joined together** by setting up Relationships.

This step is needed for Holistics to build the right SQL query when you combine fields from different models to create a report.

## Differences between relationship in Holistics 3.0 and 4.0

![](https://cdn.holistics.io/docs/relationship/differences.png)


For both versions, relationship is used to specify how data models are joined together. However:

- In **Holistics 3.0**, relationship is **dependent** on the data models. It cannot exist without predefined data models.

- In **Holistics 4.0**, relationship definition is **decoupled** from data model. This leads to several differences compared to the 3.0 versions:
    - Relationship definitions can be placed inside data model files, or dataset files or as separate files:

      ```json
      // ---------------------
      // Approach 1: Relationship defined within the Data Model file
      // File ecommerce.model.aml
        —
        model my_model {
         ...
        }
        relationship my_relationship {
         ...
        }

      // ---------------------
      // Approach 2: Relationship defined in a Dataset file
      // File ecommerce.dataset.aml
      dataset abc {
        models: [model_1, model_2]
        relationships: [ relationship_config ]
      }

      // ---------------------
      // Approach 3: Relationship defined in a separated file
      // File relationship.aml
      relationship aa {
        ...
      }
      ```
    - When you delete data models, the relationships between them are not deleted unless you explicitly do so.

## Creating Relationship

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

<TabItem value="3.0">

### Create 3.0 Relationship

In **Holistics 3.0**, a relationship is defined on the Data Model level. To create a relationship:
1. Go to the model view
2. At a Dimension field, click on Context Menu -> Add Relationship
3. Choose the destination model and field you want to link it to.
4. Currently Holistics support **one-to-one (1-1)** and **one-to-many (1-n)** relationships


For example, I will connect **contestants** model and **users** model by adding a relationship on **email** field:

![relationship](https://res.cloudinary.com/holistics/image/upload/v1586769429/rls_pdaqrl.gif "relationship")

Once you define the relationships, Holistics shows you how the models are linked together.

![](https://cdn.holistics.io/docs/readme/601d194-relationships.png)

<!-- When viewing relationship diagram, you can use the mouse wheel to zoom in (roll forward) or zoom out (roll backward) the diagram wherever the mouse pointer is.

![rls](https://res.cloudinary.com/holistics/image/upload/v1586770063/Screen_Shot_2020-04-13_at_4.27.16_PM_kbu8vk.png "rls") -->

</TabItem>

<TabItem value="4.0">

### Create 4.0 Relationship

:::info
Please refer to [AML Relationship](/as-code/aml/relationship) to learn more about all available parameters and their example usage.
:::

In **Holistics 4.0**, a relationship can be defined **in a dataset**, **in a model** or **as separate relationship files**. You can either use the interactive UI to create a relationship, or define them programatically using AML syntax.

- **Using the interactive UI to define Relationship:**

  Note that the current UI only supports defining dataset-level relationships, so this UI will only appear in dataset files, i.e files ending with `.dataset.aml`.

<video src="https://cdn.holistics.io/docs/relationship/add-relationship-40.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/relationship/add-relationship-40.mp4">download it</a>
  and watch it with your favorite video player!
</video>


- **Using AML syntax to define Relationship programmatically:**

  You can define the relationship in a model file, or [define the relationship as a separate file](as-code/aml/relationship#defining-reusable-relationship) or [directly inside the dataset file](as-code/aml/relationship#defining-the-relationship-inside-the-dataset-file).

  Learn more about Relationship AML syntax by visiting [AML Relationship](as-code/aml/relationship).

<!-- #### Relationship Syntax {#4.0-relationship-syntax}

```jsx
// Relationship full form defined in dataset file
RelationshipConfig {
  rel: Relationship {
    type: 'many_to_one | one_to_one'
    from: ref('model_name','dimension_name')
    to: ref('model_name','dimension_name')
  }
  active: true | false
}

// Relationship short form defined in dataset file, relationship type > is many_to_one
relationships:[
  relationship(model_a.field_name > model_b.field_name, true|false)
]

// Relationship short form defined in dataset file, relationship type - is one_to_one
relationships:[
  relationship(model_a.field_name - model_b.field_name, true|false)
]

// Relationship defined in relationship file
Relationship relationship_name {
  type: 'many_to_one | one_to_one'
  from: FieldRef {
    model: 'model_name'
    field: 'dimension_name'
  }
  to: FieldRef {
    model: 'model_name'
    field: 'dimension_name'
  }
}

// Relationship imported from relationship file to dataset file
import '../path/to/file/store/relationships.aml' { relationship_name }
relationship: [
  relationship(relationship_name, true|false)
]
``` -->

</TabItem>

</Tabs>

## Automatic Relationship Creation

In some databases where foreign key constraints are already implemented, Holistics will automatically detect these constraints and turn them into relationships.

Currently, this feature is available for the following databases:
- PostgreSQL
- MySQL
- Microsoft SQL Server
- Redshift

*Note: At the moment, Automatic Relationship Creation is available in Holistics 3.0 only. It will also be introduced in Holistics 4.0 in the future.*


## Relationship on Composite Keys

There are cases where models must be joined on two keys. For example, last year's sales aggregation by cities vs. this year's sales aggregation by cities:

![](https://cdn.holistics.io/docs/readme/798f2a6-two_keys.png)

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

![](https://cdn.holistics.io/docs/readme/457d5db-one_key.png)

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

It is not possible to specify a many-to-many (n - n) relationship directly. To join models with n - n relationships, you will need a junction model, which you can create with a [Transform Model](/docs/transform-models), so that the relationship is interpreted as 1 - n - 1.

Consider the following case where you have two models: `products` and `merchants`. Products can have multiple merchants, and a merchant can provide many products.

![](https://cdn.holistics.io/docs/readme/3f72246-many_to_many.png)

To join these two models, you will need a `products_merchants` junction model:

![](https://cdn.holistics.io/docs/readme/9f76307-junction.png)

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

![](https://cdn.holistics.io/v3/relationships/fk.png)

If you create table models from those tables, we will rely on the foreign keys (FK) to apply relationships accordingly.

![](https://cdn.holistics.io/v3/relationships/rls-list.png) -->

## Common got-chas

### Fan-out issues

:::info Note

This issue will not occur if you define your model measures using [Holistics AML](as-code/get-started#table-model)

:::

When you set relationships between models (many-to-one or one-to-one ), we assume that the fields at the "one" end is already unique.

If the field is not unique, when you drag in fields from those two models, a fan-out will happen. The result set will be a Cartesian product of the two models and may "explode" into millions of rows.

This would result in the `fan-out error` in the Data Exploration window.

![](https://cdn.holistics.io/docs/explore_data/fan-out.png)

Visit [Cannot combine fields due to fan-out issues?](/faqs/fan-out-issue) to learn more about this error and how to troubleshoot it.
