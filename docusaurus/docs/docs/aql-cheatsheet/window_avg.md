# Name


window_avg

## Type


Function

## Syntax


window_avg(measure)

## Description


Calculates the average of a measure over a partition.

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
    "code": "metrics | window_avg(metrics.value)",
    "result": "Average of value across all data points within the window."
  },
  {
    "code": "sales_report | window_avg(sales_report.profit)",
    "result": "Average profit per category in sales report."
  },
  {
    "code": "expenses | summarize(avg(expenses.cost)) | window_avg(expenses.cost)",
    "result": "Average cost in each expense category."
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
    "description": "The measure to average over the window."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The average of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_avg)
