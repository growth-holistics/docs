---
title: "relative_period"
description: "AQL Function: A function to calculate a metric in the active time-range shifted by a specified interval"
---

:::tip
  Holistics has also supported Period Comparison on UI via [Dashboard-level Period Comparison](/docs/period-comparison#when-working-with-dashboards) and [widget-level Period Comparison](/docs/period-comparison#when-exploring-datasets) which use `exact_period()` and `relative_period()` behind the scenes.
:::
## Definition
Calculates a metric in the **active time-range** shifted by a specified interval. The active time-range can be the time range specified in a filter (if no time dimension is active) or the time period in each row of a time dimension.

**Syntax**
```jsx
relative_period(metric, time_dimension, time_interval)
```

```jsx title="Examples"
relative_period(orders.total_orders, orders.created_at, interval(-1 month))

// with pipe
orders.total_orders | relative_period(orders.created_at, interval(-1 month))
```

**Input**
- `metric`: A metric that you want to calculate within a relative interval
- `time_dimension`: A pre-defined datetime/date dimension that is used for shifting
- `time_interval`: A relative interval for shifting from the time condition. E.g. `interval(-1 month)`

**Output**

The same metric calculated in the active time-range shifted by the specified interval.

## Combine with dimension

**Categorical dimension**

When combining with categorical dimension with no filtering on the time dimension, `relative_period()` will have no effect on the metric.

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative_period/example-4.png" width="382" height="163" />
</div>

**Categorical dimension with filtering on time dimension**

When combining with categorical dimension with filtering on the time dimension, `relative_period()` will shift the time condition by the specified interval in `time_interval` argument.

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative_period/example-5.png" width="696" height="579" />
</div>

<br></br>

**Time dimension**

Similar to [Dashboard previous period comparison](/docs/period-comparison#1-previous-period-comparison), when combining with another time dimension, `relative_period()`, will shift the time period in each row of the time dimension by the specified interval in `time_interval` argument.

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative_period/example-3.png" width="494" height="162" />
</div>


## Sample Usages

We’ll implement a quick Period Comparison analysis on the `total_orders` metric which is defined as below

```jsx
Dataset ecommerce {
  (...)

  metric total_orders {
    label: "Total Orders"
    type: "number"
    definition: @aql count(orders.id) ;;
  }
}
```

And then define `total_orders_last_month` as this expression:
```jsx
count(orders.id) | relative_period(orders.created_at, interval(-1 month))
```

### Examples

For all the examples below, the filter on reporting is set as `orders.created_at last 1 month`

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative_period/example-1.png" width="502" height="126" />
</div>

<br /> 

**Compare `total_orders` from with the preceding month**

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative_period/example-2.png" width="348" height="94" />
</div>

**Compare `total_orders` week-by-week with the previous month**

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative_period/example-3.png" width="494" height="162" />
</div>

**Compare `total_orders` with the previous month for each continent**

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative_period/example-6.png" width="492" height="163" />
</div>
