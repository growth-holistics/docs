# Name


safe_divide

## Type


Function

## Syntax


safe_divide(expression1, expression2)

## Description


Equivalent to the division operator (X / Y), but returns NULL if the divisor is 0.

## Tags

```js
[
  "Null/Zero Handling Function"
]
```

## Examples

```json
[
  {
    "code": "orders | safe_divide(orders.total_sales, orders.count_orders)",
    "result": "Divides total_sales by count_orders, returns NULL if count_orders is 0."
  },
  {
    "code": "orders | safe_divide(orders.total_sales, orders.count_orders - orders.returns)",
    "result": "Safely divides total_sales by the net of count_orders minus returns."
  },
  {
    "code": "orders | safe_divide(orders.total_sales, safe_divide(orders.count_orders, 2))",
    "result": "Combines safe_divide to ensure safe division for nested operations."
  }
]
```

## Inputs

```json
[
  {
    "name": "expression1",
    "required": true,
    "type": "vary",
    "description": "The dividend in the division."
  },
  {
    "name": "expression2",
    "required": true,
    "type": "vary",
    "description": "The divisor in the division. If zero, returns NULL."
  }
]
```

## Output

```json
{
  "type": "vary",
  "description": "Result of division or NULL if divisor is zero."
}
```

## Learn more

[Learn more](https://docs.holistics.io/docs/expression/functions-that-handle-null-or-zero-value#safe_divide)
