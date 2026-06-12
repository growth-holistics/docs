---
title: Table Heatmap
description: "Table Heatmap uses color to visualize the magnitude or intensity of a measurement in relation to two other dimensions."
sidebar_custom_props:
  image: https://cdn.holistics.io/product/reporting-custom-chart/table_heatmap-20241031-356.png
---

Table Heatmap uses color to visualize the magnitude or intensity of a measurement in relation to two other dimensions. This chart is useful when you want to quickly spot pattern of interactions between two dimensions.

:::info Get Template 

https://github.com/holistics/custom-chart-library/tree/main/table_heatmap

:::

<img alt="reporting-custom-chart/table_heatmap" title="reporting-custom-chart/table_heatmap" src="https://cdn.holistics.io/product/reporting-custom-chart/table_heatmap-20241031-356.png" width="900" height="600" />

<Tabs groupId="custom-chart-syntax">
<TabItem value="new" label="New syntax">

<div className="chart-definition-code">

```aml
CustomChartDef table_heatmap {
  label: 'Table Heatmap'
  description: "Table Heatmap uses color to visualize the magnitude or intensity of a measurement in relation to two other dimensions."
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

</TabItem>
<TabItem value="legacy" label="Legacy syntax">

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

</TabItem>
</Tabs>
