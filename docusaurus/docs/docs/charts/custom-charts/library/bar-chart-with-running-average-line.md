---
title: Bar Chart with Running Average Line
description: "A chart template that overlays a running average line on a bar chart, so you can compare period-by-period values against a smoothed trend in a single view."
sidebar_custom_props:
  image: https://media.holistics.io/1c4e0e68-bar-chart-with-running-average-line.png
# sidebar_custom_props:
#   image: https://cdn.holistics.io/product/reporting-custom-chart/bar-chart-with-moving-average-20241031-354.png
---
<!-- <img alt="Bar chart with a running average line tracking the trend across bars" title="Bar Chart with Running Average Line" src="https://cdn.holistics.io/product/reporting-custom-chart/bar-chart-with-moving-average-20241031-354.png" width="900" height="600" /> -->
<img alt="Bar chart with a running average line tracking the trend across bars" title="Bar Chart with Running Average Line" src="https://media.holistics.io/1c4e0e68-bar-chart-with-running-average-line.png" width="900" height="600" />

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef bar_chart_with_running_average_line {
  label: 'Bar Chart with Running Average Line'
  description: 'To overlay a running average line on a bar chart and compare each period against a smoothed trend.'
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
      type: 'measure'
      sort {
        apply_order: 2
        direction: 'desc'
      }
    }
  }
  options {
    option tooltip {
      type: 'toggle'
      label: 'Show tooltip'
      default_value: true
    }
    option bar_color {
      type: 'color-picker'
      label: 'Bar color'
      default_value: '#255DD4'
    }
    option line_color {
      type: 'color-picker'
      label: 'Line color'
      default_value: '#E5484D'
    }
    option points_before {
      type: 'number-input'
      label: 'Points before'
      default_value: -3
    }
    option points_after {
      type: 'number-input'
      label: 'Points after'
      default_value: 0
    }
  }
  template: @vgl {
    "data": {"values": @{values}},
    "transform": [
      {
        "sort": [{"field": @{fields.dimension.name}}],
        "window": [{"op": "average", "field": @{fields.value.name}, "as": "avg"}],
        "frame": [@{options.points_before.value}, @{options.points_after.value}]
      }
    ],
    "layer": [
      {
        "mark": {"type": "bar", "tooltip": @{options.tooltip.value}, "color": @{options.bar_color.value}},
        "encoding": {
          "x": {
            "field": @{fields.dimension.name},
            "type": "temporal",
            "axis": {"format": @{fields.dimension.format}, "formatType": "holisticsFormat"}
          },
          "y": {
            "field": @{fields.value.name},
            "type": "quantitative",
            "axis": {"format": @{fields.value.format}, "formatType": "holisticsFormat"}
          }
        }
      },
      {
        "mark": {"type": "line", "tooltip": @{options.tooltip.value}, "color": @{options.line_color.value}, "strokeWidth": 2, "point": {"filled": true, "color": @{options.line_color.value}}},
        "encoding": {
          "x": {"field": @{fields.dimension.name}, "type": "temporal"},
          "y": {"field": "avg", "type": "quantitative"}
        }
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
      "bar": {"cornerRadius": 2}
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/combo_bar_chart_with_running_average_line" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
CustomChart {
	fields {
		field dimension {
			type: "dimension"
			label: "Dimension"
		}

		field measure {
			type: "measure"
			label: "Value"
		}
	}

	options {
		option tooltip {
			type: 'toggle'
			label: 'Show tooltip'
			default_value: true
		}
		option bar_color {
			type: 'color-picker'
			label: 'Bar color'
			default_value: '#00FFFF'
		}
		option line_color {
			type: 'color-picker'
			label: 'Line color'
			default_value: '#00FFFF'
		}
    option points_before {
      type: 'number-input'
      label: 'Points before'
      default_value: -3
    }
    option points_after {
      type: 'number-input'
      label: 'Points after'
      default_value: 0
    }    
	}

	template: @vgl {
		"data": {
			"values": @{values}
		},
    "transform": [
    {
      "sort": [{"field": @{fields.dimension.name}}],
      "window": [{"op": "average", "field": @{fields.measure.name}, "as": "avg"}],
      "frame": [@{options.points_before.value}, @{options.points_after.value}]
    }
    ],
    "layer": [
		{"mark": {
			"type": "bar",
			"tooltip": @{options.tooltip.value},
			"color": @{options.bar_color.value}
		},
		"encoding": {
			"x": {
				"field": @{fields.dimension.name}, 
				"type": "temporal", 
				"axis": {
					"labelAngle": -45,
					"format": @{fields.dimension.format},
					"formatType": "holisticsFormat"
				}
			},
			"y": {
				"field": @{fields.measure.name}, 
				"type": "quantitative",
				"axis": {
					"format": @{fields.measure.format},
					"formatType": "holisticsFormat"
				}
			}
		}
  },
    {"mark": {
			"type": "line",
			"tooltip": @{options.tooltip.value},
			"color": @{options.line_color.value}
		},
  "encoding": {
    "x": {"field": @{fields.dimension.name}, "type": "nominal"},
    "y": {"field": "avg", "type": "quantitative"}
  }
  
  }
  ]};;
}
```

</div>

</details>
