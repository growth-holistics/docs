# Name


asin

## Type


Function

## Syntax


asin(number)

## Description


Returns the arcsine of a number.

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
    "code": "model_a.sin_value | asin()",
    "result": "Inverse sine values."
  },
  {
    "code": "sin(pi() / 2) | asin()",
    "result": "1.5707963267948966"
  },
  {
    "code": "(-0.5) | asin()",
    "result": "Arcsine of -0.5"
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
    "description": "The sine value to find the arcsine of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Arcsine of the number."
}
```

## Learn more

[Learn more](/as-code/reference/asin)
