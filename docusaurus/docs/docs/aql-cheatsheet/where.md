# Name


where

## Type


Function

## Syntax


where(measure, condition)

## Description


Restricts the values to be aggregated for a metric based on specified conditions.

## Tags

```js
[
  "Metric Function",
  "Condition"
]
```

## Examples

```json
[
  {
    "code": "sales | where(sales.amount, sales.region = 'North')",
    "result": "Filters the measure to only include sales from the North region."
  },
  {
    "code": "employees | where(employees.salary, employees.department = 'Engineering')",
    "result": "Filters the measure to only include employees' salaries from the Engineering department."
  },
  {
    "code": "orders | where(orders.total, orders.status = 'Completed') | eval(orders.total, exclude(orders.date))",
    "result": "Filters orders to only include completed ones and evaluate total excluding the date dimension."
  },
  {
    "code": "products | where(products.stock, products.category = 'Electronics') | keep_grains(products.stock, products, region)",
    "result": "Filters products to only include Electronics category and keeps the region dimension."
  },
  {
    "code": "transactions | where(transactions.amount, transactions.payment_method = 'Credit Card') | with_relationships(transactions.amount, transactions.customer)",
    "result": "Filters transactions to include only those with Credit Card payment and specifies relationship with customers."
  }
]
```

## Inputs

```json
[
  {
    "name": "measure",
    "required": true,
    "type": "measure",
    "description": "The original measure to which the condition will be applied."
  },
  {
    "name": "condition",
    "required": true,
    "type": "condition",
    "description": "The condition to restrict the measure values."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression with conditions applied to the measure."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/where)
