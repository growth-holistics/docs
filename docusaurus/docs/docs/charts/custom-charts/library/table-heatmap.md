---
title: Table Heatmap
description: "Table Heatmap uses color to visualize the magnitude or intensity of a measurement in relation to two other dimensions."
sidebar_custom_props:
  image: https://media.holistics.io/5581e3d4-table-heatmap.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/product/reporting-custom-chart/table_heatmap-20241031-356.png
---

Table Heatmap uses color to visualize the magnitude or intensity of a measurement in relation to two other dimensions. This chart is useful when you want to quickly spot pattern of interactions between two dimensions.

<!-- <img alt="reporting-custom-chart/table_heatmap" title="reporting-custom-chart/table_heatmap" src="https://cdn.holistics.io/product/reporting-custom-chart/table_heatmap-20241031-356.png" width="900" height="600" /> -->
<img alt="reporting-custom-chart/table_heatmap" title="reporting-custom-chart/table_heatmap" src="https://media.holistics.io/5581e3d4-table-heatmap.png" width="900" height="600" />

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef table_heatmap {
  label: 'Table Heatmap'
  description: 'To reveal patterns across days and months by coloring each cell of a calendar grid by a measure value.'
  fields {
    field date {
      label: 'Date'
      type: 'dimension'
      data_type: 'date'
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
  template: @vgl {
    "data": {
      "values": @{values}
    },
    "mark": {
      "type": "rect",
      "tooltip": true
    },
    "config": {
      "background": null,
      "font": "Inter",
      "axis": {
        "domain": false,
        "ticks": false,
        "labelPadding": 8,
        "labelColor": "#858B9E",
        "labelFontSize": 11,
        "titleColor": "#858B9E",
        "titleFontSize": 11
      },
      "axisX": {
        "format": "%e",
        "labelAngle": 0
      },
      "view": {
        "step": 13,
        "strokeWidth": 0
      },
      "legend": {
        "labelColor": "#858B9E",
        "labelFontSize": 11,
        "titleColor": "#858B9E",
        "titleFontSize": 11
      }
    },
    "encoding": {
      "x": {
        "type": "ordinal",
        "field": @{fields.date.name},
        "title": "Day",
        "timeUnit": "date"
      },
      "y": {
        "type": "ordinal",
        "field": @{fields.date.name},
        "title": "Month",
        "timeUnit": "month"
      },
      "color": {
        "type": "quantitative",
        "field": @{fields.value.name},
        "scale": {"scheme": "blues"},
        "legend": {
          "title": null
        },
        "aggregate": "max"
      }
    }
  }
  ;; 
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/table_heatmap" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
CustomChart {
  fields {
    field date {
      type: 'dimension',
      label: "Pick a date field",
    }
    field temperature {
      type: 'measure',
      label: "Then a number field",
    }
  }
  template: @vgl {
    "data": {
      "values": @{values}
    },
    "mark": {
      "type": "rect",
      "tooltip": true
    },
    "config": {
      "axis": {
        "domain": false
      },
      "view": {
        "step": 13,
        "strokeWidth": 0
      }
    },
    "encoding": {
      "x": {
        "axis": {
          "format": "%e",
          "labelAngle": 0
        },
        "type": "ordinal",
        "field": @{fields.date.name},
        "title": "Day",
        "timeUnit": "date"
      },
      "y": {
        "type": "ordinal",
        "field": @{fields.date.name},
        "title": "Month",
        "timeUnit": "month"
      },
      "color": {
        "type": "quantitative",
        "field": @{fields.temperature.name},
        "legend": {
          "title": null
        },
        "aggregate": "max"
      }
    }
  }
  ;; 
}
```

</div>

</details>
