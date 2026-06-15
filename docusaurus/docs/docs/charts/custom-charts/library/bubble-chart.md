---
title: Bubble Plot
description: "Bubble plot visualize the magnitude of a measurement using the size of the circle."
sidebar_custom_props:
  image: https://media.holistics.io/c30310cb-bubble-chart.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/bubble-plot.png
---

Bubble plot visualize the magnitude of a measurement using the size of the circle.

<!-- ![](https://cdn.holistics.io/docs/custom-chart/library/bubble-plot.png) -->
![](https://media.holistics.io/c30310cb-bubble-chart.png)

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef bubble_chart {
  label: 'Bubble Chart'
  description: 'To visualize the magnitude of a measurement using the size of each circle.'
  fields {
    field x_axis {
      label: 'X-axis'
      type: 'dimension'
      sort {
        apply_order: 1
        direction: 'asc'
      }
    }

    field y_axis {
      label: 'Y-axis'
      type: 'dimension'
      sort {
        apply_order: 2
        direction: 'asc'
      }
    }

    field size {
      label: 'Size'
      type: 'dimension'
      data_type: 'number'
      sort {
        apply_order: 3
        direction: 'asc'
      }
    }

  }

  template: @vgl {
    "data": {
      "values": @{values}
    },
    "mark": {"type": "circle", "opacity": 0.7, "color": "#255DD4"},
    "encoding": {
      "x": {
        "field": @{fields.x_axis.name},
        "type": "quantitative",
        "scale": {"zero": false},
        "axis": {"format": @{fields.x_axis.format}, "formatType": "holisticsFormat"}
      },
      "y": {
        "field": @{fields.y_axis.name},
        "type": "quantitative",
        "scale": {"zero": false},
        "axis": {"format": @{fields.y_axis.format}, "formatType": "holisticsFormat"}
      },
      "size": {
        "field": @{fields.size.name},
        "type": "quantitative",
        "title": null,
        "legend": {"orient": "bottom"}
      },
      "tooltip": [
        {"field": @{fields.x_axis.name}, "type": "quantitative", "format": @{fields.x_axis.format}, "formatType": "holisticsFormat"},
        {"field": @{fields.y_axis.name}, "type": "quantitative", "format": @{fields.y_axis.format}, "formatType": "holisticsFormat"},
        {"field": @{fields.size.name}, "type": "quantitative", "format": @{fields.size.format}, "formatType": "holisticsFormat"}
      ]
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
      "axisX": {"grid": true, "labelAngle": 0},
      "axisY": {"domain": false, "grid": true},
      "legend": {"orient": "bottom", "title": null, "labelFontSize": 11, "labelColor": "#858B9E", "symbolStrokeWidth": 0}
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/bubble_plot" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
CustomChart {
  fields {
    field x_axis {
      type: "dimension"
      label: "X axis"
    }

    field y_axis {
      type: "dimension"
      label: "Y axis"
    }

    field size {
      type: "dimension"
      label: "Size"
    }

  }

  template: @vgl {
    "data": {
      "values": @{values}
    },
    "mark": {
      "type": "circle",
      "opacity": 0.8,
      "stroke": "black",
      "strokeWidth": 1
    },
    "encoding": {
      "x": {
        "field": @{fields.x_axis.name},
        "type": "temporal",
        "axis": {"grid": false}
      },
      "y": {
        "field": @{fields.y_axis.name},
        "type": "nominal",
        "axis": {"title": ""}
      },
      "size": {
        "field": @{fields.size.name},
        "type": "quantitative",
        "title": "Annual Global Deaths",
        "legend": {"clipHeight": 30},
        "scale": {"rangeMax": 5000}
      },
      "color": {"field": @{fields.y_axis.name}, "type": "nominal", "legend": null}
    }
  };;
}
```

</div>

</details>
