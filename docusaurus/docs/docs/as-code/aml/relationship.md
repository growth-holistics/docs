---
title: 'Relationship'
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:

- [Relationship Concept](../../relationships)
- [Create a 4.0 Relationship](../../relationships#create-40-relationship)
:::

_(This feature is currently in active development. Please reach out if you want to become beta tester)_

## Relationship Syntax Definition

Relationship syntax defines relationships among related Data models. 

There are 2 ways to define a relationship using AML syntax:

1. You can define it in the model file; when creating the dataset, pull it in. This relationship will be shared or reused in many datasets.
2. You can also define the ad-hoc relationship directly inside the AML dataset file.

*Pros/Cons*: The first approach is more reusable; however, the cons is convenience. Because Holistics 4.0 UI currently doesn’t support “pull model relationship” automatically into a dataset for users to toggle like 3.0 yet.  So if you create the relationship in the model, you still need to add the relationship object in the dataset file manually for further configuration.

To define relationship, you need to specify:

- Relationship type: `many_to_one | one_to_one`
- The dimension used as join field between two related models

For the relationship to be functional in the dataset, you need to also specify the configuration of the relationship (active status and filter direction)

:::warning Important 

Note that `filter_direction` is not supported yet. 
:::

## Relationship Syntax

### Approach #1: Create a ***reusable relationship*** in the model file and reuse it in the dataset.
```jsx
// Relationship defined in model file
Relationship relationship_name {
  type: 'many_to_one | one_to_one'
  from: ref('model_name','dimension_name')
  to: ref('model_name','dimension_name')
}

// Relationship imported from model file to dataset file
import '../path/to/file/store/relationship_file' { relationship_name }
RelationshipConfig {
  rel: relationship_name
  active: true | false
}
```
> ***Note***: Holistics add a tooltip in code mode when hovering to `relationship_name` in dataset file to show its definition without having to open the model file to look up it.
>


### Approach #2: Create an ***ad-hoc relationship*** in the dataset file.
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
rel(rel_expr: model_a.field_name > model_b.field_name, active: true)

// Relationship short form defined in dataset file, relationship type - is one_to_one
rel(rel_expr: model_a.field_name - model_b.field_name, active: true)
```

## Syntax Example

<details><summary><b>Reusable Relationship Example</b></summary>
<p>


```jsx
//Relationship defined in model file: ecommerce_products.model.aml
import '../models/base-model/ecommerce_categories_sql.model.aml' { ecommerce_categories_sql}
Relationship rel__ecommerce_products_ecommerce_categories_sql {
  type: 'many_to_one'
  from: ref('ecommerce_categories_sql','category_id')
  to: ref('ecommerce_products','category_id')
}

//Relationship defined in model file: ecommerce_order_items.model.aml
import '../models/base-model/ecommerce_products.model.aml' { ecommerce_products}
Relationship rel__ecommerce_order_items_ecommerce_products {
  type: 'many_to_one'
  from: ref('ecommerce_order_items','category_id')
  to: ref('ecommerce_products','category_id')
}

//In your dataset file
import '../models/base-model/ecommerce_products.model.aml' { rel__ecommerce_products_ecommerce_categories_sql}
import '../models/base-model/ecommerce_order_items.model.aml' { rel__ecommerce_order_items_ecommerce_products}

Dataset ecommerce_categories_sql {
  label: 'ecommerce_categories_sql'
  description: ''
  data_source_name: 'demodb'
  models: [
    model__ecommerce_categories_sql,
    model__ecommerce_order_items,
    model__ecommerce_products
  ]
  relationships: [
    RelationshipConfig {
      rel: rel__ecommerce_products_ecommerce_categories_sql
      active: true
    },
    RelationshipConfig {
      rel: rel__ecommerce_order_items_ecommerce_products
      active: true
    }
  ]
}
```

</p>
</details>

<details><summary><b>Ad-hoc Relationship Example</b></summary>
<p>


```jsx
//Relationship short form defined in dataset file in your dataset file

Dataset ecommerce_test {
  label: 'Ecommerce Test'
  description: ''
  data_source_name: 'demodb'
  models: [
    ecommerce_cities,
    ecommerce_users,
    ecommerce_countries
  ]
  relationships: [
    rel(rel_expr: ecommerce_cities.id < ecommerce_users.city_id, active: true)
    , rel(rel_expr: ecommerce_cities.country_code > ecommerce_countries.code, active: true)
  ]
}

//Relationship long form defined in dataset file in your dataset file
  relationships: [
    RelationshipConfig {
      rel: Relationship {
      type: 'many_to_one'
      from: ref('ecommerce_cities','country_code')
      to: ref('ecommerce_countries','code')
      }
      active: true
    },
    RelationshipConfig {
      rel: Relationship {
      type: 'many_to_one'
      from: ref('ecommerce_users','city_id')
      to: ref('ecommerce_cities','id')
      }
      active: true
    }
  ]

```

</p>
</details>

## Parameter Definition

### Relationship

| Parameter name | Description                                                                    |
| -------------- | ------------------------------------------------------------------------------ |
| type           | Define relationship type (whether it's many_to_one, one_to_one or one_to_many) |
| from           | Specify the dimension in `from` parameter                                      |
| to             | Specify the dimension in `to` parameter                                        |


### Relationship config

| Parameter name   | Description                                                          |
| ---------------- | -------------------------------------------------------------------- |
| rel              | Define relationship that the config will be applied to               |
| active           | Determine should the current relationship be active in dataset       |
| filter_direction | Determine the filter direction (whether it's two_way or one_to_many) |
