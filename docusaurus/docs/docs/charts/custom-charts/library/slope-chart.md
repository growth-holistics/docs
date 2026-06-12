---
title: Slope Chart
description: "A slope chart compares each category's value at two points in time, making increases, decreases, and rank changes immediately visible."
draft: true
# TODO: remove draft flag and add a real thumbnail before publishing
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/slope-chart.png
---

A slope chart answers "who went up, who went down, and by how much?" between two points in time: this quarter vs last quarter revenue by region, NPS by segment before and after a launch, or cost per team across two budget cycles. Each category is one line whose slope is the story; lines are colored by direction (up, down, flat) and labeled directly at both ends, so there is no legend to decode.

If you feed it more than two periods, it automatically compares the first and last, ignoring the ones in between. It works best with roughly 10 or fewer categories; for many categories use the [Faceted Sparkline](/docs/charts/custom-charts/library/faceted-sparkline), and for rank stories over many periods use the [Bump Chart](/docs/charts/custom-charts/library/bump-chart). Hovering a line or label highlights that category and fades the rest.

<!-- TODO: add a screenshot of the rendered chart here -->

<div className="chart-definition-code">

```aml
CustomChartDef slope_chart {
  label: 'Slope Chart'
  description: 'Use this chart to compare each category at two points in time, with lines colored by direction of change and labeled at both ends.'

  fields {
    field period {
      label: 'Period'
      type: 'dimension'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }

    field category {
      label: 'Category'
      type: 'dimension'
      sort {
        apply_order: 2
        direction: 'asc'
      }
    }

    field value {
      label: 'Value'
      type: 'measure'
      data_type: 'number'
      sort {
        apply_order: 3
        direction: 'asc'
      }
    }
  }

  options {
    option increase_color {
      label: 'Increase Color'
      type: 'color-picker'
      default_value: '#2cb67f'
    }

    option decrease_color {
      label: 'Decrease Color'
      type: 'color-picker'
      default_value: '#e5484d'
    }

    option show_change {
      label: 'Show % change on the right label'
      type: 'toggle'
      default_value: true
    }
  }

  template: @vg {
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    "description": "Two-endpoint slope chart with direction coloring and direct labels.",
    "autosize": "none",
    "padding": 0,
    "signals": [
      {
        "name": "width",
        "init": "containerSize()[0]",
        "on": [{ "events": "window:resize", "update": "containerSize()[0]" }]
      },
      {
        "name": "height",
        "init": "containerSize()[1]",
        "on": [{ "events": "window:resize", "update": "containerSize()[1]" }]
      },
      {"name": "gutter", "update": "clamp(width * 0.22, 90, 240)"},
      {"name": "firstPeriod", "update": "length(data('periods')) ? data('periods')[0].period : null"},
      {"name": "lastPeriod", "update": "length(data('periods')) ? data('periods')[length(data('periods')) - 1].period : null"},
      {
        "name": "hoveredCat",
        "value": null,
        "on": [
          {
            "events": "@slopeLine:mouseover, @startDot:mouseover, @endDot:mouseover, @leftLabel:mouseover, @rightLabel:mouseover",
            "update": "datum.category"
          },
          {
            "events": "@slopeLine:mouseout, @startDot:mouseout, @endDot:mouseout, @leftLabel:mouseout, @rightLabel:mouseout",
            "update": "null"
          }
        ]
      }
    ],
    "data": [
      {
        "name": "source",
        "values": @{values},
        "transform": [
          {"type": "formula", "expr": "datum['@{fields.period.name}']", "as": "period"},
          {"type": "formula", "expr": "datum['@{fields.category.name}']", "as": "category"},
          {"type": "formula", "expr": "datum['@{fields.value.name}']", "as": "amount"},
          {"type": "filter", "expr": "datum.amount != null"}
        ]
      },
      {
        "name": "periods",
        "source": "source",
        "transform": [
          {"type": "aggregate", "groupby": ["period"]},
          {"type": "collect", "sort": {"field": "period"}}
        ]
      },
      {
        "name": "starts",
        "source": "source",
        "transform": [
          {"type": "filter", "expr": "datum.period === firstPeriod"},
          {
            "type": "aggregate",
            "groupby": ["category"],
            "fields": ["amount"],
            "ops": ["sum"],
            "as": ["amount"]
          }
        ]
      },
      {
        "name": "ends",
        "source": "source",
        "transform": [
          {"type": "filter", "expr": "datum.period === lastPeriod"},
          {
            "type": "aggregate",
            "groupby": ["category"],
            "fields": ["amount"],
            "ops": ["sum"],
            "as": ["end_amount"]
          }
        ]
      },
      {
        "name": "slopes",
        "source": "starts",
        "transform": [
          {
            "type": "lookup",
            "from": "ends",
            "key": "category",
            "fields": ["category"],
            "values": ["end_amount"],
            "as": ["end_amount"]
          },
          {"type": "filter", "expr": "datum.end_amount != null"},
          {"type": "formula", "expr": "datum.end_amount - datum.amount", "as": "delta"},
          {
            "type": "formula",
            "expr": "datum.delta > 0 ? 'up' : (datum.delta < 0 ? 'down' : 'flat')",
            "as": "direction"
          },
          {"type": "collect", "sort": {"field": "category"}}
        ]
      },
      {
        "name": "extents",
        "source": "slopes",
        "transform": [
          {"type": "fold", "fields": ["amount", "end_amount"], "as": ["which", "v"]}
        ]
      },
      {
        "name": "left_labels",
        "source": "slopes",
        "transform": [
          {"type": "formula", "expr": "scale('y', datum.amount)", "as": "targetY"},
          {"type": "formula", "expr": "0", "as": "fx"},
          {
            "type": "force",
            "static": true,
            "forces": [
              {"force": "x", "x": "fx", "strength": 1},
              {"force": "y", "y": "targetY", "strength": 0.6},
              {"force": "collide", "radius": 8}
            ]
          }
        ]
      },
      {
        "name": "right_labels",
        "source": "slopes",
        "transform": [
          {"type": "formula", "expr": "scale('y', datum.end_amount)", "as": "targetY"},
          {"type": "formula", "expr": "0", "as": "fx"},
          {
            "type": "force",
            "static": true,
            "forces": [
              {"force": "x", "x": "fx", "strength": 1},
              {"force": "y", "y": "targetY", "strength": 0.6},
              {"force": "collide", "radius": 8}
            ]
          }
        ]
      }
    ],
    "scales": [
      {
        "name": "x",
        "type": "point",
        "domain": {"signal": "[firstPeriod, lastPeriod]"},
        "range": [{"signal": "gutter"}, {"signal": "width - gutter"}]
      },
      {
        "name": "y",
        "type": "linear",
        "nice": true,
        "zero": false,
        "domain": {"data": "extents", "field": "v"},
        "range": [{"signal": "height - 30"}, 14]
      },
      {
        "name": "color",
        "type": "ordinal",
        "domain": ["up", "down", "flat"],
        "range": [@{options.increase_color.value}, @{options.decrease_color.value}, "#9ba1a6"]
      }
    ],
    "axes": [
      {
        "orient": "bottom",
        "scale": "x",
        "domain": false,
        "ticks": false,
        "labelFontSize": 12,
        "labelFontWeight": 600,
        "labelPadding": 8,
        "offset": -22
      }
    ],
    "marks": [
      {
        "type": "rule",
        "name": "slopeLine",
        "from": {"data": "slopes"},
        "encode": {
          "update": {
            "x": {"scale": "x", "signal": "firstPeriod"},
            "x2": {"scale": "x", "signal": "lastPeriod"},
            "y": {"scale": "y", "field": "amount"},
            "y2": {"scale": "y", "field": "end_amount"},
            "stroke": {"scale": "color", "field": "direction"},
            "strokeWidth": {"signal": "hoveredCat === datum.category ? 3.5 : 2"},
            "opacity": {"signal": "hoveredCat === null || hoveredCat === datum.category ? 1 : 0.15"},
            "tooltip": {
              "signal": "{'Category': datum.category, 'From': format(datum.amount, ','), 'To': format(datum.end_amount, ','), 'Change': format(datum.delta, '+,') + (datum.amount !== 0 ? ' (' + format(datum.delta / datum.amount, '+.1%') + ')' : '')}"
            }
          }
        }
      },
      {
        "type": "symbol",
        "name": "startDot",
        "from": {"data": "slopes"},
        "encode": {
          "update": {
            "x": {"scale": "x", "signal": "firstPeriod"},
            "y": {"scale": "y", "field": "amount"},
            "fill": {"scale": "color", "field": "direction"},
            "size": {"value": 70},
            "opacity": {"signal": "hoveredCat === null || hoveredCat === datum.category ? 1 : 0.15"}
          }
        }
      },
      {
        "type": "symbol",
        "name": "endDot",
        "from": {"data": "slopes"},
        "encode": {
          "update": {
            "x": {"scale": "x", "signal": "lastPeriod"},
            "y": {"scale": "y", "field": "end_amount"},
            "fill": {"scale": "color", "field": "direction"},
            "size": {"value": 70},
            "opacity": {"signal": "hoveredCat === null || hoveredCat === datum.category ? 1 : 0.15"}
          }
        }
      },
      {
        "type": "text",
        "name": "leftLabel",
        "from": {"data": "left_labels"},
        "encode": {
          "update": {
            "x": {"scale": "x", "signal": "firstPeriod", "offset": -10},
            "y": {"field": "y"},
            "align": {"value": "right"},
            "baseline": {"value": "middle"},
            "text": {"signal": "datum.category + '  ' + format(datum.amount, ',')"},
            "limit": {"signal": "gutter - 14"},
            "fontSize": {"value": 11},
            "fontWeight": {"signal": "hoveredCat === datum.category ? 700 : 400"},
            "fill": {"value": "#374151"},
            "opacity": {"signal": "hoveredCat === null || hoveredCat === datum.category ? 1 : 0.25"}
          }
        }
      },
      {
        "type": "text",
        "name": "rightLabel",
        "from": {"data": "right_labels"},
        "encode": {
          "update": {
            "x": {"scale": "x", "signal": "lastPeriod", "offset": 10},
            "y": {"field": "y"},
            "align": {"value": "left"},
            "baseline": {"value": "middle"},
            "text": {
              "signal": "format(datum.end_amount, ',') + (@{options.show_change.value} && datum.amount !== 0 ? ' (' + format(datum.delta / datum.amount, '+.0%') + ')' : '') + '  ' + datum.category"
            },
            "limit": {"signal": "gutter - 14"},
            "fontSize": {"value": 11},
            "fontWeight": {"signal": "hoveredCat === datum.category ? 700 : 400"},
            "fill": {"value": "#374151"},
            "opacity": {"signal": "hoveredCat === null || hoveredCat === datum.category ? 1 : 0.25"}
          }
        }
      }
    ]
  };;
}
```

</div>

<!-- TODO: add the View on GitHub footer link once the template lands in
     https://github.com/holistics/custom-chart-library -->
