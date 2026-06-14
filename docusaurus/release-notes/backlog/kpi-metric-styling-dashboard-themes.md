---
slug: kpi-metric-styling-dashboard-themes
title: "🖌️ Style KPI Metrics via Dashboard Themes"
description: "KPI metric styling is now available in dashboard themes, so you can apply consistent styles across all KPI metrics from one place."
date: 2000-01-01
roadmap_status: backlog
---

Previously, KPI metrics only supported styling at the visualization level. Dashboard builders had to style each metric individually with no way to apply changes across all KPI metrics at once.

**KPI metric styling** is now available at two levels:

- **Dashboard theme:** Set styles once and apply them to all KPI metrics on dashboards using that theme
- **Viz theme:** Override the dashboard theme for a specific KPI metric component

As-code configuration now covers a wider range of styling options: alignment, label/value text, progress bar (text, indicator, track), and trend indicator per state (positive, negative, neutral). These options are available in the AML theme syntax only.

## Learn more

- [Dashboard themes](https://docs.holistics.io/docs/admin/dashboard-themes)
- [Theme syntax reference](https://docs.holistics.io/reference/aml/theme#vizmetric_kpi)
