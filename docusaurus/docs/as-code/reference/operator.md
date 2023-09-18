---
title: 'Operator'
---

A key component of AQL's query syntax involves the utilization of operators to generate more precise metrics. These operators serve to compare values and yield a `truefalse` result.  Operators can be used in the `where()` and `filter()` 
### Text
| Operator | Example | Description |
| --- | --- | --- |
| `==` <br /> <br /> `is`| `products.name == 'Dandelion'` <br /> <br /> `products.name is 'Dandelion'` | Equal |
| `!=` <br /> <br /> `is not`| `products.name != 'Rock'` <br /> <br />  `products.name is not 'Rock'`| Not equal | 


### Truefalse
| Operator | Example | Description |
| --- | --- | --- 
| `is` | `orders.is_paid is true` | Is |
| `is_not` | `orders.is_paid is not true` | Is not|

### Number
| Operator | Example | Description |
| --- | --- | --- |
| `==` <br /> <br /> `is`| `order_items.discount == 0.5`<br /> <br />  `order_items.discount is 0.5`| Equal |
| `!=`<br /> <br /> `is not`| `order_items.discount != 1`<br /> <br /> `order_items.discount is not 1`| Not equal | 
| `>` | `order_items.discount > 0.5` | Greater than | 
| `<` | `order_items.discount < 0.5` | Greater than | 


### Datetime
Right hand side of datetime operator takes a [datetime scalar type](/docs/as-code/date-format.md) as input and always starts with `@` token. Datetimes can be expressed in a fully supported format as `@YYYY-MM-DD HH:MM:SS`, in shorter variations like `@YYYY-MM`, or [relative datetime](/docs/datetimes/relative-dates.md)

| Operator | Example | Meaning | Description |
| --- | --- | --- | --- |
| `==` | `orders.created_at == @2022` <br /> `orders.created_at == @(last 7 days)`|- `orders.created_at` equal to `2022-01-01 00:00:00` <br /> - `orders_created_at` equal to the first timestamp of the last 7 days | Convert the condition input to an absolute timestamp, and include data that match this condition|
| `is` <br /> `matches`<br />`match` | `orders.created_at is @2022` <br /> `orders.created_at match @(last 7 days)` | - `orders.created_at` is in the period of the year `2022` <br /> - `order.created_at` is in the period of the last 7 days| Convert the condition input to a time period, and include data  that match this condition| 
| `!=` | `orders.created_at != @2022-01` | - `orders.created_at` is not equal to `2022-01-01 00:00:00` | Convert the condition input to an absolute timestamp, and exclude data that match this condition| 
| `is not` | `orders.created_at is not @2022-01` | - `orders.created_at` is not in the period of `2022-01`  | Convert the condition input to a time period, and exclude data  that match this condition| 
| `>` | `orders.created_at > @(yesterday)` |  - `orders.created_at` is after yesterday|  Include data that are after a specific time period| 
| `<` | `orders.created_at < @2022` |  - `orders.created_at` is before the year 2022 | Include data that are before a specific time period| 
