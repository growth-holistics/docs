---
title: "Reference overview"
sidebar_label: "Reference Overview"
description: "Complete language references for AML and AQL — syntax, types, functions, and error codes."
slug: /reference
hide_title: true
---

<Hero
  title="Reference"
  subtitle="Look up the exact syntax, types, functions, and error codes for AML and AQL." />

This section is pure lookup material: syntax definitions, type signatures, function specs, and error codes for AML and AQL. For conceptual guides and how-tos, see [Analytics as Code](/as-code/aml/).

## AML Reference

[AML (Analytics Modeling Language)](/reference/aml/) is the declarative language for defining your semantic layer: models, fields, datasets, relationships, dashboards, and more.

<CardGrid cols={3}>
  <Card title="Overview" href="/reference/aml/" cta="Start here">
    How the AML reference is organized and where to start.
  </Card>
  <Card title="Quick reference" href="/reference/aml/examples" cta="See examples">
    Side-by-side examples for the most common AML objects.
  </Card>
  <Card title="Model" href="/reference/aml/model">
    Table models and query models, and the properties they support.
  </Card>
  <Card title="Fields" href="/reference/aml/field">
    Dimensions and measures, with their definitions and options.
  </Card>
  <Card title="Dataset" href="/reference/aml/dataset">
    Collections of models tied together with relationships.
  </Card>
  <Card title="Dashboard" href="/reference/aml/dashboard">
    Dashboard-as-code definitions and their blocks.
  </Card>
  <Card title="Types" href="/reference/aml/types">
    The AML type system and how values are typed.
  </Card>
  <Card title="Programmable constructs" href="/reference/aml/constant">
    Constants, functions, modules, extend, and partial.
  </Card>
</CardGrid>

## AQL Reference

[AQL (Analytics Query Language)](/reference/aql/) is the expression language for querying AML models, used in metrics, filters, calculated fields, and dataset field definitions.

<CardGrid cols={3}>
  <Card title="Overview" href="/reference/aql/" cta="Start here">
    How the AQL reference is organized and where to start.
  </Card>
  <Card title="Expressions" href="/reference/aql/expression">
    Table, metric, and explore expressions, and how they evaluate.
  </Card>
  <Card title="Operators" href="/reference/aql/operator">
    Comparison, arithmetic, logical, and pipe operators.
  </Card>
  <Card title="Types" href="/reference/aql/type-index">
    Scalars, tables, dimensions, fields, and measures.
  </Card>
  <Card title="Functions" href="/reference/aql/function">
    Table, LOD, time-based, window, and inline functions.
  </Card>
  <Card title="Functions cheatsheet" href="/reference/aql/functions" cta="Scan all functions">
    Every AQL function in one scannable table.
  </Card>
  <Card title="Error reference" href="/reference/aql/error-reference">
    Error codes and how to fix them.
  </Card>
</CardGrid>
