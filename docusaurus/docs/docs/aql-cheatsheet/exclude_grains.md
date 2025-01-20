# Name


exclude_grains

## Type


Function

## Syntax


exclude_grains(measure, dimension, [dimension, ...])

## Description


Excludes specified grain dimensions from the calculations, altering the final granularity of results.

## Tags

```js
[
  "Metric Function",
  "Level of Detail"
]
```

## Examples

```json
[
  {
    "code": "transactions | sum(transactions.amount) | exclude_grains(transactions.date)",
    "result": "Sums transaction amounts excluding individual date granularity."
  },
  {
    "code": "proj_cost | avg(proj_cost.cost) | exclude_grains(proj_cost.month, proj_cost.department)",
    "result": "Averages project costs, excluding month and department grains."
  },
  {
    "code": "product_sales | total(product_sales.quantity) | keep_grains(product_sales.category) | exclude_grains(product_sales.time, product_sales.region)",
    "result": "Total sales quantity across category, removing time and region grains."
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
    "description": "The measure to exclude grain dimensions from."
  },
  {
    "name": "dimension",
    "required": true,
    "type": "dimension",
    "description": "The grain dimension to be excluded from the measure."
  },
  {
    "name": "[dimension, ...]",
    "required": false,
    "type": "dimension list",
    "description": "Additional grain dimensions to exclude from the measure."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression without specified grain dimensions."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/exclude-grains)
