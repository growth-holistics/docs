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

<video autoplay="autoplay" muted loop controls width="100%">
  <source src="https://cdn.holistics.io/docs/dashboard-theme.mp4" />
</video>

## How it works

Themes add a layer of styling and customization on top of your Canvas Dashboard. In the dashboard code definition, themes are specified using the `theme` parameter at different levels to provide more granular customization.

- **Page Theme:** Properties that apply to the entire canvas dashboard page
- **Block Theme:** Properties that apply to individual blocks, overriding the Page Theme settings

In the following example, we define a Page Theme and apply this theme to a dashboard, then override some properties with Block Theme:

```jsx title="ecommerce_dashboard.page.aml"
Dashboard ecommerce {
  title: 'eCommerce dashboard'

  // highlight-start
  theme: PageTheme {
    background {
      bg_color: '#FFFFFF'
    }
    canvas {
      background {
        bg_color: '#F7F8F9'
      }
      border {
        border_radius: '4px'
        border_width: 1
        border_color: '#E8E8E8'
      }
      shadow: 'none'
    }
    block {
      padding: 12
      border {
        border_width: 1
        border_color: '#E8E8E8'
        border_radius: 8
      }
      background {
        bg_color: '#FFFFFF'
      }
    }
  }
  // highlight-end

  block t1: TextBlock {
    ...
    // Block Theme override Page Theme
    // highlight-start
    theme: BlockTheme {
      padding: 1
      border {
        border_style: 'none'
        border_color: 'transparent'
      }
      background {
        bg_color: 'none'
        bg_image: 'none'
      }
    }
    // highlight-end
  }
}
```
:::tip
Hover over `PageTheme` or `BlockTheme` in the code editor to see suggestions for available properties.
:::

