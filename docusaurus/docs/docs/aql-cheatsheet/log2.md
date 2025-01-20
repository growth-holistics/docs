# Name


log2

## Type


Function

## Syntax


log2(number)

## Description


Returns the base 2 logarithm of a number.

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
    "code": "model_a.value | log2()",
    "result": "Base 2 logarithm values."
  },
  {
    "code": "256 | log2()",
    "result": "8"
  },
  {
    "code": "(model_b.value * 4) | log2()",
    "result": "Logarithm of multiplied values."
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
    "description": "The number to find the log base 2 of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Base 2 logarithm of the number."
}
```

## Learn more

[Learn more](/as-code/reference/log2)
