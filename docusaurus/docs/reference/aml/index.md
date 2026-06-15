---
title: 'AML Reference'
slug: '/reference/aml/'
description: "Syntax, types, and object definitions for the Analytics Modeling Language."
---

This is the reference for AML: the syntax, the types, the object-by-object details. Use it to look something up.

For *concepts* (what AML is for, design principles, reusability patterns, and how it fits with AQL), head to [AML Overview](/as-code/aml/) in the Documentation section.

## How this section is organized

AML is a declarative language for defining semantic models. The sidebar groups by object type and language feature:

### Core objects

- **[Model](/reference/aml/model)**: define table models and query models
  - **[Table Model](/reference/aml/table-model)**: models backed by database tables/views
  - **[Query Model](/reference/aml/query-model)**: models defined by SQL queries
  - **[Persistence](/reference/aml/persistence)**: materialize model queries as tables
- **[Fields](/reference/aml/field)**: dimensions and measures inside models
- **[Dataset](/reference/aml/dataset)**: collections of models with relationships
  - **[Dataset Fields](/reference/aml/dataset-field)**: cross-model dimensions and metrics
  - **[PreAggregate](/reference/aml/pre-aggregate)**: map model fields to pre-aggregated tables for faster queries
  - **[Relationship](/reference/aml/relationship)**: how models join together
- **[Dashboard](/reference/aml/dashboard)**: dashboard definitions as code
  - **[Dashboard Blocks](/reference/aml/dashboard-blocks)**: TextBlock, VizBlock, FilterBlock, DateDrillBlock
  - **[Dashboard Interactions](/reference/aml/dashboard-interactions)**: DateDrillInteraction, CustomMapping
  - **[CanvasLayout](/reference/aml/canvas-layout)**: block positioning and mobile layout
  - **[Theme](/reference/aml/theme)**: PageTheme, BlockTheme, VizTheme

### Language features

- **[Types](/reference/aml/types)**: the AML type system
- **[Constant](/reference/aml/constant)**: reusable constants
- **[Function](/reference/aml/func)**: user-defined functions
- **[Module](/reference/aml/module)**: organize and import definitions
- **[Extend](/reference/aml/extend)**: inherit and override object properties
- **[Partial](/reference/aml/partial)**: composable object fragments
- **[If-else](/reference/aml/if-else)**: conditional logic
- **[String Interpolation](/reference/aml/string-interpolation)**: dynamic string values
- **[User Attributes and Variables](/reference/aml/user-attributes-and-variables)**: runtime context from users and Git environments

## Quick start

If you're new to AML:

- [Examples](/reference/aml/examples): side-by-side code examples for common objects
- [Model](/reference/aml/model) → [Fields](/reference/aml/field) → [Dataset](/reference/aml/dataset): the core modeling path

## See also

- [AML Overview](/as-code/aml/): conceptual introduction and design principles
- [AQL Reference](/reference/aql/): the query language that runs on top of AML models
- [Reusability Guide](/as-code/aml/reusability-guide): patterns for composing and reusing AML code
