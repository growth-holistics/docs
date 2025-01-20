# Name


window_sum

## Type


Function

## Syntax


window_sum(measure)

## Description


Calculates the sum of a measure over a partition.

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
    "code": "sales_data | window_sum(sales_data.total_sales)",
    "result": "Sum of total sales in each group."
  },
  {
    "code": "budget | window_sum(budget.allocated_funds)",
    "result": "Calculates the sum of allocated funds per department."
  },
  {
    "code": "revenue | summarize(sum(revenue.amount)) | window_sum(revenue.amount)",
    "result": "Aggregated revenue sum within defined partitions."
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
    "description": "The measure to sum over the window."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The sum of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_sum)
