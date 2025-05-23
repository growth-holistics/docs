---
title: "Mobile Responsive Canvas Dashboard"
sidebar_label: Mobile Responsive Dashboard
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
---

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