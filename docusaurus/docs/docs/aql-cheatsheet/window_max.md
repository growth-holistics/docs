# Name


window_max

## Type


Function

## Syntax


window_max(measure)

## Description


Finds the maximum value of a measure over a partition.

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
    "code": "sales_figures | window_max(sales_figures.revenue)",
    "result": "Maximum revenue recorded in each period."
  },
  {
    "code": "inventory_levels | window_max(inventory_levels.quantity)",
    "result": "Maximum quantity available per warehouse."
  },
  {
    "code": "analysis | summarize(max(analysis.output)) | window_max(analysis.output)",
    "result": "Maximum output in analysis summaries."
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
    "description": "The measure to find the maximum over the window."
  }
]
```

## Output

```json
{
  "type": "same as input measure",
  "description": "The maximum value of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_max)
