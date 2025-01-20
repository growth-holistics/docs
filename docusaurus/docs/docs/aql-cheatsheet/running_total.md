# Name


running_total

## Type


Function

## Syntax


running_total(measure, running_dimension)

## Description


Calculates a running total measure.

## Tags

```js
[
  "Metric Function",
  "Time-based Function"
]
```

## Examples

```json
[
  {
    "code": "sales_transactions | running_total(sales_transactions.amount, sales_transactions.date)",
    "result": "Cumulative sum of sales amount by date."
  },
  {
    "code": "orders | running_total(orders.quantity, orders.order_date)",
    "result": "Cumulative total of quantity ordered over time."
  },
  {
    "code": "revenue_data | summarize(avg(revenue_data.income)) | running_total(revenue_data.income, revenue_data.time_period)",
    "result": "Running total of average income over specified time periods."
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
    "description": "The measure to calculate the running total for."
  },
  {
    "name": "running_dimension",
    "required": true,
    "type": "dimension",
    "description": "The dimension over which to run the total."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "A running total of the specified measure."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/running-total)
