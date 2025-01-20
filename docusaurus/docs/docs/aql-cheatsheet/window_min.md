# Name


window_min

## Type


Function

## Syntax


window_min(measure)

## Description


Finds the minimum value of a measure over a partition.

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
    "code": "performance_data | window_min(performance_data.score)",
    "result": "Minimum score found in each category."
  },
  {
    "code": "temperatures | window_min(temperatures.reading)",
    "result": "Minimum temperature reading per day."
  },
  {
    "code": "metrics | summarize(min(metrics.rate)) | window_min(metrics.rate)",
    "result": "Minimum rate in summarized metrics."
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
    "description": "The measure to find the minimum over the window."
  }
]
```

## Output

```json
{
  "type": "same as input measure",
  "description": "The minimum value of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_min)
