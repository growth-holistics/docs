# Name


relative_period

## Type


Function

## Syntax


relative_period(measure, time_dimension, interval)

## Description


Calculates a measure within a relative time period.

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
    "code": "budget | relative_period(budget.amount, budget.date, \"last_30_days\")",
    "result": "Sum of budget amount from the last 30 days."
  },
  {
    "code": "transactions | relative_period(transactions.value, transactions.date, \"next_week\")",
    "result": "Transaction value for the upcoming week."
  },
  {
    "code": "orders | filter(status == \"shipped\") | relative_period(orders.total_cost, orders.order_date, \"last_year\")",
    "result": "Total cost of shipped orders in the previous year."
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
    "description": "The measure to calculate the relative period for."
  },
  {
    "name": "time_dimension",
    "required": true,
    "type": "dimension",
    "description": "The time dimension over which the interval is applied."
  },
  {
    "name": "interval",
    "required": true,
    "type": "string",
    "description": "A string defining the relative time period (e.g., 'yesterday', 'last_30_days', 'next_week')."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The measure calculated over the relative time period."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/relative-period)
