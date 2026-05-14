---
title: 'AQL Reference'
slug: '/reference/aql'
description: "Signatures, grammar, and per-function details for the Analytics Query Language."
---

This is the reference for AQL: the signatures, the grammar, the function-by-function details. Use it to look something up.

For *concepts* -- what AQL is for, how metrics work, how to think about Level of Detail, time comparisons, the order of operations -- head to [AQL & Metrics](/as-code/aql/overview) in the Documentation section.

## How this section is organized

AQL has a small grammar and a large function library. The sidebar reflects that:

- **[AQL Expressions](/reference/aql/expression)** -- the three kinds of expression you can write: table, metric, and explore.
- **[Operators](/reference/aql/operator)** -- `==`, `+`, `between`, `like`, `is null`, and the rest.
- **[Pipe](/reference/aql/pipe)** -- the `|` that chains functions together.
- **[AQL Types](/reference/aql/type-index)** -- the type system: scalars, tables, dimensions, fields, measures.
- **[Functions](/reference/aql/function)** -- the function library, grouped by category.

## Quick lookup

If you already know what you're looking for:

- [Functions cheatsheet](/reference/aql/functions) -- every function in one scannable table.
- [Operators cheatsheet](/reference/aql/operators) -- every operator with examples.

## See also

- [AQL & Metrics](/as-code/aql/overview) -- conceptual guides and learning material
- [AML Reference](/reference/aml/model) -- the modeling DSL that AQL queries against
