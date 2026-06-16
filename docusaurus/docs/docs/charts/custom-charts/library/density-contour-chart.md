---
title: Density Contour Plot
description: "A density contour plot overlays per-group 2D density contours on a scatter plot, revealing where observations cluster across two metrics and how groups overlap."
# TODO: add a real thumbnail
sidebar_custom_props:
  image: https://media.holistics.io/42c139b5-density-contour-chart.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/density-contour-chart.png
---

A density contour plot shows where observations concentrate across two numeric metrics, with a set of nested contour lines per group, like a topographic map of each group's density. Use it when a plain scatter plot turns into an unreadable cloud: customer spend vs frequency by segment, product price vs rating by category, or response time vs load by service. The contours make each group's center of mass and spread obvious, and where groups overlap or sit apart.

Feed it raw observations (one row per record) for two numeric fields plus a grouping field; the chart estimates each group's 2D density with KDE. Hovering a group in the legend highlights its contours and points. Adapted from the Vega "Contour Plot" example.

![](https://media.holistics.io/42c139b5-density-contour-chart.png)

<div className="chart-definition-code">

```aml
CustomChartDef density_contour {
  label: 'Density Contour Plot'
  description: 'To show where observations cluster across two numeric metrics, with per-group 2D density contours over a scatter plot.'

  fields {
    field x_axis {
      label: 'X-axis'
      type: 'dimension'
      data_type: 'number'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }

    field y_axis {
      label: 'Y-axis'
      type: 'dimension'
      data_type: 'number'
      sort {
        apply_order: 2
        direction: 'asc'
      }
    }

    field group {
      label: 'Group'
      type: 'dimension'
      sort {
        apply_order: 3
        direction: 'asc'
      }
    }
  }

  options {
    option bandwidth {
      label: 'Smoothing bandwidth (0 = automatic)'
      type: 'number-input'
      default_value: 0
    }

    option contour_levels {
      label: 'Number of contour levels'
      type: 'select'
      options: [2, 3, 4, 5, 6]
      default_value: 4
    }

    option show_points {
      label: 'Show scatter points'
      type: 'toggle'
      default_value: true
    }

    option show_heatmap {
      label: 'Show filled density heatmap'
      type: 'toggle'
      default_value: false
    }

    option color_scheme {
      label: 'Color scheme'
      type: 'select'
      options: ['tableau10', 'category10', 'accent', 'dark2', 'paired', 'set2']
      default_value: 'tableau10'
    }
  }

  template: @vg {
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    "signals": [
      {
        "name": "width",
        "init": "containerSize()[0] - 82",
        "on": [{ "events": "window:resize", "update": "containerSize()[0] - 82" }]
      },
      {
        "name": "height",
        "init": "containerSize()[1] - 68",
        "on": [{ "events": "window:resize", "update": "containerSize()[1] - 68" }]
      },
      {"name": "bw", "update": "@{options.bandwidth.value} <= 0 ? -1 : @{options.bandwidth.value}"},
      {"name": "levels", "update": "@{options.contour_levels.value}"},
      {"name": "showHeatmap", "update": "@{options.show_heatmap.value}"},
      {
        "name": "hovered",
        "value": null,
        "on": [
          {"events": "@legendSymbol:mouseover, @legendLabel:mouseover", "update": "datum.value"},
          {"events": "@legendSymbol:mouseout, @legendLabel:mouseout", "update": "null"}
        ]
      }
    ],
    "data": [
      {
        "name": "source",
        "values": @{values},
        "transform": [
          {"type": "formula", "expr": "datum['@{fields.x_axis.name}']", "as": "x_value"},
          {"type": "formula", "expr": "datum['@{fields.y_axis.name}']", "as": "y_value"},
          {"type": "formula", "expr": "datum['@{fields.group.name}']", "as": "group"},
          {"type": "filter", "expr": "datum.x_value != null && datum.y_value != null"}
        ]
      },
      {
        "name": "density",
        "source": "source",
        "transform": [
          {
            "type": "kde2d",
            "groupby": ["group"],
            "size": [{"signal": "width"}, {"signal": "height"}],
            "x": {"expr": "scale('x', datum.x_value)"},
            "y": {"expr": "scale('y', datum.y_value)"},
            "bandwidth": {"signal": "[bw, bw]"},
            "counts": true
          }
        ]
      },
      {
        "name": "contours",
        "source": "density",
        "transform": [
          {
            "type": "isocontour",
            "field": "grid",
            "resolve": "shared",
            "levels": {"signal": "levels"}
          }
        ]
      }
    ],
    "scales": [
      {
        "name": "x",
        "type": "linear",
        "round": true,
        "nice": true,
        "zero": true,
        "domain": {"data": "source", "field": "x_value"},
        "range": [0, {"signal": "width"}]
      },
      {
        "name": "y",
        "type": "linear",
        "round": true,
        "nice": true,
        "zero": true,
        "domain": {"data": "source", "field": "y_value"},
        "range": [{"signal": "height"}, 0]
      },
      {
        "name": "color",
        "type": "ordinal",
        "domain": {"data": "source", "field": "group", "sort": true},
        "range": {"scheme": @{options.color_scheme.value}}
      }
    ],
    "axes": [
      {"scale": "x", "orient": "bottom", "tickCount": 5, "title": "@{fields.x_axis.name}"},
      {"scale": "y", "orient": "left", "title": "@{fields.y_axis.name}"}
    ],
    "legends": [
      {
        "stroke": "color",
        "title": null,
        "encode": {
          "symbols": {
            "name": "legendSymbol",
            "interactive": true,
            "update": {
              "strokeWidth": {"value": 2},
              "opacity": {"signal": "hovered === null || hovered === datum.value ? 1 : 0.2"}
            }
          },
          "labels": {
            "name": "legendLabel",
            "interactive": true,
            "update": {
              "opacity": {"signal": "hovered === null || hovered === datum.value ? 1 : 0.3"}
            }
          }
        }
      }
    ],
    "marks": [
      {
        "type": "symbol",
        "from": {"data": "source"},
        "encode": {
          "update": {
            "x": {"scale": "x", "field": "x_value"},
            "y": {"scale": "y", "field": "y_value"},
            "size": {"value": 14},
            "fill": {"scale": "color", "field": "group"},
            "fillOpacity": {
              "signal": "@{options.show_points.value} ? (hovered === null ? 0.35 : (hovered === datum.group ? 0.6 : 0.06)) : 0"
            },
            "tooltip": {
              "signal": "{'Group': datum.group, '@{fields.x_axis.name}': format(datum.x_value, ','), '@{fields.y_axis.name}': format(datum.y_value, ',')}"
            }
          }
        }
      },
      {
        "type": "image",
        "from": {"data": "density"},
        "clip": true,
        "encode": {
          "update": {
            "x": {"value": 0},
            "y": {"value": 0},
            "width": {"signal": "width"},
            "height": {"signal": "height"},
            "aspect": {"value": false},
            "opacity": {"signal": "showHeatmap ? 0.8 : 0"}
          }
        },
        "transform": [
          {
            "type": "heatmap",
            "field": "datum.grid",
            "resolve": "shared",
            "color": {"expr": "scale('color', datum.datum.group)"}
          }
        ]
      },
      {
        "type": "path",
        "clip": true,
        "from": {"data": "contours"},
        "encode": {
          "enter": {
            "strokeWidth": {"value": 1.5},
            "stroke": {"scale": "color", "field": "group"}
          },
          "update": {
            "strokeOpacity": {
              "signal": "hovered === null ? 0.9 : (hovered === datum.group ? 1 : 0.12)"
            }
          }
        },
        "transform": [
          {"type": "geopath", "field": "datum.contour"}
        ]
      }
    ],
    "config": {
      "background": null,
      "axis": {
        "grid": true,
        "gridDash": [8, 3],
        "gridColor": "#F4F6F8",
        "domain": false,
        "ticks": false,
        "labelColor": "#858B9E",
        "labelFont": "Inter",
        "labelFontSize": 11,
        "labelPadding": 10,
        "titleColor": "#858B9E",
        "titleFont": "Inter",
        "titleFontSize": 11
      },
      "axisY": {"titlePadding": 6},
      "legend": {
        "orient": "top",
        "direction": "horizontal",
        "symbolType": "stroke",
        "labelColor": "#858B9E",
        "labelFont": "Inter",
        "labelFontSize": 11
      }
    }
  };;
}
```

</div>

<!-- TODO: add the View on GitHub footer link once the template lands in
     https://github.com/holistics/custom-chart-library -->
