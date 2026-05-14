---
title: "The pipe operator"
description: "The pipe operator (|) chains AQL expressions left-to-right. It's the single biggest thing that makes AQL read differently from SQL."
slug: /as-code/aql/learn/pipe
sidebar_label: "Pipe Operator"
---

The pipe operator `|` takes whatever's on the left and passes it as the first argument to whatever's on the right. It's the main way you compose AQL.

```aml
// These two are equivalent:
users | avg(users.age)
avg(users, users.age)
```

:::tip Try it interactively
Practice in the AQL Playground: [Pipe (1)](https://play.amql.org/learn/pipe) · [Pipe (2)](https://play.amql.org/learn/pipe-2).
:::

## Why it matters

SQL forces one shape: `SELECT ... FROM ... WHERE ... GROUP BY ...`. AQL doesn't. You break a query into small steps and chain them, so the code reads in the same order you think about it: start with a table, narrow it down, aggregate.

## Example

Say you want **total order value for Singapore**. You need two steps:

- [`filter()`](/reference/filter) — keep only Singapore orders.
- [`sum()`](/reference/aggregator-functions#sum) — add up the totals.

With pipes:

```aml
orders
| filter(orders.country = 'Singapore')
| sum(orders.total_value)
```

Read it top to bottom: *take orders, keep only Singapore, sum the totals*. Each pipe feeds its left side into the next function's first argument.

Without pipes you'd write the same thing inside-out:

```aml
// Same query, harder to read
sum(filter(orders, orders.country = 'Singapore'), orders.total_value)
```

## When pipes shine

- Long chains (3+ steps) — readable top-to-bottom instead of nested.
- Reusable fragments — `users | filter(users.is_active)` can be a building block.
- Debugging — comment out a single line to see the intermediate result.

For the full signature and edge cases, see the [pipe reference](/reference/pipe).

## Next

→ [Filtering](/as-code/aql/learn/filtering) — `where()` vs `filter()`, and when each one applies.
