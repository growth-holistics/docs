---
title: Bar Chart with Average Line
description: "A custom chart template that adds a horizontal average line to a bar chart, so viewers can instantly see how each value compares to the overall average."
sidebar_custom_props:
  image: https://media.holistics.io/fd47d802-bar-chart-with-average-line.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/combo-bar-avg-line.png
---

<!-- <img alt="Bar chart with a horizontal average line overlaid across the bars" title="Bar Chart with Average Line" src="https://cdn.holistics.io/docs/custom-chart/library/combo-bar-avg-line.png" width="1514" height="1098" /> -->
<img alt="Bar chart with a horizontal average line overlaid across the bars" title="Bar Chart with Average Line" src="https://media.holistics.io/fd47d802-bar-chart-with-average-line.png" width="1514" height="1098" />

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef bar_chart_with_average_line {
  label: 'Bar Chart with Average Line'
  description: 'To compare bar values against a horizontal average line across the whole series.'
  fields {
    field dimension {
      label: 'Dimension'
      type: 'dimension'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }
    field series {
      label: 'Series'
      type: 'dimension'
      sort {
        apply_order: 2
        direction: 'asc'
      }
    }
    field value {
      label: 'Value'
      type: 'measure'
      sort {
        apply_order: 3
        direction: 'desc'
      }
    }
  }
  options {
  }
  template: @vgl {
    "data": {"values": @{values}},
    "layer": [
      {
        "mark": {"type": "bar", "tooltip": true},
        "encoding": {
          "x": {
            "field": @{fields.dimension.name},
            "axis": {"format": @{fields.dimension.format}, "formatType": "holisticsFormat"}
          },
          "y": {
            "field": @{fields.value.name},
            "type": "quantitative",
            "axis": {"format": @{fields.value.format}, "formatType": "holisticsFormat"}
          },
          "xOffset": {"field": @{fields.series.name}},
          "color": {
            "field": @{fields.series.name},
            "legend": {"title": null}
          }
        }
      },
      {
        "mark": {"type": "rule", "strokeDash": [4, 4], "color": "#E5484D", "size": 2, "tooltip": true},
        "encoding": {
          "y": {"aggregate": "mean", "field": @{fields.value.name}, "type": "quantitative"},
          "tooltip": [{"aggregate": "mean", "field": @{fields.value.name}, "type": "quantitative", "title": "Average", "format": @{fields.value.format}, "formatType": "holisticsFormat"}]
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
      "axisX": {"grid": false, "labelAngle": -45},
      "axisY": {"domain": false, "grid": true},
      "legend": {"orient": "bottom", "title": null, "labelFontSize": 11, "labelColor": "#858B9E", "symbolType": "circle", "symbolStrokeWidth": 0},
      "bar": {"cornerRadius": 2}
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/combo_bar_chart_with_average_line" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
CustomChart {
  fields {
    field x {
      type: 'dimension'
    }
    field legend {
      type: 'dimension'
    }
    field y {
      type: 'measure'
    }
  }
  options {
  }
  template: @vgl {
    "data": {"values": @{values}},
    "layer": [{
      "mark": {
        "type": "bar",
        "tooltip": true
      },
      "encoding": {
        "x": {
          "field": @{fields.x.name},
          "axis": {
            "format": @{fields.x.format},
            "formatType": "holisticsFormat",
            "labelAngle": 45
          }
        },
        "y": {
          "field": @{fields.y.name},
          "type": "quantitative",
          "axis": {
            "format": @{fields.y.format},
            "formatType": "holisticsFormat"
          }
        },
        "xOffset": {
          "field": @{fields.legend.name}
        },
        "color": {
          "field": @{fields.legend.name}
        },
      }
    }, {
      "mark": "rule",
      "encoding": {
        "y": {
          "aggregate": "mean",
          "field": @{fields.y.name},
          "type": "quantitative"
        },
        "color": {"value": "firebrick"},
        "size": {"value": 3}
      }
    }],
  };;
}
```

</div>

</details>
