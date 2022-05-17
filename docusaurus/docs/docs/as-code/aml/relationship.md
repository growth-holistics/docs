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

Relationship syntax defines relationships among related Data models. The relationship can be defined inside a model file or directly inside the dataset file.

To define relationship, you need to specify:

- Relationship type: `many_to_one | one_to_one`
- The dimension used as join field between two related models

For the relationship to be functional in the dataset, you need to also specify the configuration of the relationship (active status)
<!--
:::warning Important 

Note that `filter_direction` is not supported yet. 
:::-->

## Relationship Syntax

### Approach #1: Create a relationship in the model file and reuse it in the dataset.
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

#### Example

<details><summary><b>Relationship defined in model file</b></summary>
<p>


```jsx
//Relationship defined in model file: ecommerce_order_items.model.aml
import '../models/base-model/ecommerce_products.model.aml' { ecommerce_products}
Relationship rel_category {
  type: 'many_to_one'
  from: ref('ecommerce_order_items','category_id')
  to: ref('ecommerce_products','category_code')
}
```

</p>
</details>

<details><summary><b>Relationship imported from model file to dataset file</b></summary>
<p>


```jsx
import '../models/base-model/ecommerce_order_items.model.aml' { rel_category}
Dataset ecommerce_orders {
	data_source_name: 'demodb'
  models: [
    model__ecommerce_order_items,
    model__ecommerce_products
  ]
  relationships: [
    RelationshipConfig {
      rel: rel_category
      active: true
    }
  ]
}
```

</p>
</details>

### Approach #2: Create an relationship directly in the dataset file.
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
relationship(model_a.field_name > model_b.field_name, true)

// Relationship short form defined in dataset file, relationship type - is one_to_one
relationship(model_a.field_name - model_b.field_name, true)
```

#### Example

<details><summary><b>Relationship full form defined in dataset file</b></summary>
<p>


```jsx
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

<details><summary><b>Relationship short form defined in dataset file</b></summary>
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
    relationship(ecommerce_cities.id < ecommerce_users.city_id, true)
    , relationship(ecommerce_cities.country_code > ecommerce_countries.code, true)
  ]
}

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
<!--| filter_direction | Determine the filter direction (whether it's two_way or one_to_many) |:::-->

## Reusable or ad-hoc relationship?

AML supports creating both reusable and ad-hoc relationships.

- Like 3.0, relationships can be defined inside an AML model file and reused in the dataset (*Approach #1*)
    - **Pros**: This approach is more reusable. The relationship could be shared or reused in many datasets.
    - **Cons**:
        - Currently, Holistics 4.0 UI doesn’t support “pull model relationship” automatically into a dataset for users to toggle like 3.0 yet. So you still need to add the relationship object in the dataset file manually.
        - Readers might not immediately get what `relationship_name` does. But don’t worry, Holistics adds a tooltip in code mode when hovering to the relationship object in the dataset file to show its definition without having to open the model file to look up it.
- Moreover, AML allows you to define the ad-hoc relationship directly inside the AML dataset file (*Approach #2*). This is a natural benefit of using as code and our AML system.
    - **Pros**: Using this approach, you can just conveniently include the relationships’ logic directly in the dataset file, compared to taking more effort to define global relationships and pulling them in (adding syntax in 2 file locations). This will make the dataset file easier to read in-line.
    - **Cons**: The cons is reusability. The result is only for that specific dataset.