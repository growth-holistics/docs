---
title: 'Operator'
---

A key component of AQL's query syntax involves the utilization of operators to generate more precise metrics. These operators serve to compare values and yield a `truefalse` result.  Operators can be used in the `where()` and `filter()` 
## Text
| Operator | Example | Description |
| --- | --- | --- |
| `==` <br /> <br /> `is`| `products.name == 'Dandelion'` <br /> <br /> `products.name is 'Dandelion'` | Include if equal to |
| `!=` <br /> <br /> `is not`| `products.name != 'Rock'` <br /> <br />  `products.name is not 'Rock'`| Exclude if equal to | 
| `like` | `products.name like '%Dan'` | Include if match the pattern specified |
| `not like` | `products.name not like '%Dan'` | Exclude if match the pattern specified |
| `ilike` | `products.name ilike '%dan'` | Include if match the pattern specified, case insensitive |
| `not ilike` | `products.name not ilike '%dan'` | Exclude if match the pattern specified, case insensitive |
| `is null` | `products.name is null` | Include if the value is null |
| `not null` | `products.name not null` | Exclude if the value is null |
| `in` | `products.name in ['Dandelion', 'Rock']` | Include if the value is in the list |
| `not in` | `products.name not in ['Dandelion', 'Rock']` | Exclude if the value is in the list |



## Truefalse
| Operator | Example | Description |
| --- | --- | --- 
| `is` | `orders.is_paid is true` | Include if match |
| `is_not` | `orders.is_paid is not true` | Exlucde if match|
| `is null` | `orders.is_paid is null` | Include if null |
| `not null` | `orders.is_paid not null` | Exclude ifnull |

## Number
| Operator | Example | Description |
| --- | --- | --- |
| `==` <br /> <br /> `is`| `order_items.discount == 0.5`<br /> <br />  `order_items.discount is 0.5`| Include if equal|
| `!=`<br /> <br /> `is not`| `order_items.discount != 1`<br /> <br /> `order_items.discount is not 1`| Exclude if equal| 
| `>` | `order_items.discount > 0.5` | Include if greater than | 
| `<` | `order_items.discount < 0.5` | Exclude if less than | 
| `is null` | `order_items.discount is null| Include if null |
| `not null` | `order_items.discount not null| Exclude if null |


## Datetime
Right hand side of datetime operator takes a [datetime scalar type](/docs/as-code/date-format.md) as input and always starts with `@` token. Datetimes can be expressed in a fully supported format as `@YYYY-MM-DD HH:MM:SS`, in shorter variations like `@YYYY-MM`, or [relative datetime](/docs/datetimes/relative-dates.md)

<table>
  <thead>
    <tr>
      <th>Operator</th>
      <th>Example</th>
      <th>Meaning</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>==</code></td>
      <td><code>orders.created_at == @2022<br />orders.created_at == @(last 7 days)</code></td>
      <td>- <code>orders.created_at</code> equal to <code>2022-01-01 00:00:00</code><br />- <code>orders_created_at</code> equal to the first timestamp of the last 7 days</td>
      <td>Convert the condition input to an absolute timestamp, and include data that match this condition</td>
    </tr>
    <tr>
      <td><code>is</code><br /><code>matches</code><br /><code>match</code></td>
      <td><code>orders.created_at is @2022<br />orders.created_at match @(last 7 days)</code></td>
      <td>- <code>orders.created_at</code> is in the period of the year <code>2022</code><br />- <code>order.created_at</code> is in the period of the last 7 days</td>
      <td>Convert the condition input to a time period, and include data that match this condition</td>
    </tr>
    <tr>
      <td><code>!=</code></td>
      <td><code>orders.created_at != @2022-01</code></td>
      <td>- <code>orders.created_at</code> is not equal to <code>2022-01-01 00:00:00</code></td>
      <td>Convert the condition input to an absolute timestamp, and exclude data that match this condition</td>
    </tr>
    <tr>
      <td><code>is not</code></td>
      <td><code>orders.created_at is not @2022-01</code></td>
      <td>- <code>orders.created_at</code> is not in the period of <code>2022-01</code></td>
      <td>Convert the condition input to a time period, and exclude data that match this condition</td>
    </tr>
    <tr>
      <td><code>&gt;</code></td>
      <td><code>orders.created_at &gt; @(yesterday)</code></td>
      <td>- <code>orders.created_at</code> is after yesterday</td>
      <td>Include data that are after a specific time period</td>
    </tr>
    <tr>
      <td><code>&lt;</code></td>
      <td><code>orders.created_at &lt; @2022</code></td>
      <td>- <code>orders.created_at</code> is before the year 2022</td>
      <td>Include data that are before a specific time period</td>
    </tr>
  </tbody>
</table>