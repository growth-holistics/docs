---
title: Trellis Chart
description: "A Trellis plot (or small multiple) is a series of similar plots that displays different subsets of the same data, facilitating comparison across subsets."
sidebar_custom_props:
  image: https://media.holistics.io/f571ada3-trellis-chart.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/trellis-chart.png
---

A Trellis plot (or small multiple) is a series of similar plots that displays different subsets of the same data, facilitating comparison across subsets.

<!-- ![](https://cdn.holistics.io/docs/custom-chart/library/trellis-chart.png) -->
![](https://media.holistics.io/f571ada3-trellis-chart.png)

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
// Generate comparative insights across segments
// 1) Select a row dimension to categorize data into segments,
// 2) Choose an x-axis dimension (may not work with time yet)

CustomChartDef trellis_chart {
  label: 'Trellis Chart'
  description: 'To display a series of similar small-multiple plots, one per subset, so you can compare patterns across segments.'
  fields {
    field facet {
      label: 'Facet'
      type: 'dimension'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }
    field x_axis {
      label: 'X-axis'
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
    option show_y_axis_label {
      label: 'Show Y axis label'
      type: 'toggle'
      default_value: true
    }

    option row_sort {
      label: "Row Sort perference"
      type: "select"
      options: ['ascending','descending']
      default_value: 'ascending'
    }

    option row_height {
      label: "Height of the row"
      type: "number-input"
      default_value: '25'
    }

    option row_width {
      label: "Width of the chart"
      type: "number-input"
      default_value: '800'
    }

    option row_space {
      label: "Space between rows"
      type: "number-input"
      default_value: '25'
    }

    option fill_color {
      label: 'Fill Color'
      type: 'color-picker'
      default_value: '#aaa'
    }


  }

  template: @vgl {
    "data": { "values": @{values}},

    "transform": [
      {
        "window": [
          {
            "op": "mean",
            "field": @{fields.value.name},
            "as": "meanValue"
          }
        ],
        "frame": [null, null],
        "groupby": [@{fields.facet.name}]
      }
    ],

    "facet": {
      "row": {
        "field": @{fields.facet.name},
        "type": "nominal",
        "sort": @{options.row_sort.value},
        "header": {
          "title": "@{fields.facet.name} (@{fields.value.name})"
        }
      }
    },

    "spacing": {"row": @{options.row_space.value}},

//    "height": "container",
//    "width": "container",

    "spec": {
      "layer": [
        {
          "height": @{options.row_height.value},
          "width": @{options.row_width.value},
          "mark": "bar",
          "encoding": {
            "x": {
              "field": @{fields.x_axis.name},
              "title": @{fields.x_axis.name},
              "type": "ordinal"
            },
            "y": {
              "field": @{fields.value.name},
              "type": "quantitative",
              "scale": {"zero": false},
              "axis": {
                "title": null,
                "labels": @{options.show_y_axis_label.value}
              }
            },
            "color": {
              "value": @{options.fill_color.value}
            },
            "tooltip": [
              {"field": @{fields.facet.name}, "title": @{fields.facet.name}},
              {"field": @{fields.x_axis.name}, "title": @{fields.x_axis.name}},
              {"field": @{fields.value.name}, "title": @{fields.value.name}, "type": "quantitative"},
              {"field": "meanValue", "title": "Mean for row", "type": "quantitative"}
            ]
          }
        }
      ]
    },
    "config": {
      "background": null,
      "view": {"stroke": null},
      "font": "Inter",
      "axis": {
        "title": null,
        "ticks": false,
        "domain": false,
        "labelPadding": 10,
        "labelFontSize": 11,
        "labelColor": "#858B9E",
        "titleColor": "#858B9E",
      },
      "axisX": {"grid": false, "labelAngle": -45},
      "axisY": {
        "grid": true,
        "gridDash": [8, 3],
        "gridColor": "#F4F6F8",
        "gridOpacity": 1,
        "format": "~s"
      },
      "header": {
        "labelAngle": 0,
        "labelAlign": "left",
        "labelColor": "#858B9E",
        "titleColor": "#858B9E",
        "labelFontSize": 11,
        "titleColor": "#858B9E",
        "titleFontSize": 11
      },
      "bar": {"cornerRadius": 2}
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/facet_column" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
// Generate comparative insights across segments
// 1) Select a row dimension to categorize data into segments,
// 2) Choose an x-axis dimension (may not work with time yet)

CustomChart {
  fields {
    // row
    field row {
      type: "dimension"
      label: "Facet to group into rows"
    }

    // x axis
    field x {
      type: "dimension"
      label: "X-axis (categorical) "
    }

    // measure
    field measure {
      type: "measure"
      label: "Metric to measure"
    }
  }
  options {
    option show_y_axis_label {
      label: 'Show Y axis label'
      type: 'toggle'
      default_value: true
    }

    option row_sort {
      label: "Row Sort perference"
      type: "select"
      options: ['ascending','descending']
      default_value: 'ascending'
    }

    option row_height {
      label: "Height of the row"
      type: "number-input"
      default_value: '25'
    }

    option row_width {
      label: "Width of the chart"
      type: "number-input"
      default_value: '800'
    }

    option row_space {
      label: "Space between rows"
      type: "number-input"
      default_value: '25'
    }

    option fill_color {
      label: 'Fill Color'
      type: 'color-picker'
      default_value: '#aaa'
    }


  }

  template: @vgl {
    "data": { "values": @{values}},

    "transform": [
      {
        "window": [
          {
            "op": "mean",
            "field": @{fields.measure.name},
            "as": "meanValue"
          }
        ],
        "frame": [null, null],
        "groupby": [@{fields.row.name}]
      }
    ],

    "facet": {
      "row": {
        "field": @{fields.row.name},
        "type": "nominal",
        "sort": @{options.row_sort.value},
        "header": {
          "title": "@{fields.row.name} (@{fields.measure.name})",
          "labelAngle": 0,
          "labelAlign": "left"
        }
      }
    },

    "spacing": {"row": @{options.row_space.value}},

//    "height": "container",
//    "width": "container",

    "spec": {
      "layer": [
        {
          "height": @{options.row_height.value},
          "width": @{options.row_width.value},
          "mark": "bar",
          "encoding": {
            "x": {
              "field": @{fields.x.name},
              "title": @{fields.x.name},
              "type": "ordinal"
            },
            "y": {
              "field": @{fields.measure.name},
              "type": "quantitative",
              "scale": {"zero": false},
              "axis": {
                "title": null,
                "labels": @{options.show_y_axis_label.value},
                "ticks": false,
                "format": "~s"
              }
            },
            "color": {
              "value": @{options.fill_color.value}
            },
            "tooltip": [
              {"field": @{fields.row.name}, "title": @{fields.row.name}},
              {"field": @{fields.x.name}, "title": @{fields.x.name}},
              {"field": @{fields.measure.name}, "title": @{fields.measure.name}, "type": "quantitative"},
              {"field": "meanValue", "title": "Mean for row", "type": "quantitative"}
            ]
          }
        }
      ]
    },
    "config": {
      "axis": {
        "grid": false,
        "domain": false
      }
    }
  };;
}
```

</div>

</details>
