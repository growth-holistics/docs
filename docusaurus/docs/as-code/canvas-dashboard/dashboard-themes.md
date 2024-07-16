---
title: "Themes in Canvas Dashboard (Coming soon)"
description: "Customize dashboard styles, define dashboard themes"
sidebar_label: Themes in Dashboard
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
---

:::warning Coming Soon
This feature is currently under development and is expected to be released in **Q3 2024.** If you are interested in this feature, please reach out to us, or leave a comment in our [Community page](https://community.holistics.io/t/upcoming-reusable-themes-in-canvas-dashboard/1931).
:::

## Introduction

Themes in Dashboard allow greater control over the styling and visual appearance of dashboards. This feature enables customization of a wide range of elements, including but not limited to:

- **Typography:** change font family, font size and color of text and data labels
- **Colors:** customize color palettes for visualizations and other chart elements
- **Canvas & block styling:** add borders, margins, shadows or even use custom image as background

With Themes, you can easily create stunning dashboards, match your dashboard's color theme with your branding, and even craft your own dark mode.

<video autoplay="autoplay" muted loop controls width="100%">
  <source src="https://cdn.holistics.io/docs/dashboard-theme.mp4" />
</video>

## How it works

Themes can be defined at different levels to offer more granularity in customization.

- **Page Themes:** Page Themes are defined as-code. You can pre-define a theme and reference it later in dashboards.
- **Locally Defined Themes:** Use the `theme` property inside Analytic blocks to override pre-defined Page Themes.

In the following example, we will pre-define a Page Theme called `classic`, then assign this theme to the dashboard, and add finally override some theme settings with local settings:

```jsx title="theme.aml"
PageTheme classic {
  background {
    bg_color: 'rgb(248, 248, 248)'
  }
  
  canvas {
    background {
      bg_color: 'rgb(248, 248, 248)'
    }
    shadow: 'sm'
  }
  
  block {
    border {
      border_radius: 10
    }
    background {
      bg_color: 'rgb(248, 248, 248)'
    }
    shadow: 'sm'
    padding: 6
    label {
      font_size: 16
      font_family: 'Arial'
      font_color: 'grey'
      font_style: 'italic'
    }
  }
}
```

```jsx title="ecommerce_dashboard.page.aml"
Dashboard ecommerce {
  title: 'eCommerce dashboard'
  view: CanvasLayout {
  	...
  }

  // highlight-next-line
  theme: classic  // Assign the 'classic' theme to the dashboard

  block v1: VizBlock {
    ...
		
    // Local definitions override 'classic' theme
    // highlight-start
    theme {
      border {
        border_radius: 10
      }
      background {
        bg_color: 'rgb(248, 248, 248)'
      }
    // highlight-end
    }
  }
}
```
:::tip
You can define and edit themes inside a Canvas Dashboard file for an instantaneous feedback loop.
:::