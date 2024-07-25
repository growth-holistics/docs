---
title: "AQL Overview"
sidebar_label: "AQL Overview"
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
* [Getting Started with AQL](/as-code/aql/getting-started): Instructions on how to set up AQL and a short tutorial on basic capabilities of the language
* [Learning AQL](/as-code/amql/aql-learning): More in-depth guides that teaches the core concepts of AQL
* AQL Reference: sections that give detailed reference about different components of AQL such as:
    * [AQL Expressions](/as-code/reference/expression)
    * [AQL Functions](/as-code/reference/function)
    * [AQL Operators](/as-code/reference/operator)
    * [AQL Types](/as-code/reference/type-index)
* Analytic Use Cases: Analytic use cases that leverages AQL's power
    * [Percent of Total](/as-code/guides/aql-percent-of-total)
    * [Cohort Analysis](/as-code/guides/aql-cohort-analysis)

## Where to go next
To get started with AQL, please follow the documentation at [Getting Started with AQL](/as-code/aql/getting-started). To learn more about AQL, please read [Learning AQL](/as-code/amql/aql-learning).
