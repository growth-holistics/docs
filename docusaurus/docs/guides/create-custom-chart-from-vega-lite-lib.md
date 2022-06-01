---
title: "How to create a Custom Chart from Vega-Lite library"
---

Besides default visualization types, you can create and customize your own charts in Holistics using [Vega-lite - a grammar of interactive graphics](https://vega.github.io/vega-lite/). 

This tutorial will walk you through the steps to create a Vega-Lite’s [Simple Bar Chart](https://vega.github.io/vega-lite/examples/bar.html) in Holistics. This is our expected output:

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/how-to/how_to_intro.png)

To create this Simple Bar Chart, you need to go through 2 main steps:

1. Create the Custom chart using [Holistics AML](https://docs.holistics.io/docs/as-code)
2. Create the report

## 1. Create the Custom chart using AML

### Step 1.1: Initial setup

- Go to **More Settings** > **Custom Charts** > **Add Custom Charts** to start creating a new custom chart.
    
  ![](https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/how-to/11_initial_setup_1.png)
    
- Fill in the Chart name and description. This will be shown when your organization users hover over the chart in the Exploration screen.
    
  ![](https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/how-to/11_initial_setup_2.png)
    

A Custom chart comprises of three main components: **Field definition (required)**, **Option definition** and **Template (required)**.

For this example, we will write the **Field definition** and **Template** only.

### Step 1.2: Write Field definition

```json
fields {
  _define your fields here_
}
```

The first step is to determine how many fields are required to create any custom chart.

Looking at the example chart, we know that there are two required fields to create this Simple Bar Chart: **a** and **b**. 

So we define these two fields as below:

```json
CustomChart {
	fields {
		field a {
			type: "dimension"
			label: "field a" // display in Visualization settings
			// you can use a more descriptive label so your users won't be confused
		}

		field b {
			type: "measure"
			label: "field b"
		}
	}
```

To learn more about **Field definition**, visit [Custom chart documentation | Field definition](../../docs/charts/custom-charts#1-field-definition).

### Step 1.3: Write Template

```json
template: @vgl {
	_insert vega-lite JSON specifications here_
} ;;
```

The Template is where you write the Vega specifications that render the final visualizations. To learn more about Template visit [Custom chart documentation | Template](../../docs/charts/custom-charts#3-template-definition).

In this example, the Vega specifications are already written by the Vega team, so we can reuse them. 

- Copy the Vega-lite JSON Specifications from the example, paste them in `_insert vega-lite JSON specifications here_`
    
    ![](https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/how-to/13_write_template.png)
    
- Modify the required template properties using string interpolation (learn more about [string interpolation in Custom Chart here](../../docs/charts/custom-charts#3-template-definition#dynamic-chart-definition-with-string-interpolation)
    
    Our final code will look like below. You can customize your charts to your business needs by following [Vega-Lite documentations](https://vega.github.io/vega-lite/docs/).
    
    ```json
    CustomChart {
    	fields {
    		field a {
    			type: "dimension"
    			label: "field a"
    		}
    
    		field b {
    			type: "measure"
    			label: "field b"
    		}
    	}
    
    	template: @vgl {
    		"data": {
    			"values": @{values} //string interpolation that receives Holistics data
    		},
    		"mark": "bar",
    		"encoding": {
    			"x": {
    				"field": @{fields.a.name}, //string interpolation that refers to field a
    				"type": "nominal", 
    				"axis": {
    					"labelAngle": -45
    				}
    			},
    			"y": {
    				"field": @{fields.b.name}, //string interpolation that refers to field b
    				"type": "quantitative"
    			}
    		}
    	};;
    }
    ```
    
- Click Submit. Now, anyone in your organization will be able to create a report with the custom chart using the drag-and-drop interface.

## 2. Create the report

In the Visualization settings, choose the icon of the custom chart you want. The icon will be the first two letters of the custom chart initials.

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/how-to/2_create_report_1.png)

Now, you can drag and drop your fields into the corresponding section to start creating the Simple Bar Chart.

![simple-bar-chart.gif](https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/how-to/simple-bar-chart.gif)

:::note
Any changes made to the original code of the custom charts will be reflected on all the reports that use that chart type.
:::
