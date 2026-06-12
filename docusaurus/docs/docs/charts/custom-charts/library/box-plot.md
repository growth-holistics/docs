---
title: Box Plot
description: "Box plot summarize the distribution of quantitative values by visualizing the median, first and third quartile in a single chart."
sidebar_custom_props:
  image: https://cdn.holistics.io/product/reporting-custom-chart/box-plot-20241031-359.png
---

Box plot summarize the distribution of quantitative values by visualizing the median, first and third quartile in a single chart.

### Basic Box Plot

![](https://cdn.holistics.io/docs/custom-chart/library/box-plot-basic.png)

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
CustomChartDef box_plot {
  label: 'Box Plot'
  description: "Box plot summarize the distribution of quantitative values by visualizing the median, first and third quartile in a single chart."
  fields {
    field a {                    // this is to define to holistics the first field input
      type: "dimension"
      label: "Categorical field"
    }
    field b {                  // this is to define to holistics the second field input
      type: "dimension"            
      label: "Quantitative field"
    }
  }

  options {
    option tooltip {
      type: 'toggle'
      label: 'Show tooltip'
      default_value: true
    }
  }

  template: @vgl {
    "data": {
      "values": @{values}
    },

    "mark": {
      "type": "boxplot",
      "extent": "min-max",
      "tooltip": @{options.tooltip.value}
    },

    "encoding": {
      "x": {
        "field": @{fields.a.name}, 
        "type": "nominal"
      },

      "color": {
        "field": @{fields.a.name}, 
        "type": "nominal", 
        "legend": null
      },
      
      "y": {
        "field": @{fields.b.name},
        "type": "quantitative",
        "scale": {"zero": false}
      }
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/box_plot" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
CustomChart {
  fields {
    field a {                    // this is to define to holistics the first field input
      type: "dimension"
      label: "Categorical field"
    }
    field b {                  // this is to define to holistics the second field input
      type: "dimension"            
      label: "Quantitative field"
    }
  }

  options {
    option tooltip {
      type: 'toggle'
      label: 'Show tooltip'
      default_value: true
    }
  }

  template: @vgl {
    "data": {
      "values": @{values}
    },

    "mark": {
      "type": "boxplot",
      "extent": "min-max",
      "tooltip": @{options.tooltip.value}
    },

    "encoding": {
      "x": {
        "field": @{fields.a.name}, 
        "type": "nominal"
      },

      "color": {
        "field": @{fields.a.name}, 
        "type": "nominal", 
        "legend": null
      },
      
      "y": {
        "field": @{fields.b.name},
        "type": "quantitative",
        "scale": {"zero": false}
      }
    }
  };;
}
```

</div>

</details>


### Box Plot with tooltip

![](https://cdn.holistics.io/docs/custom-chart/library/box-plot-interaction.png)

### Horizontal Box Plot 

![](https://cdn.holistics.io/docs/custom-chart/library/box-plot-horizontal.png)

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
// Box Plot with horizontal boxes. Select a categorical and quantitative items
// control colors, outliers, extent and font style

CustomChartDef box_plot_horizontal {
  label: 'Horizontal Box Plot'
  description: "Box plot summarize the distribution of quantitative values by visualizing the median, first and third quartile in a single chart."
  fields {
    field group {                    // this is to define to holistics the first field input
      type: "dimension"
      label: "Group by category"
    }
    field measure {                  // this is to define to holistics the second field input
      type: "dimension"
      label: "Value to analyze"
      data_type: "number"
    }
  }

  options {
    option show_outliers {
        type: 'toggle'
        label: 'Show outliers'
        default_value: false
    }

    option box_size {
      type: 'number-input'
      label: 'Box Size'
      default_value: 90
    }

    option font {
      type: 'select'
      label: 'Chart Labels Font'
      options: ['monospace', 'sans-serif', 'serif', 'sans']
      default_value: 'sans-serif'
    }

    option box_color {
      type: 'color-picker'
      label: 'Box Color'
      default_value: '#0091B3'
    }

    option median_color {
      type: 'color-picker'
      label: 'Median Color'
      default_value: 'red'
    }

    option bckgrnd {
      type: 'color-picker'
      label: 'Chart Background Color'
      default_value: 'white'
    }

    option extent {
      type: 'input'
      label: 'Outlier detetction scale (may use "min-max" as input)'
      default_value: 1.5
    }

  }

  template: @vgl {
    "data": {
            "values": @{values}
    },

    "config": {
      "font": @{options.font.value},
      "background": @{options.bckgrnd.value},
      "autosize": {"type": "fit"}
    },

    "mark": {
      "type": "boxplot",
      "extent": @{options.extent.value},
      "median": {
        "color": @{options.median_color.value}
        },
      "outliers": @{options.show_outliers.value},
      "ticks": true
    },
    "encoding": {
      "x": {
          "field": @{fields.measure.name},
          "type": "quantitative"
      },
      "y": {
        "field": @{fields.group.name},
        "type": "nominal",
        "scale": {"zero": false}
      },
      "tooltip": {
        "field": @{fields.measure.name},
        "type": "quantitative"
      },
      "color": {
          "value": @{options.box_color.value}
      },
      "size": {"value": @{options.box_size.value}},
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/box_plot" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
// Box Plot with horizontal boxes. Select a categorical and quantitative items
// control colors, outliers, extent and font style

CustomChart {
  fields {
    field group {                    // this is to define to holistics the first field input
      type: "dimension"
      label: "Group by category"
    }
    field measure {                  // this is to define to holistics the second field input
      type: "dimension"
      label: "Value to analyze"
      data_type: "number"
    }
  }

  options {
    option show_outliers {
        type: 'toggle'
        label: 'Show outliers'
        default_value: false
    }

    option box_size {
      type: 'number-input'
      label: 'Box Size'
      default_value: 90
    }

    option font {
      type: 'select'
      label: 'Chart Labels Font'
      options: ['monospace', 'sans-serif', 'serif', 'sans']
      default_value: 'sans-serif'
    }

    option box_color {
      type: 'color-picker'
      label: 'Box Color'
      default_value: '#0091B3'
    }

    option median_color {
      type: 'color-picker'
      label: 'Median Color'
      default_value: 'red'
    }

    option bckgrnd {
      type: 'color-picker'
      label: 'Chart Background Color'
      default_value: 'white'
    }

    option extent {
      type: 'input'
      label: 'Outlier detetction scale (may use "min-max" as input)'
      default_value: 1.5
    }

  }

  template: @vgl {
    "data": {
            "values": @{values}
    },

    "config": {
      "font": @{options.font.value},
      "background": @{options.bckgrnd.value},
      "autosize": {"type": "fit"}
    },

    "mark": {
      "type": "boxplot",
      "extent": @{options.extent.value},
      "median": {
        "color": @{options.median_color.value}
        },
      "outliers": @{options.show_outliers.value},
      "ticks": true
    },
    "encoding": {
      "x": {
          "field": @{fields.measure.name},
          "type": "quantitative"
      },
      "y": {
        "field": @{fields.group.name},
        "type": "nominal",
        "scale": {"zero": false}
      },
      "tooltip": {
        "field": @{fields.measure.name},
        "type": "quantitative"
      },
      "color": {
          "value": @{options.box_color.value}
      },
      "size": {"value": @{options.box_size.value}},
    }
  };;
}
```

</div>

</details>


### Vertical Box Plot

![](https://cdn.holistics.io/docs/custom-chart/library/box-plot-vertical.png)

<div className="chart-definition-code chart-definition-code--with-footer">

```aml
// Box Plot with vertical boxes. Select a categorical and quantitative items
// control colors, outliers, extent and font style

CustomChartDef box_plot_vertical {
  label: 'Vertical Box Plot'
  description: "Box plot summarize the distribution of quantitative values by visualizing the median, first and third quartile in a single chart."
  fields {
    field group {                    // this is to define to holistics the first field input
      type: "dimension"
      label: "Group by category"
    }
    field measure {                  // this is to define to holistics the second field input
      type: "dimension"
      label: "Value to analyze"
      data_type: "number"
    }
  }

  options {
    option show_outliers {
        type: 'toggle'
        label: 'Show outliers'
        default_value: false
    }

    option box_size {
      type: 'number-input'
      label: 'Box Size'
      default_value: 90
    }

    option font {
      type: 'select'
      label: 'Chart Labels Font'
      options: ['monospace', 'sans-serif', 'serif', 'sans']
      default_value: 'sans-serif'
    }

    option box_color {
      type: 'color-picker'
      label: 'Box Color'
      default_value: '#0091B3'
    }

    option median_color {
      type: 'color-picker'
      label: 'Median Color'
      default_value: 'red'
    }

    option bckgrnd {
      type: 'color-picker'
      label: 'Chart Background Color'
      default_value: 'white'
    }

    option extent {
      type: 'input'
      label: 'Outlier detetction scale (may use "min-max" as input)'
      default_value: 1.5
    }

  }

  template: @vgl {
    "data": {
            "values": @{values}
    },

    "config": {
      "font": @{options.font.value},
      "background": @{options.bckgrnd.value},
      "autosize": {"type": "fit"}
    },

    "mark": {
      "type": "boxplot",
      "extent": @{options.extent.value},
      "median": {
        "color": @{options.median_color.value}
        },
      "outliers": @{options.show_outliers.value},
      "ticks": true
    },
    "encoding": {
      "x": {
          "field": @{fields.group.name},
          "type": "nominal"
      },
      "y": {
        "field": @{fields.measure.name},
        "type": "quantitative",
        "scale": {"zero": false}
      },
      "tooltip": {
        "field": @{fields.measure.name},
        "type": "quantitative"
      },
      "color": {
          "value": @{options.box_color.value}
      },
      "size": {"value": @{options.box_size.value}}
    }
  };;
}
```

<a href="https://github.com/holistics/custom-chart-library/tree/main/box_plot" target="_blank" rel="noopener noreferrer" className="chart-definition-github"><img src="https://cdn.holistics.io/docs/icon/github-mark.png" alt="" width="16" height="16" className="github-mark-icon" /> View on GitHub</a>

</div>

<details>
<summary>Legacy syntax</summary>

<div className="chart-definition-code">

```aml
// Box Plot with vertical boxes. Select a categorical and quantitative items
// control colors, outliers, extent and font style

CustomChart {
  fields {
    field group {                    // this is to define to holistics the first field input
      type: "dimension"
      label: "Group by category"
    }
    field measure {                  // this is to define to holistics the second field input
      type: "dimension"
      label: "Value to analyze"
      data_type: "number"
    }
  }

  options {
    option show_outliers {
        type: 'toggle'
        label: 'Show outliers'
        default_value: false
    }

    option box_size {
      type: 'number-input'
      label: 'Box Size'
      default_value: 90
    }

    option font {
      type: 'select'
      label: 'Chart Labels Font'
      options: ['monospace', 'sans-serif', 'serif', 'sans']
      default_value: 'sans-serif'
    }

    option box_color {
      type: 'color-picker'
      label: 'Box Color'
      default_value: '#0091B3'
    }

    option median_color {
      type: 'color-picker'
      label: 'Median Color'
      default_value: 'red'
    }

    option bckgrnd {
      type: 'color-picker'
      label: 'Chart Background Color'
      default_value: 'white'
    }

    option extent {
      type: 'input'
      label: 'Outlier detetction scale (may use "min-max" as input)'
      default_value: 1.5
    }

  }

  template: @vgl {
    "data": {
            "values": @{values}
    },

    "config": {
      "font": @{options.font.value},
      "background": @{options.bckgrnd.value},
      "autosize": {"type": "fit"}
    },

    "mark": {
      "type": "boxplot",
      "extent": @{options.extent.value},
      "median": {
        "color": @{options.median_color.value}
        },
      "outliers": @{options.show_outliers.value},
      "ticks": true
    },
    "encoding": {
      "x": {
          "field": @{fields.group.name},
          "type": "nominal"
      },
      "y": {
        "field": @{fields.measure.name},
        "type": "quantitative",
        "scale": {"zero": false}
      },
      "tooltip": {
        "field": @{fields.measure.name},
        "type": "quantitative"
      },
      "color": {
          "value": @{options.box_color.value}
      },
      "size": {"value": @{options.box_size.value}}
    }
  };;
}
```

</div>

</details>
