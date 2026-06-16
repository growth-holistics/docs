---
title: Histogram
description: "Histogram group numerical values into discrete ranges (bins) and use bars to visualize the number of members in the bins."
sidebar_position: 3
sidebar_custom_props:
  image: https://media.holistics.io/20b2e228-histogram.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/product/reporting-custom-chart/histogram-20241031-358.png
---

Histogram group numerical values into discrete ranges (bins) and use bars to visualize the number of members in the bins. This is a simple yet effective visualization to quickly grasp the distribution of a numerical variable.

<!-- <img alt="reporting-custom-chart/histogram" title="reporting-custom-chart/histogram" src="https://cdn.holistics.io/product/reporting-custom-chart/histogram-20241031-358.png" width="900" height="600" /> -->
<img alt="reporting-custom-chart/histogram" title="reporting-custom-chart/histogram" src="https://media.holistics.io/20b2e228-histogram.png" width="900" height="600" />

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef histogram {
  label: 'Histogram'
  description: 'To group numerical values into discrete ranges (bins) and use bars to show how many members fall into each bin.'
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
      type: 'dimension'
      data_type: 'number'
      sort {
        apply_order: 2
        direction: 'asc'
      }
    }
  }
  options {
    option max_bins {
      type: 'number-input'
      label: 'Max bins'
      default_value: 40
    }
  }
  template: @vgl {
    "data": {"values": @{values}},
    "transform": [
      {"bin": {"maxbins": @{options.max_bins.value}}, "field": @{fields.value.name}, "as": "bin_start"}
    ],
    "mark": {"type": "bar", "color": "#255DD4", "tooltip": true},
    "encoding": {
      "x": {"field": "bin_start", "type": "quantitative", "bin": {"binned": true}, "axis": {"format": @{fields.value.format}, "formatType": "holisticsFormat"}},
      "x2": {"field": "bin_start_end"},
      "y": {"aggregate": "count", "title": "Count"}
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
      "axisX": {"grid": false, "labelAngle": 0},
      "axisY": {"domain": false, "grid": true},
      "bar": {"cornerRadius": 2}
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/histogram_chart" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
CustomChart {
  fields {
    field grain {
      type: 'dimension'
    }
    field metric {
      type: 'dimension' // this type can be dimenson or measure depends on the type of field that you want to create the histogram on
    }
  }
  template: @vgl
  {
    "data": {"values": @{values}},
    "transform": [
      {"bin": {"maxbins": 40}, "field": @{fields.metric.name}, "as": "binned_price"}
    ],
    "mark": {
      "type": "bar",
      "tooltip": true
    },
    "encoding": {
      "x": {"field": "binned_price", "type": "quantitative", "bin": {"binned": true, "step": 20}},
      "x2": {"field": "binned_price_end"},
      "y": {"aggregate": "count"}
    }
  }
  ;;
}
```

</div>

</details>
