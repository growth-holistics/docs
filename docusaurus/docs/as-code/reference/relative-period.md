---
title: "relative_period"
---

:::tip
  Holistics has also supported Period Comparison on UI via [Dashboard-level Period Comparison](/docs/dashboard-period-comparison) and [widget-level Period Comparison](/docs/reporting/period-comparison) which use `exact_period()` and `relative_period()` behind the scene
:::
## Definition
Takes one measure and calculates it within a relative interval to the active time-period in the current row. Usually, the active time-period is the time condition applied in the reporting layer, or the current period in the active time-series dimension.

:::tip
Use filtering in reporting to apply your time condition for one measure, then use another measure with `relative_period()` to compare it with
:::

**Syntax**
```jsx
relative_period(measure, time_dimension, interval)
```

```jsx title="Examples"
relative_period(orders.total_orders, orders.created_at, interval(-1 month))

// with pipe
orders.total_orders | relative_period(orders.created_at, interval(-1 month))
```

**Input**
- `measure`: A measure that you want to calculate within a relative interval
- `time_dimension`: A pre-defined datetime/date dimension that is used for shifting
- `time_interval`: A relative interval for shifting from the time condition. E.g. `interval(-1 month)`

**Output**

The same measure calculated with shifting time

## Combine with dimension

**Categorical dimension**

Similar to other measures, when combining with categorical dimension, `relative_period()` works by calculating the measure for each dimension and add to the result

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-4.png" width="492" height="163" />
</div>

**Time dimension**

Similar to [Dashboard custom period comparison](/docs/dashboard-period-comparison#2-custom-period-comparison-beta), when combining with another time dimension, `relative_period()` will add the equivalent period specified  in `time_interval` argument alongside to the other measures of that time dimension

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-3.png" width="494" height="162" />
</div>


## Sample Usage s

We’ll implement a quick Period Comparison analysis on the `total_orders` measure which is defined as below

```jsx
Model orders {
  (...)

  measure total_orders {
    label: "Total Orders"
    type: "number"
    definition: @aql count(orders.id) ;;
  }
}
```
For all the examples below, the filter on reporting is set as `orders.created_at last 1 month`

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-1.png" width="502" height="126" />
</div>

<br /> 


Define `total_orders` measure with relative period of the preceding month
```jsx
count(orders.id) | relative_period(orders.created_at, interval(-1 month))
```

Compare `total_orders` from with the preceding month

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-2.png" width="348" height="94" />
</div>

<br />

### On time-series dimension 
Compare `total_orders` week-by-week with the previous month 

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-3.png" width="494" height="162" />
</div>

### On categorical dimension
Compare `total_orders` with the previous month for each continent

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-4.png" width="492" height="163" />
</div>
