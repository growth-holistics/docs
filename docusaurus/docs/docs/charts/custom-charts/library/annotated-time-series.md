---
title: Annotated Time Series
description: "A line chart with labeled event markers, so viewers can connect metric movements to campaigns, releases, and incidents."
# TODO: add a real thumbnail
sidebar_custom_props:
  image: https://media.holistics.io/beca8cdb-annotated-time-series.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/annotated-time-series.png
---

A line chart with labeled event markers, so viewers can connect metric movements to campaigns, releases, and incidents. Events come from a third field input: map a column that holds the event name on event dates and is null everywhere else (for example, a calculated field or a left join from an events table).

![](https://media.holistics.io/beca8cdb-annotated-time-series.png)

<div className="chart-definition-code">

```aml
CustomChartDef annotated_time_series {
  label: 'Annotated Time Series'
  description: 'To plot a metric over time with labeled event markers tied to specific dates.'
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
    field event_label {
      label: 'Event Label'
      type: 'dimension'
      sort {
        apply_order: 3
        direction: 'asc'
      }
    }
  }
  options {
    option line_color {
      type: 'color-picker'
      label: 'Line Color'
      default_value: '#255dd4'
    }
    option event_color {
      type: 'color-picker'
      label: 'Event Marker Color'
      default_value: '#e5484d'
    }
  }
  template: @vgl
  {
    "data": {"values": @{values}},
    "layer": [
      {
        "mark": {"type": "line", "tooltip": true, "color": @{options.line_color.value}},
        "encoding": {
          "x": {
            "field": @{fields.date.name},
            "type": "temporal"
          },
          "y": {
            "field": @{fields.value.name},
            "type": "quantitative",
            "axis": {
              "format": @{fields.value.format},
              "formatType": "holisticsFormat"
            }
          },
          "tooltip": [
            {"field": @{fields.date.name}, "type": "temporal", "title": "Date"},
            {"field": @{fields.value.name}, "type": "quantitative", "title": "Value", "format": @{fields.value.format}, "formatType": "holisticsFormat"}
          ]
        }
      },
      {
        "transform": [
          {"filter": "datum['@{fields.event_label.name}'] != null && datum['@{fields.event_label.name}'] != ''"}
        ],
        "layer": [
          {
            "mark": {"type": "rule", "strokeDash": [4, 4], "color": @{options.event_color.value}},
            "encoding": {
              "x": {"field": @{fields.date.name}, "type": "temporal"},
              "tooltip": [
                {"field": @{fields.event_label.name}, "type": "nominal", "title": "Event"},
                {"field": @{fields.date.name}, "type": "temporal", "title": "Date"}
              ]
            }
          },
          {
            "mark": {
              "type": "text",
              "angle": 270,
              "align": "left",
              "baseline": "bottom",
              "dx": 4,
              "color": @{options.event_color.value}
            },
            "encoding": {
              "x": {"field": @{fields.date.name}, "type": "temporal"},
              "text": {"field": @{fields.event_label.name}}
            }
          }
        ]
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
      "axisX": {"grid": false, "labelAngle": 0},
      "axisY": {"domain": false, "grid": true},
      "legend": {"orient": "bottom", "title": null, "labelFontSize": 11, "labelColor": "#858B9E", "symbolStrokeWidth": 0}
    }
  }
  ;;
}
```

</div>

<!-- TODO: add the View on GitHub footer link once the template lands in
     https://github.com/holistics/custom-chart-library -->
