---
title: Drill-through
description: "Dive deeper into your data and uncover hidden patterns with Holistics's Drill-through. Learn how to setup here"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dashboard Filter](/docs/filters/index)
:::

## Introduction

In Holistics, Drill-through allows viewers to explore additional data related to one or more data in the original report.

<video width="100%" height="240" controls autoplay="autoplay" loop>
  <source src="https://cdn.holistics.io/product/reporting-drill-through-overview-20240904-244.mp4" type="video/mp4" />
</video>

For example, when looking at the total revenue of the Body Category in the United States, we want to see which cities are contributing to the revenue. We also want to know the customer demographics responsible for this revenue. With drill-through, viewers can easily click through and explore this detailed data.

## Mechanism

In Holistics, drill-through is the process of linking many **source dashboard [S]** to one **target dashboard [T]** that contains information relevant to all the sources.

- **Source dashboard**: the dashboard that contains the generic data that we want to explore further. In our example, the `Category analysis` dashboard is the source dashboard, the generic data is the revenue of New York.
- **Target dashboard**: the dashboard that contains more specific information that provides us with a more detailed understanding. In our example, the `Customer Demographics` dashboard is the target dashboard, the customer emails, age groups, and gender distribution are detailed information.

Technically, we are creating a filter (Filter X, Y, Z) at the target dashboard that can take the **value** of **any field (**`field_a`**,** `field_b`**)** from **any dataset (**`DSa`**,** `DSb`**)**

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/e371e7c-diagram_drill.png" width="1089" height="625" />

Then, whenever we want to drill through from any source dashboard (that contains those fields), we will be navigated to the target dashboard where that field's value is applied as a filter (Filter X = DSa.field_a, Filter Y = DSb.field_b, Filter Z = DSa.field_b)

For example:

- We create a filter of **Category Name** and **City Name** at the target dashboard `Customer Demographic` so that they can take the value of **T-Shirts** (as category) and **New York** (as city).
- When we click on the revenue column of **T-shirts** in **New York** from `Category Analysis`, we will navigate to the dashboard that contains customer demographics and information that buys **T-shirts in New York**.

<img alt="" title="" src="https://cdn.holistics.io/product/reporting-drill-through-mechanism-2-20240821-198.png" width="1165" height="390" />

## How it works

### Set up drill-through at the target dashboard(s)

Before setting up drill-through, you should determine the source and target dashboards. In this example, we have the following dashboards:
- Source dashboard: `Category Revenue by Country`    
- Target dashboards:
    - `Category Analysis`
    - `Customer Demographic`

<img alt="reporting-set-up-drill-through-dashboards" title="reporting-set-up-drill-through-dashboards" src="https://cdn.holistics.io/product/reporting-set-up-drill-through-dashboards-20240904-245.png" width="2363" height="1038" />

#### Step 1: Create Filters at target dashboards

On the target dashboard `Category Analysis`, create `Category` and `Country` filters and select all the visualizations you want to apply the filters to.

By doing this, when you drill-through from the source dashboard `Category Revenue by Country`, you will be able to navigate to `Category Analysis` dashboard with filters `Category = Body` and `Country = United States` applied.

<img alt="reporting-set-up-drill-through-target-dashboard-1" title="reporting-set-up-drill-through-target-dashboard-1" src="https://cdn.holistics.io/product/reporting-set-up-drill-through-target-dashboard-1-20240904-246.png" width="2048" height="960" />

#### Step 2: Enable Drill-through in Filters

To enable Drill-through, simply toggle on Drill-through option in your Filters. After completing this step, you can start drilling-through from any visualizations in any dashboard that contain the field **Category**. You can customize this behavior with [advanced configurations](#advanced-drill-through-configurations).

<img alt="reporting-set-up-drill-through-enable" title="reporting-set-up-drill-through-enable" src="https://cdn.holistics.io/product/reporting-set-up-drill-through-enable-20240904-247.png" width="450" />

### Use drill-through from the source dashboard

After setting up Drill-through at target dashboards, you can drill-through from the source dashboard by right-clicking on the data points.

<img alt="reporting-use-drill-through-source-dashboard" title="reporting-use-drill-through-source-dashboard" src="https://cdn.holistics.io/product/reporting-use-drill-through-source-dashboard-20240904-248.png" width="3195" height="1464" />

For example, when right-clicking on the Revenue of Body Category in the United States, the values `Category = Body` and `Country = United States` are passed as filter values on the target dashboard `Category Analysis`. Similarly, when right-clicking on the the Quantity Order in Chicago by users aging from 20 to 29, the values `City = Chicago` and `Age Group = From 20 to 29` are passed as filter values on the target dashboard `Customer Demographic`.

<video width="100%" height="240" controls loop>
  <source src="https://cdn.holistics.io/product/reporting-drill-through-overview-20240904-244.mp4" type="video/mp4" />
</video>

When you set up drill-through filters at the target dashboard, you can drill from ***any*** source dashboards, as long as the source and the target dashboards containing reports that are created from the same dataset.

After navigating to the target dashboard, viewers can continue to drill-through to another target dashboard (if any) or explore the current data.
- If viewers drill-through to another target dashboard, use the left/right arrow icon on the top right to go back and forth between dashboards.
- In addition, viewers can share, download, or go to the main dashboard view to edit it by clicking on the options on the top-right corner.

## Advanced Drill-through configurations

:::info
The following configurations are only available in Canvas Dashboard. Auto mode is only available to [Field Filters](/docs/filters/field-filters).
:::

By default, Holistics automatically links all source dashboards containing widgets from the same dataset as filters on the target dashboards. To further customize this behavior, you have the following options:

### Auto (default)
  * Automatically links all source dashboards containing widgets from the same dataset as filters on the target dashboards.
  * Provides a quick setup with minimal configuration.
  * **Disabled dashboard option:** You can exclude specific dashboards from drill-through even if they contain relevant widgets. This is useful for dashboards that might technically qualify but aren't contextually relevant.

### Custom
  * Allows you to manually specify which dashboards should be linked to target dashboards.
  * Holistics will only link the custom dashboards you select to target dashboards.
  * Gives you precise control over drill-through behavior.

<img alt="reporting-set-up-drill-through-configurations" title="reporting-set-up-drill-through-configurations" src="https://cdn.holistics.io/product/reporting-set-up-drill-through-configurations-20240904-249.png" width="932" height="626" />

## Supported visualization types

The following visualization types are supported for drill-through:
- Table
- Pivot Table
- Line chart family: Line/Bar/Column/Area/Combination chart
- Pie chart family: Pie/Funnel/Pyramid chart
- Scatter chart family: Scatter/Bubble chart
- Custom charts (with proper setup following this [guide](/guides/create-interactive-custom-charts))

All other charts are not supported.