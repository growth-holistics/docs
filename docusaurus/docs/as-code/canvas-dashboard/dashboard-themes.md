---
title: "Themes in Canvas Dashboard"
description: "Customize dashboard styles, define dashboard themes"
sidebar_label: Themes in Dashboard
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
---

:::info
Themes is available to customers with access to Canvas Dashboard. If you don’t see the Canvas Dashboard in your account, please sign up here: **[Canvas Dashboard Early Interest Form](https://form.jotform.com/232952418893467)**
:::

## Introduction

Themes in Dashboard allow greater control over the styling and visual appearance of your dashboards. This feature allows you to customize a wide range of elements, including:

- **Typography:** Modify the font family, font size, and color of text and data labels
- **Colors:** Customize color palettes for visualizations and other chart elements
- **Canvas & block styling:** Add borders, margins, shadows, or even use custom images as backgrounds

With Themes, you can easily create visually appealing dashboards, align your dashboard's color scheme with your branding, and even design dark-themed dashboards.

<video width="100%" height="240" controls autoplay loop>
  <source src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-creative-themes-v2-20240729-166.mp4" type="video/mp4"/>
</video>

## How it works

Themes add a layer of styling and customization on top of your Canvas Dashboard. In the dashboard code definition, themes are specified using the `theme` parameter at different levels to provide more granular customization.

- **Page Theme:** Properties that apply to the entire canvas dashboard page
- **Block Theme:** Properties that apply to individual blocks, overriding the Page Theme settings

<video width="100%" height="240" controls>
  <source src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-theme-how-to-20240729-165.mp4" type="video/mp4"/>
</video>

## Example themes

<img alt="An example theme of canvas dashboard" title="canvas-dashboard-canvas-dashboard-theme-classic" src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-theme-classic-20240729-167.png" width="1140" height="817" />

```jsx title="ecommerce_dashboard.page.aml"
Dashboard ecommerce {
  title: "eCommerce dashboard"

  // highlight-start
  theme: PageTheme {
    background {
      bg_color: "#FFFFFF"
      bg_repeat: false
      bg_size: "cover"
      // bg_image:
    }
    canvas {
      border {
        border_radius: 4
        border_width: 1
        border_color: '#E8E8E8'
        border_style: "solid"
      }
      background {
        bg_color: '#F7F8F9'
        bg_repeat: false
        bg_size: "cover"
        // bg_image:
      }
      shadow: "none"
      opacity: 1
    }
    block {
      label {
        font_family: "Inter"
        font_size: 14
        font_color: "#53586A"
        font_weight: "medium"
        font_style: "normal"
      }
      text {
        font_family: "Inter"
        font_size: 12
        font_color: "#53586A"
        font_weight: "normal"
        font_style: "normal"
      }
      border {
        border_width: 1
        border_radius: 8
        border_color: '#E8E8E8'
        border_style: "solid"
      }
      background {
        bg_color: "#FFFFFF"
        bg_repeat: false
        bg_size: "cover"
        // bg_image:
      }
      padding: 12
      shadow: "none"
      opacity: 1
    }
  }
  // highlight-end
  ...
}
```

:::tip
Hover over `PageTheme` or `BlockTheme` in the code editor to see suggestions for available parameters.
:::

