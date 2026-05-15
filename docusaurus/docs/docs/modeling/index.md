---
title: "AML & Semantic Layer"
slug: /docs/modeling/
description: "The semantic layer is where business logic lives as code. This section covers building it: connecting your warehouse, defining models and relationships in AML, curating datasets, and the patterns that keep modeling DRY."
---

The **semantic layer** is the layer between your warehouse and everything that consumes data -- dashboards, AI, embedded analytics, self-service. It's where models, dimensions, measures, datasets, and relationships are defined as composable code objects, and it's the substrate the rest of Holistics reasons from.

Holistics's semantic layer is written in **[AML](/as-code/aml/)**, a typed language purpose-built for analytics modeling: first-class language constructs for models, datasets, and relationships, not YAML key-value structures. The companion query language **[AQL](/as-code/aql/)** queries the semantic layer; it gets its own section.

![Holistics architecture: source, modeling, execution, consumption](https://media.holistics.io/2fe4ecff-modeling-how-it-works.png)

## What's in this section

The flow runs setup → language → building blocks → patterns → operations:

- **[Connect Database](/docs/connect/connect)**: plumb your warehouse so models have something to read from.
- **[AML Overview](/as-code/aml/)**, **[Why AML vs YAML](/as-code/amql/aml-vs-yaml)**, **[Design Principles](/as-code/amql/design-principles)**: the language itself.
- **[Build Data Models](/docs/data-model)** and **[Relationships](/docs/relationships)**: the atoms. Tables become models; foreign keys become declarative relationships.
- **[Build Datasets](/docs/datasets/dataset)**: the unit of self-service. A dataset curates models into something business users can explore.
- **[Modeling Patterns](/docs/modeling/modeling-patterns/)** and **[Aggregate Awareness](/docs/aggregate-awareness/overview)**: higher-level structures.
- **[AML Reusability](/as-code/aml/reusability-overview)**: constants, functions, modules, extends, partials. The language features that keep large models DRY.
- **[Date & Time](/docs/datetimes/timezones)**, **[Joins](/docs/joins/how-joins-work)**, **[Best Practices](/best-practices/modeling/intro)**: operational knowledge for production semantic layers.

## Where to start

- **New to Holistics?** Start with [Connect Database](/docs/connect/connect), then [Build Data Models](/docs/data-model).
- **Coming from YAML-based tools?** Read [Why AML vs YAML](/as-code/amql/aml-vs-yaml) first.
- **Migrating from Looker?** See the [Looker migration guide](/docs/from-others/looker/migration-guide).
