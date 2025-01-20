# Name


cot

## Type


Function

## Syntax


cot(number)

## Description


Returns the cotangent of a number.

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
    "code": "model_a.angle | radians() | cot()",
    "result": "Cotangent of angle in radians."
  },
  {
    "code": "pi() / 4 | cot()",
    "result": "1"
  },
  {
    "code": "(model_b.value / 6) | cot()",
    "result": "Cotangent of sixth value."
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
    "description": "The angle in radians to find the cotangent of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Cotangent of the input angle."
}
```

## Learn more

[Learn more](/as-code/reference/cot)
