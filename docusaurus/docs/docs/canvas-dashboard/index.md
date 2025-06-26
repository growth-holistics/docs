---
title: "Canvas Dashboard"
description: "Currently, we have Canvas Dashboard and Quick Dashboard co-exists. This document introduce the key difference that makes them "
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
slug: /docs/dashboards/
toc_max_heading_level: 3
---

:::info

- Holistics offers two dashboard types: **Canvas dashboard** and [**Quick dashboard**](/docs/dashboards/quick-dashboards). 

- **We highly recommend using Canvas dashboard**. It’s our latest and most innovative version, offering the best experience while Quick dashboard is an older, legacy version.
:::

## Introduction

**Canvas dashboard** helps you create versatile and interactive data presentations. You can combine and customize visualizations, interactive control, and text elements to for various purposes, including executive dashboards, narrative reports, and operational monitoring. 

Here are the key features of Holistics Canvas dashboard:

- **Canvas layout**: Build dashboards that match your narrative with visualizations, filters, and texts as your building blocks. Add, remove, and rearrange blocks on a blank canvas with pixel-perfect precision.
- **Definition as code**: Define your dashboard as code in AMQL for version control with Git integration, reusable components, and bulk editing at scale.
- **Dedicated development space**: Build dashboards in the **Development** workspace and deploy your dashboards to production, while preventing in-progress changes disrupt the end-user's experience.


<img alt="canvas-dashboard-thumbnail" title="canvas-dashboard-thumbnail" src="https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png" />

## Dashboard components

Canvas dashboards are built from modular units called **analytics blocks**. Think of it like constructing a LEGO castle from individual bricks. This approach provides the flexibility to create powerful dashboards tailored to your specific needs.

Holistics provides a wide range of analytics blocks: [**Text**](/docs/dashboards#text-block), [**Visualization**](/docs/dashboards#visualization-block), [**Control**](/docs/dashboards#interactive-control-block), and [**Reused**](/docs/dashboards#reused-block) blocks.

<video src="https://cdn.holistics.io/marketing/landing-page/canvas-dashboard-edit-20240731-174.mp4" width="100%" autoplay="autoplay" muted loop playsinline>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/marketing/landing-page/canvas-dashboard-edit-20240731-174.mp4">download it</a>
  and watch it with your favorite video player!
</video>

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

<video src="https://cdn.holistics.io/marketing/landing-page/canvas-dashboard-as-code-20240731-178.mp4" width="100%" autoplay="autoplay" muted loop playsinline>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/marketing/landing-page/canvas-dashboard-as-code-20240731-178.mp4">download it</a>
  and watch it with your favorite video player!
</video>


## How to create a Canvas Dashboard

### Create a dashboard from scratch

You can create a new dashboard in both **Development** and **Reporting** environments:

- **Development (for Admins / Analysts):** This environment is designed for creating, modifying, and reviewing dashboard changes with full version control. In addition, you’ll get access to both a **Code editor** and a **Visual editor**, allowing you to work directly with our [Analytics Modeling Language (AML)](/as-code/amql/) or use a drag-and-drop interface. Learn more in [Developing in Development](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-development).

<video src="https://media.holistics.io/6858f687-docs-canvas-dashboard-create-dashbooard-from-scratch-on-development.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/6858f687-docs-canvas-dashboard-create-dashbooard-from-scratch-on-development.mp4">download it</a>
  and watch it with your favorite video player!
</video>

- **Reporting (for all authorized users, except for Viewers):** This environment is ideal for exploring data and making minor changes if you have the necessary permissions. It offers only the **Visual editor**, which means you'll have limited access to the more powerful “as-code” functionalities. Learn more in [Developing in Reporting](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-reporting).

<video src="https://media.holistics.io/9dd4df69-docs-canvas-dashboard-create-dashbooard-from-scratch-on-reporting.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/9dd4df69-docs-canvas-dashboard-create-dashbooard-from-scratch-on-reporting.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### Save explore result to a dashboard

When you find something meaningful when [exploring a dataset](/docs/data-exploration), you can save your results. Holistics allows you to save exploration results directly to an existing dashboard or to a new one.

- **Development** (for Analyst / Admin): Build, edit, and manage your data workflow with software engineering best practices. Only **Canvas Dashboard** is available.
- **Reporting** (for Anyone, with permission): Explore and consume data with a self-service and no-code interface. Both **Quick Dashboard** and **Canvas Dashboard** are available.

<video src="https://media.holistics.io/fa588e39-docs-canvas-dashboard-create-dashbooard-from-dataset-exploration.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/fa588e39-docs-canvas-dashboard-create-dashbooard-from-dataset-exploration.mp4">download it</a>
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

<video src="https://media.holistics.io/038494e7-generate-canvas-dashboard-from-quick-dashboard.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/038494e7-generate-canvas-dashboard-from-quick-dashboard.mp4">download it</a>
  and watch it with your favorite video player!
</video>

:::note
- This process **doesn't affect your original Quick Dashboard**. You'll have two separate dashboards: the original Quick dashboard and the newly created Canvas dashboard.
- The new Canvas dashboard might **not perfectly match the visual style** of your old dashboard due to design differences. We recommend reviewing the preview version first.
:::

<!-- ARCHIVED CONTENT (June 2025) -->
<!-- ### Type of Dashboards

There are two types of dashboards in Holistics:

- **Canvas Dashboard**: A flexible canvas that generates code underneath the hood for analysts to easily maintain and scale your dashboard.
- **Quick Dashboard**: A simple, built for solo analysis, suitable when you need an ad-hoc report.

<table style={{width: '100%', tableLayout: 'auto'}}>
  <thead>
    <tr>
      <th></th>
      <th style={{width: '40%'}}>Canvas Dashboard (Recommended) </th>
      <th style={{width: '40%'}}>Quick Dashboard (Legacy)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{fontWeight: 'bold' }} >Purpose</td>
      <td>Build dashboards that scale and apply to teams, organizations</td>
      <td>Create ad hoc data explorations and reports</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Layout & Customization</td>
      <td>Support multiple tabs, pixel-perfect layout, customizable themes, and mobile-friendly</td>
      <td>Support single tab, and auto-layout</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Collaboration</td>
      <td>Has dedicated development workflow to ensure changes are reviewed</td>
      <td>Changes applies automatically</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Version control</td>
      <td>Version control with Git integration</td>
      <td>Not supported</td>
    </tr>
  </tbody>
</table>

For detailed comparison, please refer to [Compare Canvas Dashboard and Quick Dashboard](#whats-the-difference-between-canvas-dashboard-and-quick-dashboard)

## Dashboard editor

Dashboard editor is where you would be editing and viewing your dashboard. Depending on the types of dashboards you are choosing, the editor will be different.

<Tabs defaultValue="canvas"
values={[
  {label: "Canvas Dashboard", value: 'canvas'},
  {label: "Quick Dashboard", value: 'quick'},
]}>

<TabItem value="canvas">
<p></p>
The Canvas Dashboard editor is where you build your dashboards. It offers a seamless transition between a familiar drag-and-drop visual editor and a powerful code editor for programmatic creation.
<img alt="canvas-dashboard-editor" title="canvas-dashboard-editor" src="https://media.holistics.io/1e046c55-canvas-dashboard-editor.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

1. **Edit modes toggle:** Change to your preferred editor mode, including Code, Dual, or Visual.
2. **Tabs**: View and edit different views of your dashboard.
3. **Settings & Customization:** View and edit dashboard settings such as Cache, Time zone, Themes, Preview by Device (Laptop/Mobile), and Filter Management.
4. **Code editor:** View and edit your dashboard in code. Click Update to view changes in the Visual editor
5. **Visual editor:** View and edit your dashboard in a GUI. Changes automatically update the dashboard code
6. **Toolbar:** Add analytics blocks to enrich your Canvas Dashboard. You can drag the toolbar around the visual editor
7. **Zoom control:** Configure the zoom level.
8. **Block’s context menu:** When clicking on a block, a context menu appears on the top left corner of that block. It contains settings and operations relating to the selected block.

</TabItem>

<TabItem value="quick">
<p></p>
<img alt="quick-dashboard-editor" title="quick-dashboard-editor" src="https://media.holistics.io/0d033b62-quick-dashboard-editor.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

1. **Main editor:** The main area to build the dashboard and apply interactive controls.
2. **Settings & Deliver data:** Edit dashboard time zones, cache, other preferences, and deliver dashboard with export and shareable link.
3. **Convert to Canvas:** Create another version in Canvas Dashboard. You will now have two dashboards: the original Quick Dashboard and the new Canvas Dashboard.

</TabItem>

</Tabs>


#### What’s the difference between Canvas Dashboard and Quick Dashboard?

<table style={{width: '100%', tableLayout: 'auto'}}>
  <thead>
    <tr>
      <th></th>
      <th>Canvas Dashboard</th>
      <th><a href="/docs/dashboards">Quick Dashboard</a></th>
    </tr>
  </thead>
  <tbody>
    <tr>
        <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Development</b></td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }} >Layout</td>
      <td>Freely arrange visualizations, texts, filters, etc. anywhere on Canvas</td>
      <td>Visualizations, and texts are arranged onto fixed-size grids. Filters and dashboard controls are always on top</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>As-code definition</td>
      <td>Declarative AML as-code definition</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Reusability</td>
      <td>Inherit AML’s reusability</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Version control</td>
      <td>Version control with Git integration</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Development experience</td>
      <td>Develop dashboard in Modeling layer<br/>Changes are applied after publishing to production</td>
      <td>Develop dashboard in Reporting layer<br/>Changes are automatically applied</td>
    </tr>
    <tr>
        <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>View & Interaction</b></td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Responsiveness & Scaling</td>
      <td>Keep the dashboard ratio. Allow users to zoom in/out the dashboard to fit their screen.<br/>Control the size of canvas in pixels</td>
      <td>Auto-resize the dashboard to fit the users’ screen. Dashboards look differently on different screens </td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Dashboard controls: Filters, Period Comparison, Date Drills</td>
      <td>Place anywhere within dashboard<br/>Support easy reset to default values</td>
      <td>Always stay on top of dashboard<br/>Manually reset to default values</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Cross-filtering</td>
      <td>Support ability to selectively apply/exclude cross-filtering to a subset of visualizations<br/>Cross-filtering triggers when clicking on <code>Apply controls</code></td>
      <td>When enabled, cross-filtering is applied to the whole dashboard (among visualizations using the same datasets)<br/>Cross-filtering automatically triggers on click</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Drill-through</td>
      <td>Support Drill-through between multiple Canvas Dashboards</td>
      <td>Support Drill-through between multiple Quick Dashboard</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Export</td>
      <td colspan="2"><strong>Export dashboard:</strong> Support export as PNG/PDF <br/><strong>Export visualizations:</strong> Support export as PDF/Excel/csv</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Data Schedules</td>
      <td colspan="2">Support send to Email / Slack / Google Sheets / SFTP</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Data Alerts</td>
      <td colspan="2">Support send alerts to Email / Slack / Webhook</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Embedded Analytics</td>
      <td colspan="2">Support create Embed Link in Dashboard Preferences</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Explore data from dashboards</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can explore a visualization in a dashboard, but CAN NOT save the exploration results</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can explore a visualization in a dashboard, and save the exploration results to another dashboard</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Private dashboards</td>
      <td>Not supported</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can create new dashboards in private workspace</td>
    </tr>
  </tbody>
</table> -->
