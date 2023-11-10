---
title: "relative_period"
---

## Definition

:::tip
  Holistics has also supported Period-over-Period on UI via [dashboard-level PoP](/docs/dashboard-period-over-period) and [widget-level PoP](/docs/reporting/period-over-period) which use `exact_period()` and `relative_period()` behind the scene
:::

```jsx
relative_period(measure, time_dimension, interval)
```

Takes one measure and calculates it within a relative interval from the time condition in the reporting. 

Use filtering in reporting to apply your time condition for one measure, then use another measure with `relative_period()` to compare period-over-period

## Parameters
| Parameter | Description| 
| --- | --- |
| `measure` | A measure that is pre-defined in the preceding expression or the modeling layer |
| `time_dimension` | A pre-defined datetime/date dimension that is used for shifting |
| `time_interval` | A relative interval for shifting from the time condition. |

## Return value

The same measure with shifting time

## Example

We’ll implement a quick Period-over-Period analysis on the `total_orders` measure which is defined as below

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

Compare `total_orders` during the holiday season period of 2021 with the corresponding period of the previous month

```jsx
count(orders.id) | relative_period(orders.created_at, interval(-1 month))
```
<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-1.png" / >
</div>

<br />

Compare `total_orders` during the holiday season period of 2021 with the corresponding period of the following year 

```jsx
count(orders.id) | relative_period(orders.created_at, interval(1 year))
```
<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relative-period-example-2.png" / >
</div>