# Name


window_var

## Type


Function

## Syntax


window_var(measure)

## Description


Calculates the sample variance over a partition.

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
    "code": "stock_prices | window_var(stock_prices.closing_value)",
    "result": "Sample variance of closing stock prices."
  },
  {
    "code": "returns | window_var(returns.percentage)",
    "result": "Sample variance of return percentages across portfolios."
  },
  {
    "code": "project_data | summarize(var(project_data.outcome)) | window_var(project_data.outcome)",
    "result": "Sample variance of outcomes in projects."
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
    "description": "The measure to calculate the sample variance over the window."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The sample variance of the measure over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_var)
