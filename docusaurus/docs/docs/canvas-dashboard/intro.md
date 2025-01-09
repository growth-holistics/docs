---
title: "Canvas Dashboard"
description: "Canvas Dashboard gives greater control over the presentation of information. You can easily develop a wide range of presentations to satisfy your reporting needs, from executive dashboards, narrative reports, and beyond."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
---

:::info
* Holistics recommends using **Canvas Dashboards**.

* Holistics Dashboard 3.0 are now called **[legacy dashboards](/docs/dashboards)**. See [this guide](/docs/canvas-dashboard/create-edit-canvas-dashboard/canvas-dashboard-workspace#converting-legacy-dashboard-to-canvas-dashboard) on how to convert legacy dashboards into Canvas Dashboards. 
:::

## Introduction

Canvas Dashboard helps you create versatile and interactive data presentations. You can combine and customize visualizations, interactive control, and text elements to for various purposes, including executive dashboards, narrative reports, and operational monitoring. Here are the key features of Holistics Canvas Dashboard:

* **Canvas Layout**: Build dashboards that match your narrative with visualizations, filters, and texts as your building blocks. Add, remove, and rearrange blocks on a blank canvas with pixel-perfect precision.

* **Definition As Code**: Define your dashboard as code in AMQL for version control with Git integration, reusable components, and bulk editing at scale.

* **Dedicated Development Space**: Build dashboards in the Development workspace and deploy your dashboards to production, while preventing in-progress changes disrupt the end-user's experience.

![Canvas Dashboard](https://cdn.holistics.io/canvas/canvas-dashboard-img.gif)

## Analytics Blocks in Canvas Dashboard
Canvas Dashboard contains a collection of Analytics Blocks on a plain canvas. There are three analytics block types: [Text](#text-block), [Visualization](#visualization-block), and [Interactive Controls](#control-block) (such as Filters, Period Comparisons, and Date Drills). Together, analytics blocks allow you to present, engage with, and enhance the context of your data in a robust way.

### Visualization Block
<img alt="reporting-intro-to-blocks-viz-blocks" title="reporting-intro-to-blocks-viz-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-viz-blocks-20241011-314.png" width="1800" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

Visualization blocks allow you to add basic visualizations and custom charts to the Canvas Dashboard. Each block contains a single visualization. A canvas dashboard can have multiple visualization blocks created from different datasets. For more information, you can refer to [Visualizations](/docs/visualizations/).

### Text Block
<img alt="reporting-intro-to-blocks-text-blocks" title="reporting-intro-to-blocks-text-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-text-blocks-20241011-316.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

Text blocks allow you to incorporate context and information to your Canvas Dashboard. They are Markdown-supported, which should serve your most common formatting requirements. For more information, you can refer to [Text Block](/docs/canvas-dashboard/text-block).

### Control Block
<img alt="reporting-intro-to-blocks-ic-blocks" title="reporting-intro-to-blocks-ic-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-ic-blocks-20241011-315.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

Interactive Control blocks include Filters, Period Comparisons, and Date Drills that can be used to manipulate data and add interactivity to your Canvas Dashboard. For more information, you can refer to [Filter](/docs/filters/), [Period Comparison](/docs/period-comparison), [Date Drill](/docs/date-drills).

### Reused Block
Reused Blocks are Analytics Blocks that are explicitly defined as code. Normally you would leverage our visual editor to develop your Canvas Dashboard, and Holistics generates the code under the hood. But there are use cases when you would want to define Analytics Blocks as code yourself. For more information, you can refer to [Reused blocks](/docs/canvas-dashboard/reusable-components#reused-blocks).

## FAQs
### How can I get access to the Canvas Dashboard?

Canvas Dashboard is available to customers using Holistics 4.0. [Check your current version here](/docs/product-versions/check-version).

### What’s the difference between Canvas Dashboard and Dashboard (Legacy)?

<table style={{width: '100%', tableLayout: 'auto'}}>
  <thead>
    <tr>
      <th></th>
      <th>Canvas Dashboard</th>
      <th><a href="/docs/dashboards">Dashboard (Legacy)</a></th>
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
      <td>Support Drill-through between multiple Dashboards (Legacy)</td>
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
</table>

### We're currently using Dashboard Legacy. What will happen to our existing dashboards when we gain access to Canvas Dashboard?

There will be no changes. All existing Dashboards Legacy remains unaffected. You can continue to create new Dashboard Legacy in the Reporting layer as usual.
