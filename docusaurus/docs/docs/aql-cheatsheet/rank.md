# Name


rank

## Type


Function

## Syntax


rank(order_by_expression)

## Description


Assigns a rank to each row within a partition of a result set.

## Tags

```js
[
  "Metric Function",
  "Window Function"
]
```

## Examples

```json
[
  {
    "code": "products | rank(products.price)",
    "result": "Assigns rank based on price within each product category."
  },
  {
    "code": "employees | rank(employees.salary)",
    "result": "Rank employees by salary in their respective departments."
  },
  {
    "code": "orders | summarize(avg(orders.revenue)) | rank(orders.revenue)",
    "result": "Ranks average revenue within specified partitions."
  }
]
```

## Inputs

```json
[
  {
    "name": "order_by_expression",
    "required": true,
    "type": "expression",
    "description": "The expression based on which the rank is assigned."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The rank number for each row."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/rank)
