# Name


window_stdevp

## Type


Function

## Syntax


window_stdevp(measure)

## Description


Calculates the population standard deviation over a partition.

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
    "code": "dataset | window_stdevp(dataset.value)",
    "result": "Population standard deviation of values in the dataset."
  },
  {
    "code": "grades | window_stdevp(grades.score)",
    "result": "Population standard deviation of scores per grade level."
  },
  {
    "code": "data | summarize(stdevp(data.attribute)) | window_stdevp(data.attribute)",
    "result": "Population standard deviation of attribute in summarized data."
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
    "description": "The measure to calculate the population standard deviation over the window."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The population standard deviation of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_stdevp)
