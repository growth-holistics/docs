---
title: "Interactive embedding"
sidebar_label: "Interactive Embedding"
description: "This guide shows you how to enable interactive capabilities like data drill and exploration for your embed users"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

Interactive embedding goes beyond displaying static dashboards in your app. It **lets your embed users actively explore data, drill down into details, and discover insights on their own**. This also reduces time-consuming ad-hoc data requests for your team and lets your customers find answers faster.

## Interactive features

These interactive features empower your users to dive deeper into their data independently:

**[Data exploration](#data-exploration-drill-down--break-down-view-underlying-data)** — A drag-and-drop interface that lets users modify charts or build their own visualizations on the fly.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/P4cWNLTzSUE?si=8d-uMRE9EYVTza3w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

**[Drill-down & break down](#data-exploration-drill-down--break-down-view-underlying-data)** — Click any data point to "slice" it by a different dimension and see exactly what is driving the numbers.

<VideoPlayer src="https://media.holistics.io/40b6c907-embed-portal-drilldown.mp4" />

**[View underlying data](#data-exploration-drill-down--break-down-view-underlying-data)** — Instantly inspect the raw row-level records behind any chart to verify findings at the most granular level.

<VideoPlayer src="https://media.holistics.io/e8a09846-embed-portal-vud.mp4" />

**[Drill-through](#drill-through)** — Navigate between related dashboards while automatically carrying over filters for a continuous data journey.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/Qp0JxafRc5M?si=B4M2X4XQWbxG_wpn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

**[Ask AI & analyze](#ask-ai--analyze)** — Ask questions in plain English to generate insights instantly or use AI to summarize complex chart trends.

<VideoPlayer src="https://media.holistics.io/5f2c8c77-ask-ai-embedded-analytics.mp4" />

**[Save explorations to dashboards](#save-explorations-to-dashboards)** — Save any exploration result to a dashboard in your personal workspace, or to a shared workspace to collaborate with others.

<VideoPlayer src="https://media.holistics.io/bf831e67-user-save-explore-to-dashboard.mp4" />

## How to set up interactive features

### Data exploration, drill down & break down, view underlying data

These three features share the same setup — just include the underlying datasets in your embed portal. Embed users can only explore data from datasets they have access to, so this is how you control what's available to them:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,        // The dashboard users will see
    sales_dataset,          // Dataset users can explore and build from
  ],
}
```

To learn more about each feature, see our Holistics docs on [data exploration](/docs/data-exploration), [view underlying data](/docs/interactions/view-underlying-data), and [drill down & break down](/docs/interactions/drill-down).

### Drill-through

To enable drill-through, [configure drill-through paths](/docs/interactions/drill-through#set-up-drill-through-at-the-target-dashboards) between your dashboards in Holistics — define which dashboard connects to which (e.g., "Sales Overview" drills to "Product Details").

Then include all connected dashboards in your embed portal, since embed users can only drill through to dashboards available in their portal:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_overview_dashboard,     // Starting point
    product_details_dashboard,    // Drill target
    customer_analysis_dashboard   // Another drill target
  ],
}
```

To learn more about this feature, see our [drill-through guide](/docs/interactions/drill-through).

### Ask AI & Analyze

Ask AI lets embed users ask questions in plain English to generate insights instantly, and use AI to summarize complex chart trends. For embedding setup instructions, see our [Ask AI embedding guide](/embedded/ask-ai).


### Save explorations to dashboards

All interaction results can be saved to a dashboard. Embed users can save to their personal workspace for private use, or to a shared workspace to collaborate with others. This requires Git integration and additional configuration.

See [Self-Serve Dashboard Creation](/embedded/self-serve-dashboards) to enable this feature.