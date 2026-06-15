---
title: "AML Theme and Colors"
sidebar_label: "AML Theme and Colors"
description: "Reference syntax for PageTheme, BlockTheme, VizTheme, and ColorPalette AML objects"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dashboard Themes](/docs/admin/dashboard-themes)
- [Themes and Colors](/docs/charts/themes-and-colors)
:::

Dashboard themes in Holistics are defined using three AML objects: `PageTheme`, `BlockTheme`, and `VizTheme`. These can be declared inline in a dashboard file or in a shared file (e.g. `themes.aml`) for reuse across dashboards. Each object maps to a level in the dashboard visual hierarchy:

<img alt="Theme component hierarchy" title="Theme component hierarchy" src="https://media.holistics.io/a706ab0a-theme-demo.png" width="800" height="600" />

```aml
// Reusable theme declared in themes.aml
PageTheme my_theme {
  color {
    data: palette_name
  }
  canvas { ... }
  block { ... }
  viz { ... }
}
```

See [Dashboard Themes](/docs/admin/dashboard-themes) for how-to guides on applying and creating themes.

## PageTheme

`PageTheme` is the top-level theme object. It controls the full visual hierarchy of a dashboard: page background, canvas area, block styling, and visualization styling.

Parameter name | Description
-------------- | -----------
`color`        | Default [color palette](/docs/charts/themes-and-colors#color-palettes) for all charts in the dashboard
`background`   | Background of the outer page viewport
`canvas`       | Styling for the main canvas area
`block`        | Default styling for all blocks
`viz`          | Default styling for all visualizations
`custom_css`   | Custom CSS injected into the dashboard

### color

Sets the default color palette for all charts in the dashboard.

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `data` | The color palette to use for chart data series | A [`ColorPalette`](#colorpalette) identifier defined in your project |

### background

Controls the outermost page container (the viewport surrounding the canvas).

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `bg_color` | Background color | Any valid [CSS `<color>`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value) e.g. `"#ffffff"`, `"rgb(255 0 153)"` |
| `bg_image` | Background image | Any valid [CSS `<image>`](https://developer.mozilla.org/en-US/docs/Web/CSS/image) e.g. `"https://..."`, `"linear-gradient(blue, red)"` |
| `bg_repeat` | How the background image repeats | `false`, `true`, `"x"`, `"y"`, `"space"`, `"round"` |
| `bg_size` | How the background image is sized | `"cover"`, `"contain"` |

### canvas

Controls the primary reporting area that contains all dashboard blocks.

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `border.*` | Canvas border | See [BorderTheme](#bordertheme) |
| `background.*` | Canvas background | See [BgTheme](#bgtheme) |
| `shadow` | Canvas shadow effect | `"none"`, `"sm"`, `"md"`, `"lg"` |
| `opacity` | Canvas opacity | Number between `0` and `1` |

### block

Default styling applied to all blocks in the dashboard. Can be overridden per block using `BlockTheme`.

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `label.*` | Font styling for block titles | See [FontTheme](#fonttheme) |
| `text.*` | Font styling for block text content | See [FontTheme](#fonttheme) |
| `border.*` | Block border | See [BorderTheme](#bordertheme) |
| `background.*` | Block background | See [BgTheme](#bgtheme) |
| `padding` | Internal block padding | Number, String, or [DetailedSpacing](#detailedspacing) |
| `shadow` | Block shadow effect | `"none"`, `"sm"`, `"md"`, `"lg"` |
| `opacity` | Block opacity | Number between `0` and `1` |

### viz

Default styling for data visualizations. Currently supports table-based visualizations ([Data Table](/docs/charts/table), [Pivot Table](/docs/charts/pivot-table), [Metric Sheet](/docs/charts/metric-sheets)) and [KPI Metric](/docs/charts/metric-kpi).

#### viz.table

**Note:** Table styling has an override hierarchy: `general` styles are overridden by `header`, then `sub_header`, then `sub_title`.

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `general.bg_color` | Table body background color | Any valid color value e.g. `"#ffffff"` |
| `general.hover_color` | Row hover background color | Any valid color value |
| `general.banding_color` | Alternating row color | Any valid color value |
| `general.font_size` | Font size for all table text | Number or String e.g. `12`, `"12px"` |
| `general.font_color` | Font color for all table text | Any valid color value |
| `general.font_family` | Font family for all table text | Any valid font family name |
| `general.border_color` | Table outer border color | Any valid color value |
| `general.border_width` | Table border and grid line thickness | Number or String |
| `general.grid_color` | Table grid line color | Any valid color value |
| `header.bg_color` | Header background color | Any valid color value |
| `header.font_size` | Header font size | Number or String |
| `header.font_color` | Header font color | Any valid color value |
| `header.font_weight` | Header font weight | `"light"`, `"normal"`, `"medium"`, `"semibold"`, `"bold"`, `"extrabold"` |
| `sub_header.bg_color` | Pivot Table sub-header background color | Any valid color value |
| `sub_header.font_size` | Pivot Table sub-header font size | Number or String |
| `sub_header.font_color` | Pivot Table sub-header font color | Any valid color value |
| `sub_header.font_weight` | Pivot Table sub-header font weight | `"light"`, `"normal"`, `"medium"`, `"semibold"`, `"bold"`, `"extrabold"` |
| `sub_title.font_size` | Metric Sheet subtitle font size | Number or String |
| `sub_title.font_color` | Metric Sheet subtitle font color | Any valid color value |
| `sub_title.font_weight` | Metric Sheet subtitle font weight | `"light"`, `"normal"`, `"medium"`, `"semibold"`, `"bold"`, `"extrabold"` |

#### viz.metric_kpi

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `alignment` | Aligns all KPI Metric elements inside the visualization | `"left"`, `"right"`, `"center"` |
| `label.*` | Font styling for the KPI label | See [FontTheme](#fonttheme) |
| `value.*` | Font styling for the KPI value | See [FontTheme](#fonttheme) |
| `progress.text.*` | Font styling for the progress caption | See [FontTheme](#fonttheme) |
| `progress.indicator.*` | Background of the filled progress bar | See [BgTheme](#bgtheme) |
| `progress.track.*` | Background of the progress bar track | See [BgTheme](#bgtheme) |
| `trend.positive.text.*` | Font styling for positive trend text | See [FontTheme](#fonttheme) |
| `trend.positive.background.*` | Background of positive trend badge | See [BgTheme](#bgtheme) |
| `trend.negative.text.*` | Font styling for negative trend text | See [FontTheme](#fonttheme) |
| `trend.negative.background.*` | Background of negative trend badge | See [BgTheme](#bgtheme) |
| `trend.neutral.text.*` | Font styling for neutral trend text | See [FontTheme](#fonttheme) |
| `trend.neutral.background.*` | Background of neutral trend badge | See [BgTheme](#bgtheme) |

### custom_css

Injects custom CSS into the dashboard. Accepts any valid CSS code.

```aml
PageTheme my_theme {
  custom_css: @css
    .my-class { color: red; }
  ;;
}
```

See [Custom CSS](/docs/admin/dashboard-themes/custom-css) for details and examples.

---

## BlockTheme

`BlockTheme` overrides the block styling from `PageTheme` for a specific block. It accepts the same parameters as the [`block` section of `PageTheme`](#block).

```aml
Dashboard my_dashboard {
  block text_block: TextBlock {
    theme: BlockTheme {
      background {
        bg_color: 'transparent'
      }
    }
  }
}
```

---

## VizTheme

Use `theme { }` inside any `viz` property to override its styling for that block. Accepts the same parameters as the [`viz` section of `PageTheme`](#viz).

```aml
Dashboard my_dashboard {
  block viz_block: VizBlock {
    viz: PivotTable {
      theme {
        table {
          general {
            bg_color: 'white'
          }
        }
      }
    }
  }
}
```

```aml
Dashboard my_dashboard {
  block kpi_block: VizBlock {
    viz: MetricKpi {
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
    }
  }
}
```

---

## ColorPalette

`ColorPalette` defines a named set of colors that can be applied to chart data series. Palettes are declared in `.palette.aml` files and referenced by name in the [`color` block of `PageTheme`](#color) or project settings.

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `title` | Display name shown in the palette picker | String |
| `categorical.colors` | Ordered list of colors for chart data series | Array of CSS color strings (hex, rgb, oklch, etc.) |

```aml
ColorPalette my_palette {
  title: "My Palette"
  categorical {
    colors: [
      "#FF5733",
      "#33FF57",
      "#3357FF"
    ]
  }
}
```

See [Color Palettes](/docs/charts/themes-and-colors#color-palettes) for a full guide on creating and applying palettes.

---

## Helper types

### FontTheme

Used for text styling in blocks and visualizations.

| Property | Description | Accepted values |
| --- | --- | --- |
| `font_family` | Font family. [Learn more](/docs/admin/dashboard-themes/use-custom-fonts) | String |
| `font_source` | Source URL for a custom web font (used to load the font if not already available) | String |
| `font_size` | Font size (e.g. `14`, `"14px"`, `"1rem"`) | Number or String |
| `font_color` | Font color | String |
| `font_weight` | Font weight | `"light"`, `"normal"`, `"medium"`, `"semibold"`, `"bold"`, `"extrabold"` |
| `font_style` | Font style | `"normal"`, `"italic"` |
| `letter_spacing` | Letter spacing | Number or String |
| `text_decoration` | Text decoration | `"underline"`, `"overline"`, `"line-through"` |
| `text_transform` | Text transform | `"uppercase"`, `"lowercase"`, `"capitalize"` |

### BgTheme

Used for background styling in `canvas`, `block`, and KPI Metric progress bars and trend badges.

| Property | Description | Accepted values |
| --- | --- | --- |
| `bg_color` | Background color | String |
| `bg_image` | Background image | String |
| `bg_repeat` | How the background image repeats | Boolean, `"x"`, `"y"`, `"space"`, `"round"` |
| `bg_size` | How the background image is sized | `"cover"`, `"contain"` |

### BorderTheme

Used for border styling in `canvas` and `block`.

| Property | Description | Accepted values |
| --- | --- | --- |
| `border_width` | Border width | Number, String, or [DetailedSpacing](#detailedspacing) |
| `border_radius` | Corner roundness | Number, String, or [DetailedRadius](#detailedradius) |
| `border_color` | Border color | Any valid [CSS `<color>`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value) |
| `border_style` | Border style | `"none"`, `"solid"`, `"dotted"`, `"dashed"`, `"inset"`, `"outset"`, `"ridge"`, `"groove"`, `"double"` |

### DetailedSpacing

Used for specifying different spacing values for each side of an element (e.g. `border_width`, `padding`).

| Property | Description | Type |
| --- | --- | --- |
| `top` | Spacing for the top side | Number or String |
| `left` | Spacing for the left side | Number or String |
| `bottom` | Spacing for the bottom side | Number or String |
| `right` | Spacing for the right side | Number or String |

```aml
padding: {
  top: 10,
  left: "5px",
  bottom: 10,
  right: "5px"
}
```

### DetailedRadius

Used for specifying different border-radius values for each corner of an element (e.g. `border_radius`).

| Property | Description | Type |
| --- | --- | --- |
| `top_left` | Radius for the top-left corner | Number or String |
| `top_right` | Radius for the top-right corner | Number or String |
| `bottom_left` | Radius for the bottom-left corner | Number or String |
| `bottom_right` | Radius for the bottom-right corner | Number or String |

```aml
border_radius: {
  top_left: 5,
  top_right: "10px",
  bottom_left: 5,
  bottom_right: "10px"
}
```
