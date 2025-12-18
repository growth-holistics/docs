---
title: "Filter Data"
description: "Focus on what matters by narrowing your dashboard results with filters — across all visualization blocks or specific visualizations"
sidebar_label: "Filter Data"
slug: /docs/filter-data
---

# Filter Data

Holistics supports filtering, allowing you to narrow down results by time, customer segment, product category, or any other dimension. This helps you focus on exactly what matters — without rebuilding your dashboards.

With Holistics filters, you can:
- Filter multiple visualizations at once
- Track which filters are active on your dashboard
- Share dashboard with prefilled filters
- Filter a single visualization without affecting others

## Filter multiple visualizations at once

When you need to see trends across your entire dashboard with a consistent lens — like analyzing Q3 data or focusing on a specific region — use **dashboard filters** to apply the same filter across multiple visualizations simultaneously.

Find the filter either directly on the dashboard or in the Filter Panel. After updating the values, click Apply to see all compatible visualizations refresh with the new data.

<VideoPlayer src="https://media.holistics.io/873af963-Dashboard-Filter---Docs---Latest-v2.mp4" />

### Track and manage filters across dashboard

When working with dashboards containing a large number of visualizations and filter mappings, understanding which filters affect which visualizations can become challenging—especially as you navigate between tabs. 

The **controls & filters panel** provides a centralized view to help you manage this complexity.

<img alt="" title="" src="https://media.holistics.io/e9803bde-Controls---filters-panel--resized-.png" width="1089" height="625" />

<p></p>
What you can do with the **controls & filters panel**:

- **See recently changed filters** - Purple dots indicate which controls have newly applied values.
- **View filters grouped by relevant context**: Controls are grouped into "In this tab" and "From other tabs," making it clear which filters are relevant to your current view.
- **Identify unmapped filters** - Inactive controls with no mappings are displayed, helping you spot controls that need to be connected to visualizations.
- **Quickly locate any filter** - Click the locate icon next to any control to jump directly to it on the dashboard.
- **View filter mappings on hover** - Hover over any control to see which visualizations it affects. You can also click on any listed visualization to locate it.
- **Reset** **filters** **at different levels** - Reset controls to their default values at different levels: current tab only, specific tabs, or the entire dashboard.
- **Interact with filters directly at the panel** - Apply filter changes directly from the panel without returning to the dashboard view. This is especially useful for dense or lengthy dashboards.

### How it works and behavior

- **Filtered views can be shared and bookmarked** as the URL contains your filter state. Recipients see the same filtered view when they click your link.

- **Filters work on hidden fields** - Dashboard filters work even when the filtered field isn't visible in the visualization. For example, filter by customer segment without showing the segment column in your revenue table.

- **Filters can be scoped** to affect all visualizations using the filtered field, or configured to apply to specific visualization blocks only (see [Setup dashboard filter](/docs/filters)).

## Filter a single visualization
When you want to drill into a specific visualization without affecting other visualizations — like investigating an outlier or exploring a particular data segment — use **local condition** to isolate your analysis to just that visualization.

Local conditions are filters that apply only to one specific visualization block, leaving all other visualizations unchanged. This gives you the flexibility to explore individual visualizations independently while maintaining the overall dashboard context.

You can add local conditions in multiple ways as below:

### Using the visualization's tool bar

Hover over any visualization and click the filter icon in the toolbar. You'll see all currently applied conditions and can configure additional filter logic.
<VideoPlayer src="https://media.holistics.io/0cb5baca-Block-filter---Docs.mp4" />

### Right-click on visualization elements
Right-click provides quick filtering capabilities as an alternative to the toolbar filter. Simply right-click any element in your visualization — whether it's a chart or table — for context-specific filter options.

#### For charts

Right-click on different chart components to filter your data:

**X-axis labels**: Right-click on any x-axis value to focus on or remove specific categories or time periods:
- **Keep only** — Show only the selected value (e.g., keep only data before "Jan 2023")
- **Exclude** — Remove the selected value from results (e.g., exclude category "Television")

<VideoPlayer src="https://media.holistics.io/b1f40049-Quick-filtering---X-axis---With-background.mp4" />

**Legend items**: The available actions depend on what your legend displays:
- If the legend shows a dimension value (e.g., "APAC", "Enterprise") — You can **Keep only** or **Exclude** that segment
- If the legend shows a metric name (e.g., "Revenue", "Orders") — You can filter **Top 3 / Bottom 3** to rank by that metric
<VideoPlayer src="https://media.holistics.io/8f76fd96-Quick-filtering---Legend.mp4" />

**Data points**: Right-click on any data point to filter based on that value:
- **Filter by value** — Apply comparisons like greater than (`>`), less than (`<`), equal to (`=`), or not equal to (`≠`)
- **Top 3 / Bottom 3** — Show the highest or lowest values

This is useful when a data point catches your attention and you want to see everything above or below that threshold.
<VideoPlayer src="https://media.holistics.io/7e3ca858-Quick-filter---Data-point.mp4" />

#### For tables and pivot tables

Right-click different parts of your table for specific filtering options:

- **Column headers** — Right-click to apply Top N or Bottom N filters to rank your data
- **Row headers** (dimension values) — Right-click to **Include** or **Exclude** specific dimension values
- **Value cells** — Right-click to apply Top/Bottom filters or filter by the specific value in that cell

<VideoPlayer src="https://media.holistics.io/9437cf8c-Quick-filter---Table-1-.mp4" />

### How it works and behavior

- **Filters work on hidden fields** - Block filters work even when the filtered field isn't visible in the visualization. For example, filter by customer segment without showing the segment column in your revenue table.

- **Local condition are temporary** and reset when the page refreshes. They're ideal for quick, exploratory analysis without permanently changing your dashboard view.

- **Local condition combine with dashboard filters** - When both exist, they use AND logic, meaning both conditions must be met for data to be rendered.

---

## Advanced Filtering Options
Holistics also supports other advanced filtering options:

- [Cross-Filtering](/docs/cross-filtering)
- [Filter with condition group](/docs/filter-with-condition-group)
- [Top/Bottom N Filters](/docs/top-bottom-n-filter)

**Other scenarios you may encounter when applying filters**

- [Show rows with no data when applying filters](/docs/filters/show-row-no-data-applying-filter)

---
*Ready to explore your data? Start with dashboard filters for broad analysis and use block filters for detailed investigation. For interactive data discovery, explore [Cross-Filtering](/docs/cross-filtering).*