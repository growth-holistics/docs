---
title: "Canvas Dashboard"
description: "Canvas Dashboard is our latest dashboard version that helps you create your data story from interactive visualizations, and leveraging the software best practice by as-code your dashboard and standard version control."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
slug: "/docs/dashboards/"
toc_max_heading_level: 3
---

:::info
Holistics offers two dashboard types: **Canvas Dashboards** and [**Quick Dashboards**](/docs/dashboards/quick-dashboards). 
We highly recommend using Canvas Dashboards. It’s our latest and most innovative version, offering the best experience while Quick Dashboards is an older, legacy version.

For more details on the differences between these two dashboard types, please refer to [this section](/docs/dashboards/quick-dashboards#compare-canvas-dashboard-and-quick-dashboard).
:::

## Introduction

**Canvas dashboard** helps you create versatile and interactive data presentations. You can combine and customize visualizations, interactive control, and text elements to for various purposes, including executive dashboards, narrative reports, and operational monitoring. 

Here are the key features of Holistics canvas dashboards:

- **Canvas layout**: Build dashboards that match your narrative with visualizations, filters, and texts as your building blocks. Add, remove, and rearrange blocks on a blank canvas with pixel-perfect precision.
- **Definition as code**: Define your dashboard as code in AMQL for version control with Git integration, reusable components, and bulk editing at scale.
- **Dedicated development space**: Build dashboards in the **Development** workspace and deploy your dashboards to production, while preventing in-progress changes disrupt the end-user's experience.


<img alt="canvas-dashboard-thumbnail" title="canvas-dashboard-thumbnail" src="https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png" />

## Dashboard components

Canvas dashboards are built from modular units called **analytics blocks**. Think of it like constructing a LEGO castle from individual bricks. This approach provides the flexibility to create powerful dashboards tailored to your specific needs.

Holistics provides a wide range of analytics blocks: [**Text**](/docs/dashboards#text-block), [**Visualization**](/docs/dashboards#visualization-block), [**Control**](/docs/dashboards#interactive-control-block), and [**Reused**](/docs/dashboards#reused-block) blocks.

<VideoPlayer src="https://cdn.holistics.io/marketing/landing-page/canvas-dashboard-edit-20240731-174.mp4" autoplay />

### Text Block

Text blocks allow you to incorporate context and information into your dashboard. They are Markdown-supported, which should serve your most common formatting requirements. You can use this to add text, images, or embed videos, etc.

For more information, you can refer to [Text Block](/docs/canvas-dashboard/text-block).

<img alt="reporting-intro-to-blocks-text-blocks" title="reporting-intro-to-blocks-text-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-text-blocks-20241011-316.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

### Visualization Block

Visualization blocks allow you to add a variety of visualizations, including custom charts. 

Each block contains a single visualization. You can easily combine multiple visualization blocks from various datasets on one dashboard, and even [explore the underlying data](/docs/data-exploration) directly within each block for deeper insights.

For more information, you can refer to [Visualizations](/docs/visualizations/).

<img alt="reporting-intro-to-blocks-viz-blocks" title="reporting-intro-to-blocks-viz-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-viz-blocks-20241011-314.png" width="1800" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

### Interactive Control Block

Interactive Control blocks — such as Filters, Period Comparisons, and Date Drills — allow you to manipulate data and add interactivity to your dashboard. Unlike traditional sticky filters, you can place these blocks anywhere on your Canvas, offering complete flexibility to optimize user experience.

For more information, you can refer to [Filter](/docs/filters/), [Period Comparison](/docs/period-comparison), [Date Drill](/docs/interactions/date-drills).

<img alt="reporting-intro-to-blocks-ic-blocks" title="reporting-intro-to-blocks-ic-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-ic-blocks-20241011-315.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

### Reused Block

Reused blocks let you define a single “main block” and reference it in many dashboards. That way, you can build it once and reuse it multiple times, while having the flexibility to customize where needed.

For more information, you can refer to [Reused blocks](/docs/reused-blocks).

## Dashboard as code
When you build a Canvas dashboard, Holistics automatically generates its underlying code. This approach allows you to apply engineering best practices to your dashboard development. 

This means you can:

- Govern your dashboards with Git version control
- Refactor your dashboards at scale
- Define reusable functions
- Perform code reviews

And much more.

<VideoPlayer src="https://cdn.holistics.io/marketing/landing-page/canvas-dashboard-as-code-20240731-178.mp4" autoplay loop />


## How to create a Canvas Dashboard

### Create a dashboard from scratch

You can create a new dashboard in both **Development** and **Reporting** environments:

- **Development (for Admins / Analysts):** This environment is designed for creating, modifying, and reviewing dashboard changes with full version control. In addition, you’ll get access to both a **Code editor** and a **Visual editor**, allowing you to work directly with our [Analytics Modeling Language (AML)](/as-code/amql/) or use a drag-and-drop interface. Learn more in [Developing in Development](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-development).

<video src="https://media.holistics.io/defd08da-docs-canvas-dashboard-create-dashboard-from-scratch-on-development.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/defd08da-docs-canvas-dashboard-create-dashboard-from-scratch-on-development.mp4">download it</a>
  and watch it with your favorite video player!
</video>

- **Reporting (for all authorized users, except for Viewers):** This environment is ideal for exploring data and making minor changes if you have the necessary permissions. It offers only the **Visual editor**, which means you'll have limited access to the more powerful “as-code” functionalities. Learn more in [Developing in Reporting](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-reporting).

<video src="https://media.holistics.io/e8f23254-docs-canvas-dashboard-create-dashboard-from-scratch-on-reporting.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/e8f23254-docs-canvas-dashboard-create-dashboard-from-scratch-on-reporting.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### Save explore result to a dashboard

When you find something meaningful when [exploring a dataset](/docs/data-exploration), you can save your results. Holistics allows you to save exploration results directly to an existing dashboard or to a new one.

- **Development** (for Analyst / Admin): Build, edit, and manage your data workflow with software engineering best practices. Only **Canvas Dashboard** is available.
- **Reporting** (for Anyone, with permission): Explore and consume data with a self-service and no-code interface. Both **Quick Dashboard** and **Canvas Dashboard** are available.

<video src="https://media.holistics.io/55abe1a3-docs-canvas-dashboard-create-dashboard-from-dataset-exploration.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/55abe1a3-docs-canvas-dashboard-create-dashboard-from-dataset-exploration.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## FAQs

#### 1. How can we get access to the Canvas Dashboard?

Canvas Dashboard is available exclusively on **Holistics version 4.0**. Please ensure you are using this version. If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. What happens to my existing dashboards if I migrate from Holistics version 3.0 to 4.0?

There will be no changes to your existing dashboards. Version 4.0 supports both **Canvas dashboard** and **Quick dashboard** (the version of your dashboards). Your existing dashboards will continue to work as expected.

However, we strongly recommend converting them to Canvas dashboards, because this would unlock full “as-code” editing capabilities, greater flexibility, and advanced customization options.

#### 3. I'm using both Canvas dashboards and Quick dashboards. Is the older version going to be deprecated, and when?

While there is currently no finalized plan, we are considering the **end of 2025** as the earliest potential timeframe for deprecating the Quick dashboard.

However, we will provide customers with at least **six-month advance notice** before any deprecation occurs, once the timeline is confirmed.

#### 4. How to generate a Canvas dashboard from a Quick Dashboard?

**Prerequisites:**

To convert a Quick Dashboard to a Canvas Dashboard, ensure the following:

- You are on Holistics version 4.0.
- You have an **Admin**, or **Analyst role**.


**How to generate**: Click “Generate Canvas dashboard” button on your Quick dashboard, and confirm. 

<VideoPlayer src="https://cdn.holistics.io/038494e7-generate-canvas-dashboard-from-quick-dashboard.mp4" autoplay loop />

:::note
- This process **doesn't affect your original Quick Dashboard**. You'll have two separate dashboards: the original Quick dashboard and the newly created Canvas dashboard.
- The new Canvas dashboard might **not perfectly match the visual style** of your old dashboard due to design differences. We recommend reviewing the preview version first.
:::
