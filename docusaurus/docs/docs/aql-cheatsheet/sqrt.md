# Name


sqrt

## Type


Function

## Syntax


sqrt(number)

## Description


Returns the square root of a number.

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
    "code": "model_a.value | sqrt()",
    "result": "Square root of the column values."
  },
  {
    "code": "16 | sqrt()",
    "result": "4"
  },
  {
    "code": "model_a.value | abs() | sqrt()",
    "result": "Square root of absolute values."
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
    "description": "The number to find the square root of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Square root of the input number."
}
```

## Learn more

[Learn more](/as-code/reference/sqrt)
