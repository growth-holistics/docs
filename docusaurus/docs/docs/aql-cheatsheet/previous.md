# Name


previous

## Type


Function

## Syntax


previous(field)

## Description


Returns the previous value of the field in the partition.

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
    "code": "sales | previous(sales.amount)",
    "result": "Gets the previous sales amount in the ordered list."
  },
  {
    "code": "attendance | previous(attendance.count)",
    "result": "Access the previous attendance count."
  },
  {
    "code": "metrics | summarize(max(metrics.value)) | previous(metrics.value)",
    "result": "Previous maximum value from metrics."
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
    "description": "The field to retrieve the previous value from."
  }
]
```

## Output

```json
{
  "type": "same as input field",
  "description": "The previous value of the specified field."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/previous)
