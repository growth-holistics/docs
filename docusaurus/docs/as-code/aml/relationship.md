---
title: 'AML Relationship'
description: 'Learn syntaxes to define Relationship in Holistics 4.0'
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Relationship](/docs/relationships)
- [Create a 4.0 Relationship](/docs/relationships#create-40-relationship)
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

_(This feature is currently in active development. Please reach out if you want to become beta tester)_

## Relationship Syntax Definition

Relationship syntax defines relationships among related Data models. The relationship can be defined inside a relationship file or directly inside the dataset file.

To define relationship, you need to specify:

- Relationship type: `many_to_one | one_to_one`
- The dimension used as join field between two related models

For the relationship to be functional in the dataset, you need to also specify the configuration of the relationship (active status)
<!--
:::warning Important

Note that `filter_direction` is not supported yet.
:::-->

## Defining the relationship inside the dataset file

To understand the relationship that is being defined, consider this example:

### Full-form

You can chose to use full-form to create a relationship:

```jsx
Dataset ecommerce_test {
  label: 'Ecommerce Test'
  data_source_name: 'demodb'
  models: [
    ecommerce_cities,
    ecommerce_countries
  ]
  relationships: [
    RelationshipConfig {
      rel: Relationship {
        type: 'many_to_one'
        from: ref('ecommerce_cities','country_code')
        to: ref('ecommerce_countries','code')
      }
      active: true
    }
  ]
}

```
- **Relationship {}** is used to define a relationship between two model fields using model name and field name, which is equivalent to this

<img alt="relationship" title="" src="https://cdn.holistics.io/docs/as-code/relationship/relationship.png" width="890" height="244" />

- **RelationshipConfig {}** is a function used to define the configuration of the relationship in a dataset, which is equivalent to this

<img alt="relationship config" title="" src="https://cdn.holistics.io/docs/as-code/relationship/relationship_config.png" width="1124" height="140" />

```jsx
RelationshipConfig {
  rel: rel
  active: true|false
}
```

  In that, `rel:` declares relationships we could have in the dataset,  `active` is the status of each relationship in the dataset. The `active:true` means that the defined relationship is enabled in the data set `ecommerce_test`

- The output will be:

<img alt="relationship n-1" title="" src="https://cdn.holistics.io/docs/as-code/relationship/output.png" width="743" height="316" />

### Short-form

Or you can use a short-form version:

```jsx
Dataset ecommerce_test {
  label: 'Ecommerce Test'
  data_source_name: 'demodb'
  models: [
    ecommerce_cities,
    ecommerce_countries
  ]
  relationships: [
    relationship(ecommerce_cities.country_code > ecommerce_countries.code, true)
  ]
}
```
<!--
### Syntax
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

#### Examples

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
:::-->

Using this approach, you can just conveniently include the relationships’ logic directly in the dataset file. This will make the dataset file easier to read in-line.


## Defining Reusable Relationship
Defining relationships directly in the dataset has a drawback: reusability. The result is only for that specific dataset (*ad-hoc relationship*).

Another way is to define the relationship in the relationship file with the format `relationships.aml` and reuse it in the dataset. By this way, the relationship could be shared or reused in many datasets.

<!--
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
:::-->

### Relationship defined in relationship file
<Tabs defaultValue="2.0"
values={[
{label: "AML 1.0", value: '1.0'},
{label: "AML 2.0", value: '2.0'},
]}>

  <TabItem value="1.0">

```jsx
//Relationship defined in relationship file: relationships.aml
import '../models/base-model/ecommerce_products.model.aml' { ecommerce_products}
import '../models/base-model/ecommerce_order_items.model.aml' { ecommerce_order_items}
Relationship order_items_products {
  type: 'many_to_one'
  from: FieldRef {
    model: 'ecommerce_order_items'
    field: 'category_id'
  }
  to: FieldRef {
    model: 'ecommerce_products'
    field: 'category_code'
  }
}
```

</TabItem>
  <TabItem value = "2.0">

```jsx
//Relationship defined in relationship file: relationships.aml

Relationship order_items_products {
  type: 'many_to_one'
  from: FieldRef {
    model: 'ecommerce_order_items'
    field: 'category_id'
  }
  to: FieldRef {
    model: 'ecommerce_products'
    field: 'category_code'
  }
}
```

  </TabItem>
</Tabs>

### Import relationship from model file to dataset file

<Tabs defaultValue="2.0"
values={[
{label: "AML 1.0", value: '1.0'},
{label: "AML 2.0", value: '2.0'},
]}>

  <TabItem value="1.0">

```jsx
import '../models/base-model/relationships.aml' { order_items_products}
Dataset ecommerce_orders {
  data_source_name: 'demodb'
  models: [
    model__ecommerce_order_items,
    model__ecommerce_products
  ]
  relationships: [
    relationship(order_items_products,true)
  ]
}
```

  </TabItem>

  <TabItem value="2.0">

```jsx
Dataset ecommerce_orders {
  data_source_name: 'demodb'
  models: [
    model__ecommerce_order_items,
    model__ecommerce_products
  ]
  relationships: [
    relationship(order_items_products,true)
  ]
}
```
  </TabItem>

</Tabs>

:::tip Note
Holistics adds a tooltip in code mode when hovering to the relationship object in the dataset file to show its definition without having to open the relationship file to look up it.
:::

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
