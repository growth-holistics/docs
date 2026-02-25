---
title: "Canvas dashboard"
description: "Canvas dashboard is our latest dashboard version that helps you create your data story from interactive visualizations, leveraging software development best practices like defining your dashboard as code and using standard version control."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
slug: "/docs/dashboards/"
toc_max_heading_level: 3
---

:::info
Holistics offers two dashboard types:

- **Canvas dashboard**: Our latest, most innovative dashboard. We highly recommend using canvas dashboards for the best experience and advanced customization.
- [**Quick dashboard**](/docs/dashboards/quick-dashboards): Now a legacy version. This version has been deprecated for all new accounts created since **February 10, 2026**. Existing accounts can also request to disable it. [Learn more](/docs/dashboards/#3-im-using-both-canvas-dashboards-and-quick-dashboards-is-the-older-version-going-to-be-deprecated-and-when).

For more details on the differences between these two dashboard types, see [this comparison section](/docs/dashboards/quick-dashboards#compare-canvas-dashboard-and-quick-dashboard).
:::

## Introduction

**Canvas dashboard** gives you complete design freedom to create data presentations that match your exact requirements. Build executive dashboards, analytical reports, and operational monitors with full control over how your data is presented and organized.

Key features of Holistics canvas dashboards:

- **Flexible layout control**: Position visualizations, filters, and text elements exactly where you need them without grid constraints. Arrange your dashboard to support your narrative and meet your specific design requirements.

- **[Definition as code](#dashboard-as-code)**: Define your dashboard as code in AMQL for seamless version control through Git, reusable components, and bulk editing at scale.

- **Separate development environment**: Build and refine your dashboards in a dedicated Development workspace before deploying to production. This ensures end-users only see completed, ready-to-use dashboards while you work on improvements.

<img alt="canvas-dashboard-thumbnail" title="canvas-dashboard-thumbnail" src="https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png" />

## Dashboard components
Canvas dashboards combine two key concepts: **[Block](#block)**, and **[Layout](#layout)**.

### Block
A canvas dashboard is composed of modular units called **analytics blocks**. Think of it like constructing a LEGO castle from individual bricks — each block serves a specific purpose and can be combined in countless ways. 
  
Holistics provides a wide range of blocks: 
- **[Text block](/docs/canvas-dashboard/text-block):** To incorporate context and information into your dashboards. They support Markdown, images, and embedded videos. 
  <img alt="reporting-intro-to-blocks-text-blocks" title="reporting-intro-to-blocks-text-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-text-blocks-20241011-316.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

- **[Visualization block](/docs/visualizations/):** To add a variety of visualizations to your dashboards, including custom charts.
  <img alt="reporting-intro-to-blocks-viz-blocks" title="reporting-intro-to-blocks-viz-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-viz-blocks-20241011-314.png" width="1800" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

- **Control block:** Such as [Filter](/docs/filters/), [Period Comparison](/docs/period-comparison), [Date Drill](/docs/interactions/date-drills), allowing you to manipulate data and add interactivity to your dashboard.
  <img alt="reporting-intro-to-blocks-ic-blocks" title="reporting-intro-to-blocks-ic-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-ic-blocks-20241011-315.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

- **[Reused block](/docs/reused-blocks):** Let you define a single “main block” and reference it in many dashboards. That way, you can build it once and reuse it multiple times, while having the flexibility to customize where needed.

### Layout
Blocks are positioned and organized by a **layout**. Holistics supports two layout types:
- **Canvas layout**: A single free-form page; this is the default for new canvas dashboards.
- **[Tab layout](/docs/dashboards/tabs.md):** Functionally similar to canvas layout, but content is split into tabbed sections.


## Dashboard as code
When you build a canvas dashboard, Holistics automatically generates [its underlying code](/as-code/amql/). This approach allows you to apply engineering best practices to your dashboard development. 

This means you can:

- Govern your dashboards with [Git version control](/docs/git-version-control/)
- Refactor your dashboards at scale
- Define [reusable functions](/as-code/aml/reusability-overview)
- Perform [code reviews](/docs/continuous-integration/pr-workflow-auto-deploy)

And much more.

<VideoPlayer src="https://cdn.holistics.io/marketing/landing-page/canvas-dashboard-as-code-20240731-178.mp4" autoplay loop muted/>


## How to create a canvas dashboard

:::info
Canvas dashboards in [Public workspace](/docs/workspaces.md#public-workspace) are accessible in both **Development** and **Reporting** environments. 

[Personal canvas dashboards](/docs/workspaces.md#personal-workspace-old-private-workspace) are only accessible in **Reporting**. Support for personal canvas dashboards in Development is under consideration.
:::

### Create a dashboard from scratch

You can create a new dashboard in both Development and Reporting environments:

- **Development (for admins / analysts):** This environment is designed for creating, modifying, and reviewing dashboard changes with full version control. In addition, you’ll get access to both a **code editor** and a **visual editor**, allowing you to work directly with our [Analytics Modeling Language (AML)](/as-code/amql/) or use a drag-and-drop interface.

  Learn more in [Developing in Development](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-development).

  <VideoPlayer src="https://media.holistics.io/defd08da-docs-canvas-dashboard-create-dashboard-from-scratch-on-development.mp4" autoplay loop muted />

- **Reporting (for all authorized users, except for viewers):** This environment is ideal for exploring data and making minor changes if you have the necessary permissions. It offers only the **visual editor**, which means you'll have limited access to the more powerful “as-code” functionalities.

  Learn more in [Developing in Reporting](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-reporting).

  <VideoPlayer src="https://media.holistics.io/e8f23254-docs-canvas-dashboard-create-dashboard-from-scratch-on-reporting.mp4" autoplay loop muted />

### Save explore result to a dashboard

When you find something meaningful when [exploring a dataset](/docs/data-exploration), you can save your results. Holistics allows you to save exploration results directly to an existing dashboard or to a new one.

- **Development**: Can only save explore results to canvas dashboards.
- **Reporting**: Can save explore results to both [quick dashboards](/docs/dashboards/quick-dashboards) and canvas dashboards.

<VideoPlayer src="https://media.holistics.io/55abe1a3-docs-canvas-dashboard-create-dashboard-from-dataset-exploration.mp4" autoplay loop muted />

## FAQs

#### 1. How can we get access to the canvas dashboard?

Canvas dashboard is available exclusively on **Holistics version 4.0**. Please ensure you are using this version. If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration).

#### 2. What happens to my existing dashboards if I migrate from Holistics version 3.0 to 4.0?

Your existing dashboards will remain **fully functional and unchanged** after the migration.
Holistics 4.0 is fully backward compatible for your account, so you can continue to use both quick dashboards (your current version) and the new canvas dashboards side-by-side. Everything will continue to work exactly as expected.

**Our recommendation:** While your existing dashboards are supported, we strongly recommend converting them to canvas dashboards. As our most modern and innovative version, canvas dashboard offers the best overall experience and advanced capabilities, whereas quick dashboard is now maintained as a legacy version. If you'd like to fully commit to canvas dashboards and disable quick dashboards on your account, you can contact us to request deprecation.

#### 3. I'm using both canvas dashboards and quick dashboards. Is the older version going to be deprecated, and when?

Quick dashboards have already been deprecated for all new accounts created after *February 10, 2026*. For existing accounts, *there is no forced deprecation timeline* — your quick dashboards will continue to work as normal.

However, if you'd like to simplify your workspace and go canvas-only, you can contact us to request to disable quick dashboards on your account at any time.

**What changes if you request deprecation:**

- Your existing quick dashboards remain accessible — you can view and edit them, but cannot create new ones.
- You can still add new widgets by opening an existing quick dashboard and creating them directly inside it. The following will *no longer be possible*:
  - Save a dataset exploration result to an existing quick dashboard
  - Explore a widget inside a dashboard and save it to an existing quick dashboard
  - Create a new report (outside of a dashboard) and save it to an existing quick dashboard
  - Copy or move a widget to an existing quick dashboard

#### 4. How to generate a canvas dashboard from a quick dashboard?

**Prerequisites:**

To convert a quick dashboard to a canvas dashboard, ensure the following:

- You are on Holistics version 4.0.
- You have an **admin**, **analyst**, or **explorer** role.

**How to generate**:

- Click the :arrow_up: button on your quick dashboard.
- Choose the saving folder in:
  - [**Public workspace**](/docs/workspaces#public-workspace): You can only choose folders where you have **create & edit child** or **edit** permission.
  - [**Personal workspace**](/docs/workspaces#personal-workspace-old-private-workspace): You can save to any folder.

<VideoPlayer src="https://media.holistics.io/e4a01cad-final-generate-canvas-dashboard-reporting-docs.mp4" autoplay loop muted />

:::note
- This process **doesn't affect your original quick dashboard**. You'll have two separate dashboards: the original quick dashboard and the newly created canvas dashboard.
- The new canvas dashboard might **not perfectly match the visual style** of your old dashboard due to design differences. We recommend reviewing the preview version first.
:::
