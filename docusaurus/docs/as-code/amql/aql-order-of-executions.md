---
title: 'Order of Executions'
description: "This page explains the order of executions in Holistics "
---

Sometimes you may expect things in Holistics to happen in a particular order, but the **Order Of Operations** occurs in a different manner that produces unexpected results. By operations, we refer to applying filters, calculating dimension and metrics when you're exploring data or building reports in Holistics.

This article presents the **Order Of Operations** concept, walks you through a particular scenario where this order may lead to unexpected results, and how you can correct them.

## Order of Operations

Here's a high-level overview of the Order of Operations. This sequence of operations takes place whenever you retrieve data using Holistics.

<img src="https://cdn.holistics.io/product/aql-order-of-operations-20241101-364.png" width="300" height="400" alt="Order of Operations" />

Note that CTE means [Common Table Expressions](https://www.atlassian.com/data/sql/using-common-table-expressions), which is a temporary set of query resultst to be used in subsequent executions. Holistics will construct CTE for models first before going executing other steps.

Let's jump straight to an example to demonstrate how this concept instantiate.

## Example: total orders per Category for a specific Merchant

Let’s say that you run an E-commerce store with the following data set-up:

![https://cdn.holistics.io/product/aql-order-of-operations-data-setup-20241101-365.png](https://cdn.holistics.io/product/aql-order-of-operations-data-setup-20241101-365.png)

You want to calculate a total orders metric, and you want to group it by Category and Merchant. You also want to compare the total orders for each Category and Merchant, against the total orders for each Category across all Merchants.

In order to calculate the total orders for a given Category independently from any merchants, you can use `of_all` LOD function to ignore that Merchant dimension.

```tsx
count(orders.id) | of_all(merchants.name) 
// this ignores "Merchant name" dimension being used in the exploration
```

![https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-20241101-366.png](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-20241101-366.png)

The Total Orders metric is grouped automatically by Category Name and Merchant Name (the dimensions that we are using in this exploration). The Total Orders Per Category metric is grouped by Category Name, but not Merchant Name. This is due to the usage of `of_all` function.

### Problem: Filters on Merchant name dimension still show empty Merchant data

Next, let’s say you want to filter data for a particular Merchant named `Abernathy Group` You may expect Holistics to only display rows for that Merchant, but the result also shows categories with empty Merchant names.

![https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-with-dim-filters-20241101-367.png](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-with-dim-filters-20241101-367.png)

What happened? Here we see the Order of Operations concept in action. In particular, it dictates that, if an aggregation contains LOD functions that exclude certain dimensions, then any filter on these dimensions will be ignored in the final result. This explains why you still see categories displayed even though there is no Merchant named “Abernathy Group” that sells anything in these categories.

![https://cdn.holistics.io/product/aql-order-of-operations-ignore-excluded-dims-20241101-368.png](https://cdn.holistics.io/product/aql-order-of-operations-ignore-excluded-dims-20241101-368.png)

What does the SQL look like that leads to this result? Please note the low is a simplified version of the generated query that roughly demonstrates the Order of Operations. In this sequence of executions, step 4 explains why we still see categories for which no merchants named “Abernathy Group” is present.

```sql
-- Step 1: Get orders specifically for "Abernathy Group"
WITH orders_for_abernathy AS (
  SELECT orders.id AS order_id
  FROM ecommerce.order_items
  LEFT JOIN ecommerce.orders ON order_items.order_id = orders.id
  LEFT JOIN ecommerce.products ON order_items.product_id = products.id
  LEFT JOIN ecommerce.merchants ON products.merchant_id = merchants.id
  WHERE merchants.name = 'Abernathy Group'
  GROUP BY orders.id
),

-- Step 2: Get order items and categories specifically for "Abernathy Group"
abernathy_categories AS (
  SELECT order_items.order_id,
         categories.name AS category_name,
         merchants.name AS merchant_name
  FROM ecommerce.order_items
  LEFT JOIN ecommerce.products ON order_items.product_id = products.id
  LEFT JOIN ecommerce.categories ON products.category_id = categories.id
  LEFT JOIN ecommerce.merchants ON products.merchant_id = merchants.id
  // highlight-next-line
  WHERE merchants.name = 'Abernathy Group'
  GROUP BY order_items.order_id, categories.name, merchants.name
),

-- Step 3: Count orders by Category specifically for "Abernathy Group"
category_orders_abernathy AS (
  SELECT abernathy_categories.category_name,
         abernathy_categories.merchant_name,
         COUNT(orders.id) AS order_count
  FROM ecommerce.orders
  INNER JOIN orders_for_abernathy ON orders.id = orders_for_abernathy.order_id
  LEFT JOIN abernathy_categories ON orders.id = abernathy_categories.order_id
  GROUP BY abernathy_categories.category_name, abernathy_categories.merchant_name
),

  // highlight-next-line
-- Step 4: Count all orders per Category, regardless of Merchant
all_category_orders AS (
  SELECT categories.name AS category_name,
         COUNT(orders.id) AS total_orders
  FROM ecommerce.order_items
  LEFT JOIN ecommerce.products ON order_items.product_id = products.id
  LEFT JOIN ecommerce.categories ON products.category_id = categories.id
  LEFT JOIN ecommerce.orders ON order_items.order_id = orders.id
  GROUP BY categories.name
)

-- Final Step: Combine counts for "Abernathy Group" and all merchants
SELECT COALESCE(category_orders_abernathy.category_name, all_category_orders.category_name) AS category_name,
       category_orders_abernathy.merchant_name,
       MAX(category_orders_abernathy.order_count) AS total_orders_abernathy,
       MAX(all_category_orders.total_orders) AS total_orders_all_merchants
FROM category_orders_abernathy
FULL JOIN all_category_orders ON category_orders_abernathy.category_name = all_category_orders.category_name
GROUP BY category_name, category_orders_abernathy.merchant_name
LIMIT 10000;

```

### Solution 1: Create a metric and apply filters on that metric

How to leverage the Order of Operations concept to achieve what we want? Instead of using a filter on dimensions, we can create a new metric that simply refers to the Merchant Name, and apply a filter on this metric.

![https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-with-metric-filters-20241101-369.png](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-with-metric-filters-20241101-369.png)

This produces the correct result because the Order of Operations dictates that filters on measures or metrics get applied to the final result.

![https://cdn.holistics.io/product/aql-order-of-operations-filter-metrics-20241101-370.png](https://cdn.holistics.io/product/aql-order-of-operations-filter-metrics-20241101-370.png)

Here’s roughly the generated SQL. Notice that the filter on the metric is added at the end of the query.

```sql
-- Step 1: List order items with associated categories and merchants
WITH all_order_items AS (
  SELECT
    order_items.order_id,
    categories.name AS category_name,
    merchants.name AS merchant_name
  FROM
    ecommerce.order_items
    LEFT JOIN ecommerce.products ON order_items.product_id = products.id
    LEFT JOIN ecommerce.categories ON products.category_id = categories.id
    LEFT JOIN ecommerce.merchants ON products.merchant_id = merchants.id
  GROUP BY order_items.order_id, categories.name, merchants.name
),

-- Step 2: Count orders by Category and Merchant
category_order_counts AS (
  SELECT
    all_order_items.category_name,
    all_order_items.merchant_name,
    COUNT(orders.id) AS order_count
  FROM
    ecommerce.orders
    LEFT JOIN all_order_items ON orders.id = all_order_items.order_id
  GROUP BY all_order_items.category_name, all_order_items.merchant_name
),

-- Step 3: Count total orders by Category without Merchant filtering
total_orders_by_category AS (
  SELECT
    categories.name AS category_name,
    COUNT(orders.id) AS total_order_count
  FROM
    ecommerce.order_items
    LEFT JOIN ecommerce.products ON order_items.product_id = products.id
    LEFT JOIN ecommerce.categories ON products.category_id = categories.id
    LEFT JOIN ecommerce.orders ON order_items.order_id = orders.id
  GROUP BY categories.name
),

-- Step 4: Combine "Abernathy Group" specific data with all merchants data
combined_counts AS (
  SELECT
    COALESCE(category_order_counts.category_name, total_orders_by_category.category_name) AS category_name,
    category_order_counts.merchant_name,
    MAX(category_order_counts.order_count) AS total_orders,
    MAX(total_orders_by_category.total_order_count) AS total_users_per_category,
    category_order_counts.merchant_name AS merchant_name_metric
  FROM
    category_order_counts
    FULL JOIN total_orders_by_category ON category_order_counts.category_name = total_orders_by_category.category_name
  GROUP BY category_name, category_order_counts.merchant_name
)

-- Final selection filtered for "Abernathy Group" in Merchant Name Metric
SELECT
  combined_counts.category_name,
  combined_counts.merchant_name AS merchant_name,
  combined_counts.total_orders,
  combined_counts.total_users_per_category,
  combined_counts.merchant_name_metric
FROM
  combined_counts
WHERE
  // highlight-next-line
  combined_counts.merchant_name_metric = 'Abernathy Group'
LIMIT 10000;

```

### Solution 2: Incorporate filter into the metric

If you don’t want to create a separate metric, then you can rewrite the total orders per Category as followed:

```tsx
case(
  when: merchants.name == 'Abernathy Group'
  , then: count(orders.id) | of_all(merchants.name)
  , else: null)
```

This AQL expression calculates total orders per Category only for Merchant with a specific name, otherwise it’ll return null. Then you can apply a filter on this metric to specify that it must not be null.

![https://cdn.holistics.io/product/aql-order-of-operations-total-orders-case-when-20241101-371.png](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-case-when-20241101-371.png)

Here’s the concept of Order of Operation in action.

![https://cdn.holistics.io/product/aql-order-of-operations-total-orders-execute-aggregations-apply-filter-metrics-20241101-372.png](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-execute-aggregations-apply-filter-metrics-20241101-372.png)

Similarly, here’s roughly the generated query. 

```sql
-- Step 1: List order items with associated categories and merchants
WITH all_order_items AS (
  SELECT
    order_items.order_id,
    categories.name AS category_name,
    merchants.name AS merchant_name
  FROM
    ecommerce.order_items
    LEFT JOIN ecommerce.products ON order_items.product_id = products.id
    LEFT JOIN ecommerce.categories ON products.category_id = categories.id
    LEFT JOIN ecommerce.merchants ON products.merchant_id = merchants.id
  GROUP BY order_items.order_id, categories.name, merchants.name
),

-- Step 2: Count orders by Category and Merchant
category_order_counts AS (
  SELECT
    all_order_items.category_name,
    all_order_items.merchant_name,
    COUNT(orders.id) AS order_count
  FROM
    ecommerce.orders
    LEFT JOIN all_order_items ON orders.id = all_order_items.order_id
  GROUP BY all_order_items.category_name, all_order_items.merchant_name
),

-- Step 3: Count total orders by Category without Merchant filtering
total_orders_by_category AS (
  SELECT
    categories.name AS category_name,
    COUNT(orders.id) AS total_order_count
  FROM
    ecommerce.order_items
    LEFT JOIN ecommerce.products ON order_items.product_id = products.id
    LEFT JOIN ecommerce.categories ON products.category_id = categories.id
    LEFT JOIN ecommerce.orders ON order_items.order_id = orders.id
  GROUP BY categories.name
),

-- Step 4: Combine counts for "Abernathy Group" and all merchants, setting total_users_per_cate only if Merchant is "Abernathy Group"
combined_counts AS (
  SELECT
    COALESCE(category_order_counts.category_name, total_orders_by_category.category_name) AS category_name,
    category_order_counts.merchant_name,
    MAX(category_order_counts.order_count) AS total_orders,
    CASE
      // highlight-next-line
      WHEN category_order_counts.merchant_name = 'Abernathy Group' THEN MAX(total_orders_by_category.total_order_count)
      ELSE NULL
    END AS total_users_per_cate
  FROM
    category_order_counts
    FULL JOIN total_orders_by_category ON category_order_counts.category_name = total_orders_by_category.category_name
  GROUP BY category_name, category_order_counts.merchant_name
)

-- Final selection filtered to show only rows where "Abernathy Group" has total_users_per_cate
SELECT
  combined_counts.category_name,
  combined_counts.merchant_name,
  combined_counts.total_orders,
  combined_counts.total_users_per_cate
FROM
  combined_counts
WHERE
  // highlight-next-line
  combined_counts.total_users_per_cate IS NOT NULL
LIMIT 10000;
```
This query first calculates the Total Order metric and returns a number only for the specified Merchants, otherwise it returns null. The condition at the final query filters out rows where Total Order metric is null.

## FAQ
### Q: Are filters on dimensions and metrics executed at the same time when I use thme in Conditions UI?
No, filters on dimensions are applied before aggregation is calculated, and filters on metrics or measures are applied within the aggregation itself, and for the final result. So while they may appear to be at the same place in UI, they are executed at different phases.

### Q: Is there a way to filter data even before any dimension is computed?
Yes, you can use [Query Model](/docs/query-models) and set up [Query Params](/docs/query-parameters) to filter data before any dimension or metric is computed. 