---
title: "AML Dashboard Blocks"
sidebar_label: "AML Dashboard Blocks"
description: "Overview of the four block types used in AML dashboards: TextBlock, VizBlock, FilterBlock, and DateDrillBlock."
---

A dashboard is built from blocks. Each block is declared with `block <name>: <Type> { ... }` inside a `Dashboard` and occupies a position in the canvas layout.

There are four block types:

- **[TextBlock](text-block)**: displays Markdown or HTML content
- **[VizBlock](viz-block)**: wraps a chart, table, or KPI visualization
- **[FilterBlock](filter-block)**: adds a user-controlled filter
- **[DateDrillBlock](date-drill-block)**: lets viewers switch time granularity across charts

```aml
Dashboard my_dashboard {
  block t1: TextBlock { ... }
  block v1: VizBlock { ... }
  block f1: FilterBlock { ... }
  block d1: DateDrillBlock { ... }
}
```

Each block's position in the dashboard is defined in the `view` section. See [AML Dashboard](/reference/aml/dashboard) for the full syntax including layout, interactions, and settings.
