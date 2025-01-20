# Name


round

## Type


Function

## Syntax


round(number, [precision])

## Description


Rounds a number to a specified number of decimal places.

## Tags

```js
[
  "Mathematical Function"
]
```

## Examples

```json
[
  {
    "code": "model_a.value | round()",
    "result": "Rounds to the nearest integer."
  },
  {
    "code": "3.14159 | round()",
    "result": "3"
  },
  {
    "code": "3.14159 | round(2)",
    "result": "3.14"
  },
  {
    "code": "(model_a.value + 0.555) | round(2)",
    "result": "Rounds the sum to 2 decimal places."
  }
]
```

## Inputs

```json
[
  {
    "name": "number",
    "required": true,
    "type": "Number",
    "description": "The number to round."
  },
  {
    "name": "precision",
    "required": false,
    "type": "Number",
    "description": "The number of decimal places."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Rounded number."
}
```

## Learn more

[Learn more](/as-code/reference/round)
