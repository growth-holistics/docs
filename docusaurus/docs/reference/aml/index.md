---
title: 'AML Reference'
slug: '/reference/aml/'
description: "Syntax, types, and object definitions for the Analytics Modeling Language."
hide_title: true
---

<Hero
  title="AML Reference"
  subtitle="Syntax, types, and object-by-object details for the Analytics Modeling Language." />

This is the reference for AML: the syntax, the types, the object-by-object details. Use it to look something up.

For *concepts* (what AML is for, design principles, reusability patterns, and how it fits with AQL), head to [AML Overview](/as-code/aml/) in the Documentation section.

## How this section is organized

AML is a declarative language for defining semantic models. The reference is grouped by object type and by language feature, mirroring the sidebar.

## Core objects

The building blocks you'll define most often: models and their fields, datasets, and dashboards.

### Models and fields

<CardGrid cols={3}>
  <Card title="Model" href="/reference/aml/model" cta="Reference">
    Define table models and query models, the foundation of every semantic model.
  </Card>
  <Card title="Table model" href="/reference/aml/table-model" cta="Reference">
    Models backed by database tables or views.
  </Card>
  <Card title="Query model" href="/reference/aml/query-model" cta="Reference">
    Models defined by a SQL query rather than a single table.
  </Card>
  <Card title="Persistence" href="/reference/aml/persistence" cta="Reference">
    Materialize model queries as tables for faster reads.
  </Card>
  <Card title="Fields" href="/reference/aml/field" cta="Reference">
    Dimensions and measures defined inside models.
  </Card>
</CardGrid>

### Datasets

<CardGrid cols={2}>
  <Card title="Dataset" href="/reference/aml/dataset" cta="Reference">
    Collections of models wired together with relationships.
  </Card>
  <Card title="Dataset fields" href="/reference/aml/dataset-field" cta="Reference">
    Cross-model dimensions and metrics that live on the dataset.
  </Card>
  <Card title="PreAggregate" href="/reference/aml/pre-aggregate" cta="Reference">
    Map model fields to pre-aggregated tables for faster queries.
  </Card>
  <Card title="Relationship" href="/reference/aml/relationship" cta="Reference">
    How models join together inside a dataset.
  </Card>
</CardGrid>

### Dashboards

<CardGrid cols={2}>
  <Card title="Dashboard" href="/reference/aml/dashboard" cta="Reference">
    Dashboard definitions as code.
  </Card>
  <Card title="Dashboard blocks" href="/reference/aml/dashboard-blocks" cta="Reference">
    TextBlock, VizBlock, FilterBlock, and DateDrillBlock.
  </Card>
  <Card title="Dashboard interactions" href="/reference/aml/dashboard-interactions" cta="Reference">
    DateDrillInteraction and CustomMapping for cross-block behavior.
  </Card>
  <Card title="CanvasLayout" href="/reference/aml/canvas-layout" cta="Reference">
    Block positioning and mobile layout.
  </Card>
  <Card title="Theme" href="/reference/aml/theme" cta="Reference">
    PageTheme, BlockTheme, and VizTheme for styling dashboards.
  </Card>
</CardGrid>

## Language features

The constructs that make AML composable and reusable: types, functions, modules, and the tools for sharing logic across objects.

<CardGrid cols={3}>
  <Card title="Types" href="/reference/aml/types" cta="Reference">
    The AML type system.
  </Card>
  <Card title="Constant" href="/reference/aml/constant" cta="Reference">
    Reusable constant values.
  </Card>
  <Card title="Function" href="/reference/aml/func" cta="Reference">
    User-defined functions.
  </Card>
  <Card title="Module" href="/reference/aml/module" cta="Reference">
    Organize and import definitions across files.
  </Card>
  <Card title="Extend" href="/reference/aml/extend" cta="Reference">
    Inherit and override object properties.
  </Card>
  <Card title="Partial" href="/reference/aml/partial" cta="Reference">
    Composable object fragments you can mix in.
  </Card>
  <Card title="If-else" href="/reference/aml/if-else" cta="Reference">
    Conditional logic in definitions.
  </Card>
  <Card title="String interpolation" href="/reference/aml/string-interpolation" cta="Reference">
    Build dynamic string values.
  </Card>
  <Card title="User attributes and variables" href="/reference/aml/user-attributes-and-variables" cta="Reference">
    Runtime context from users and Git environments.
  </Card>
</CardGrid>

## Quick start

If you're new to AML:

- [Examples](/reference/aml/examples): side-by-side code examples for common objects
- [Model](/reference/aml/model) → [Fields](/reference/aml/field) → [Dataset](/reference/aml/dataset): the core modeling path

## See also

- [AML Overview](/as-code/aml/): conceptual introduction and design principles
- [AQL Reference](/reference/aql/): the query language that runs on top of AML models
- [Reusability Guide](/as-code/aml/reusability-guide): patterns for composing and reusing AML code
