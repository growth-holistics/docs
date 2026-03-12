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

## Data exploration

A drag-and-drop interface that lets embed users modify charts or build their own visualizations on the fly — change visualization types, add filters, group data differently, and adjust time ranges.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/P4cWNLTzSUE?si=8d-uMRE9EYVTza3w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

**How to set up:** Include the underlying datasets in your embed portal. Embed users can only explore data from datasets they have access to:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,
    // highlight-start
    // Users can explore data from this dataset
    sales_dataset,
    // highlight-end
  ],
}
```

To learn more, see our [data exploration guide](/docs/data-exploration).

## Drill-down & break down

Click any data point to "slice" it by a different dimension and see exactly what is driving the numbers. Split any metric by different dimensions (break down) or click a specific data point to filter and dig deeper (drill down).

<VideoPlayer src="https://media.holistics.io/40b6c907-embed-portal-drilldown.mp4" />

**How to set up:** Include the underlying datasets in your embed portal. Embed users can only explore data from datasets they have access to:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,
    // highlight-start
    // Users can drill down and break down behind any chart from this dataset
    sales_dataset,
    // highlight-end
  ],
}
```

To learn more, see our [drill down & break down guide](/docs/interactions/drill-down).

## View underlying data

Instantly inspect the raw row-level records behind any chart. Instead of just seeing a number, embed users can explore "what makes up this value" at the most granular level.

<VideoPlayer src="https://media.holistics.io/e8a09846-embed-portal-vud.mp4" />

**How to set up:** Include the underlying datasets in your embed portal. Embed users can only explore data from datasets they have access to:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,
    // highlight-start
    // Users can view the raw records behind any chart from this dataset
    sales_dataset,
    // highlight-end
  ],
}
```

To learn more, see our [view underlying data guide](/docs/interactions/view-underlying-data).

## Drill-through

Navigate between related dashboards while automatically carrying over filters for a continuous data journey.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/Qp0JxafRc5M?si=B4M2X4XQWbxG_wpn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

**How to set up:** First, [configure drill-through paths](/docs/interactions/drill-through#set-up-drill-through-at-the-target-dashboards) between your dashboards in Holistics — define which dashboard connects to which (e.g., "Sales Overview" drills to "Product Details").

Then include all connected dashboards in your embed portal:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    // highlight-start
    // All dashboards in the drill-through chain must be included
    sales_overview_dashboard,     // Starting point
    product_details_dashboard,    // Drill target
    customer_analysis_dashboard   // Another drill target
    // highlight-end
  ],
}
```

To learn more, see our [drill-through guide](/docs/interactions/drill-through).

## Ask AI & analyze

Ask questions in plain English to generate insights instantly or use AI to summarize complex chart trends.

<VideoPlayer src="https://media.holistics.io/5f2c8c77-ask-ai-embedded-analytics.mp4" />

**How to set up:** See our [Ask AI embedding guide](/embedded/ask-ai) for setup instructions.

## Save explorations to dashboards

All interaction results can be saved to a dashboard. Embed users can save to their personal workspace for private use, or to a shared workspace to collaborate with others.

<VideoPlayer src="https://media.holistics.io/bf831e67-user-save-explore-to-dashboard.mp4" />

**How to set up:** This requires Git integration and additional configuration. See [Self-Serve Dashboard Creation](/embedded/self-serve-dashboards) to enable this feature.