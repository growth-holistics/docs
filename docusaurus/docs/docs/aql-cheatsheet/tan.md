# Name


tan

## Type


Function

## Syntax


tan(number)

## Description


Returns the tangent of a number.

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
    "code": "model_a.angle | radians() | tan()",
    "result": "Tangent of angle in radians."
  },
  {
    "code": "pi() / 4 | tan()",
    "result": "1"
  },
  {
    "code": "(model_b.value / 8) | tan()",
    "result": "Tangent of eighth value."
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
    "description": "The angle in radians to find the tangent of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Tangent of the input angle."
}
```

## Learn more

[Learn more](/as-code/reference/tan)
