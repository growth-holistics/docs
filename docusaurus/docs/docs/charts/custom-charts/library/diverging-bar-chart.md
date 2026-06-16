---
title: Diverging Bar Chart
description: "A diverging bar chart splits positive and negative values around a zero baseline, ideal for variance against budget or plan."
# TODO: add a real thumbnail
sidebar_custom_props:
  image: https://media.holistics.io/3ba4bd01-diverging-bar-chart.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/diverging-bar-chart.png
---

A diverging bar chart splits positive and negative values around a zero baseline, ideal for variance against budget or plan. Categories are sorted by value so the biggest gains and shortfalls sit at opposite ends.

![](https://media.holistics.io/3ba4bd01-diverging-bar-chart.png)

<div className="chart-definition-code">

```aml
CustomChartDef diverging_bar_chart {
  label: 'Diverging Bar Chart'
  description: 'To split positive and negative values around a zero baseline, ideal for showing variance against budget or plan.'
  fields {
    field dimension {
      label: 'Dimension'
      type: 'dimension'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }
    field value {
      label: 'Value'
      type: 'measure'
      sort {
        apply_order: 2
        direction: 'desc'
      }
    }
  }
  options {
    option positive_color {
      type: 'color-picker'
      label: 'Positive Color'
      default_value: '#2cb67f'
    }
    option negative_color {
      type: 'color-picker'
      label: 'Negative Color'
      default_value: '#e5484d'
    }
    option show_tooltip {
      type: 'toggle'
      label: 'Show tooltip'
      default_value: true
    }
  }
  template: @vgl
  {
    "data": {"values": @{values}},
    "mark": {
      "type": "bar",
      "tooltip": @{options.show_tooltip.value}
    },
    "encoding": {
      "y": {
        "field": @{fields.dimension.name},
        "type": "nominal",
        "sort": "-x"
      },
      "x": {
        "field": @{fields.value.name},
        "type": "quantitative",
        "axis": {
          "format": @{fields.value.format},
          "formatType": "holisticsFormat"
        }
      },
      "color": {
        "condition": {
          "test": "datum['@{fields.value.name}'] >= 0",
          "value": @{options.positive_color.value}
        },
        "value": @{options.negative_color.value}
      }
    },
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
      "bar": {"cornerRadius": 2}
    }
  }
  ;;
}
```

</div>

<!-- TODO: add the View on GitHub footer link once the template lands in
     https://github.com/holistics/custom-chart-library -->
