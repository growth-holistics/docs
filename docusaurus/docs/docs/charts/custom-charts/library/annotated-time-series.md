---
title: Annotated Time Series
description: "A line chart with labeled event markers, so viewers can connect metric movements to campaigns, releases, and incidents."
draft: true
# TODO: remove draft flag and add a real thumbnail before publishing
# sidebar_custom_props:
#   image: https://cdn.holistics.io/docs/custom-chart/library/annotated-time-series.png
---

A line chart with labeled event markers, so viewers can connect metric movements to campaigns, releases, and incidents. Events come from a third field input: map a column that holds the event name on event dates and is null everywhere else (for example, a calculated field or a left join from an events table).

<!-- TODO: add a screenshot of the rendered chart here -->

<div className="chart-definition-code">

```aml
CustomChartDef annotated_time_series {
  label: 'Annotated Time Series'
  description: "A line chart with labeled event markers, so viewers can connect metric movements to campaigns, releases, and incidents."
  fields {
    field date {
      type: 'dimension'
      label: 'Date'
      data_type: 'date'
    }
    field value {
      type: 'measure'
      label: 'Value'
    }
    field event_label {
      type: 'dimension'
      label: 'Event Label (null on non-event dates)'
      data_type: 'string'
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
    "transform": [
      {"calculate": "datum['@{fields.date.name}']", "as": "date_value"},
      {"calculate": "datum['@{fields.value.name}']", "as": "metric_value"},
      {"calculate": "datum['@{fields.event_label.name}']", "as": "event_label"}
    ],
    "layer": [
      {
        "mark": {"type": "line", "tooltip": true, "color": @{options.line_color.value}},
        "encoding": {
          "x": {"field": "date_value", "type": "temporal", "title": null},
          "y": {
            "field": "metric_value",
            "type": "quantitative",
            "axis": {
              "format": @{fields.value.format},
              "formatType": "holisticsFormat"
            },
            "title": null
          }
        }
      },
      {
        "transform": [
          {"filter": "datum.event_label != null && datum.event_label != ''"}
        ],
        "layer": [
          {
            "mark": {"type": "rule", "strokeDash": [4, 4], "color": @{options.event_color.value}},
            "encoding": {
              "x": {"field": "date_value", "type": "temporal"},
              "tooltip": [
                {"field": "event_label", "type": "nominal", "title": "Event"},
                {"field": "date_value", "type": "temporal", "title": "Date"}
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
              "x": {"field": "date_value", "type": "temporal"},
              "text": {"field": "event_label"}
            }
          }
        ]
      }
    ]
  }
  ;;
}
```

</div>

<!-- TODO: add the View on GitHub footer link once the template lands in
     https://github.com/holistics/custom-chart-library -->
