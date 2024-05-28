---
title: 'period_to_date'
description: 'AQL Syntax: For YTD analytics use case'
---

## Definition
Calculates values for a specific time range up to the current date. For example, you can apply this computation to determine the total orders you have accumulated in sales from the beginning of the year up until the present date, also known as Year-to-Date(YTD) metric

**Syntax**
```jsx
period_to_date(measure, date_part, date_dimension)
```

```jsx title="Examples"
count(orders.id) | period_to_date('year', orders.created_at) // Return year-to-date total orders
count(orders.id) | period_to_date('month', orders.created_at) // Return month-to-date total orders
```

**Input**
- `measure` (**required**): The measure on which you want to apply the `period_to_date()` function
- `date_part` (**required**): The time period for which the measure should reset. It can be one of the following options. Can be one of the followings: `'year'`, `'quarter'`, `'month'`, `'week'`, `'day'`
- `date_dimension` (**required**): The date dimension that is used to determine the reset period

**Output**

A metric


## Sample Usages

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './period_to_date.js';

<SampleCode title="Year-to-date Total Orders per Quarter" rawResult={example1} />