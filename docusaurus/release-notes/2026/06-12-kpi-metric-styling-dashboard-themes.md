---
slug: kpi-metric-styling-dashboard-themes
title: "Style KPI metrics via dashboard themes"
description: "KPI metric styling is now part of the dashboard theme system, with richer options for alignment, text, progress bars, and trend indicators."
date: 2026-06-12
---

KPI metric styling is now available in the dashboard theme with much richer options.

<video width="100%" controls>
  <source src="https://media.holistics.io/c440b131-KPIMetricVideoV2.mp4" type="video/mp4" />
</video>

## What's new

- **More styling options:** Customize alignment, label and value text, progress bars (text, indicator, track), and trend indicators per state (positive, negative, neutral).
  - **Text-related components** can be styled using [Font theme](https://docs.holistics.io/reference/aml/theme#fonttheme) properties (e.g., `font_family`, `font_weight`, `font_color`).
  - **Background color-related components** can be styled using [Bg theme](https://docs.holistics.io/reference/aml/theme#bgtheme) properties (e.g., `bg_color`, `bg_image`, `bg_size`).

- **Scale effortlessly:** Since KPI metric styling is integrated into the dashboard theme, you can style it once to apply changes to every KPI across the dashboard. Need one to stand out? You can still override individual metrics at the viz level.

## Learn more

- [Dashboard themes](https://docs.holistics.io/docs/admin/dashboard-themes)
- [Theme syntax reference](https://docs.holistics.io/reference/aml/theme#vizmetric_kpi)
