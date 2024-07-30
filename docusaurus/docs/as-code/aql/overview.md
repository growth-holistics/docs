---
title: "AQL Overview"
description: "AQL (Analytical Querying Language) is Holistics' metrics-based query language."
slug: "/as-code/aql/"
---

## Introduction

AQL (Analytical Querying Language) is both a **query language and a metric definition language**. It leverages the data semantic model defined with AML to allow you to query your data in a higher abstraction manner, especially composing and reusing **metric-based queries**.

With AQL, you can quickly implement analytics use cases that are typically complicated in SQL. Things like [Percent of Total](/as-code/guides/aql-percent-of-total), [Nested Aggregations](/as-code/amql/level-of-detail#use-case-2-involving-a-higher-lod---nested-aggregation), [Level of Details](/as-code/amql/level-of-detail), among other things.

AQL is designed based on [Metrics-centric Thinking](https://community.holistics.io/t/the-ideal-semantic-layer-and-metric-centric-paradigm-blog-post/1507) paradigm. In AQL, **metrics are elevated to first-class status**, which means they can be defined, manipulated and reused, independently from tables and models.

When executed, AQL compiles to SQL and thus works with most databases that use SQL. Currently supported databases are PostgreSQL, Amazon Redshift, Google BigQuery, Snowflake, Databricks, Microsoft SQLServer, Clickhouse; and more are being added.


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