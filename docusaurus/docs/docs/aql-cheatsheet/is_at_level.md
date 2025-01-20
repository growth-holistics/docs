# Name


is_at_level

## Type


Function

## Syntax


is_at_level(dimension)

## Description


Returns true if the LoD context contains the specified dimension.

## Tags

```js
[
  "Miscellaneous Function"
]
```

## Examples

```json
[
  {
    "code": "regions | is_at_level(regions.city)",
    "result": "Returns true if the dimension level is city."
  },
  {
    "code": "regions | is_at_level(regions.country)",
    "result": "Returns true if the dimension level is country."
  },
  {
    "code": "users | select(case(when: is_at_level(users.email), then: 1, else: 0))",
    "result": "Returns 1 if users.email is active, otherwise 0."
  }
]
```

## Inputs

```json
[
  {
    "name": "dimension",
    "required": true,
    "type": "dimension",
    "description": "The dimension to check in the LoD context."
  }
]
```

## Output

```json
{
  "type": "truefalse",
  "description": "True if the specified dimension is active, false otherwise."
}
```

## Learn more

[Learn more](https://docs.holistics.io/docs/expression/miscellaneous-functions#is_at_level)
