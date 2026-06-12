---
title: "Dashboard Themes"
description: "Customize dashboard styles, define dashboard themes"
sidebar_label: "Dashboard Themes"
slug: /docs/admin/dashboard-themes
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
toc_max_heading_level: 3
---


**Themes** give you full control over how your dashboards look — typography, colors, spacing, and visualization styling. Define them once to enforce consistent branding across your workspace, or apply them ad-hoc to a single dashboard.

You can customize:
- **Typography:** Font family and size for text and data labels
- **Colors:** Dashboard backgrounds, borders, and other UI elements
- **Canvas & block styling:** Padding, shadows, and background images
- **Visualization styling:** Tables, KPI metrics, and chart color palettes

<VideoPlayer src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-creative-themes-v2-20240729-166.mp4" />

## High-level concepts

### Theme types

There are two types of themes in Holistics: **pre-built themes**, and **local themes**. Each serves different use cases:

<table>
  <thead style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}>
    <tr>
      <th><b>Name</b></th>
      <th><b>Description</b></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Pre-built themes (or reusable themes)</b></td>
      <td>
        <p>Pre-built themes that can be applied across multiple dashboards, providing consistency and efficiency. There are two sub-types:</p>
        <ul>
          <li><b>System themes:</b> Built-in themes created by Holistics</li>
          <li><b>Custom themes:</b> Reusable themes created by your team's admins and analysts, saved for organization-wide use</li>
        </ul>
        <p>These themes can be selected from a dropdown menu when styling any dashboard.</p>
      </td>
    </tr>
    <tr>
      <td><b>Local themes (or ad-hoc themes)</b></td>
      <td>
        <p>Local customizations applied directly to a specific dashboard that cannot be reused elsewhere. Perfect for:</p>
        <ul>
          <li>Quick one-off styling adjustments</li>
          <li>Dashboard-specific branding requirements</li>
          <li>Prototyping theme ideas before creating reusable versions</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>


<!-- Themes provide an additional layer of styling and customization to your Canvas Dashboard. In the Themes menu, you can choose from Built-in Themes or [create and apply your own Custom Themes](#create-your-custom-themes). -->


### Theme components
**Dashboard themes** comprise 4 main levels: Page theme, Canvas theme, Block theme, and Viz theme. 
Each level allows for the definition of its associated properties. (See [Syntax References](/docs/admin/dashboard-themes#syntax-reference) for details.)
<img alt="themes-components" title="Themes components" src="https://media.holistics.io/a706ab0a-theme-demo.png" width="800" height="600" />

<table>
  <thead style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}>
    <tr>
      <th><b>Level</b></th>
      <th><b>Description</b></th>
      <th><b>Customizable properties</b></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Page theme</b></td>
      <td>Control the styling of the outermost container of the Canvas (the viewport surrounding the entire canvas area).</td>
      <td>Background color</td>
    </tr>
    <tr>
      <td><b>Canvas theme</b></td>
      <td>Control the styling of the primary reporting area that contains all dashboard blocks.</td>
      <td>Background, border, shadow, opacity</td>
    </tr>
    <tr>
      <td><b>Block theme</b></td>
      <td>Control the styling of [analytics blocks](/docs/dashboards/#block).</td>
      <td>
        <ul>
          <li>Label (block title)</li>
          <li>Text font styles</li>
          <li>Border</li>
          <li>Background</li>
          <li>Shadow</li>
          <li>Padding</li>
          <li>Opacity</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><b>Viz theme</b></td>
      <td>Control the styling for data visualizations.</td>
      <td>
        <p><b>Table theme:</b> Background, font styles, hover/banding colors, borders, and grid lines — with overrides for headers, sub-headers, and subtitles. Applies to Data Table, Pivot Table, and Metric Sheet.</p>
        <p><b>KPI Metric theme:</b> Alignment, label/value fonts, progress bar, and trend indicator styles.</p>
        <p><b><a href="/docs/charts/themes-and-colors#color-palettes">Chart color palette:</a></b> Set a default color palette for all charts in the dashboard.</p>

      </td>
    </tr>
  </tbody>
</table>

## How-to

:::tip Use the Theme Builder
Themes are currently configured in AML code with no built-in visual editor. To make this easier, use the **[external Theme Builder](/docs/admin/dashboard-themes/theme-builder)**: an interactive sandbox to design and preview your theme visually, then copy the generated AML code into Holistics.
:::

### Apply pre-built themes

You can apply pre-built themes to your Canvas Dashboard using either the GUI or code approach:

**GUI Method:**
1. Open **Themes Setting** at the top right corner of your dashboard
2. Choose from either **system themes** (built-in by Holistics) or **your organization's custom themes**
<img alt="themes-panel" title="Themes panel" src="https://media.holistics.io/j63m1k-theme-panel.png"/>

**Code Method:**
Reference the theme directly in your dashboard code in Development mode using the following syntax:

```tsx
Dashboard ecommerce_dashboard {
  // highlight-next-line
  theme: H.themes.name // built-in, system themes
}
```

```tsx
Dashboard ecommerce_dashboard {
  // highlight-next-line
  theme: theme_name // custom, reusable themes
}
```

<!-- ## Use pre-built themes
There are two types of pre-built themes: 
- **Built-in themes**: Themes provided by Holistics
- **Custom themes**: Themes created and saved by you and your colleagues.

<VideoPlayer src="https://cdn.holistics.io/product/reporting-themes-overview-20240909-258.mp4" /> -->

### Create a new Local theme
**Local themes** are defined directly within your dashboard code using the `theme` parameter. When your dashboard uses a local theme, you'll see a local theme indicator in the Theme Settings panel: 
<img alt="local-themes" title="Local theme" src="https://media.holistics.io/4a052a01-local-theme.png"/>


<VideoPlayer src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-theme-how-to-20240729-165.mp4" />

**Syntax:**
```tsx
Dashboard ecommerce_dashboard {
  // highlight-next-line
  theme {} // normal local theme
}
```

```tsx
Dashboard ecommerce_dashboard {
  // highlight-next-line
  theme: PageTheme {} // normal local theme, using AML syntax
}
```

```tsx
Dashboard ecommerce_dashboard {
  // highlight-next-line
  theme: theme_name.extend({}) // local theme created from extending a pre-built theme
}
```

### Create new custom themes (or reusable themes)

To make a theme reusable across your team, declare it as a named `PageTheme` in a shared AML file.

To create a reusable custom theme, simply follow these steps:
* **Step 1:** Declare a reusable variable for the PageTheme using [AML Constant](/reference/aml/constant). 
* **Step 2:** Apply the custom theme from the Themes menu; or call the variable at the dashboard's `theme` parameter.

:::tip Best Practice
While reusable themes can be declared anywhere in your project, we recommend organizing them in a separate file (e.g. `themes.aml`) for better management. 
:::

For example, here we create a `themes.aml` file to declare a custom theme named **classic_blue**, and then reference it in the dashboard file under the `theme` parameter:  

```mdx-code-block
<Tabs defaultValue="themes.aml">
<TabItem value="ecommerce_dashboard.page.aml">
```

```aml
Dashboard ecommerce_dashboard {
  title: "eCommerce dashboard"
  
  // highlight-next-line
  theme: classic_blue
  ...
}
```

```mdx-code-block
</TabItem>
<TabItem value="themes.aml">
```

```aml
// highlight-next-line
PageTheme classic_blue {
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
      border_color: "#4896EA"
      border_style: "solid"
    }
    background {
      bg_color: "#D1E5FA"
      bg_repeat: false
      bg_size: "cover"
      // bg_image:
    }
    shadow: "none"
    opacity: 1
  }
  // Block Theme
  block {
    label {
      font_family: "Inter"
      font_size: 14
      font_color: "#1357A0"
      font_weight: "medium"
      font_style: "normal"
      // letter_spacing:
      // text_decoration:
      // text_transform:
    }
    text {
      font_family: "Inter"
      font_size: 12
      font_color: "#1357A0"
      font_weight: "normal"
      font_style: "normal"
      // letter_spacing:
      // text_decoration:
      // text_transform:
    }
    border {
      border_width: 1
      border_radius: 8
      border_color: "#4896EA"
      border_style: "solid"
    }
    background {
      bg_color: "#E8F2FD"
      bg_repeat: false
      bg_size: "cover"
      // bg_image:
    }
    padding: 12
    shadow: "none"
    opacity: 1
  }
  //Viz Theme
  viz {
    // Table Theme
    table {
      general {
        bg_color: 'white'
        hover_color: '#C8DCF2'
        banding_color: '#EAF5FC'
        font_size: 12
        font_color: '#505D6A'
        font_family: 'Arial'
        border_color: '#90A2B7'
        border_width: 1
        grid_color: '#90A2B7'
      }
      header {
        bg_color: '#608EC3'
        font_size: 12
        font_color: 'white'
        font_weight: 'bold'
      }
      
      // Pivot table properties
      sub_header {
        bg_color: '#AECEF2'
        font_size: 12
        font_color: '#505D6A'
        font_weight: 'bold'
      }

      // Metric Sheet properties
      sub_title {
        font_size: 12
        font_color: '#505D6A'
        font_weight: 'bold'
      }
    }

    // KPI Metric Theme
    metric_kpi {
      alignment: "center"
      label {
        font_family: "Inter"
        font_size: 14
        font_color: "#64748B"
        font_weight: "medium"
      }
      value {
        font_family: "Inter"
        font_size: 32
        font_color: "#1357A0"
        font_weight: "bold"
      }
      progress {
        text {
          font_size: 12
          font_color: "#505D6A"
        }
        indicator {
          bg_color: "#4896EA"
        }
        track {
          bg_color: "#D1E5FA"
        }
      }
      trend {
        positive {
          text { font_color: "#15803D" }
          background { bg_color: "#DCFCE7" }
        }
        negative {
          text { font_color: "#B91C1C" }
          background { bg_color: "#FEE2E2" }
        }
        neutral {
          text { font_color: "#475569" }
          background { bg_color: "#F1F5F9" }
        }
      }
    }
  }
}
```

```mdx-code-block
</TabItem>
</Tabs>
```

**Result:**
<img alt="reporting-themes-classic-blue" title="reporting-themes-classic-blue" src="https://media.holistics.io/iorwpi-custom-theme-result.png"/>

### Modify specific blocks

<img alt="modify-theme" title="Modify selected theme" src="https://media.holistics.io/4b3bnz-modify-selected-theme.png" width="85%"/>

To style a specific block or override the dashboard theme for it, define the theme inline:

```tsx
Dashboard ecommerce_dashboard {
  block text_block: TextBlock {
    ...
    // highlight-start
    theme: BlockTheme {
      background {
        bg_color: 'transparent'
      }
    }
    // highlight-end
  }
}
```
Another example is overriding at the VizTheme level. For a table visualization:
```tsx
Dashboard ecommerce_dashboard {
  block viz_block: VizBlock {
    ...
    viz: PivotTable {
      ...
      // highlight-start
      theme {
        table {
          general {
            bg_color: 'white'
          }
        }
      }
      // highlight-end
    }
  }
}
```

For a KPI Metric visualization:
```tsx
Dashboard ecommerce_dashboard {
  block kpi_block: VizBlock {
    ...
    viz: MetricKpi {
      ...
      // highlight-start
      theme {
        metric_kpi {
          alignment: "center"
          value {
            font_color: "#1357A0"
            font_weight: "bold"
          }
          trend {
            positive {
              background { bg_color: "#DCFCE7" }
            }
            negative {
              background { bg_color: "#FEE2E2" }
            }
          }
        }
      }
      // highlight-end
    }
  }
}
```

### Set a chart color palette

You can set a default [color palette](/docs/charts/themes-and-colors#color-palettes) for all charts in a dashboard by referencing it in your theme:

```aml
PageTheme my_theme {
  // highlight-start
  color {
    data: palette_name
  }
  // highlight-end
}
```

The palette priority order is: **viz-level palette > theme palette > project default palette**. If no palette is set at a given level, it falls through to the next.

## Custom CSS

You can include CSS snippets directly in your theme using the custom_css parameter and reuse it across dashboards. [Read more for details and examples](/docs/admin/dashboard-themes/custom-css).

```tsx
PageTheme classic {
  // existing theme properties
  // highlight-start
  custom_css: @css
    /* your custom CSS rules here */
  ;;
  // highlight-end
}
```

## Reusing themes with AML reusability
You can use [AML reusability](/as-code/aml/reusability-overview) features to make it easier to modify and reuse themes. For examples:

### Make it easier to change color and font family without worrying about consistency

```tsx
const classic_blue_border_color = "#4896EA"
const classic_blue_font_color = "#1357A0"
const classic_blue_font_family = "Inter"

PageTheme classic_blue {
  // other properties omitted...
  canvas {
    border {
      // other properties omitted...
      border_color: classic_blue_border_color
    }
  }
  block {
    // other properties omitted...
    label {
      // other properties omitted...
      font_family: classic_blue_font_family
    }
    text {
      // other properties omitted...
      font_family: classic_blue_font_family
    }
    border {
      // other properties omitted...
      border_color: classic_blue_border_color
    }
  }
}
```

### Use AML Dict to avoid polluting project namespace

```tsx
// Instead of separate constant for each variable
// const classic_blue_border_color = "#4896EA"
// const classic_blue_font_color = "#1357A0"
// const classic_blue_font_family = "Inter"

// You can use an AML Dict instead
const classic_blue_vars = {
    border_color: "#4896EA"
    font_color: "#1357A0"
    font_family: "Inter"
}
// then use it like this
PageTheme classic_blue {
  // other properties omitted...
  canvas {
    border {
      // other properties omitted...
      border_color: classic_blue_vars("border_color")
    }
  }
}
```

## Syntax Reference

For a full parameter reference for `PageTheme`, `BlockTheme`, and `VizTheme`, see the [AML Theme Reference](/reference/aml/theme).

:::tip
Hover over `PageTheme`, `BlockTheme` or `VizTheme` in the code editor to see suggestions for available parameters.
:::
