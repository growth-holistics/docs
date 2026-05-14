---
title: 'period_to_date'
description: >
  Calculates a metric from the beginning of year, quarter, month, etc to the current date. For example,
  you can apply this computation to determine the total orders you have accumulated
  in sales from the beginning of the year up until the present date, also known as
  Year-to-Date(YTD) metric
slug: '/reference/aql/period_to_date'
---

import SampleCode from '@site/src/components/SampleCode';
import { example1 } from './period_to_date.js';


## Definition
Calculates a metric from the beginning of year, quarter, month, etc to the current date. For example, you can apply this computation to determine the total orders you have accumulated in sales from the beginning of the year up until the present date, also known as Year-to-Date(YTD) metric

**Syntax**
```aml
period_to_date(measure, date_part, date_dimension)
```

```aml title="Examples"
count(orders.id) | period_to_date('year', orders.created_at) // Return year-to-date total orders
count(orders.id) | period_to_date('month', orders.created_at) // Return month-to-date total orders
```

**Input**
- `measure` (**required**): The measure on which you want to apply the `period_to_date()` function
- `date_part` (**required**): The time period for which the measure should reset. It can be one of the following options. Can be one of the followings: `'year'`, `'quarter'`, `'month'`, `'week'`, `'day'`
- `date_dimension` (**required**): The date dimension that is used to determine the reset period

**Output**

A metric that calculates input `measure` from the beginning of year, quarter, month, etc to the current date.


## Sample Usages


<SampleCode title="Year-to-date Total Orders per Quarter" rawResult={example1} />

## Frequently Asked Questions
### What happens if the visualization date grain is finer than the period specified in period_to_date?
In that case, `period_to_date` will use the last date in the current period as the _anchor date_, and calculates the metric from the start of month/quarter/year/etc (of the anchor date) to the anchor date.

Examples:
- For a Year-to-Date Metric displayed monthly, the metric for March 2022 will be calculated from January 1st, 2022, to March 31st, 2022.
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/period_to_date/year_to_date_monthly.png" width="486"  height=" 408"/>

- For a Month-to-Date Metric displayed daily, the metric for Jan 3rd, 2022, will be calculated from January 1st, 2022, to January 3rd, 2022.
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/period_to_date/month_to_date_daily.png" width="480"  height=" 441"/>

### What happens if the visualization date grain is coarser than the period specified in period_to_date or if the visualization has no date dimension at all?
In that case, `period_to_date` will use the last date in the current period as the _anchor date_, and calculates the metric in the last month/quarter/year/etc (specified in `period_to_date`) of the anchor date.

For example:
- For a Month-to-Date Metric displayed yearly, the metric for 2022 will be calculated from December 1st, 2022, to December 31st, 2022 (assuming the last record of 2022 is in December 2022).
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/period_to_date/month_to_date_yearly.png" width="468"  height=" 157"/>

- For a Year-to-Date Metric displayed as a KPI Metric (a single number), the metric will be calculated from January 1st, 2022, to March 31st, 2022 (assuming the last date in the dataset is in March 2022).
<img src="https://holistics-cdn.s3.amazonaws.com/docs/as-code/period_to_date/year_to_date_no_grains.png" width="463"  height=" 82"/>

## See also

- [`running_total()`](/reference/aql/running_total)
- [`exact_period()`](/reference/aql/exact_period)
- [`relative_period()`](/reference/aql/relative_period)
- [`trailing_period()`](/reference/aql/trailing_period)
- [Time Comparisons](/as-code/aql/learn/time-comparisons)
