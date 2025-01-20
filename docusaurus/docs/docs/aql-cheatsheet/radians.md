# Name


radians

## Type


Function

## Syntax


radians(degrees)

## Description


Converts degrees to radians.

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
    "code": "180 | radians()",
    "result": "3.141592653589793"
  },
  {
    "code": "model_a.angle | radians()",
    "result": "Converts degrees to radians."
  },
  {
    "code": "(model_b.degrees / 2) | radians()",
    "result": "Conversion of halved angles."
  }
]
```

## Inputs

```json
[
  {
    "name": "degrees",
    "required": true,
    "type": "Number",
    "description": "The angle in degrees to convert."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Angle in radians."
}
```

## Learn more

[Learn more](/as-code/reference/radians)
