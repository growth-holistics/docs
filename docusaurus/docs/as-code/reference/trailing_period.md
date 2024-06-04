---
title: 'trailing_period'
description: 'A function to calculate a metric over a specific number of date periods up to the current period.'
---

## Definition
Calculates a metric over a specific number of date periods up to the current period [[1]](#ref_1). For example, you can apply this computation to determine the total orders you have in the last 3 months up until the current month [[1]](#ref_1), also known as Trailing 3 Months Metric.

**Syntax**
```jsx
trailing_period(metric, date_dimension, period)
```

```jsx title="Examples"
// Return total orders in the last 3 months
trailing_period(count(orders.id), orders.created_at, interval(3 months))

// with pipe
count(orders.id) | trailing_period(orders.created_at, interval(3 months))
```

**Input**
- `metric` (**required**): The metric on which you want to apply the `trailing_period()` function
- `date_dimension` (**required**): The date dimension that is used to determine the periods
- `period` (**required**): An interval literal that specifies the number of periods to calculate (includes the current period). E.g. `interval(3 months)`, `interval(1 year)`.

**Output**

A metric that calculates input `metric` over a specific number of date periods up to the current period [[1]](#ref_1).

## Sample Usages

Trailing periods offer a valuable tool for analyzing how metrics perform over a rolling or moving time frame. Imagine that 3 months is a good time frame to see how a certain metric performs in your business. By using `trailing_period` you can see how a metric historically performed for the past 3 months at any given point in time. This is especially useful for metrics that represent a ratio or percentage, such as the Percentage of Cancelled Orders, Conversion Rate, etc.

For example, here's how you can use `trailing_period` to calculate how the **Past 3 Months Percentage of Cancelled Orders** changes over time:

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './trailing_period.js'

<SampleCode title="Past 3 Months Percentage of Cancelled Orders" rawResult={example1} />

Note that, this is **not the same as the average of the percentage** of cancelled orders over the last 3 months, but rather the **same percentage metric** calculated on a **different time frame**. In this case, when Percentage of Cancelled Orders is defined as:

$$
\text{Cancelled \%} = \frac{\text{Count Cancelled Orders}} {\text{Count Orders}}
$$

Then the Past 3 Months Percentage of Cancelled Orders is calculated as:

$$
\text{Past 3 Months Cancelled \%} = \frac{\text{Count Cancelled Orders in the last 3 months}} {\text{Count Orders in the last 3 months}}
$$

## Frequently Asked Questions
### What happens if the visualization date grain is finer than the period specified in trailing_period?
In that case, `trailing period` will calculate the metric over this time frame:
$$
\text{Current Period \textit{minus} N Period} \lt Date \le \text{Current Period}
$$
Examples:
- Trailing 3 Months Metric displayed daily.
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/trailing_period/daily_3_month_trailing.png" width="514"  height=" 322"/>
- Trailing 1 Year Metric displayed monthly.
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/trailing_period/monthly_1_year_trailing.png" width="512"  height=" 328"/>

### What happens if the visualization date grain is coarser than the period specified in trailing_period or if the visualization has no date dimension at all?

In that case, `trailing_period` will calculate the metric over the last N periods, where N is the number of periods specified in trailing_period.

For example:
- For a Trailing 3 Months Metric displayed yearly, the metric for 2022 will be calculated from October 1st, 2019, to December 31st, 2022 (assuming the last record in 2022 is in December 2022).
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/trailing_period/year_grain.png" width="519"  height=" 143"/>

- For a Trailing 3 Months Metric displayed as a KPI Metric (a single number), the metric will be calculated from October 1st, 2024, to December 31st, 2024 (assuming the last date in the dataset is in December 2022).

<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/trailing_period/no_grain.png" width="503"  height=" 85"/>

<sub>Foot notes:</sub><br/>
<sub id="ref_1">[1] month/period in the context of the current row, not the current month/period on your calendar.</sub>
