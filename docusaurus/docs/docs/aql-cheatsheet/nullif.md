# Name


nullif

## Type


Function

## Syntax


nullif(expression1, expression2)

## Description


Returns NULL if two expressions are equal, otherwise it returns the first expression.

## Tags

```js
[
  "Null/Zero Handling Function"
]
```

## Examples

```json
[
  {
    "code": "sales | nullif(sales.sales_target, sales.sales_current)",
    "result": "If sales_target equals sales_current, returns NULL, else returns sales_target."
  },
  {
    "code": "sales | nullif(sales.sales_target, 10000)",
    "result": "Returns NULL if sales_target is 10000, else returns sales_target."
  },
  {
    "code": "sales | nullif(nullif(sales.sales_target, sales.sales_current), 0)",
    "result": "Combines nullif to check equality between sales_target and sales_current and zero."
  }
]
```

## Inputs

```json
[
  {
    "name": "expression1",
    "required": true,
    "type": "vary",
    "description": "The first expression to compare."
  },
  {
    "name": "expression2",
    "required": true,
    "type": "vary",
    "description": "The second expression to compare."
  }
]
```

## Output

```json
{
  "type": "vary",
  "description": "Null if the expressions are equal, otherwise the first expression."
}
```

## Learn more

[Learn more](https://docs.holistics.io/docs/expression/functions-that-handle-null-or-zero-value#nullif)
