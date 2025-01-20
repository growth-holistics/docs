# Name


dimensionalize

## Type


Function

## Syntax


dimensionalize(measure, dimension)

## Description


Sets the level of detail of a metric by specifying dimensions to be uniquely associated, previously known as exact_grains.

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
    "code": "profit | sum(profit.margin) | dimensionalize(profit, dim_products, product_line)",
    "result": "Sums profit margin specifically by product line."
  },
  {
    "code": "traffic | count(traffic.user_id) | dimensionalize(traffic, dim_dates, date)",
    "result": "Counts website traffic unique by date."
  },
  {
    "code": "returns | total(returns.items) | dimensionalize(returns, dim_stores, store_location) | exclude(returns.policy)",
    "result": "Totals return items uniquely by store location excluding policy dimension."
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
    "description": "The measure to apply specific grain dimensions to."
  },
  {
    "name": "dimension",
    "required": true,
    "type": "dimension",
    "description": "The dimension for setting specific grains."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression uniquely defined by specified dimensions."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/dimensionalize)
