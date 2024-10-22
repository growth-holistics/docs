---
title: 'Single vs Multiple-aggregation metrics'
---

## Overview
Working with complex metrics seem hard at first, but with a systematic approach and the help of AQL [metric functions](/as-code/reference/metric-function), you should be able to breeze through your metric development process. This document describes a method to assist you on your path to build the metrics you want.

To begin, it's crucial to determine whether the metric you require involves a single aggregation or multiple aggregations. If the metric involves a single aggregation, please refer to the table in the [Single-aggregation metrics](/as-code/amql/single-vs-multiple-aggregation-metrics#single-aggregation-metrics) section found below. Conversely, if your metric involves multiple aggregations, try to determine the relationship between these aggregations, and follow the table in the [Multiple-aggregation metrics](/as-code/amql/single-vs-multiple-aggregation-metrics#multiple-aggregation-metrics) below.

## Single-aggregation metrics
Try to determine the key logic of the aggregation and follow the table below:

| Single aggregation type | Examples | Guide |
| --- | --- | --- |
| Involve multiple tables/models | Sum of sales:<br/><code>order_items \| sum(order_items.quantity * products.price)</code> | Use [cross-model AQL aggregation](/as-code/amql/metrics-by-example#metrics-that-involve-multiple-models) |
| Involve conditions | Average Ordered Quantity of Order Items over the Last 3 Months:<br/><code> avg(order_items.quantity) \| where(order_items.created_at matches @(last 3 months))</code> | Use [where](/as-code/reference/where) function together with [logical operators](/as-code/reference/operator#logical-operator) |
| Involve accumulation | Running total of orders by year:<br/><code>orders.total_orders \| running_total(orders.created_at \| year())</code> | Use [running_total](/as-code/reference/running-total) or [window aggregation functions](/as-code/reference/window_sum) |
| Involve different time period | Number of Orders Previous year:<br/><code>orders.count_orders \| relative_period(orders.created_at, interval(-1 year))</code> | Use time-based functions such as [exact_period](/as-code/reference/exact-period) or [relative_period](/as-code/reference/relative-period) |

## Multiple-aggregation metrics
Try to determine the relationships between aggregations and follow table below:

| Multiple-aggregation type | Examples | Guide |
| --- | --- | --- |
| Simple/scalar combinations `(+/-/*/:)`? | Average Price of Product:<br/><code>sum(products.price) / count(products.id)</code> | Just write them normally e.g. `metric_a / metric_b` |
| Related through some conditions | Bank balance:<br/><code>sum(balances.bank_balance) \| where(dim_dates.date == max(balances.record_date))</code> | Follow [Semi-additive calculation](/as-code/guides/aql-semi-additive-calculation) |
| Calculated in different subgroups ([Level of Detail](/as-code/amql/level-of-detail))| Percent of total:<br/><code>(order_items.total_sales\*1.0) / (order_items.total_sales \| of_all(order_items))</code> | Use [of_all](/as-code/reference/of_all) function with specific dimensions |
| Nested aggregations | Average of monthly sign-ups:<br/><code>users \| group(month(users.sign_up_at)) \| select(count(users.id)) \| avg()</code> | Follow [Create Nested Aggregation](/as-code/guides/aql-nested-aggregation) |

Once the relationship between aggregations are clear, you can refer back to [Single-aggregation metrics](/as-code/amql/single-vs-multiple-aggregation-metrics#single-aggregation-metrics) to work on each independent aggregation.
