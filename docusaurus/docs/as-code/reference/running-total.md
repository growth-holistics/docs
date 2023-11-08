---
title: 'running_total'
description: 'AQL Syntax: Evaluate measures along a running dimension'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

:::tip Knowledge Checkpoint
This documentation assumes you are familiar with the following concepts:
- [Dimension](/as-code/reference/type-dimension)
- [Measure](/as-code/reference/type-measure)
:::

### Definition

```jsx
running_total(expression, running_dimension_1, running_dimension_2,...)
```

`running_total()` function helps to turn a normal measure into a “running” measure that gradually accumulate values along a certain dimension.

*Parameters*:

- **expression:** The measure expression that you want to turn into a running measure. Accepted aggregation functions:  `sum()`, `mean()`, `min()`, `max()`
- **run:** Here you specify the Dimension that you want your aggregation to run along. The dimension

*Returns*: a measure/metric

### Examples

In the following examples, let’s assume that you have an `orders` model with the following fields

```jsx
Model orders {
  dimension id {}
  dimension created_at {}

  measure total_orders {
	  definition: @aql count(orders.id);;
  }
}
```

#### Simple running sum

For example,  you already have a `total_orders()` measure, and for each month you want to report the life-to-date orders:

<table>
  <tr>
    <th>Month</th>
    <th>Total orders (This month)</th>
    <th>Year-to-date orders</th>
    <th>Actual calculation</th>
  </tr>
  <tr>
    <td>Jan 2023</td>
    <td>100</td>
    <td>100</td>
    <td>100</td>
  </tr>
  <tr>
    <td>Feb 2023</td>
    <td>200</td>
    <td>300</td>
    <td>100 + 200</td>
  </tr>
  <tr>
    <td>Mar 2023</td>
    <td>150</td>
    <td>550</td>
    <td>100 + 200 + 150</td>
  </tr>
  <tr>
    <td>Apr 2023</td>
    <td>250</td>
    <td>800</td>
    <td>100 + 200 + 150 + 250</td>
  </tr>
  <tr>
    <td>May 2023</td>
    <td>300</td>
    <td>1100</td>
    <td>100 + 200 + 150 + 250 + 300</td>
  </tr>
  <tr>
    <td>Jun 2023</td>
    <td>200</td>
    <td>1300</td>
    <td>100 + 200 + 150 + 250 + 300 + 200</td>
  </tr>
</table>

You can create a new `running_total_orders` measure in the `orders` model:

```jsx
Model orders {
	...

	measure running_total_orders {
    label: 'Running Total Orders by Month'
    type: 'number'
    definition: @aql
      orders.total_orders | running_total(run: orders.created_at | month())
     ;;
  }
}
```

When exploring data, since we are running the total order sum over months, we include the **Created At** dimension and aggregate by Month:

![](https://cdn.holistics.io/docs/running-total-01.png)

You can also write the function interactively in AMQL:

```jsx
demo_orders
| group(demo_orders.created_at_month)
| select(
	  demo_orders.created_at_month,
	  total_orders: count(demo_orders.id),
	  running_orders_monthly: count(demo_orders.id) | running_total(run: demo_orders.created_at_month)
	)
```

#### When the running dimension is not in grouping dimensions

In the examples above, we have defined the running total as:

```jsx
Model orders {
	...

	measure running_total_orders {
		...

    definition: @aql
      orders.total_orders | running_total(run: orders.created_at | month());;
  }
}
```

in which the dimension `orders.created_at | month()` is the running dimension. We have included the field **Created At** - **Month**  as the grouping dimension. However, there are times when the running dimension is not included in the visualization. 

For example, we only include the **Status** dimension. In this case, the running total metric will return the same number as the simple total metric:

![](https://cdn.holistics.io/docs/running-total-02.png)


#### When running dimension is coarser than grouping dimensions

For example, you have a running total metric that runs a long a `year` dimension:

```jsx
Model orders {
	...

	measure running_total_orders_over_years {
    label: 'Running Total Orders over Years'
    type: 'number'
    definition: @aql
      orders.total_orders | running_total(run: orders.created_at | year());;
  }}
```

What if, when visualizing the data, you choose `month` as the grouping dimension instead of `year`?

In this case, the running total will still be calculated for the whole year, and the yearly value will be repeated for every month existing in the data:

![](https://cdn.holistics.io/docs/running-total-03.png)

The total orders of for the year 2020 is 191, and the value is repeated for the five months presented in the data.