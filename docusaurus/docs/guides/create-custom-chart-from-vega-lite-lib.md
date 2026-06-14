---
title: "Tutorial: Create a Custom Chart from Vega-Lite library"
description: "Build a custom chart type in Holistics by defining fields and a Vega-Lite template in AML, then reuse that chart type across reports in your organization."
---

Besides default visualization types, you can create and customize your own charts in Holistics using [Vega-lite - a grammar of interactive graphics](https://vega.github.io/vega-lite/). 

- We also have a [Holistics Custom Chart Library](https://github.com/holistics/custom-chart-library/tree/main) for example codes of commonly requested charts.

## Quick Custom Chart Overview

:::info 
Only **Admins** are authorized to create custom chart definitions.
:::

**Custom Charts** are user-defined chart templates written using **Holistics** and [**Vega-lite**](https://vega.github.io/vega-lite/) syntax. Once created, it is available to everyone in your organization to use.

The creation of a **Custom Chart** typically follows these steps:

1. An **Admin** creates the chart definition. This chart type will then be available in the Data Exploration UI. 
2. Other users within the organization can select the new chart type to build reports from it.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-high-level.png" width="3711" height="1490" />


## Step 1: Create your first Custom chart using AML

This tutorial will walk you through the steps to create a Vega-Lite’s [Simple Bar Chart](https://vega.github.io/vega-lite/examples/bar.html) in Holistics. This is our expected output:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/how-to/how_to_intro.png" width="1663" height="759" />

To create this Simple Bar Chart, you need to go through 2 main steps:

1. Create the Custom chart using [Holistics AML](/as-code/amql/).
2. Build your Report using the new chart.

### Step 1.1: Initial setup

- Go to **More Settings** > **Custom Charts** > **Add Custom Charts** to start creating a new custom chart.
    
  <img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/how-to/11_initial_setup_1.png" width="528" height="351" />
    
- Fill in the Chart name and description. This will be shown when your organization users hover over the chart in the Exploration screen.
    
  <img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/how-to/11_initial_setup_2.png" width="1055" height="674" />
    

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

To learn more about **Field definition**, visit [Custom chart documentation | Field definition](/docs/charts/custom-chart-properties#field-definition-properties).

### Step 1.3: Write Template

```json
template: @vgl {
	_insert vega-lite JSON specifications here_
} ;;
```

The Template is where you write the Vega specifications that render the final visualizations. To learn more about Template visit [Custom chart documentation | Vega-lite properties](/docs/charts/custom-chart-properties#vega-lite-properties).

In this example, the Vega specifications are already written by the Vega team, so we can reuse them. 

- Copy the Vega-lite JSON Specifications from the example, paste them in `_insert vega-lite JSON specifications here_`
    
    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/how-to/13_write_template.png" width="1120" height="828" />
    
- Modify the required template properties using string interpolation (learn more about [string interpolation in Custom Chart here](/docs/charts/custom-chart-properties#runtime-data)
    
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

## Step 2: Build a report with the new Custom Chart

In the Visualization settings, choose the icon of the custom chart you want. The icon will be the first two letters of the custom chart initials.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/how-to/2_create_report_1.png" width="772" height="660" />

Now, you can drag and drop your fields into the corresponding section to start creating the Simple Bar Chart.

<img alt="simple-bar-chart.gif" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/how-to/simple-bar-chart.gif" width="1919" height="971" />

:::note
Any changes made to the original code of the custom charts will be reflected on all the reports that use that chart type.
:::
