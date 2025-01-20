# Name


ln

## Type


Function

## Syntax


ln(number)

## Description


Returns the natural logarithm (base e) of a number.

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
    "code": "model_a.value | ln()",
    "result": "Natural logarithm values of the column."
  },
  {
    "code": "e() | ln()",
    "result": "1"
  },
  {
    "code": "(model_b.value * 10) | ln()",
    "result": "Natural log of scaled values."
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
    "description": "The number to find the natural log of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Natural logarithm of the number."
}
```

## Learn more

[Learn more](/as-code/reference/ln)
