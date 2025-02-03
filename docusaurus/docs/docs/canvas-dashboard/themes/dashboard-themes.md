---
title: "Themes in Canvas Dashboard"
description: "Customize dashboard styles, define dashboard themes"
sidebar_label: Overview
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
toc_max_heading_level: 3
---

:::info
Themes are available in the Canvas Dashboard. Canvas Dashboard is now generally available to customers using [Holistics 4.0](/docs/product-versions/3.0-vs-4.0#what-is-holistics-40-as-code).
:::

## Introduction

Themes in Canvas Dashboard allow greater control over the styling and visual appearance of your dashboards. This feature lets you customize a wide range of elements, including:

- **Typography:** Modify the font family, font size of text and data labels
- **Colors:** Customize the color of dashboard backgrounds, borders, and other elements
- **Canvas & block styling:** Add paddings, shadows, or even use custom images as backgrounds

With Themes, you can easily create visually appealing dashboards, align your dashboard's color scheme with your branding, and even design dark-themed dashboards.

<!-- <video width="100%" controls autoplay loop>
  <source src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-creative-themes-v2-20240729-166.mp4" type="video/mp4"/>
</video> -->

## How it works

Themes provide an additional layer of styling and customization to your Canvas Dashboard. In the Themes menu, you can choose from Built-in Themes or [create and apply your own Custom Themes](#create-your-custom-themes).

<video width="100%" controls autoplay="autoplay" loop>
  <source src="https://cdn.holistics.io/product/reporting-themes-overview-20240909-258.mp4" type="video/mp4" />
</video>

## Create your custom dashboard themes

In the dashboard code definition, themes are specified using the `theme` parameter at different levels to provide more granular customization.

- **Page Theme:** Properties that apply to the entire canvas dashboard page
- **Block Theme:** Properties that apply to individual blocks, overriding the Page Theme settings

<video width="100%" height="240" controls>
  <source src="https://cdn.holistics.io/product/canvas-dashboard-canvas-dashboard-theme-how-to-20240729-165.mp4" type="video/mp4"/>
</video>


**Step-by-step Guide**

To create a reusable custom theme, simply follow these steps:

* **Step 1:** Declare a reusable variable for the PageTheme using [AML Constant](/as-code/aml/constant). 
* **Step 2:** Apply the Custom Theme from the Themes menu; or call the variable at the dashboard's `theme` parameter.

:::tip Best Practice
While reusable themes can be declared anywhere in your project, we recommend organizing them in a separate file (e.g. `themes.aml`) for better management. 
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

```mdx-code-block
<Tabs defaultValue="themes.aml">
<TabItem value="ecommerce_dashboard.page.aml">
```

```jsx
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

```jsx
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
  block {
    label {
      font_family: "Inter"
      font_size: 14
      font_color: "#1357A0"
      font_weight: "medium"
      font_style: "normal"
    }
    text {
      font_family: "Inter"
      font_size: 12
      font_color: "#1357A0"
      font_weight: "normal"
      font_style: "normal"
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
}
```

```mdx-code-block
</TabItem>
</Tabs>
```

**The Result**
<img alt="reporting-themes-classic-blue" title="reporting-themes-classic-blue" src="https://cdn.holistics.io/product/reporting-themes-classic-blue-20240909-259.png" width="2082" height="1522" />

## Add themes for a specific block using BlockTheme

<video width="100%" controls autoplay autoplay="autoplay" loop>
  <source src="https://cdn.holistics.io/product/reporting-edit-block-theme-20241015-318.mp4" type="video/mp4" />
</video>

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

## Reusing themes with AML Reusability
You can use [AML Reusability](/as-code/aml/reusability-overview) features to make it easier to modify and reuse themes. For examples:

**Make it easier to change color and font family without worrying about consistency**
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

**Use AML Dict to avoid polluting project namespace**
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

<img alt="reporting-themes-syntax-explainer" title="reporting-themes-syntax-explainer" src="https://cdn.holistics.io/product/reporting-themes-syntax-explainer-20241230-526.png" width="1875" height="916" />

:::tip
Hover over `PageTheme` or `BlockTheme` in the code editor to see suggestions for available parameters.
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
      <td>Web-safe fonts or Custom fonts. <a href="/docs/canvas-dashboard/themes/use-custom-fonts">Learn more</a> 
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
      <td><code>block.text.font_family</code></td>
      <td>Set the font family for block text content</td>
      <td>Web-safe fonts or Custom fonts. <a href="/docs/canvas-dashboard/themes/use-custom-fonts">Learn more</a> 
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
