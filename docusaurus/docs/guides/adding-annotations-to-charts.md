---
title: "Adding annotations to charts"
description: "Annotations are useful when you want to add contextual information to your charts, such as marking important events, changes, or milestones that may have impacted your metrics"
---

## Introduction

Annotations are useful when you want to add contextual information to your charts, such as marking important events, changes, or milestones that may have impacted your metrics. 

For example, you might want to annotate when you launched a new product feature, ran a marketing campaign, or encountered system issues - this helps viewers better understand the trends and patterns in your data.

By following this guide, you will learn how to create annotations that can be included in your dataset and reused in any charts that you build from that dataset.

![docs-annotation-outcome](https://cdn.holistics.io/product/docs-annotation-outcome-20250329-737.png)

![docs-annotation-outcome-2](https://media.holistics.io/vysk0y-annotations-outcome2.png)


## General Approach

To add annotations to your charts in Holistics, you'll need to follow these three main steps:

1. Create a data model containing your annotations data with event dates and descriptions
2. Join this annotations data with your main dataset using a date-based relationship
3. Configure your chart visualization to display the annotations at the specified dates. The annotations will appear as a separate line on the Y-axis of your chart.

## Implementation

### 1. Create the Annotations Data Model

First, you'll need to create a [Table Model](/docs/table-models) or use SQL to create a [Query Model](/docs/query-models) on the fly that returns two essential columns: 
- `event_date`: The date of the annotation
- `annotation`: The text description of the event

Here's a sample query to create an on-the-fly data model:

```sql
Model annotations {
  type: 'query'
  label: 'Annotations'
  description: 'Model for storing chart annotations and important events'
  data_source_name: 'demo_pg'
  
  dimension event_date {
    label: 'Event Date'
    type: 'date'
    hidden: false
    definition: @sql {{ #SOURCE.event_date }};;
  }
  
  dimension annotation {
    label: 'Annotation'
    type: 'text'
    hidden: false
    definition: @sql {{ #SOURCE.annotation }};;
  }

  query: @sql
    SELECT 
        CAST('2024-01-15' AS DATE) AS event_date, '🦶 Project kickoff meeting' AS annotation
    UNION ALL
    SELECT 
        '2024-03-22', '🚀 Product launch event'
    UNION ALL
    SELECT 
        '2024-06-10', '🕛 Mid-year review'
    UNION ALL
    SELECT 
        '2024-09-05', '🎫 Annual conference'
    UNION ALL
    SELECT 
        '2024-12-31', '🗓️ End of year summary'
    ;;;
  
  models: []
}
```

The resulting data table will look like this:

![docs-annotation-data-model](https://cdn.holistics.io/product/docs-annotation-data-model-20250329-736.png)

### 2. Add the Model to Your Dataset

After creating the annotations model, you need to integrate it with your existing [dataset](/docs/datasets), and set up a relationship between your main date dimension and the annotations date.

For example, in this case, we create a "one-to-one" relationship between `date_dim.date` and `annotations.event_date` in the dataset `ecommerce`.


![docs-annotation-relationship](https://cdn.holistics.io/product/docs-annotation-relationship-20250330-738.png)


### 3. Display Annotations in Your Chart

Next, we will set up annotations to appear as markers on your chart, with each point representing a specific event. 

The annotations will be displayed on a secondary Y-axis. Each annotation point will have a tooltip that displays the content of the annotation when you hover over it. 

With this approach, you have to use either **combination chart** or **line chart** or **column chart** to enable secondary Y-axis.

#### Setup A - Annotations as Data Points on Line Chart

<img alt="docs-annotation-outcome" title="docs-annotation-outcome" src="https://cdn.holistics.io/product/docs-annotation-outcome-20250329-737.png" />

<br/>

**A.1 Configure Chart Data Settings**


In addition to your normal chart setup:

- Create a measure `count(annotations.annotation)`, then place it on the secondary Y-axis, and set its visualization type to line chart. This will display a data point on any date that has at least one annotation.
  
- Create another measure `max(annotations.annotation)` and add it to the tooltip section.

![docs-annotation-viz-setup-1](https://cdn.holistics.io/product/docs-annotation-viz-setup-1-20250330-739.png)

<br/>

**A.2 Adjust Chart Styles**

For the secondary Y-axis, 
- Set appropriate minimum and maximum values to position annotation points at the bottom of the chart
- Enable "Show data points" option
- Disable "Connect discontinuous points" option to prevent unwanted line connections

![docs-annotation-viz-setup-2](https://media.holistics.io/f27m44-annotations-vizconfig-a2.png)

#### Setup B - Annotations as Vertical Lines

![docs-annotation-outcome-2](https://media.holistics.io/vysk0y-annotations-outcome2.png)

<br/>

**B.1 Configure Chart Data Settings**

In addition to your normal chart setup:

- Create a measure `count(annotations.annotation)`, then place it on the secondary Y-axis, and set its visualization type to column chart. This will display a data column on any date that has at least one annotation.

- Make the color of the secondary Y-axis lighter than the main Y-axis.
  
- Create another measure `max(annotations.annotation)` and add it to the tooltip section.

![docs-annotation-viz-setup-b1](https://media.holistics.io/xvgt00-annotations-vizconfig-b1.png)

<br/>

**B.2 Adjust Chart Styles**

For the secondary Y-axis, set appropriate minimum and maximum values to position annotation points at the bottom of the chart


![docs-annotation-viz-setup-b2](https://media.holistics.io/gqb35r-annotations-vizconfig-b2.png)
