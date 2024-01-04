---
title: "Time Intelligence Functions"
---

This type of function is used to process date/datetime value.

---
### epoch

```jsx
epoch(date)
epoch(datetime)
```

**Description**

`epoch` returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC.

You can use this function to return a Unix timestamp based on the current date/datetime or another specified date/datetime.

**Return type**

Number

**Example**

Given an AQL expression as below:
```jsx
epoch(orders.created_at)
```

The result would be:  

| created_at          | epoch(created_at) |
| ------------------- | ----------------- |
| 2018-06-12 09:26:49 | 1528795609        |
| 2018-06-12          | 1528761600        |

--- 

### date_trunc
```jsx
date_trunc(datetime, datetime_part)
```

```jsx title="Examples"
date_trunc(orders.created_at, 'day')
date_trunc(orders.created_at, 'month')
date_trunc(orders.created_at, 'year')
date_trunc(orders.created_at, 'quarter')
date_trunc(orders.created_at, 'week')
date_trunc(orders.created_at, 'hour')
date_trunc(orders.created_at, 'minute')
```

**Description**

Truncate a date/datetime value to a specified part. The supported parts are: 'day', 'month', 'year', 'quarter', 'week', 'hour', 'minute'.

:::tip
All date part has a corresponding short-hand truncate function. Examples below will use the short-hand version.
- `day(orders.created_at)` or `orders.created_at | day()`
- `month(orders.created_at)` or `orders.created_at | month()`
- `year(orders.created_at)` or `orders.created_at | year()`
- `quarter(orders.created_at)` or `orders.created_at | quarter()`
- `week(orders.created_at)` or `orders.created_at | week()`
- `hour(orders.created_at)` or `orders.created_at | hour()`
- `minute(orders.created_at)` or `orders.created_at | minute()`
:::

**Return type**

`date` or `datetime` depending on the input type.
