---
title: "Tables and rows"
description: "AQL operates on tables, one row at a time. Understanding the 'current row' is the foundation for everything else."
slug: /as-code/aql/learn/tables-and-rows
sidebar_label: "Tables and Rows"
---

AQL is a data query language. Like SQL or Excel, it operates on **tables** — collections of rows, where each row has columns. Before we touch any function, it helps to be precise about what AQL is actually doing as it reads your data.

<VideoPlayer src="https://cdn.holistics.io/docs/as-code/concepts/row/table.mp4" />

:::tip Try it interactively
Practice in the AQL Playground: [Metric Expressions](https://play.amql.org/learn/metric-expressions).
:::

## The current row

Unlike Excel, you can't point at a single cell. The smallest thing AQL works on is a **row**. When AQL processes a table, it walks through the rows one at a time. The row it's currently looking at is called the **current row**.

<VideoPlayer src="https://cdn.holistics.io/docs/as-code/concepts/row/iteration2.mp4" />

Inside that row, you can refer to columns by name: `order_items.quantity` is "the quantity column of whatever row I'm on right now".

## Iteration

The walk-through-the-rows process is called **iteration**. Most AQL functions iterate:

- [`select`](/reference/select) — walks rows, produces a new table with the columns you ask for.
- [`filter`](/reference/filter) — walks rows, keeps only the ones matching a condition.
- [`sum`](/reference/aggregator-functions#sum) — walks rows, adds up a column into one number.

Whenever you pass an expression to one of these, that expression is evaluated *once per row*.

## Row-level expressions

An expression that runs in the context of a row is a **row-level expression**. You'll see them in three places:

1. **Inside iteration functions** — the second argument to `select()`, `filter()`, etc.
2. **[Dimension](/reference/type-dimension) definitions** — evaluated per row of the model.
3. **[Measure](/reference/type-measure) usage** — when a measure shows up in a report alongside dimensions, it's evaluated per row of the result.

## Next

→ [The pipe operator](/as-code/aql/learn/pipe) — how AQL chains operations together.
