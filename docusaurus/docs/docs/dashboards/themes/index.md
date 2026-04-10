---
title: "Dashboard Themes"
description: "Customize dashboard styles, define dashboard themes"
sidebar_label: "Dashboard Themes"
slug: /docs/dashboards/themes
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
toc_max_heading_level: 3
---


## Introduction

**Themes** (in Canvas Dashboard) allow greater control over the styling and visual appearance of your dashboards. This feature lets you customize a wide range of elements, including:

- **Typography:** Modify the font family, font size of text and data labels
- **Colors:** Customize the color of dashboard backgrounds, borders, and other elements
- **Canvas & block styling:** Add paddings, shadows, or even use custom images as backgrounds
- **Visualization styling:**
    - **Table visualization:** Customize font size, color, and borders of your table visualizations.

With Themes, you can easily create visually appealing dashboards, align your dashboard's color scheme with your branding, and even design dark-themed dashboards.

<!-- <VideoPlayer src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-creative-themes-v2-20240729-166.mp4" /> -->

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
Each level allows for the definition of its associated properties. (See [Syntax References](/docs/dashboards/themes/index.md#syntax-reference) for details.)
<img alt="themes-components" title="Themes components" src="https://media.holistics.io/pqf8w5-Themes_Syntax_Ref.png" />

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
        <td>
          <p>Control the styling for data visualizations.</p>
          <p><b>Note:</b> <b>Table theme</b> has an override mechanism for better controlling table styling: General styling is overridden by headers, sub-headers, and subtitles, in that order.</p>
        </td>
        <td>
          <p><b>Table theme:</b> Styling for table-based visualizations, including: Data Table, Pivot Table, Metric Sheet.</p>
          <p>Customizable properties:</p>
          <ul>
            <li>General styling: background, font styles, hover color, banding color, border, grid lines color.</li>
            <li>Headers</li>
            <li>Sub-headers</li>
            <li>Subtitles</li>
          </ul>
          <p><code>(To be supported)</code><b> Other visualization type themes:</b> Column charts, Line charts, Pie charts, etc.</p>
        </td>
    </tr>
  </tbody>
</table>

## How-to

:::tip Use the Theme Builder
Themes are currently configured in AML code with no built-in visual editor. To make this easier, use the **[external Theme Builder](/docs/canvas-dashboard/guides/use-external-theme-builder)** — an interactive sandbox to design and preview your theme visually, then copy the generated AML code into Holistics.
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

Holistics offers different customization levels to provide more granular control over your dashboard styling:
- **Page Theme:** Properties that apply to the entire Canvas Dashboard page
- **Block Theme:** Properties that apply to individual blocks, overriding the Page Theme settings
- **Visualization Theme (Viz Theme):** Properties that apply to the data visualization in visualization blocks.
    - **Table Theme:** Properties that apply to Table family visualizations (Data Table, Pivot Table and Metric Sheet).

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

If you want your created themes to be reusable by other team members, you can convert them to custom themes using code. 

To create a reusable custom theme, simply follow these steps:
* **Step 1:** Declare a reusable variable for the PageTheme using [AML Constant](/as-code/aml/constant). 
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
      letter_spacing: "0.04em"
      text_decoration: "underline"
      text_transform: "uppercase"
    }
    text {
      font_family: "Inter"
      font_size: 12
      font_color: "#1357A0"
      font_weight: "normal"
      font_style: "normal"
      letter_spacing: "0.02em"
      text_decoration: "overline"
      text_transform: "capitalize"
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

For cases where you want to style a specific block quickly or override the global dashboard theme for a block, you can then directly define the theme inside a block:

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
Another example is overriding at the VizTheme level:
```tsx
Dashboard ecommerce_dashboard {
block viz_block: VizBlock {
    ...
    viz: PivotTable {
    ...
    // highlight-start
      theme: VizTheme {
        table {
          general {
            bg_color: 'white'
          }
        }
      }
      // highlight-end
    }
}
```

## Custom CSS

You can include CSS snippets directly in your theme using the custom_css parameter and reuse it across dashboards. [Read more for details and examples](/docs/dashboards/themes/custom-css).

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

:::tip
Hover over `PageTheme`, `BlockTheme` or `VizTheme` in the code editor to see suggestions for available parameters.
:::

<table style={{width: '100%', tableLayout: 'auto'}}>
  <thead>
    <tr>
      <th>Parameter</th>
      <th>Description</th>
      <th>Accepted Values</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Background</b></td>
    </tr>
    <tr>
      <td><code>background.bg_color</code></td>
      <td>Set the background color for the page</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" target="_blank">CSS &lt;color&gt; values</a> 
          <br /> e.g. <code>"rebeccapurple"</code>, <code>"#ff0099"</code>, <code>"rgb(255 0 153)"</code> </td>
    </tr>
    <tr>
      <td><code>background.bg_image</code></td>
      <td>Set the background image for the page</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/image" target="_blank">CSS &lt;image&gt; values</a>
          <br /> e.g. <code>"https://docs.holistics.io/img/logo.png"</code>, <code>"linear-gradient(blue, red)"</code></td>
    </tr>
    <tr>
      <td><code>background.bg_repeat</code></td>
      <td>Determine how the background image repeats</td>
      <td><code>false</code>, <code>true</code>, <code>"x"</code>, <code>"y"</code>, <code>"space"</code>, <code>"round"</code></td>
    </tr>
    <tr>
      <td><code>background.bg_size</code></td>
      <td>Determine how the background image is sized</td>
      <td><code>"cover"</code>, <code>"contain"</code></td>
    </tr>
    <tr>
      <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Canvas</b></td>
    </tr>
    <tr>
      <td><code>canvas.border.border_width</code></td>
      <td>Set the width of the canvas border</td>
      <td>Number, String, or <a href="#detailedspacing">DetailedSpacing</a></td>
    </tr>
    <tr>
      <td><code>canvas.border.border_radius</code></td>
      <td>Set the roundness of the canvas corners</td>
      <td>Number, String, or <a href="#detailedradius">DetailedRadius</a></td>
    </tr>
    <tr>
      <td><code>canvas.border.border_color</code></td>
      <td>Set the color of the canvas border</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" target="_blank">CSS &lt;color&gt; values</a> 
          <br /> e.g. <code>"rebeccapurple"</code>, <code>"#ff0099"</code>, <code>"rgb(255 0 153)"</code> </td>
    </tr>
    <tr>
      <td><code>canvas.border.border_style</code></td>
      <td>Set the style of the canvas border</td>
      <td><code>"none"</code>, <code>"solid"</code>, <code>"dotted"</code>, <code>"dashed"</code>, <code>"inset"</code>, <code>"outset"</code>, <code>"ridge"</code>, <code>"groove"</code>, <code>"double"</code></td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_color</code></td>
      <td>Set the background color of the canvas</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" target="_blank">CSS &lt;color&gt; values</a> 
          <br /> e.g. <code>"rebeccapurple"</code>, <code>"#ff0099"</code>, <code>"rgb(255 0 153)"</code> </td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_image</code></td>
      <td>Set the background image of the canvas</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/image" target="_blank">CSS &lt;image&gt; values</a>
          <br /> e.g. <code>"https://docs.holistics.io/img/logo.png"</code>, <code>"linear-gradient(blue, red)"</code></td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_repeat</code></td>
      <td>Determine how the background image repeats</td>
      <td><code>false</code>, <code>true</code>, <code>"x"</code>, <code>"y"</code>, <code>"space"</code>, <code>"round"</code></td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_size</code></td>
      <td>Determine how the background image is sized</td>
      <td><code>"cover"</code>, <code>"contain"</code></td>
    </tr>
    <tr>
      <td><code>canvas.shadow</code></td>
      <td>Sets the shadow effect of the canvas</td>
      <td><code>"none"</code>, <code>"sm"</code>, <code>"md"</code>, <code>"lg"</code></td>
    </tr>
    <tr>
      <td><code>canvas.opacity</code></td>
      <td>Set the opacity of the canvas</td>
      <td>Number between 0 and 1</td>
    </tr>
    <tr>
      <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Block</b></td>
    </tr>
    <tr>
      <td><code>block.label.font_family</code></td>
      <td>Set the font family for block labels/titles</td>
      <td>Web-safe fonts or Custom fonts. <a href="/docs/dashboards/themes/use-custom-fonts">Learn more</a> 
          <br /> e.g. <code>"Inter"</code>, <code>"Arial, sans-serif"</code>, <code>"serif"</code> </td>
    </tr>
    <tr>
      <td><code>block.label.font_size</code></td>
      <td>Set the font size for block labels/titles</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/length" target="_blank">CSS &lt;length&gt; values</a> 
          <br /> e.g. <code>14</code>, <code>"14px"</code>, <code>"2em"</code> </td>
    </tr>
    <tr>
      <td><code>block.label.font_color</code></td>
      <td>Set the font color for block labels/titles</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" target="_blank">CSS &lt;color&gt; values</a> 
          <br /> e.g. <code>"rebeccapurple"</code>, <code>"#ff0099"</code>, <code>"rgb(255 0 153)"</code> </td>
    </tr>
    <tr>
      <td><code>block.label.font_weight</code></td>
      <td>Set the font weight for block labels/titles</td>
      <td><code>"light"</code>, <code>"normal"</code>, <code>"medium"</code>, <code>"semibold"</code>, <code>"bold"</code>, <code>"extrabold"</code></td>
    </tr>
    <tr>
      <td><code>block.label.font_style</code></td>
      <td>Set the font style for block labels/titles</td>
      <td><code>"normal"</code>, <code>"italic"</code></td>
    </tr>
    <tr>
      <td><code>block.label.letter_spacing</code></td>
      <td>Set the letter spacing for block labels/titles</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing" target="_blank">CSS <code>letter-spacing</code> values</a>
          <br /> e.g. <code>1</code>, <code>"1px"</code>, <code>"0.05em"</code> </td>
    </tr>
    <tr>
      <td><code>block.label.text_decoration</code></td>
      <td>Set the text decoration for block labels/titles</td>
      <td><code>"underline"</code>, <code>"overline"</code>, <code>"line-through"</code></td>
    </tr>
    <tr>
      <td><code>block.label.text_transform</code></td>
      <td>Set the text transform for block labels/titles</td>
      <td><code>"uppercase"</code>, <code>"lowercase"</code>, <code>"capitalize"</code></td>
    </tr>
    <tr>
      <td><code>block.text.font_family</code></td>
      <td>Set the font family for block text content</td>
      <td>Web-safe fonts or Custom fonts. <a href="/docs/dashboards/themes/use-custom-fonts">Learn more</a> 
          <br /> e.g. <code>"Inter"</code>, <code>"Arial, sans-serif"</code>, <code>"serif"</code> </td>
    </tr>
    <tr>
      <td><code>block.text.font_size</code></td>
      <td>Set the font size for block text content</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/length" target="_blank">CSS &lt;length&gt; values</a> 
          <br /> e.g. <code>14</code>, <code>"14px"</code>, <code>"2em"</code> </td>
    </tr>
    <tr>
      <td><code>block.text.font_color</code></td>
      <td>Set the font color for block text content</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" target="_blank">CSS &lt;color&gt; values</a> 
          <br /> e.g. <code>"rebeccapurple"</code>, <code>"#ff0099"</code>, <code>"rgb(255 0 153)"</code> </td>
    </tr>
    <tr>
      <td><code>block.text.font_weight</code></td>
      <td>Set the font weight for block text content</td>
      <td><code>"light"</code>, <code>"normal"</code>, <code>"medium"</code>, <code>"semibold"</code>, <code>"bold"</code>, <code>"extrabold"</code></td>
    </tr>
    <tr>
      <td><code>block.text.font_style</code></td>
      <td>Set the font style for block text content</td>
      <td><code>"normal"</code>, <code>"italic"</code></td>
    </tr>
    <tr>
      <td><code>block.text.letter_spacing</code></td>
      <td>Set the letter spacing for block text content</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing" target="_blank">CSS <code>letter-spacing</code> values</a>
          <br /> e.g. <code>1</code>, <code>"1px"</code>, <code>"0.05em"</code> </td>
    </tr>
    <tr>
      <td><code>block.text.text_decoration</code></td>
      <td>Set the text decoration for block text content</td>
      <td><code>"underline"</code>, <code>"overline"</code>, <code>"line-through"</code></td>
    </tr>
    <tr>
      <td><code>block.text.text_transform</code></td>
      <td>Set the text transform for block text content</td>
      <td><code>"uppercase"</code>, <code>"lowercase"</code>, <code>"capitalize"</code></td>
    </tr>
    <tr>
      <td><code>block.border.border_width</code></td>
      <td>Set the width of block borders</td>
      <td>Number, String, or <a href="#detailedspacing">DetailedSpacing</a></td>
    </tr>
    <tr>
      <td><code>block.border.border_radius</code></td>
      <td>Set the roundness of block corners</td>
      <td>Number, String, or <a href="#detailedradius">DetailedRadius</a></td>
    </tr>
    <tr>
      <td><code>block.border.border_color</code></td>
      <td>Set the color of block borders</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" target="_blank">CSS &lt;color&gt; values</a> 
          <br /> e.g. <code>"rebeccapurple"</code>, <code>"#ff0099"</code>, <code>"rgb(255 0 153)"</code> </td>
    </tr>
    <tr>
      <td><code>block.border.border_style</code></td>
      <td>Set the style of block borders</td>
      <td><code>"none"</code>, <code>"solid"</code>, <code>"dotted"</code>, <code>"dashed"</code>, <code>"inset"</code>, <code>"outset"</code>, <code>"ridge"</code>, <code>"groove"</code>, <code>"double"</code></td>
    </tr>
    <tr>
      <td><code>block.background.bg_color</code></td>
      <td>Set the background color of blocks</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" target="_blank">CSS &lt;color&gt; values</a> 
          <br /> e.g. <code>"rebeccapurple"</code>, <code>"#ff0099"</code>, <code>"rgb(255 0 153)"</code> </td>
    </tr>
    <tr>
      <td><code>block.background.bg_image</code></td>
      <td>Set the background image of blocks</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/image" target="_blank">CSS &lt;image&gt; values</a>
          <br /> e.g. <code>"https://docs.holistics.io/img/logo.png"</code>, <code>"linear-gradient(blue, red)"</code></td>
    </tr>
    <tr>
      <td><code>block.background.bg_repeat</code></td>
      <td>Determine how the background image repeats</td>
      <td><code>false</code>, <code>true</code>, <code>"x"</code>, <code>"y"</code>, <code>"space"</code>, <code>"round"</code></td>
    </tr>
    <tr>
      <td><code>block.background.bg_size</code></td>
      <td>Determine how the background image is sized</td>
      <td><code>"cover"</code>, <code>"contain"</code></td>
    </tr>
    <tr>
      <td><code>block.padding</code></td>
      <td>Set the internal padding of blocks</td>
      <td>Number, String, or <a href="#detailedspacing">DetailedSpacing</a></td>
    </tr>
    <tr>
      <td><code>block.shadow</code></td>
      <td>Set the shadow effect of blocks</td>
      <td><code>"none"</code>, <code>"sm"</code>, <code>"md"</code>, <code>"lg"</code></td>
    </tr>
    <tr>
      <td><code>block.opacity</code></td>
      <td>Set the opacity of blocks</td>
      <td>Number between 0 and 1</td>
    </tr>
    <tr>
      <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Table Visualization</b></td>
    </tr>
    <tr>
      <td><code>general.bg_color</code></td>
      <td>Sets the background color for the table body</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>general.hover_color</code></td>
      <td>Set the hover background color for table rows</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>general.banding_color</code></td>
      <td>Set the color for the odd rows</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>general.font_size</code></td>
      <td>Set the font size for all text in the table</td>
      <td>Number or String (e.g., "14px")</td>
    </tr>
    <tr>
      <td><code>general.font_color</code></td>
      <td>Set the font color for all text in the table</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>general.font_family</code></td>
      <td>Set the font family for all text in the table</td>
      <td>Any valid font family name</td>
    </tr>
    <tr>
      <td><code>general.border_color</code></td>
      <td>Set the color for the table's outer bounding border</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>general.grid_color</code></td>
      <td>Set the color for table’s grid lines</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>general.border_width</code></td>
      <td>Set the thickness for all the table borders and grid lines</td>
      <td>Number or String (e.g., "14px")</td>
    </tr>
    <tr>
      <td><code>header.bg_color</code></td>
      <td>Sets the background color for the table header</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
     <tr>
      <td><code>header.font_size</code></td>
      <td>Set the font size for table header</td>
      <td>Number or String (e.g., "14px")</td>
    </tr>
    <tr>
      <td><code>header.font_weight</code></td>
      <td>Set the font weight for table header</td>
      <td>'light', 'normal', 'medium', 'semibold', 'bold', 'extrabold'</td>
    </tr>
    <tr>
      <td><code>header.font_color</code></td>
      <td>Set the font color for table header</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>sub_header.bg_color</code></td>
      <td>Sets the background color for the subheader of the Pivot Table</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>sub_header.font_size</code></td>
      <td>Sets the font size for the subheader of the Pivot Table</td>
      <td>Number or String (e.g., "14px")</td>
    </tr>
    <tr>
      <td><code>sub_header.font_weight</code></td>
      <td>Sets the font weight for the subheader of the Pivot Table</td>
      <td>'light', 'normal', 'medium', 'semibold', 'bold', 'extrabold'</td>
    </tr>
    <tr>
      <td><code>sub_header.font_color</code></td>
      <td>Sets the font color for the subheader of the Pivot Table</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>sub_title.font_size</code></td>
      <td>Sets the font size for the Metric Sheet column header’s subtitle</td>
      <td>Number or String (e.g., "14px")</td>
    </tr>
    <tr>
      <td><code>sub_title.font_weight</code></td>
      <td>Sets the font weight for the Metric Sheet column header’s subtitle</td>
      <td>'light', 'normal', 'medium', 'semibold', 'bold', 'extrabold'</td>
    </tr>
    <tr>
      <td><code>sub_title.font_color</code></td>
      <td>Sets the font color for the Metric Sheet column header’s subtitle</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Custom CSS</b></td>
    </tr>
    <tr>
      <td><code>custom_css</code></td>
      <td>Set the custom CSS for entire dashboard</td>
      <td>Any valid <a href="https://developer.mozilla.org/en-US/docs/Web/CSS" target="_blank">CSS</a> code</td>
    </tr>
    
  </tbody>
</table>

#### DetailedSpacing

Used for specifying different spacing values for each side of an element.

| Property | Description | Type |
| --- | --- | --- |
| `top` | Spacing for the top side | Number or String |
| `left` | Spacing for the left side | Number or String |
| `bottom` | Spacing for the bottom side | Number or String |
| `right` | Spacing for the right side | Number or String |

Example:

```tsx
{
  top: 10,
  left: "5px",
  bottom: 10,
  right: "5px"
}
```

#### DetailedRadius

Used for specifying different border-radius values for each corner of an element.

| Property | Description | Type |
| --- | --- | --- |
| `top_left` | Radius for the top-left corner | Number or String |
| `top_right` | Radius for the top-right corner | Number or String |
| `bottom_left` | Radius for the bottom-left corner | Number or String |
| `bottom_right` | Radius for the bottom-right corner | Number or String |

Example:

```tsx
{
  top_left: 5,
  top_right: "10px",
  bottom_left: 5,
  bottom_right: "10px"
}

```
