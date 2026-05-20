---
title: "Dashboard Customization & Styling"
sidebar_label: "Customization & Styling"
slug: /embedded/customization-and-styling
description: "Customize the look and feel of your embedded dashboards to match your brand using themes, custom CSS, fonts, and more"
---

## Introduction

To provide a seamless user experience, **your embedded analytics should be a native part of your application**. Holistics provides several levels of customization to ensure your dashboards align with your design system and user experience:

- **[Brand styling](#brand-styling-themes--custom-css):** Align colors, fonts, spacing, and borders with your host application using Themes and Custom CSS.
- **[Visualization styling](#visualization-styling):** Fine-tune how individual charts, tables, and KPIs look to highlight what matters most to your users.
- **[Custom visualizations](#build-custom-visualizations):** Build domain-specific visuals like Gantt charts and Sankey diagrams using Custom Charts and Dynamic Content Blocks.
- **[Add-on customizations](#add-on-customizations):** Fine-tune how dashboards behave across devices with mobile responsiveness and tab layout.

## Brand styling (Themes & Custom CSS)

Use [Themes and Custom CSS](/docs/admin/dashboard-themes) to align your dashboards with your application’s design system. You can adjust key visual elements such as:
- **Typography**: Adjust font families, import brand fonts, and customize data label sizes.
- **Colors**: Modify backgrounds, borders, and visualization color palettes.
- **Layout**: Add custom images, shadows, and padding to blocks.
- **Tables**: Fine-tune font sizes and borders for table visualizations.

<VideoPlayer src="https://media.holistics.io/144bb21f-Set-1.mp4" />

**How to use:**

1. [Create a Local Theme](/docs/admin/dashboard-themes#create-a-new-local-theme) to customize your dashboard's look and feel to match your brand.
2. (Optional) Add [Custom CSS](/docs/admin/dashboard-themes/custom-css) on top of any theme to fine-tune specific elements.
3. Embed your dashboard. Themes are automatically applied.

:::tip
Want consistent branding across multiple dashboards? [Create a Custom Theme](/docs/admin/dashboard-themes#create-new-custom-themes-or-reusable-themes) and reuse it everywhere.
:::

## Visualization styling

Beyond dashboard-level theming, you can style individual charts and tables to highlight what matters most to your users. Holistics provides [visualization styling options](/docs/visualizations) for:

- **Charts:** Customize [colors](/docs/charts/themes-and-colors), axes, legends, data labels, and series grouping.

  ![Chart styling](https://cdn.holistics.io/docs/readme/7c28373-Selection_457.png)

- **Tables:** Apply [color themes](/docs/charts/table#table-styles), adjust text spacing, configure borders, and add [conditional formatting](/docs/charts/table#conditional-formatting).

  ![Table styling](https://media.holistics.io/lrtkrf-GUI-styling---Table.png)

- **KPI metrics:** Control [label sizes, colors, and comparison display modes](/docs/charts/metric-kpi).

  ![KPI metric styling](https://cdn.holistics.io/product/reporting-kpi-metric-comparison-type-20241223-514.png)

All visualization styling you configure is automatically reflected in your embedded dashboards.

View full customization and formatting features in our [Visualizations documentation](/docs/visualizations).

## Build custom visualizations

When standard charts don't fit your specific industry needs, you can create specialized visuals that feel native to your product.

### Custom charts

Standard charts don't always fit your product's needs. [Custom Charts](/docs/charts/custom-charts) let you build domain-specific visualizations using the Vega-Lite framework, such as Gantt charts for project management, Sankey diagrams for marketing, or Sunbursts for file storage.

![Custom charts](https://media.holistics.io/84175319-custom-charts.jpg)

**How to use:**
1. [Create a Custom Chart](/docs/charts/custom-charts#how-to-add-a-custom-chart) using the Vega-Lite editor.
2. [Add it to your dashboard](/docs/dashboards/visualization-blocks#creating-visualization-blocks) as a visualization block.
3. Embed your dashboard, and your custom charts will render automatically.

Check out more examples in the [Chart Library](/docs/charts/custom-charts/library/intro).

### Dynamic content blocks

[Dynamic Content Blocks](/docs/charts/dynamic-content-block) let you build product-native UI elements inside your embedded dashboards, such as branded KPI cards, custom headers, or interactive controls styled to match your app. Since they support HTML, CSS, and Markdown with live data from your models, you can replicate your host application's component patterns directly within the dashboard.

![Dynamic content blocks](https://media.holistics.io/a801bd65-dynamic-content-block-ex3.png)

*Example: A responsive product card grid, ideal for e-commerce dashboards, product catalogs, and inventory displays.*

**How to use:**
1. [Create a Dynamic Content Block](/docs/charts/dynamic-content-blocks/getting-started) with HTML, CSS, and Markdown.
2. Add it to your dashboard and embed. Your custom UI elements will appear seamlessly.

Check out more examples in the [Gallery](/docs/charts/dynamic-content-blocks/gallery).

## Add-on customizations

Beyond the core styling tools, you can fine-tune how your embedded dashboards behave and present data to your users.

### Mobile responsiveness

If your users access your app on mobile, your embedded dashboards adapt automatically with [Mobile Responsiveness](/docs/canvas-dashboard/mobile-responsive). Choose between an intelligent Auto-stack or a precision Manual layout to control how content reflows on mobile devices.

![Mobile responsiveness](https://cdn.holistics.io/product/reporting-show-mobile-display-20250210-607.gif)

**How to use:**
1. [Configure mobile layout](/docs/canvas-dashboard/mobile-responsive#how-to-configure-the-mobile-view) for your dashboard (Auto-stack or Manual).
2. Embed your dashboard. The responsive layout applies automatically on mobile devices.

### Tab layout

Organize complex embedded views into multiple [Tabs](/docs/dashboards/tabs), so your users can navigate between different data perspectives within a single dashboard.

<VideoPlayer src="https://media.holistics.io/4a066371-embed-tabs.mp4" />

**How to use:**
1. [Add tabs](/docs/dashboards/tabs#create-tabs) to your dashboard and organize blocks across them.
2. Embed your dashboard. Tabs are automatically applied in the embedded dashboard.

