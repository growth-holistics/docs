---
title: "Dynamic Dimension"
description: "Quickly change or add a breakdown to your metric in the visualization"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly.
:::


## Introduction

Analyzing how a metric—like Sales—is distributed across different dimensions such as Country, Product, or Segment is a common need. Traditionally, this requires creating multiple, repetitive charts for each dimension, resulting in cluttered dashboards.

With Holistics’ Dynamic Dimension feature, you can **instantly change or add breakdowns to a visualization directly on your dashboard** — no setup required. Enjoy cleaner dashboards and a more intuitive, flexible way to slice and dice your data.

This feature works seamlessly with other interactions — like [Drill Down](/docs/interactions/drill-down) and [Cross-Filtering](/docs/cross-filtering) — enabling you to run different analyses on the fly.

<VideoPlayer src="https://cdn.holistics.io/product/reporting-dd-bd-cf-20250612-783.mp4" />

## Supported Visualizations
- Line, column, bar, area and combination charts
- Pie, donut, pyramid and funnel charts
- Pivot table

## Who Has Access to This Feature

Users with permission to explore the underlying dataset of a visualization — typically those with the [Explorer, Analyst, or Admin roles](/docs/user-types#roles-in-holistics) — can use this feature.

This feature is not available to users accessing visualizations via shareable links, as they are limited to Viewer role.

If you wish to allow users with the Viewer role to select breakdown dimensions, you can configure a [Dynamic Dimensions Selection Filter](/docs/modeling/dynamic-dimensions) using a parameter field and AQL.

## Customizing List of Dimensions (coming soon)

Dashboard builders can configure a list of relevant dimensions to ensure the best user experience.

This feature is currently under development.