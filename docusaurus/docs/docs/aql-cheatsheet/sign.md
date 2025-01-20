# Name


sign

## Type


Function

## Syntax


sign(number)

## Description


Returns the sign of a number: 1 if positive, -1 if negative, 0 if zero.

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
    "code": "model_a.value | sign()",
    "result": "Signs of the values in the column."
  },
  {
    "code": "(-5) | sign()",
    "result": "-1"
  },
  {
    "code": "(model_b.value - 10) | sign()",
    "result": "Signs after subtraction."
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
    "description": "The number to find the sign of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Sign of the input number."
}
```

## Learn more

[Learn more](/as-code/reference/sign)
