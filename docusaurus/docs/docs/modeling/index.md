---
title: "AML & Semantic Layer"
slug: /docs/modeling/
description: "The semantic layer is where business logic lives as code. This section covers building it: connecting your warehouse, defining models and relationships in AML, curating datasets, and the patterns that keep modeling DRY."
hide_title: true
---

<Hero
  title="AML & Semantic Layer"
  subtitle="Define your business logic once, as code, and let every dashboard, dataset, and AI agent reason from the same governed models." />

The **semantic layer** is the layer between your warehouse and everything that consumes data (dashboards, AI, embedded analytics, self-service). It's where models, dimensions, measures, datasets, and relationships are defined as composable code objects, and it's the substrate the rest of Holistics reasons from.

## How it fits together

Holistics's semantic layer is written in AML, a typed language purpose-built for analytics modeling. The diagram below shows where it sits: between your data sources and everything that consumes data.

<Columns>
<div>

The semantic layer is written in **[AML](/as-code/aml/)**, a typed language purpose-built for analytics modeling: first-class language constructs for models, datasets, and relationships, not YAML key-value structures.

The companion query language **[AQL](/as-code/aql/)** queries the semantic layer, and it gets its own section.

</div>
<div>

<img alt="Holistics architecture: source, modeling, execution, consumption" title="How modeling works in Holistics" src="https://media.holistics.io/2fe4ecff-modeling-how-it-works.png" width="1181" height="411" />

</div>
</Columns>

## What's in this section

The flow runs setup → language → building blocks → patterns → operations.

### Set up and learn the language

Plumb your warehouse, then get to know AML before you start modeling.

<CardGrid cols={2}>
  <Card title="Connect a database" href="/docs/connect/" cta="Connect your warehouse">
    Plumb your warehouse so your models have something to read from.
  </Card>
  <Card title="AML overview" href="/as-code/aml/" cta="Learn the language">
    The typed modeling language behind the semantic layer.
  </Card>
  <Card title="Why AML vs YAML" href="/as-code/amql/aml-vs-yaml">
    Why a real language beats schemaless key-value configs for modeling.
  </Card>
  <Card title="Design principles" href="/as-code/amql/design-principles">
    The thinking that shaped how AML is structured.
  </Card>
</CardGrid>

### Building blocks

The atoms of the semantic layer: models, relationships, and the datasets that make them self-service.

<CardGrid cols={3}>
  <Card title="Build data models" href="/docs/data-model" cta="Define models">
    Turn warehouse tables into models with dimensions and measures.
  </Card>
  <Card title="Relationships" href="/docs/relationships" cta="Connect models">
    Foreign keys become declarative relationships between models.
  </Card>
  <Card title="Build datasets" href="/docs/datasets" cta="Curate for self-service">
    A dataset curates models into something business users can explore.
  </Card>
</CardGrid>

### Patterns and reuse

Higher-level structures and the language features that keep large models DRY.

<CardGrid cols={3}>
  <Card title="Modeling patterns" href="/docs/modeling-patterns" cta="See the patterns">
    Higher-level structures for organizing real-world semantic layers.
  </Card>
  <Card title="Aggregate awareness" href="/docs/aggregate-awareness" cta="Speed up queries">
    Route queries to pre-aggregated tables transparently for performance.
  </Card>
  <Card title="AML reusability" href="/as-code/aml/reusability-overview" cta="Stay DRY">
    Constants, functions, modules, extends, and partials for large models.
  </Card>
</CardGrid>

### Operations

Operational knowledge for running a semantic layer in production.

<CardGrid cols={3}>
  <Card title="Date & time" href="/docs/datetimes/timezones" cta="Handle timezones">
    How Holistics handles timezones and date logic across your models.
  </Card>
  <Card title="Joins" href="/docs/joins/how-joins-work" cta="Understand joins">
    How joins work under the hood when models come together.
  </Card>
  <Card title="Best practices" href="/best-practices/modeling/intro" cta="Read the guide">
    Production-grade conventions for a maintainable semantic layer.
  </Card>
</CardGrid>

## Where to start

Pick the path that matches where you're coming from.

<CardGrid cols={3}>
  <Card title="New to Holistics?" href="/docs/connect/" cta="Connect, then model">
    Start with Connect a database, then move on to Build data models.
  </Card>
  <Card title="Coming from YAML tools?" href="/as-code/amql/aml-vs-yaml" cta="Read the comparison">
    Read Why AML vs YAML first to see what changes.
  </Card>
  <Card title="Migrating from Looker?" href="/docs/from-others/looker/migration-guide" cta="See the guide">
    The Looker migration guide maps LookML concepts onto Holistics.
  </Card>
</CardGrid>
