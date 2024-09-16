---
title: Handling Nested JSON Data in Holistics
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

Often times when you load data from NoSQL source into Holistics, the data will be stored as JSON/nested object and nested array. This document outlines different approaches for working with them effectively.

:::info
This guide is intended to be database-agnostic, but for simplicity's sake, we will use PostgreSQL syntax for demonstration. For other syntaxes: [BigQuery](https://www.holistics.io/blog/how-to-extract-nested-or-array-json-in-bigquery/) and [MySQL](https://www.holistics.io/blog/how-to-extract-nested-json-data-in-mysql-8-0/)
:::

If you use MongoDB and haven't loaded the data into a SQL database, please check out this [MongoDB Reporting guide](/guides/mongodb-reporting.md).

## High-level Approach

JSON objects typically have 2 types of data structures that we need to deal with:

- Non-array JSON
- JSON array

If you are **dealing with non-array JSON**, the solution can be either:

- Create **Custom Field** that accesses the specific value inside the nested object, or
- Flatten the nested object into a separate model using Holistics **SQL Query Model**

If you are **dealing with a JSON array**, the solution is to unnest the array into a separate table, and join them along with the original table. We can do this using Holistics **SQL Query Model** feature as well.

## Handling non-array JSON objects

**With with non-array JSON**, we can either:

- Create **Custom Field** that extracts specific values from the JSON object, or
- Flatten the nested object into a separate model using **[Holistics SQL Query Model](/docs/query-models.md)**.

<img alt="" title="" src="https://cdn.holistics.io/docs/handle-nested-json/high-level.png" width="16384" height="10220" />


### Creating Custom Field for a specific JSON property

Using Holistics Modeling, you can create a Custom Dimension that references inside the non-array JSON column to the property you want. This field will then be exposed to others to use.

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

  <TabItem value="3.0">

In the example below, we extract the `height` field out from field `size`.

```json
{"h":14,"w":21,"uom":"cm"}
```

Formula for field height: `({{ #THIS.size }} ->> 'h')::numeric`

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/handle-nested-json/json-custom-field.gif" width="1366" height="965" />

  </TabItem>

  <TabItem value="4.0">

Here is a step-by-step guide to create custom fields from **JSON** objects in **Holistics 4.0**.

Given the column **info** that contains JSON objects storing order information. Your data may look like this:

```json
{ "customer": "Raju Kumar", "items": {"product": "coffee", "qty": 6}}
```

1. **(Optional)** Create a [Table Model](/as-code/aml/table-model) from your table.

  <img alt="" title="" src="https://cdn.holistics.io/docs/handle-nested-json/01.png" width="4256" height="2488" />

2. In your model, extract JSON properties into Custom Fields using this syntax.

```json
// Extract the first field, customer's name
dimension name {
  label: 'Name'
  type: 'text'
  hidden: false
  definition: @sql ({{ #SOURCE.info }} ->> 'customer') ;;
}

// This is used to access nested item
dimension order {
  label: 'Order'
  type: 'text'
  hidden: false
  definition: @sql ({{ #SOURCE.info }} -> 'items' ->> 'product') ;;
}

// This syntax is used to cast your data into numeric values
dimension quantity {
  label: 'Quantity'
  type: 'text'
  hidden: false
  definition: @sql ({{ #SOURCE.info }} -> 'items' ->> 'qty')::numeric ;;
}
```
3. Your result should look like this.
  <img alt="" title="" src="https://cdn.holistics.io/docs/handle-nested-json/02.png" width="5616" height="848" />



<details><summary><b>Click to see full code example</b></summary>
  <p>

  ```json
  // public_orders.model.aml

  Model public_orders {
    type: 'table'
    label: 'Orders'
    description: ''
    data_source_name: 'demo'

    dimension name {
      label: 'Name'
      type: 'text'
      hidden: false
      definition: @sql ({{ #SOURCE.info }} ->> 'customer') ;;
    }

    dimension order {
      label: 'Order'
      type: 'text'
      hidden: false
      definition: @sql ({{ #SOURCE.info }} -> 'items' ->> 'product') ;;
    }


    dimension quantity {
      label: 'Quantity'
      type: 'text'
      hidden: false
      definition: @sql ({{ #SOURCE.info }} -> 'items' ->> 'qty')::numeric ;;
    }

    table_name: '"public"."orders"'
  }
  ```
  </p>
</details>

  </TabItem>

</Tabs>

### Flattening your nested JSON into a separate table

A second approach would be writing a SQL model to hold your flattening logic, this basically creates a new, derived table from the original table with the flatten fields.

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

  <TabItem value="3.0">

```sql
select
  {{#inv.id}},
  ({{#inv.size}} ->> 'w')::numeric as width,
  ({{#inv.size}} ->> 'h')::numeric as height,
  ({{#inv.size}} ->> 'uom') as unit
from {{ #inventories_proper inv }}
```

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/handle-nested-json/json-flatten-model.gif" width="1366" height="965" />


 </TabItem>

 <TabItem value="4.0">



Given that your **orders** table contains a column **info** that is of JSON type storing order information. Let's flatten **order_info** column into a separate **[Query Model (Query Model)](/as-code/aml/query-model)**, **order_info**.

<img src="https://cdn.holistics.io/docs/handle-nested-json/table.png" width="200" height="350" style={{ display: 'block', margin: "0 auto" }} />

<br/>

1. Create a [Table Model](/as-code/aml/table-model) from your table if you haven't already.

  <img alt="" title="" src="https://cdn.holistics.io/docs/handle-nested-json/01.png" width="4256" height="2488" />

2. **(Important)** By default, the auto-generated **JSON** field will have the type **composite**. As **Holistics 4.0** does not support this data type at the moment, change the type of your **JSON** field into **text**.

  <img alt="" title="" src="https://cdn.holistics.io/docs/handle-nested-json/03.png" width="3016" height="1488" />

3. Let's build a [Query Model (Query Model)](/as-code/aml/query-model) from this **Table Model**. The syntax for this model is as below.

  ```sql
  select
    ({{ #public_orders1.info }} ->> 'customer') as name,
    ({{ #public_orders1.info }} -> 'items' ->> 'product')as product,
    ({{ #public_orders1.info }} -> 'items' ->> 'qty')::numeric as quantity
  from {{ #public_orders1 }};;
  ```
   <img alt="" title="" src="https://cdn.holistics.io/docs/handle-nested-json/05.png" width="4524" height="2156" />

4. You should be able to successfully create the `order_info` **Query Model** that contains the flattened **JSON** object.
  <img alt="" title="" src="https://cdn.holistics.io/docs/handle-nested-json/06.png" width="2774" height="642" />

<details><summary><b>Click to see full code example</b></summary>
  <p>

```json
// order_info.model.aml
// This is a Query Model

import 'path/to/table/model/in/step/one' { public_orders as model__public_orders }

Model order_info {
  type: 'query'
  label: 'Order Info'
  description: ''
  data_source_name: 'elephant'

  dimension name {
    label: 'Name'
    type: 'text'
    hidden: false
    definition: @sql {{ #SOURCE.name }};;
  }
  dimension product {
    label: 'Product'
    type: 'text'
    hidden: false
    definition: @sql {{ #SOURCE.product }};;
  }
  dimension quantity {
    label: 'Quantity'
    type: 'number'
    hidden: false
    definition: @sql {{ #SOURCE.quantity }};;
  }

  owner: 'demo@holistics.io'
  query: @sql
    select
      ({{ #public_orders.info }} ->> 'customer') as name,
      ({{ #public_orders.info }} -> 'items' ->> 'product')as product,
      ({{ #public_orders.info }} -> 'items' ->> 'qty')::numeric as quantity
    from {{ #public_orders }};;
  models: [
    model__public_orders
  ]
}
  ```
  </p>
</details>

 </TabItem>

</Tabs>

## Working with array JSON field

When you have an array JSON field, what we should do is to **normalize the data,** by bringing the JSON array into a proper relational table.

<Tabs defaultValue="3.0"
values={[
{label: '3.0', value: '3.0'},
{label: '4.0', value: '4.0'},
]}>

  <TabItem value="3.0">

For example, you have a table model containing blog posts and the comments made to it. The `tags` field is a JSON array:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/handle-nested-json/json-array-sample.png" width="947" height="517" />

Let's say you want to know **"How many blog posts are the for each tag?".**

In this case, you will need to write a SQL model (let's call it `posts_tags_unnested`) to unnest the array so that each tag value is placed on a separate row. Post ID values will be repeated:

```sql
select
  {{#p.id}} as post_id,
  tags_unnested #>>'{}' as tags
from
  {{ #posts p}},
  json_array_elements({{#p.tags}}) as tags_unnested
```

Add relationships, and then create a dataset out of the original model and the newly created SQL model. Note that the relationship between `posts.id` and `posts_tags_unnested.post_id` is **many to one:**

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/handle-nested-json/json-dataset.png" width="673" height="403" />

To answer the question: "How many blog posts there are for each tag?", simply drag in the unnested **Tags** field and **count distinct [Post ID]** at the Dataset Explore screen.

Here's the full animated video of the steps:

<figure class='video-container'>
  <video muted autoplay="autoplay" loop controls width="1366" height="964">
    <source src="https://cdn.holistics.io/docs/v3/handle-nested-json/json-array-unnest.mp4" type="video/mp4" />
  </video>
</figure>

</TabItem>


  <TabItem value="4.0">

  Given the column **info** that contains JSON objects storing information of people's posts. Your data may look like this:

  ```json
  '{ "author": "Helen", "tags": ["home-grooming","beauty"]}’
  '{ "author": "Mary", "tags": ["healthy","lifestyle"]}’
  '{ "author": "Bob", "tags": ["healthy","lifestyle"]}’
  ```
  Note that this JSON has a `tags` field that contains a JSON array. Let's transform the data so that we can answer the question: *"How many blog posts there are for each tag?"*.

  1. Create a [Table Model](/as-code/aml/table-model) from your table if you haven't already.

    <img alt="Create your AML Table Model" title="" src="https://cdn.holistics.io/docs/handle-nested-json/07.png" width="4552" height="2292" />
  2. **(Important)** By default, the auto-generated **JSON** field will have the type **composite**. As **Holistics 4.0** does not support this data type at the moment, change the type of your **JSON** field into **text**.

    <img alt="Change the type of your AML field" title="" src="https://cdn.holistics.io/docs/handle-nested-json/08.png" width="3060" height="1572" />

  3. Next, extract the **JSON** array from the **tags** field into a **Custom Dimension** using this syntax below.

   ```json
    dimension tags {
      label: 'Tags'
      type: 'text'
      hidden: false
      definition: @sql
      select
        ({{ #SOURCE.info }} -> 'tags') as tags;;
    }
  ```
  4. Let's build a [Query Model (Query Model)](/as-code/aml/query-model) to unnested the values in the JSON array of the newly-created dimension above. The syntax for this model is as below.

    ```sql
      select
        {{ #public_posts.id }} as post_id,
        tags_unnested #>>'{}' as tags
      from
        {{ #public_posts }},
        json_array_elements({{ #public_posts.tags }} :: json) as tags_unnested
    ```
   <img alt="Create a Query Model to unnested JSON array values" title="" src="https://cdn.holistics.io/docs/handle-nested-json/transform_model_unnested_array.png" width="4700" height="2544" />

  5. Finally, create a **Dataset** that contains the **Query Model** created in step 5 `post_info_unnested.model.aml` and the original **Table Model** in step 1 `public_posts.model.aml`.

  Then, set-up the relationship between `posts.id` and `posts_info_unnested.post_id` to be **many to one** by adding this [RelationshipConfig](/as-code/aml/relationship#relationship-config) into the **Dataset** definition.

   <img alt="Create a Dataset from the two Models" title="" src="https://cdn.holistics.io/docs/handle-nested-json/create_dataset.png" width="5032" height="3152" />

   ```sql
   relationships: [
    RelationshipConfig {
      rel: Relationship {
        type: 'many_to_one'
        from: ref('public_posts','id')
        to: ref('post_info_unnested','post_id')
      }
      active: true
    }
  ]
   ```

  1. Let's see this in action. To answer the question: "*How many blog posts there are for each tag?*", simply drag in the **unnested Tags** field and **count distinct [Post ID]** at the Dataset Explore screen.
    <img alt="Data Exploration" title="" src="https://cdn.holistics.io/docs/handle-nested-json/data_exploration.png" width="5616" height="2144" />


<details><summary><b>Click to see full code example for the Table Model used in the tutorial</b></summary>
  <p>

```json
// public_post.model.aml
// This is the Table Model

Model public_posts {
  type: 'table'
  label: 'Posts'
  description: ''
  data_source_name: 'elephant'
  dimension id {
    label: 'Id'
    type: 'number'
    hidden: false
    definition: @sql {{ #SOURCE.id }};;
  }

  dimension info {
    label: 'Info'
    type: 'text'
    hidden: false
    definition: @sql {{ #SOURCE.info }};;
  }

  dimension tags {
    label: 'Tags'
    type: 'text'
    hidden: false
    definition: @sql
    select
      ({{ #SOURCE.info }} -> 'tags') as tags;;
  }
  owner: 'demo@holistics.io'
  table_name: '"public"."posts"'
}
```

  </p>
</details>


<details><summary><b>Click to see full code example for the Query Model used in the tutorial</b></summary>
  <p>

  ```json
  // post_info_unnested.model.aml
  // This is the Query Model

  import '/path/to/public_posts.model.aml' { public_posts as model__public_posts }

  Model post_info_unnested {
    type: 'query'
    label: 'Post Info Unnested'
    description: ''
    data_source_name: 'elephant'

    dimension post_id {
      label: 'Post Id'
      type: 'number'
      hidden: false
      definition: @sql {{ #SOURCE.post_id }};;
    }
    dimension tags {
      label: 'Tags'
      type: 'text'
      hidden: false
      definition: @sql {{ #SOURCE.tags }};;
    }

    owner: 'demo@holistics.io'
    query: @sql
      select
            {{#p.id}} as post_id,
            tags_unnested #>>'{}' as tags
          from
            {{ #public_posts p }},
            json_array_elements({{#p.tags}}) as tags_unnested;;
    models: [
      model__public_posts
    ]
}
  ```

  </p>
</details>

<details><summary><b>Click to see full code example for the Dataset used in the tutorial</b></summary>
  <p>

  ```json
  // posts.dataset.aml
  // This is the Dataset

  import '/path/to/public_posts.model.aml' { public_posts }
  import '/path/to/post_info_unnested.model.aml' { post_info_unnested }

  Dataset posts {
    label: 'Posts'
    description: ''
    data_source_name: 'elephant'
    models: [
      post_info_unnested,
      public_posts
    ]

  relationships: [
    RelationshipConfig {
      rel: Relationship {
        type: 'many_to_one'
        from: ref('public_posts','id')
        to: ref('post_info_unnested','post_id')
      }
      active: true
    }
  ]
    owner: 'demo@holistics.io'
  }
  ```

  </p>
</details>
  </TabItem>
</Tabs>
