# Name


coalesce

## Type


Function

## Syntax


coalesce(expression1, [expression2, ...])

## Description


Returns the first non-null value in a list.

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
    "code": "payments | coalesce(payments.yearly_payment)",
    "result": "Returns the yearly payment if not NULL."
  },
  {
    "code": "payments | coalesce(payments.yearly_payment, payments.quarterly_payment)",
    "result": "Returns yearly payment if not NULL, else quarterly payment."
  },
  {
    "code": "payments | coalesce(payments.yearly_payment, payments.quarterly_payment, payments.monthly_payment)",
    "result": "Returns first non-null value from yearly, quarterly or monthly payment."
  },
  {
    "code": "payments | coalesce(coalesce(payments.yearly_payment, payments.quarterly_payment), 0)",
    "result": "Combines coalesce with a default zero, returns first non-null value, else zero."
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
    "description": "The first expression to evaluate."
  },
  {
    "name": "[expression2, ...]",
    "required": false,
    "type": "vary",
    "description": "Additional expressions to evaluate in order."
  }
]
```

## Output

```json
{
  "type": "vary",
  "description": "The first non-null value from the list of inputs."
}
```

## Learn more

[Learn more](https://docs.holistics.io/docs/expression/functions-that-handle-null-or-zero-value#coalesce)
