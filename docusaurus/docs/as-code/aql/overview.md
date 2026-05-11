---
title: "AQL Overview"
description: "AQL is Holistics' purpose-built query language where metrics are first-class composable objects. It's the mechanism behind the expressive semantic layer, and the reason both AI and humans can reason from real business definitions instead of raw schema."
slug: "/as-code/aql/"
---

## The paradigm shift: metrics as first-class objects

In most BI tools, a metric is a SQL string with some metadata. Useful for slicing and grouping, but the moment you need a period comparison, a cohort, a percent-of-total, or any composition of metrics, the abstraction breaks. You fall back to writing more SQL, building more models, or copying logic into spreadsheets. This is what causes the [semantic ceiling](/docs/difference#the-semantic-ceiling).

AQL (Analytics Query Language) takes a different approach. **Metrics are first-class composable objects**, defined once, then combined, transformed, and reused. Period comparisons, level-of-detail modifiers, ratios across grains, nested aggregations: these stay inside the metric layer instead of leaking into derived tables.

This paradigm shift is what makes the semantic layer **expressive**. And expressiveness is what makes it possible for both AI and human users to reason from your governed business definitions instead of raw schema. See [Why Holistics](/docs/difference) for the structural argument, and [Why Holistics AI is reliable](/docs/ai/architecture) for how AQL specifically enables trustworthy AI analytics.

## What AQL is

AQL is both a **query language and a metric definition language**. It leverages the data semantic model defined with [AML](/as-code/aml/) to query data at a higher level of abstraction, with composable metric-based queries as the centerpiece.

With AQL, you can implement analytics use cases that are typically painful in SQL: [Percent of Total](/as-code/guides/aql-percent-of-total), [Nested Aggregations](/as-code/amql/level-of-detail#use-case-2-involving-a-higher-lod---nested-aggregation), [Level of Details](/as-code/amql/level-of-detail), period-over-period comparisons, cohort retention, running totals, all without falling back to custom SQL.

When executed, AQL compiles deterministically to SQL and works with most SQL databases. Currently supported: PostgreSQL, Amazon Redshift, Google BigQuery, Snowflake, Databricks, Microsoft SQL Server, Clickhouse, with more being added. The compiled SQL is inspectable, which makes it useful both for debugging and for building trust in AI-generated queries.

For a deeper structural argument on AQL versus SQL, see [AQL vs SQL](/as-code/aql/aql-vs-sql).

## Why AQL
In the previous version of Holistics' semantic layer (3.0), [**metrics were defined using SQL**](https://docs-v3.holistics.io/docs/model-fields#adding-measures-to-data-model). This approach had the advantage of being familiar to data analysts and addressed SQL's scalability and reusability issues. However, our experience with common yet more advanced analytics use cases—such as [time comparisons](/as-code/reference/metric-function#time-based-functions) and metrics with varied [Level of Details](/as-code/amql/level-of-detail)—reveals that the effort required is still not ideal.

To solve those use cases, instead of working directly with the SQL definition of a metric, users often need to return to [build additional models and datasets](https://www.holistics.io/blog/metrics-deserve-better-composition/#use-case-metric-with-nested-aggregation) as a foundation for the metric to function properly. This not only increases the maintenance burden for data analysts but also requires business users to remember to use the correct dataset for each specific use case. This adds mental friction to the adoption of self-service analytics.

The root cause of the problem is due to the [limitation of SQL in terms of composability](https://www.holistics.io/blog/metrics-deserve-better-composition/#composition-in-sql). Ideally, we want a solution where metrics can be **easily composed** to solve common analytics use cases above, **without the need to constantly go back to SQL** to build additional models and datasets. It should be **simple enough** that even more savvy business users can use. Yet, it needs to be able to **compile to SQL** to fit with Holistics' SQL-based approach. **AQL was conceived as that ideal solution.**

## Design principles

* **Locality**: Common metrics-based analytics use cases can be done **locally within the metric definition**, without the need to modify the underlying data models and datasets using custom SQL.
* **Composability**: Metrics logic can be [broken down into smaller components and incrementally composed](/as-code/reference/pipe). This enhances maintainability and reusability.
* **Built-in analytical abilities**: Most common metrics analytics use case can be usually done using a [single pre-built AQL function](/as-code/reference/metric-function), while more complex ones can be easily composed from a few functions.
* **Instant feedback**: Robust type system and IDE should allow faster feedback loop during development compared to SQL.
* **Query performance**: Semantic understanding of the metrics should allow more [fine-grained performance optimization](/docs/aggregate-awareness).
* **Complement, not a replacement of SQL**: AQL is not designed to replace SQL, but as a tool to cover [SQL's gap](https://www.holistics.io/blog/metrics-deserve-better-composition/#composition-in-sql) when it comes to metrics.

## Documentation Structure

AQL documentation are organized into the following sections:

- **AQL (Querying Language)**: Basic overview and introduction to AQL
- **AQL Components**: Reference pages for the low-level building blocks of AQL
- **AQL Metrics**: High-level overview of Metrics in AQL
- **AQL Functions**: Reference pages for analytical functions supported in AQL
- **Use Cases**: List of specific use cases that can be solved using AQL


## Useful links

To quickly get used to AQL, we suggest you checking out the following pages:

- [Getting Started with AQL](/as-code/aql/getting-started): Instructions on how to set up AQL and a short tutorial on basic capabilities of the language
<!-- - [Learning AQL](/as-code/amql/aql-learning): More in-depth guides that teaches the core concepts of AQL -->

- [AQL Expressions](/as-code/reference/expression): For a basic understanding of AQL syntax
- [AQL Metrics by Examples](/as-code/amql/metrics-by-example): For more concrete examples of AQL metrics in real scenarios

Other useful links:
- [AQL Functions](/as-code/reference/function)
- [AQL Operators](/as-code/reference/operator)
- [AQL Types](/as-code/reference/type-index)
