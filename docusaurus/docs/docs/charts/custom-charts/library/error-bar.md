---
title: Error Bar
description: "Error bar visualizes the uncertainty or degree of error in a reported measurement."
sidebar_custom_props:
  image: https://cdn.holistics.io/docs/custom-chart/library/error-bar.png
---

Error bar visualizes the uncertainty or degree of error in a reported measurement.

:::info Get Template 

https://github.com/holistics/custom-chart-library/tree/main/error_bar

:::

![](https://cdn.holistics.io/docs/custom-chart/library/error-bar.png)

<Tabs groupId="custom-chart-syntax">
<TabItem value="new" label="New syntax">

<div className="chart-definition-code">

```aml
CustomChartDef error_bar {
  label: 'Error Bar'
  description: "Error bar visualizes the uncertainty or degree of error in a reported measurement."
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

</TabItem>
<TabItem value="legacy" label="Legacy syntax">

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

</TabItem>
</Tabs>
