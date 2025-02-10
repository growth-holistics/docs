---
title: "Create Canvas Dashboard"
description: "The Canvas Dashboard workspace is where you develop your canvas dashboard."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
sidebar_label: Create Dashboard
---

## Create new dashboards

You can create a new canvas dashboard from the Development workspace, or the top navigation panel.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="Development workspace" default>
    <p></p>
    <video autoplay="autoplay" muted loop width="1852" height="944">
        <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/create-canvas.mp4" />
    </video>
  </TabItem>
  <TabItem value="Top navigation panel">
    <p></p>
    <img alt="reporting-add-canvas-from-top-nav" title="reporting-add-canvas-from-top-nav" src="https://cdn.holistics.io/product/reporting-add-canvas-from-top-nav-20241015-321.png" width="976" height="480" />
  </TabItem>
</Tabs>

## Converting Legacy Dashboard to Canvas Dashboard

You can also convert the existing Dashboard (Legacy) into a Canvas Dashboard.
Open an existing Legacy Dashboard and click on `More` > `Generate Canvas Dashboard` and click on `Generate`. A new dashboard is created in Development.

:::info
The existing dashboard will not be affected by this process. You will now have two dashboards: the original Legacy Dashboard and the new Canvas Dashboard.
:::

<video width="100%" height="240" controls autoplay autoplay="autoplay" loop>
    <source src="https://cdn.holistics.io/product/reporting-generate-canvas-dashboard-20241015-320.mp4" type="video/mp4" />
</video>

## Canvas Dashboard Workspace
The Canvas Dashboard workspace is where you develop your canvas dashboard. It supports seamless transition between code and visual editing. It combines the familiar drag-and-drop experience of the visual editor with the ability to programmatically create dashboards in the code editor.

<img alt="" title="" src="https://cdn.holistics.io/canvas/canvas-dashboard-workspace.png"/>

1. **Edit modes:** toggle between Code, Dual, and Visual editor
2. **Code editor:** View and edit your dashboard in code. Click Update to view changes in the Visual editor
3. **Visual editor:** View and edit your dashboard in GUI. Changes automatically update the dashboard code
4. **Toolbar:** Add analytics blocks to enrich your Canvas Dashboard. You can drag the toolbar around the visual editor
5. **Settings:** View and edit dashboard settings such as Cache, Time zone, and more
6. **Interactive controls:** View all applied interactive controls (filters, cross-filters, period comparisons, and date drills). You can click Reset to get back to the dashboard's default state
7. **Other settings:** view other dashboard settings such
8. **View and Zoom controls:** Configure grids and zoom levels.
9. **Block’s context menu:** When hovering over a block, a context menu appears on the top left corner of that block. It contains settings and operations relating to the selected block.

## Working with Analytics Blocks
<!-- ### Add Blocks from Toolbar

In the Visual Editor, you can add analytics blocks to the Canvas Dashboard using the Toolbar.

<img alt="" title="" src="https://cdn.holistics.io/canvas/canvas-toolbar.png" width="200"/>

Alternatively, you can also add new blocks by duplicating existing ones. Simply click on a block’s context menu > `More` > `Duplicate`

<img alt="" title="" src="https://cdn.holistics.io/canvas/duplicate-block.png" width="300"/> -->

<!-- ### Move and Arrange Blocks

Blocks can be arranged freely on your canvas. By default, blocks are snapped to the grid but you can change this in the View options found at the bottom right of your workspace.

<img alt="" title="" src="https://cdn.holistics.io/canvas/view-controls.png" width="300" />

In addition, blocks can be stacked on each other. You can control the order of blocks by clicking on a block’s context menu > `More` > `Arrange`

<img alt="" title="" src="https://cdn.holistics.io/canvas/arrange-block.png" width="300"/> -->

### View Block Code Definition

To view the code definition of a block, simply click on a block’s context menu > `More` > `Show in Code editor`. The code editor automatically expands with the block’s code highlighted for convenient reference.

<img alt="" title="" src="https://cdn.holistics.io/canvas/show-block-code.gif"/>

### Customize Blocks Display Preferences

To customize the title, description, and display of a block, click on `More` > `Block Preferences`. You have the options to:

- Hide title and description
- Hide block’s action menu: This hides subsequent features of the block in View Mode, including Explore data, Data Alerts, Expand block, and more.

<img alt="" title="" src="https://cdn.holistics.io/canvas/block-preferences.png"/>

<!-- ### Delete Blocks

To delete blocks from your canvas, click on a block’s context menu > `More` > `Delete` or use `Del` as the keyboard shortcut.

<img alt="" title="" src="https://cdn.holistics.io/canvas/delete-block.png" width="300" /> -->

## Responsive Design in Canvas Dashboard {#responsive-design}

Canvas dashboard can automatically adjust for different screen sizes across desktop and mobile devices. You can preview and control the mobile layout by enabling **Show mobile display** in Development mode.

<img alt="reporting-show-mobile-display" title="reporting-show-mobile-display" src="https://cdn.holistics.io/product/reporting-show-mobile-display-20250210-607.gif" width="800" height="450" />

### Mobile Layout Modes

The mobile layout follows a single-column structure, stacking blocks vertically. It offers three configuration modes:

* **Auto (Default)** – The mobile layout mirrors the desktop version, arranging blocks left to right, top to bottom. Changes in the desktop layout automatically reflect on mobile.
* **Manual** – Customize the mobile layout independently. You can:
  * Rearrange blocks
  * Hide specific blocks
  * Modify block height using the height or aspect-ratio properties in the code editor.
* **None** – The desktop layout remains unchanged on all devices.

### Example

```tsx
Dashboard my_dashboard {
  ...


  view: CanvasLayout {
    block v1 {}
    block v2 {}
    block v3 {}
    
    // highlight-start
    mobile: {
      mode: "manual"
      block v1 {
        height: 100
      }
      block v3
      block v2 {
        aspect_ratio: "16 / 9"
      }
    }
    // highlight-end
  }
}
```

