---
title: 'Operator'
---

A key component of AQL's query syntax involves the utilization of operators to generate more precise metrics. These operators serve to compare values and yield a `truefalse` result.  Operators can be used in the `where()` and `filter()` 
### Text
| Operator | Example | Description |
| --- | --- | --- |
| `==` | `products.name == 'Dandelion')` | Equal |
| `is` | `products.name is 'Dandelion'` | Equal | 
| `!=` | `products.name != 'Rock'` | Not equal | 
| `is not` | `products.name is not 'Rock'` | Not equal | 



### Number
| Operator | Example | Description |
| --- | --- | --- |
| `==` | `order_items.discount == 0.5` | Equal |
| `is` | `order_items.discount is 0.5` | Equal | 
| `!=` | `order_items.discount != 1` | Not equal | 
| `is not` | `order_items.discount is not 1` | Not equal | 
| `>` | `order_items.discount > 0.5` | Greater than | 
| `<` | `order_items.discount < 0.5` | Greater than | 


### Datetime
Right hand side of datetime operator takes a [datetime scalar type](/docs/as-code/date-format.md) as input and always starts with `@` token. Datetimes can be expressed in a fully supported format as `@YYYY-MM-DD HH:MM:SS`, in shorter variations like `@YYYY-MM`, or [relative datetime](/docs/datetimes/relative-dates.md)

| Operator | Example | Description |
| --- | --- | --- |
| `==` | `orders.created_at == @2022` | Performs an absolute datetime equal comparison. |
| `is` | `orders.created_at is @(3 weeks ago till today)` | Matches the period in time specified. | 
| `!=` | `orders.created_at != @2022-01` |  Performs an absolute datetime not equal comparison | 
| `is not` | `orders.created_at is not @2022-01` | Exclude the period in time specified. | 
| `>` | `orders.created_at > @(yesterday)` | Greater than a specific time period | 
| `<` | `orders.created_at < @2022` | Less than a specific time period | 
| `matches`<br />`match`| `orders.created_at match @(last 7 days)` | Matches the period in time specified. | 
