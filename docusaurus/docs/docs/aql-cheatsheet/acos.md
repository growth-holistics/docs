# Name


acos

## Type


Function

## Syntax


acos(number)

## Description


Returns the arccosine of a number.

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
    "code": "model_a.cos_value | acos()",
    "result": "Inverse cosine values."
  },
  {
    "code": "cos(pi()) | acos()",
    "result": "3.141592653589793"
  },
  {
    "code": "(model_b.value / 10) | acos()",
    "result": "Arccos of scaled values."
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
    "description": "The cosine value to find the arccosine of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Arccosine of the number."
}
```

## Learn more

[Learn more](/as-code/reference/acos)
