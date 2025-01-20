# Name


window_stdev

## Type


Function

## Syntax


window_stdev(measure)

## Description


Calculates the sample standard deviation over a partition.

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
    "code": "prices | window_stdev(prices.amount)",
    "result": "Standard deviation of prices in each category."
  },
  {
    "code": "test_scores | window_stdev(test_scores.marks)",
    "result": "Standard deviation of test scores within classes."
  },
  {
    "code": "calculations | summarize(stdev(calculations.metric)) | window_stdev(calculations.metric)",
    "result": "Standard deviation of metric values in summarized data."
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
    "description": "The measure to calculate the sample standard deviation over the window."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The sample standard deviation of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_stdev)
