---
title: 'Order of Operations'
description: "When filters fire, when metrics evaluate, and why an of_all() can make a dimension filter look ignored."
---

:::tip Short version
Filters on **dimensions** are applied *before* aggregation. Filters on **metrics** are applied *after*. When a metric uses [`of_all()`](/reference/of_all) to exclude a dimension, filters on that excluded dimension are ignored too — that's the gotcha this page exists for.
:::

## The pipeline

Every time AQL produces a result, this sequence runs:

1. Create model [CTEs](https://www.atlassian.com/data/sql/using-common-table-expressions).
2. Apply [query params](/docs/query-parameters) (for [query models](/docs/query-models) only).
3. Execute AQL dimensions.
4. **Ignore excluded dimensions from filters** — filters on dimensions that a metric excludes via `of_all`/`exclude` are dropped *for that metric*.
5. Apply filters to dimensions that aren't excluded.
6. Execute aggregations and metric logic.
7. Apply any filters on measures and metrics.

Step 4 is the one that bites most people. The rest of this page is one worked example showing why.

## Example: Total Orders per Category for a specific Merchant

Setup: an e-commerce store with orders, order items, products, merchants, and categories.

![Data setup](https://cdn.holistics.io/product/aql-order-of-operations-data-setup-20241101-365.png)

You want two metrics side by side:

- **Total Orders** — `count(orders.id)`
- **Total Orders per Category** — `count(orders.id) | of_all(merchants.name)` — ignores the Merchant dimension so the per-category total stays constant across merchants.

```aql
// Total Orders
count(orders.id)

// Total Orders Per Category (ignores Merchant)
count(orders.id) | of_all(merchants.name)
```

![Two metrics, grouped by Category and Merchant](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-20241101-366.png)

### The gotcha: filtering Merchant Name still shows empty merchants

Filter the report to `merchants.name == 'Abernathy Group'`. You'd expect only Abernathy rows. Instead, you also see categories with **empty** merchant names:

![Filter leaks: categories appear with no merchant](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-with-dim-filters-20241101-367.png)

This is step 4 in action. `Total Orders per Category` excludes `merchants.name` (via `of_all`), so the filter on `merchants.name` is dropped *for that metric*. The metric computes across all merchants and then gets COALESCE'd onto category rows where Abernathy has no orders.

<details>
<summary>Generated SQL (abridged)</summary>

```sql
-- "Abernathy" branch: filter applied
WITH category_orders_abernathy AS (
  SELECT categories.name AS category_name,
         merchants.name AS merchant_name,
         COUNT(orders.id) AS order_count
  FROM ecommerce.order_items
  LEFT JOIN ecommerce.products    ON order_items.product_id = products.id
  LEFT JOIN ecommerce.categories  ON products.category_id   = categories.id
  LEFT JOIN ecommerce.merchants   ON products.merchant_id   = merchants.id
  LEFT JOIN ecommerce.orders      ON order_items.order_id   = orders.id
  WHERE merchants.name = 'Abernathy Group'
  GROUP BY categories.name, merchants.name
),

-- of_all branch: filter dropped because merchants.name is excluded
all_category_orders AS (
  SELECT categories.name AS category_name,
         COUNT(orders.id) AS total_orders
  FROM ecommerce.order_items
  LEFT JOIN ecommerce.products   ON order_items.product_id = products.id
  LEFT JOIN ecommerce.categories ON products.category_id   = categories.id
  LEFT JOIN ecommerce.orders     ON order_items.order_id   = orders.id
  GROUP BY categories.name
)

SELECT COALESCE(a.category_name, b.category_name) AS category_name,
       a.merchant_name,
       MAX(a.order_count)   AS total_orders_abernathy,
       MAX(b.total_orders)  AS total_orders_all_merchants
FROM category_orders_abernathy a
FULL JOIN all_category_orders b USING (category_name)
GROUP BY 1, 2;
```

</details>

## Two ways to fix it

Both solutions move the merchant filter out of step 5 (where it's dropped) and into step 7 (where it always runs).

### Solution 1 — filter via a metric

Create a metric that returns the merchant name, then filter on *that* metric instead of the dimension.

![Filter on a merchant-name metric](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-of-all-with-metric-filters-20241101-369.png)

Because the filter is now on a metric, it lands in step 7 — applied to the final result after both branches have computed.

<details>
<summary>Generated SQL (abridged)</summary>

```sql
WITH combined_counts AS (
  -- … both branches computed as before, no merchant filter pushed down …
  SELECT category_name,
         merchant_name,
         total_orders,
         total_users_per_category,
         merchant_name AS merchant_name_metric
  FROM /* joined CTEs */
)

SELECT *
FROM combined_counts
WHERE merchant_name_metric = 'Abernathy Group';
```

</details>

### Solution 2 — bake the condition into the metric

If you don't want a separate filter metric, wrap the calculation in `case()`:

```aql
case(
  when: merchants.name == 'Abernathy Group',
  then: count(orders.id) | of_all(merchants.name),
  else: null
)
```

Now the metric returns null for every merchant *except* Abernathy. Then filter "is not null" on the metric — again, that filter runs in step 7.

![Case-when version](https://cdn.holistics.io/product/aql-order-of-operations-total-orders-case-when-20241101-371.png)

<details>
<summary>Generated SQL (abridged)</summary>

```sql
WITH combined_counts AS (
  SELECT category_name,
         merchant_name,
         MAX(order_count) AS total_orders,
         CASE
           WHEN merchant_name = 'Abernathy Group'
             THEN MAX(total_order_count)
           ELSE NULL
         END AS total_users_per_cate
  FROM /* joined CTEs */
  GROUP BY category_name, merchant_name
)

SELECT *
FROM combined_counts
WHERE total_users_per_cate IS NOT NULL;
```

</details>

## Window functions in dimensions evaluate before filters

Window functions in dimensions — `rank()`, `ntile()`, `previous()`, etc. — always run on the full underlying table at step 3, *before* any filter is applied at step 5. So a `rank` dimension defined on `orders` ranks across all orders, not just the ones visible in your report.

```aml
dimension revenue_rank {
  model: orders
  definition: @aql rank(order: orders.amount | desc()) ;;
  // Ranks ALL orders. If the report is filtered to 2024,
  // you may see non-consecutive ranks like 145, 203, 567.
}
```

Two patterns to limit the ranking to a filtered scope:

```aml
// Pattern 1 — push the filter into the metric and dimensionalize
dimension revenue_rank_2024 {
  model: orders
  definition: @aql
    rank(order: min(orders.amount) | where(orders.created_at >= @2024) | desc())
    | dimensionalize(orders.id, orders.amount)
  ;;
}

// Pattern 2 — use case() to control which rows participate
dimension revenue_rank_2024_only {
  model: orders
  definition: @aql
    case(
      when: orders.created_at >= @2024,
      then: rank(order: case(
        when: orders.created_at >= @2024,
        then: orders.amount,
        else: 999999999  // push non-2024 orders to the bottom
      ) | desc()),
      else: null
    )
  ;;
}
```

For broader LoD patterns (per-customer aggregates, percent of total), see [Level of Detail](/as-code/aql/learn/level-of-detail).

## FAQ

**Are filters on dimensions and metrics applied at the same time, since they live in the same UI panel?**
No. Dimension filters run before aggregation (step 5); metric filters run after (step 7). Same panel, different stages.

**Can I filter data *before* any dimension is computed?**
Yes — use a [Query Model](/docs/query-models) with [Query Params](/docs/query-parameters). Those run at step 2, before anything else.

**Why does my rank dimension show non-consecutive numbers after I filter?**
Because window functions in dimensions evaluate at step 3, before filters at step 5. See [Window functions in dimensions](#window-functions-in-dimensions-evaluate-before-filters) above.

**How does this interact with PreAggregates?**
PreAggregates compute a materialized version of metrics ahead of time. They sit conceptually between step 6 and step 7 — the aggregated rows are pre-baked, then filters in step 7 still apply against the result.

## See also

- [Level of Detail](/as-code/aql/learn/level-of-detail) — `of_all`, `dimensionalize`, `exclude`
- [Metric Context](/as-code/aql/learn/metric-context) — how filters and grouping flow into metrics
- [AQL Validation Rules](/as-code/aql/validation-rules) — hard constraints
- [AQL Best Practices](/as-code/aql/best-practices) — advisory guidance
