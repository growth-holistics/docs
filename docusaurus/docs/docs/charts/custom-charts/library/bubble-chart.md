---
title: Bubble Plot
description: "Bubble plot visualize the magnitude of a measurement using the size of the circle."
sidebar_custom_props:
  image: https://cdn.holistics.io/docs/custom-chart/library/bubble-plot.png
---

Bubble plot visualize the magnitude of a measurement using the size of the circle.

:::info Get Template 

https://github.com/holistics/custom-chart-library/tree/main/bubble_plot

:::

![](https://cdn.holistics.io/docs/custom-chart/library/bubble-plot.png)

<Tabs groupId="custom-chart-syntax">
<TabItem value="new" label="New syntax">

<div className="chart-definition-code">

```aml
CustomChartDef bubble_chart {
  label: 'Bubble Chart'
  description: "Bubble plot visualize the magnitude of a measurement using the size of the circle."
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

</TabItem>
<TabItem value="legacy" label="Legacy syntax">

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

</TabItem>
</Tabs>
