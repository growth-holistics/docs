# Name


dense_rank

## Type


Function

## Syntax


dense_rank(order_by_expression)

## Description


Similar to rank but leaves gaps in rank values.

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
    "code": "sales | dense_rank(sales.amount)",
    "result": "Assigns a dense rank to sales amount across regions."
  },
  {
    "code": "inventory | dense_rank(inventory.level)",
    "result": "Rank inventory levels within warehouses without gaps."
  },
  {
    "code": "performance | summarize(sum(performance.score)) | dense_rank(performance.score)",
    "result": "Dense rank scores for performance summaries."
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
    "description": "The expression to determine the rank without gaps."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The dense rank number for each row."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/dense_rank)
