---
title: Bullet Chart
description: "A bullet chart shows a measure against a target and qualitative ranges, packing KPI-versus-goal context into a compact bar."
sidebar_custom_props:
  image: https://media.holistics.io/4a601342-bullet-chart.png
# sidebar_custom_props:
#   image: https://media.holistics.io/faf9e6f0-bullet-chart.png
---

A bullet chart shows a measure against a target and qualitative ranges, packing KPI-versus-goal context into a compact bar.

![](https://media.holistics.io/4a601342-bullet-chart.png)

<div className="chart-definition-code">

```aml
CustomChartDef bullet_chart {
  label: 'Bullet Chart'
  description: 'To compare target, pace, and current values across categories in a compact bullet chart layout.'

  fields {
    field dimension {
      label: 'Dimension'
      type: 'dimension'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }

    field target {
      label: 'Target'
      type: 'measure'
      sort {
        apply_order: 2
        direction: 'desc'
      }
    }

    field pace {
      label: 'Pace'
      type: 'measure'
      sort {
        apply_order: 3
        direction: 'desc'
      }
    }

    field current {
      label: 'Current'
      type: 'measure'
      sort {
        apply_order: 4
        direction: 'desc'
      }
    }
  }

  options {
    option show_tooltip {
      label: 'Show tooltip'
      type: 'toggle'
      default_value: true
    }

    option current_bar_height {
      label: 'Current bar height'
      type: 'number-input'
      default_value: 8
    }

    option target_tick_thickness {
      label: 'Target tick thickness'
      type: 'number-input'
      default_value: 2
    }
  }

  template: @vgl {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "description": "A reusable target-vs-pace-vs-current bullet-style comparison chart.",
    "data": {"values": @{values}},
    "transform": [
      {
        "calculate": "datum['@{fields.target.name}']",
        "as": "target_value"
      },
      {
        "calculate": "datum['@{fields.pace.name}']",
        "as": "pace_value"
      },
      {
        "calculate": "datum['@{fields.current.name}']",
        "as": "current_value"
      },
      {
        "calculate": "datum['@{fields.dimension.name}']",
        "as": "category_value"
      },
      {
        "fold": ["target_value", "pace_value", "current_value"],
        "as": ["series_key", "series_value"]
      },
      {
        "calculate": "{'target_value':'Target','pace_value':'Pace','current_value':'Current'}[datum.series_key]",
        "as": "series_label"
      },
      {
        "calculate": "indexof(['Target','Pace','Current'], datum.series_label)",
        "as": "series_order"
      }
    ],
    "encoding": {
      "y": {
        "field": "category_value",
        "type": "ordinal"
      },
      "x": {
        "field": "series_value",
        "type": "quantitative",
        "stack": null
      },
      "order": {
        "field": "series_order",
        "type": "quantitative",
        "sort": "ascending"
      },
      "tooltip": [
        {
          "field": "category_value",
          "type": "nominal",
          "title": "Category"
        },
        {
          "field": "current_value",
          "type": "quantitative",
          "title": "Current"
        },
        {
          "field": "pace_value",
          "type": "quantitative",
          "title": "Pace"
        },
        {
          "field": "target_value",
          "type": "quantitative",
          "title": "Target"
        }
      ]
    },
    "layer": [
      {
        "mark": "bar",
        "params": [
          {
            "name": "series_hover",
            "select": {
              "type": "point",
              "fields": ["series_label"]
            },
            "bind": {"legend": "pointerover"}
          }
        ],
        "encoding": {
          "color": {
            "field": "series_label",
            "type": "nominal",
            "legend": {},
            "scale": {
              "domain": ["Target", "Pace", "Current"],
              "range": ["#9CA3AF", "#E5E7EB", "#4F46E5"]
            }
          },
          "opacity": {
            "value": 0
          }
        }
      },
      {
        "transform": [
          {
            "filter": "datum.series_label === 'Pace'"
          }
        ],
        "mark": {
          "type": "bar",
          "tooltip": @{options.show_tooltip.value}
        },
        "encoding": {
          "color": {
            "field": "series_label",
            "type": "nominal",
            "legend": null,
            "scale": {
              "domain": ["Target", "Pace", "Current"],
              "range": ["#9CA3AF", "#E5E7EB", "#4F46E5"]
            }
          },
          "opacity": {
            "condition": {
              "param": "series_hover",
              "value": 1
            },
            "value": 0.25
          }
        }
      },
      {
        "transform": [
          {
            "filter": "datum.series_label === 'Current'"
          }
        ],
        "mark": {
          "type": "bar",
          "height": @{options.current_bar_height.value},
          "tooltip": @{options.show_tooltip.value}
        },
        "encoding": {
          "color": {
            "field": "series_label",
            "type": "nominal",
            "legend": null,
            "scale": {
              "domain": ["Target", "Pace", "Current"],
              "range": ["#9CA3AF", "#E5E7EB", "#4F46E5"]
            }
          },
          "opacity": {
            "condition": {
              "param": "series_hover",
              "value": 1
            },
            "value": 0.25
          }
        }
      },
      {
        "transform": [
          {
            "filter": "datum.series_label === 'Target'"
          }
        ],
        "mark": {
          "type": "tick",
          "thickness": @{options.target_tick_thickness.value},
          "tooltip": @{options.show_tooltip.value}
        },
        "encoding": {
          "color": {
            "field": "series_label",
            "type": "nominal",
            "legend": null,
            "scale": {
              "domain": ["Target", "Pace", "Current"],
              "range": ["#9CA3AF", "#E5E7EB", "#4F46E5"]
            }
          },
          "opacity": {
            "condition": {
              "param": "series_hover",
              "value": 1
            },
            "value": 0.25
          }
        }
      }
    ],
    "config": {
      "background": null,
      "view": {"stroke": null},
      "font": "Inter",
      "axis": {
        "title": null,
        "ticks": false,
        "labelPadding": 10,
        "labelFontSize": 11,
        "labelColor": "#858B9E",
        "titleColor": "#858B9E",
        "labelOverlap": "parity",
        "gridDash": [8, 3],
        "gridColor": "#F4F6F8",
        "domainColor": "#bec1cb"
      },
      "axisX": {"grid": true},
      "axisY": {"domain": false, "grid": false},
      "legend": {
        "orient": "top",
        "direction": "horizontal",
        "symbolType": "square",
        "symbolSize": 80,
        "labelLimit": 140,
        "symbolOpacity": 1,
        "title": null,
        "labelFontSize": 11,
        "labelColor": "#858B9E",
        "symbolStrokeWidth": 0
      },
      "bar": {
        "cornerRadius": 2
      },
      "tick": {
        "thickness": 2,
        "size": 22
      }
    }
  };;
}
```

</div>

<!-- TODO: add the View on GitHub footer link once the template lands in
     https://github.com/holistics/custom-chart-library -->
