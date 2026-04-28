---
title: "How Holistics works"
description: "Holistics is a thin client on top of your SQL data warehouse, with two structural layers added on top: an expressive semantic layer (AQL/AML) and analytics-as-code infrastructure."
---

If you want the design argument behind this architecture, read [Why Holistics](/docs/difference) first.

## Architecture in one paragraph

Holistics is a **thin client on top of your SQL data warehouse**. We don't store or process your raw data — your warehouse does. What Holistics adds are two structural layers on top: an [**expressive semantic layer**](/as-code/aql/) where business logic lives as composable code objects, and an [**analytics-as-code infrastructure**](/docs/analytics-as-code/) where every definition is version-controlled, reviewable, and promotable. Everything else (dashboards, AI, embedding, self-service) runs on top of those two layers.

<img alt="How Holistics fits in your Data Stack" title="" src="https://cdn.holistics.io/docs/Intro/holistics_fit_data_stack.jpg" />

## Holistics connects directly to your SQL warehouse

Holistics requires a SQL database. Ideally this is a SQL data warehouse (Snowflake, BigQuery, Redshift, Databricks, Postgres, etc.); in some cases you can connect directly to a production database.

When a user runs an exploration, asks the AI a question, or loads a dashboard, Holistics builds a SQL query and executes it against your warehouse. The result set is then formatted and visualized. Because all heavy lifting happens in the warehouse, you get to use the storage and processing capacity you already pay for, and your raw data never leaves your system. See [Data security](/docs/security-compliance/data-security#does-holistics-store-my-data) for details.

Holistics is the BI / semantic layer in your stack. For transformation, it integrates natively with [dbt](/docs/dbt-integration); for ingestion, use whatever EL/ETL tool you already run.

## The semantic layer is where business logic lives

Unlike SQL-to-chart BI tools where users write queries and turn results into charts, Holistics introduces a **semantic layer** between the warehouse and the people (and AI) that consume data.

In the semantic layer:

- **[AML (Analytics Modeling Language)](/as-code/aml/)** is a typed language purpose-built for analytics modeling. Models, dimensions, measures, datasets, and relationships are first-class language constructs (not the YAML key-value structures most BI tools use), and modules, extends, and constants keep code DRY at scale. See [AML vs YAML](/as-code/aml-vs-yaml) for the structural contrast.
- **[AQL (Analytics Query Language)](/as-code/aql/)** is how metrics get defined and queried. Metrics are composable, first-class objects, not SQL strings, so logic like period comparisons, cohort retention, and ratios across grains stays *inside* the semantic layer instead of leaking into derived tables and spreadsheets. See [AQL vs SQL](/as-code/aql/aql-vs-sql) for the structural contrast.

When a user asks a question (through drag-and-drop, through AQL, or through Holistics AI), the request is resolved against the semantic layer, compiled to native SQL, and executed against your warehouse.

![](https://media.holistics.io/2fe4ecff-modeling-how-it-works.png)

This is the foundation that makes AI reliable: AI reasons from the same composable definitions humans use, not from raw schema. See [Why Holistics AI is reliable](/docs/ai/architecture) for the full mechanism.

## Everything is code, governed by Git

Every definition is stored as code in a Git repository: models, metrics, datasets, dashboards, relationships, permissions. This is the second structural foundation.

That means:

- **Branches** for in-progress work
- **Pull requests** for review and approval
- **Validation** at compile time, before code merges
- **Environments** to promote changes from dev to staging to prod
- **History** for every change: who, when, and why
- **Inspectable compiled SQL** so engineers can see exactly what runs

You can edit through the GUI or write code directly in [AML Studio](/docs/development/aml-studio) — both write to the same code base. See [Version Control with Git](/docs/git-version-control/) and the [Analytics-as-Code overview](/docs/analytics-as-code/) for details.

## End-to-end workflow

A typical Holistics workflow has five steps:

1. **Connect.** Connect Holistics to your SQL data warehouse. See [Connect Database](/docs/connect/).
2. **Model.** Data teams define the semantic layer in code (models, datasets, metrics, relationships) using AML and AQL. See [Semantic Layer & Modeling](/docs/modeling/).
3. **Govern.** Changes go through Git: branch, develop, review, merge, promote. See [Analytics-as-Code](/docs/analytics-as-code/).
4. **Explore.** Business users explore the governed semantic layer through drag-and-drop, dashboards, or natural-language questions to [Holistics AI](/docs/ai). The same governed definitions back all three.
5. **Share.** Distribute insights through dashboards, scheduled deliveries, or [embedded analytics](/embedded/). The same semantic layer powers customer-facing surfaces too.

<img alt="Holistics Workflow" title="" src="https://cdn.holistics.io/docs/Intro/Holistics_mechanism_edited.jpg" width="2000" height="1017" />

## What's next

- **[Key concepts](/docs/key-concepts)** — the core abstractions and terminology
- **[Open semantic layer](/docs/open-semantic-layer)** — query the semantic layer from notebooks, internal apps, or AI agents
- **[Walkthrough tutorial](/tutorials/getting-started)** — build something hands-on
