---
title: Bar Chart with Average Line
description: "A custom chart template that adds a horizontal average line to a bar chart, so viewers can instantly see how each value compares to the overall average."
sidebar_custom_props:
  image: https://cdn.holistics.io/docs/custom-chart/library/combo-bar-avg-line.png
---

<img alt="Bar chart with a horizontal average line overlaid across the bars" title="Bar Chart with Average Line" src="https://cdn.holistics.io/docs/custom-chart/library/combo-bar-avg-line.png" width="1514" height="1098" />

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef bar_chart_with_average_line {
  label: 'Bar Chart with Average Line'
  description: "A custom chart template that adds a horizontal average line to a bar chart, so viewers can instantly see how each value compares to the overall average."
  fields {
    field x {
      type: 'dimension'
    }
    field legend {
      type: 'dimension'
      data_type: 'string'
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
      data_type: 'string'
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
