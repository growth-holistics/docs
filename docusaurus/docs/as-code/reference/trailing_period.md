---
title: 'trailing_period'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Calculates for a specific number of date periods up to the current period. For example, you can apply this computation to determine the total orders you have in the last 3 months up until the current month [[1]](#ref_1), also known as Trailing 3 Months Metric.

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

## Sample Usages

Trailing periods offer a valuable tool for analyzing how metrics perform over a rolling or moving time frame. Imagine that 3-months is a good time frame to see how a certain metric performs in your business. By using `trailing_period` you can see how a metric historically performed for the past 3 months at any given point in time.

For example, here's how you can use `trailing_period` to calculate how the **Past 3 Months Total of Orders** changes over time:

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './trailing_period.js'

<SampleCode title="Trailing 3 Months Total Orders" rawResult={example1} />

Trailing periods are also useful for creating moving averages, which can help you smooth out short-term fluctuations and identify long-term trends. For example, you can use `trailing_period` to calculate the **3-Month Moving Average of Orders**:

import { example2 } from './trailing_period.js'

<SampleCode title="3-Month Moving Average of Orders" rawResult={example2} />

:::caution
Only average of additive measures can be calculated this way. For example, you can divide the 3-months trailing total of orders by 3 to get the 3-months moving average of orders. However, you cannot do the same for measures that produce a percentage, or any other non-additive measures. In the future, we will support more complex calculations for non-additive measures.
:::

<sub>Foot notes:</sub><br/>
<sub id="ref_1">[1] month in the context of the current row, not the current month in your calendar.</sub>
