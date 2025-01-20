# Name


next

## Type


Function

## Syntax


next(field)

## Description


Returns the next value of the field in the partition.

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
    "code": "transactions | next(transactions.value)",
    "result": "Gets the next transaction value in sequence."
  },
  {
    "code": "ratings | next(ratings.score)",
    "result": "Access the next rating score in the list."
  },
  {
    "code": "analytics | summarize(avg(analytics.metric)) | next(analytics.metric)",
    "result": "Average of the next metric values."
  }
]
```

## Inputs

```json
[
  {
    "name": "field",
    "required": true,
    "type": "field",
    "description": "The field to retrieve the next value from."
  }
]
```

## Output

```json
{
  "type": "same as input field",
  "description": "The next value of the specified field."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/next)
