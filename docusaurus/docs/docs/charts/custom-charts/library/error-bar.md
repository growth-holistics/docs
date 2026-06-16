---
title: Error Bar
description: "Error bar visualizes the uncertainty or degree of error in a reported measurement."
sidebar_custom_props:
  image: https://media.holistics.io/40eb724b-error-bar.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/error-bar.png
---

Error bar visualizes the uncertainty or degree of error in a reported measurement.

<!-- ![](https://cdn.holistics.io/docs/custom-chart/library/error-bar.png) -->
![](https://media.holistics.io/40eb724b-error-bar.png)

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef error_bar {
  label: 'Error Bar'
  description: 'To visualize the uncertainty or degree of error in a reported measurement across categories.'
  fields {
    field value {
      label: 'Value'
      type: 'dimension'
      data_type: 'number'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }
    field dimension {
      label: 'Dimension'
      type: 'dimension'
      sort {
        apply_order: 2
        direction: 'asc'
      }
    }
  }

  options {
    option point_color {
      type: 'color-picker'
      label: 'Point Color'
      default_value: '#255DD4'
    }
    option extent {
      type: 'select'
      label: 'Error extent'
      options: ['ci', 'stderr', 'stdev', 'iqr']
      default_value: 'ci'
    }
  }

  template: @vgl {
    "data": {
      "values": @{values}
    },
    "encoding": {
      "y": {
        "field": @{fields.dimension.name},
        "type": "ordinal"
      }
    },
    "layer": [
      {
        "mark": {
          "type": "errorbar",
          "extent": @{options.extent.value},
          "color": "#9CA3AF",
          "thickness": 1.5,
          "ticks": true
        },
        "encoding": {
          "x": {
            "field": @{fields.value.name},
            "type": "quantitative",
            "scale": {"zero": false},
            "axis": {"format": @{fields.value.format}, "formatType": "holisticsFormat"}
          },
          "tooltip": [
            {"field": @{fields.dimension.name}, "type": "nominal", "title": "Category"}
          ]
        }
      },
      {
        "mark": {
          "type": "point",
          "filled": true,
          "size": 80,
          "color": @{options.point_color.value}
        },
        "encoding": {
          "x": {
            "field": @{fields.value.name},
            "type": "quantitative",
            "aggregate": "mean",
            "scale": {"zero": false}
          },
          "tooltip": [
            {"field": @{fields.dimension.name}, "type": "nominal", "title": "Category"},
            {"field": @{fields.value.name}, "type": "quantitative", "aggregate": "mean", "title": "Mean", "format": @{fields.value.format}, "formatType": "holisticsFormat"}
          ]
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
      "axisY": {"domain": false, "grid": false}
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/error_bar" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
CustomChart {
  fields {
    field point {
      type: "dimension"
      label: "Points"
    }
    field variety {
      type: "dimension"
      label: "Variety"
    }
  }
  template: @vgl
  {
      "data": {
        "values": @{values}
      },
      "layer": [
        {
          "mark": {
            "type": "point",
            "filled": true
          },
          "encoding": {
            "x": {
              "type": "quantitative",
              "field": @{fields.point.name},
              "scale": {
                "zero": false
              },
              "title": "Barley Yield",
              "aggregate": "mean"
            },
            "color": {
              "value": "black"
            }
          }
        },
        {
          "mark": {
            "type": "errorbar",
            "extent": "ci"
          },
          "encoding": {
            "x": {
              "type": "quantitative",
              "field": @{fields.point.name},
              "title": "Barley Yield"
            }
          }
        }
      ],
      "encoding": {
        "y": {
          "type": "ordinal",
          "field": @{fields.variety.name}
        }
      }
    }
  ;;;
}
```

</div>

</details>
