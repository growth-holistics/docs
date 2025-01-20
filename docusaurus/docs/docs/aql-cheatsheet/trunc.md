# Name


trunc

## Type


Function

## Syntax


trunc(number, [precision])

## Description


Truncates a number to a set number of decimal places.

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
    "code": "model_a.value | trunc()",
    "result": "Truncates to an integer."
  },
  {
    "code": "5.6789 | trunc()",
    "result": "5"
  },
  {
    "code": "5.6789 | trunc(2)",
    "result": "5.67"
  },
  {
    "code": "(model_a.value - 0.234) | trunc()",
    "result": "Truncates the difference."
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
    "description": "The number to truncate."
  },
  {
    "name": "precision",
    "required": false,
    "type": "Number",
    "description": "The precision to truncate to."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Truncated number."
}
```

## Learn more

[Learn more](/as-code/reference/trunc)
