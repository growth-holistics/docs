# Name


log10

## Type


Function

## Syntax


log10(number)

## Description


Returns the base 10 logarithm of a number.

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
    "code": "model_a.value | log10()",
    "result": "Base 10 logarithm values."
  },
  {
    "code": "100 | log10()",
    "result": "2"
  },
  {
    "code": "(model_b.value + 50) | log10()",
    "result": "Logarithm of incremented values."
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
    "description": "The number to find the log base 10 of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Base 10 logarithm of the number."
}
```

## Learn more

[Learn more](/as-code/reference/log10)
