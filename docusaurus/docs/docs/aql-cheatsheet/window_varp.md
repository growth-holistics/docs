# Name


window_varp

## Type


Function

## Syntax


window_varp(measure)

## Description


Calculates the population variance over a partition.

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
    "code": "forecasts | window_varp(forecasts.projection)",
    "result": "Population variance of projection data in forecasts."
  },
  {
    "code": "evaluations | window_varp(evaluations.rating)",
    "result": "Population variance of ratings within evaluations."
  },
  {
    "code": "summary | summarize(varp(summary.assessment)) | window_varp(summary.assessment)",
    "result": "Population variance of assessments."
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
    "description": "The measure to calculate the population variance over the window."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The population variance of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_varp)
