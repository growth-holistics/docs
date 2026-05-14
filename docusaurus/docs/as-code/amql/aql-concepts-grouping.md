---
title: Grouping and Aggregation
---

:::tip Moved
This page has been reauthored as **[Learn AQL → Grouping and Aggregation](/as-code/aql/learn/grouping)**, part of the step-by-step Learn AQL arc. The original content remains here for reference.
:::

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Row Concepts](/as-code/amql/aql-concepts-row)
- [Cross-Model Calculation](/as-code/amql/cross-model-reference)
:::

As you have learned in [Cross-Model Calculation](/as-code/amql/cross-model-reference), AQL allows you to access and operate on data from multiple models in a single query.

It works well when you only need to a single row from other models for your calculation. But what if your calculation requires **multiple rows** from other models or **even the current model**? This is where **grouping** and **aggregation** come in.

## Grouping
Grouping in AQL is done with the [group](/reference/group) function. By itself, it doesn't do much, other than return a table with all the unique values of the dimension of your choice.

```aml
order_items | group(order_items.product_id)
```

<VideoPlayer src="https://cdn.holistics.io/docs/as-code/concepts/grouping/grouping.mp4" />

Obviously, this is not very useful. But its true power comes when you combine it with other functions.

## Accessing multiple rows from other models

The special thing about the `group` function is that when you [iterate](/as-code/amql/aql-concepts-row#iteration) over its rows, reference to any model will **return all rows related to the current row**, instead of just one row.

Take for example, this query will return a table with multiple `order_items` in a single row. Each row will contain all `order_items` that belongs to the same `product_id`.

```aml
order_items
| group(order_items.product_id)
// highlight-next-line
| select(order_items.product_id, order_items)
```

<figure>
  <img src="https://cdn.holistics.io/docs/as-code/concepts/grouping/grouping_rows.png" width="1339" height="560" />
  <figcaption><em>This is for illustration purpose only. In practice, we don't allow you to do this since we don't know how to display this in a meaningful way yet.</em></figcaption>
</figure>

And since it returns multiple rows, you can use [aggregator functions](/reference/aggregator-functions) to aggregate them into a single scalar value.

<VideoPlayer src="https://cdn.holistics.io/docs/as-code/concepts/grouping/grouping_agg_overview.mp4" />

This applies to all models, as long as they are related to the current model. For example, you can also get all `order_items` that belong to the current product in the same way, starting from the `products` model.

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './aql_concepts_grouping.js';

<SampleCode title="Count the number of orders for each product" rawResult={example1} />

## Aside: How is the query generated?

For the curious readers, who want to know how AQL generates the query for "accessing multiple row", here is a simplified version of the algorithm for getting all `order_items` that belongs to each `product.id`:

1. AQL first generates a CTE to get all the unique values of the `id` column in the `products` model.
   ```sql
    WITH group_headers AS (
      SELECT DISTINCT products.id AS "product->id"
      FROM products
    )
   ```
2. Then it generates a CTE to get all the `order_items` that belongs to each `product_id` in the `grouping_headers` CTE.
   ```sql
    grouped_rows AS (
      SELECT
        products.id AS "product->id"
        -- let's just assume this is how AQL merge multiple rows
        // highlight-next-line
        , json_agg(order_items) AS "order_items"

        -- if you use an aggregator function, it will be pre-aggregated here like this
        // highlight-next-line
        --, sum(order_items.quantity) AS "sum_order_items->quantity"
      FROM order_items
      LEFT JOIN products ON order_items.product_id = products.id
      GROUP BY 1
    )
   ```
3. Finally, it uses those CTEs to get the final result.
   ```sql
    WITH group_headers AS ( ... ),
    grouped_rows AS ( ... )
    SELECT
      group_headers."product->id" AS "product->id"
      , grouped_rows."order_items" AS "order_items"
    FROM group_headers
    LEFT JOIN grouped_rows ON group_headers."product->id" = grouped_rows."product->id"
   ```

The final results will look something like this:

<img alt="grouping query result" title="" src="https://cdn.holistics.io/docs/as-code/concepts/grouping/algo_sample_output.png" width="1008" height="278" />

Note that, this is just a simplified version of the algorithm. In practice, AQL will use some heuristics to optimize the query, like eliminating unncecessary CTEs, or pre-aggreate the rows if one of the aggregator functions is used. For example, if you start from the `order_items` model and has aggregation the query will be as simple as this:

```sql
SELECT
  products.id AS "product->id"
  // highlight-next-line
  , sum(order_items.quantity) AS "sum_order_items->quantity"
FROM order_items
LEFT JOIN products ON order_items.product_id = products.id
GROUP BY 1
```
