# Name


floor

## Type


Function

## Syntax


floor(number)

## Description


Rounds a number down to the nearest integer.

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
    "code": "model_a.value | floor()",
    "result": "Floored values of the column."
  },
  {
    "code": "5.9 | floor()",
    "result": "5"
  },
  {
    "code": "(model_b.value + 2.75) | floor()",
    "result": "Floors the sum values."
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
    "description": "The number to round down."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Floor of the input number."
}
```

## Learn more

[Learn more](/as-code/reference/floor)
