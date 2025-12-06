---
title: 'Pipe Operator (|)'
description: 'AQL Syntax: chain expressions together'
---

:::tip Knowledge Checkpoint
This documentation assumes you are familiar with the following concepts:
- [Expressions](/as-code/reference/expression)
:::

## Definition

Pipe operator (`|`) in AQL is a syntactic construct that allows for a more readable and intuitive way to chain expressions/function calls. The below 2 are equivalent:
```aml
users | avg(users.age)
avg(users, users.age)
```

The part before the pipe is fed into the function behind the pipe as the first argument. 

Unlike SQL, where the whole query requires to be a fixed pattern (select...from...where...group by...), AQL allows a query to be broken down into smaller components joined by the "pipe operator". This syntax allows for a more natural way to map user's mental model to the resulting query.


## Syntax

```aml
expression | function_call(arg1, arg2) // pipe syntax
function_call(expression, arg1, arg2) // non-pipe syntax
```

## Example

Suppose we have a dataset with the following setup:

```aml
Dataset ecommerce {
  models: [orders]
}
Model orders {
  dimension country {}
  dimension total_value {}
}
```

And we want to calculate the **total sales of Singapore.** We will use the two functions, `filter()` and `sum()`

```aml
filter(table_expr, filter condition) // -> Table
sum(table_expr, field_ref) // -> Number
```

These two functions accept a `Table` as their first argument.

We then write a pipeline to calculate the number above:

```aml
orders | filter(orders.country = 'Singapore') | sum(orders.total_value)
```

- Model `orders` is passed into `filter()`’s first argument. `filter()` apply the condition on it, and produce a new Table (let’s call it `filtered_orders`)
- Table  `filtered_orders` is then piped into `sum()`'s first argument, and the function produces the final result.

The above pipe version is easier to read than the non-pipe version:

```aml
sum(filter(orders, orders.country = 'Singapore'), orders.total_value)
```
