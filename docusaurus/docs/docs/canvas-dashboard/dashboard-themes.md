---
title: "Themes in Canvas Dashboard"
description: "Customize dashboard styles, define dashboard themes"
sidebar_label: Themes in Dashboard
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
toc_max_heading_level: 2
---

:::info
Themes is available in Canvas Dashboard. Canvas Dashboard is now generally available to customers using [Holistics 4.0](/docs/product-versions/3.0-vs-4.0#what-is-holistics-40-as-code).
:::

## Introduction

Themes in Canvas Dashboard allow greater control over the styling and visual appearance of your dashboards. This feature lets you to customize a wide range of elements, including:

- **Typography:** Modify the font family, font size of text and data labels
- **Colors:** Customize color of dashboard backgrounds, borders, and other elements
- **Canvas & block styling:** Add paddings, shadows, or even use custom images as backgrounds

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
## Reference

:::tip
Hover over `PageTheme` or `BlockTheme` in the code editor to see suggestions for available parameters.
:::

<table style={{width: '100%', tableLayout: 'auto'}}>
  <thead>
    <tr>
      <th>Parameter</th>
      <th>Effects on Dashboard</th>
      <th>Options</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Page Theme</b></td>
    </tr>
    <tr>
      <td><code>background.bg_color</code></td>
      <td>Sets the background color for the area surrounding the canvas</td>
      <td>Any valid color value (e.g., "#FFFFFF", "rgb(255, 255, 255)")</td>
    </tr>
    <tr>
      <td><code>background.bg_image</code></td>
      <td>Sets the URL for a background image</td>
      <td>Valid image URL</td>
    </tr>
    <tr>
      <td><code>background.bg_repeat</code></td>
      <td>Determines how the background image repeats</td>
      <td>false, true, "x", "y", "space", "round"</td>
    </tr>
    <tr>
      <td><code>background.bg_size</code></td>
      <td>Determines how the background image is sized</td>
      <td>"cover", "contain"</td>
    </tr>
    <tr>
      <td><code>canvas.border.border_width</code></td>
      <td>Sets the width of the canvas border</td>
      <td>Number, String, or DetailedSpacing object</td>
    </tr>
    <tr>
      <td><code>canvas.border.border_radius</code></td>
      <td>Sets the roundness of the canvas corners</td>
      <td>Number, String, or DetailedRadius object</td>
    </tr>
    <tr>
      <td><code>canvas.border.border_color</code></td>
      <td>Sets the color of the canvas border</td>
      <td>Any valid color value</td>
    </tr>
    <tr>
      <td><code>canvas.border.border_style</code></td>
      <td>Sets the style of the canvas border</td>
      <td>"none", "solid", "dotted", "dashed", "inset", "outset", "ridge", "groove", "double"</td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_color</code></td>
      <td>Sets the background color of the canvas</td>
      <td>Any valid color value</td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_image</code></td>
      <td>Sets the URL for a background image</td>
      <td>Valid image URL</td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_repeat</code></td>
      <td>Determines how the background image repeats</td>
      <td>false, true, "x", "y", "space", "round"</td>
    </tr>
    <tr>
      <td><code>canvas.background.bg_size</code></td>
      <td>Determines how the background image is sized</td>
      <td>"cover", "contain"</td>
    </tr>
    <tr>
      <td><code>canvas.shadow</code></td>
      <td>Sets the shadow effect of the canvas</td>
      <td>"none", "sm", "md", "lg"</td>
    </tr>
    <tr>
      <td><code>canvas.opacity</code></td>
      <td>Sets the opacity of the canvas</td>
      <td>Number between 0 and 1</td>
    </tr>
    <tr>
      <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Block Theme</b></td>
    </tr>
    <tr>
      <td><code>block.label.font_family</code></td>
      <td>Sets the font family for block labels/titles</td>
      <td>Any valid font family name</td>
    </tr>
    <tr>
      <td><code>block.label.font_size</code></td>
      <td>Sets the font size for block labels/titles</td>
      <td>Number or String (e.g., "14px")</td>
    </tr>
    <tr>
      <td><code>block.label.font_color</code></td>
      <td>Sets the font color for block labels/titles</td>
      <td>Any valid color value</td>
    </tr>
    <tr>
      <td><code>block.label.font_weight</code></td>
      <td>Sets the font weight for block labels/titles</td>
      <td>"light", "normal", "medium", "semibold", "bold", "extrabold"</td>
    </tr>
    <tr>
      <td><code>block.label.font_style</code></td>
      <td>Sets the font style for block labels/titles</td>
      <td>"normal", "italic"</td>
    </tr>
    <tr>
      <td><code>block.text.font_family</code></td>
      <td>Sets the font family for block text content</td>
      <td>Any valid font family name</td>
    </tr>
    <tr>
      <td><code>block.text.font_size</code></td>
      <td>Sets the font size for block text content</td>
      <td>Number or String (e.g., "12px")</td>
    </tr>
    <tr>
      <td><code>block.text.font_color</code></td>
      <td>Sets the font color for block text content</td>
      <td>Any valid color value</td>
    </tr>
    <tr>
      <td><code>block.text.font_weight</code></td>
      <td>Sets the font weight for block text content</td>
      <td>"light", "normal", "medium", "semibold", "bold", "extrabold"</td>
    </tr>
    <tr>
      <td><code>block.text.font_style</code></td>
      <td>Sets the font style for block text content</td>
      <td>"normal", "italic"</td>
    </tr>
    <tr>
      <td><code>block.border.border_width</code></td>
      <td>Sets the width of block borders</td>
      <td>Number, String, or DetailedSpacing object</td>
    </tr>
    <tr>
      <td><code>block.border.border_radius</code></td>
      <td>Sets the roundness of block corners</td>
      <td>Number, String, or DetailedRadius object</td>
    </tr>
    <tr>
      <td><code>block.border.border_color</code></td>
      <td>Sets the color of block borders</td>
      <td>Any valid color value</td>
    </tr>
    <tr>
      <td><code>block.border.border_style</code></td>
      <td>Sets the style of block borders</td>
      <td>"none", "solid", "dotted", "dashed", "inset", "outset", "ridge", "groove", "double"</td>
    </tr>
    <tr>
      <td><code>block.background.bg_color</code></td>
      <td>Sets the background color of blocks</td>
      <td>Any valid color value</td>
    </tr>
    <tr>
      <td><code>block.background.bg_image</code></td>
      <td>Sets the URL for a background image</td>
      <td>Valid image URL</td>
    </tr>
    <tr>
      <td><code>block.background.bg_repeat</code></td>
      <td>Determines how the background image repeats</td>
      <td>false, true, "x", "y", "space", "round"</td>
    </tr>
    <tr>
      <td><code>block.background.bg_size</code></td>
      <td>Determines how the background image is sized</td>
      <td>"cover", "contain"</td>
    </tr>
    <tr>
      <td><code>block.padding</code></td>
      <td>Sets the internal padding of blocks</td>
      <td>Number, String, or DetailedSpacing object</td>
    </tr>
    <tr>
      <td><code>block.shadow</code></td>
      <td>Sets the shadow effect of blocks</td>
      <td>"none", "sm", "md", "lg"</td>
    </tr>
    <tr>
      <td><code>block.opacity</code></td>
      <td>Sets the opacity of blocks</td>
      <td>Number between 0 and 1</td>
    </tr>
  </tbody>
</table>

### DetailedSpacing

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

### DetailedRadius

Used for specifying different border radius values for each corner of an element.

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