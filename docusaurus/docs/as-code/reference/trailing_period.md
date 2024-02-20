---
title: 'trailing_period'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Calculates for a specific number of date periods up to the current date. For example, you can apply this computation to determine the total orders you have in the last 3 months up until the present date, also known as Trailing 3 Months Metric.

**Syntax**
```jsx
trailing_period(measure, date_dimension, period)
```

```jsx title="Examples"
// Return total orders in the last 3 months
trailing_period(count(orders.id), orders.created_at, interval(3 months))

// with pipe
count(orders.id) | trailing_period(orders.created_at, interval(3 months))
```

**Input**
- `measure` (**required**): The measure on which you want to apply the `trailing_period()` function
- `date_dimension` (**required**): The date dimension that is used to determine the periods
- `period` (**required**): An interval literal that specifies the number of periods to calculate (includes the current period). E.g. `interval(3 months)`, `interval(1 year)`.

**Output**

A metric that calculates the measure for a specific number of date periods up to the current date.
