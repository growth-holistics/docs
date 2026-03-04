---
title: "Interactive embedding"
sidebar_label: "Interactive Embedding"
description: "This guide shows you how to enable interactive capabilities like data drill and exploration for your embed users"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

Interactive embedding goes beyond just displaying static dashboards in your app. It lets your users actively explore data, drill down into details, and discover insights on their own - just like they would in a full analytics platform.

## Why enable interactive features?

**For your users**:
* They can answer follow-up questions without leaving your app
* They get deeper insights by exploring data themselves
* They can customize views to match their specific needs

**For your business**:
* Reduced support requests for "Can you show me..." questions
* Higher user engagement with your analytics
* Users become more self-sufficient with data



## How to set up interactive features

:::info
What interactive features are available?
* [Drill through](#drill-through)
* [Data exploration](#data-exploration)
* [View underlying data](#view-underlying-data)
* [Drill down & break down](#drill-down--break-down)
* [Create and manage dashboards](#save-functionality)
:::

### Drill through

Drill through lets users navigate between related dashboards to explore data in more detail.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/Qp0JxafRc5M?si=B4M2X4XQWbxG_wpn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

#### Step 1: Configure drill through in Holistics

Before your embedded users can drill through data, you need to set up the drill paths in your Holistics workspace.

**What this means**: Define which dashboard connects to which (e.g., "Sales Overview" drills to "Product Details")

**Need help?** Check our [drill through setup guide](/docs/interactions/drill-through) for detailed instructions.

#### Step 2: Include all connected dashboards

Add every dashboard in your drill-through chain to the embed portal.

**Why**: Users can only drill through to dashboards that are available in their embed portal

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_overview_dashboard,     // Starting point
    product_details_dashboard,    // Drill target
    customer_analysis_dashboard   // Another drill target
  ],
}
```

**Real-world example**: 
- Main dashboard: "Company Sales Overview"
- Drill targets: "Regional Sales Details", "Product Performance", "Customer Segments"
- Result: Users can start with the overview and drill into any specific area

#### Step 3: Deploy your setup

1. **Publish** your embed portal in Holistics
2. **Integrate** it into your application using the embed code

### Data exploration

Data exploration lets users modify and interact with individual charts and visualizations. For more details, see our [data exploration guide](/docs/data-exploration)

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/P4cWNLTzSUE?si=8d-uMRE9EYVTza3w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

#### Step 1: Understand what's needed

For users to explore a chart, they need access to the underlying dataset that powers it.

#### Step 2: Add datasets to your embed portal

Include the datasets used by any visualizations in your dashboards you want users to explore.

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,        // The dashboard users will see
    sales_dataset,          // Underlying dataset used by the dashboard
  ],
}
```

#### Step 3: Test the exploration features

Your users will now be able to:
- Change visualization types (bar chart → line chart)
- Add or modify filters
- Group data differently
- Adjust time ranges


### View underlying data

View underlying data lets your users click on any data point and instantly see the detailed records behind it. Instead of just seeing a number, they can explore "what makes up this value" at the row level. For more details, see our [view underlying data guide](/docs/interactions/view-underlying-data).

<VideoPlayer src="https://media.holistics.io/e8a09846-embed-portal-vud.mp4" />

#### How to enable it

Just like [data exploration](#data-exploration), users need access to the underlying dataset of the visualizations you want to enable this feature for. Include those datasets in your embed portal:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,        // The dashboard users will see
    sales_dataset,          // Underlying dataset
  ],
}
```

Once the datasets are included, your users can right-click or click on any data point in supported visualizations to view the underlying records.


### Drill down & break down

Drill down and break down give your users instant analytical depth without leaving the embedded dashboard. They can split any metric by different dimensions (break down) or click a specific data point to filter and break it down further (drill down). For more details, see our [drill down & break down guide](/docs/interactions/drill-down).

<VideoPlayer src="https://media.holistics.io/40b6c907-embed-portal-drilldown.mp4" />

#### How to enable it

Same as the other exploration features, include the underlying datasets of the visualizations you want to enable this feature for:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,        // The dashboard users will see
    sales_dataset,          // Underlying dataset
  ],
}
```

Once enabled, your users can right-click on charts to break down metrics by any available dimension, or drill down into specific data points for deeper analysis.


### Save functionality

If you want users to save their custom explorations, they need a workspace to save them to.

#### What you need

Users must have either:
- **Personal workspace access** (for private saves)
- **Shared workspace access** (for team collaboration)

#### How to enable it

This is configured in your embed portal permissions:

```js
const embed_payload = {
  "embed_user_id": "user_1_id",
  "embed_org_id": "department_1",
  
  "permissions": {
    // Enable personal workspace for private saves
    "enable_personal_workspace": true,
    
    // OR enable shared workspace for team saves
    "org_workspace_role": "editor" // or "viewer"
  }
}
```

**Need workspace setup help?** Check our [identity and workspace settings guide](/embedded/embed-portal/identity-workspace-settings).