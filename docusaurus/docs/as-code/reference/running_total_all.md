---
title: 'running_total! (deprecated)'
description: 'AQL Syntax: Evaluate measures along a running dimension with all data'
---

:::info
This function will be deprecated soon and replaced by another function
:::

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Modify a measure into a running measure that accumulates values over one or multiple dimensions as it progresses. Note that the running total will be calculated on all data in the model ignoring any filter on the running dimensions.

To calculate a running total of only the data that is visible in the exploration, please use the [running_total](/as-code/reference/running-total) function instead. Here is a comparison between `running_total` and `running_total!`:
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/compare_running_total.png" width="1736"  height= "704" />

**Syntax**
```jsx
running_total!(measure)
running_total!(measure, running_dimension, ...)
```

```jsx title="Examples"
running_total!(orders.total_orders, orders.created_at)

// with pipe
orders.total_orders | running_total!(orders.created_at | year())

// with multiple running dimensions
running_total!(orders.total_orders, orders.created_at, orders.status)
```

**Input**

- `measure`: The measure that you want to turn into a running measure.
- `running_dimension` (**optional**, **repeatable**): The dimension you want your aggregation to run along. If not specified, the returned measure will run along all dimensions that in your exploration

**Output**

New measure that runs along the specified dimension(s) with all data in the model ignoring any filter on the running dimensions.

## Sample Usages

See the [running_total](/as-code/reference/running-total#sample-usages) documentation for sample usages.
