---
title: Drill-through
description: "Dive deeper into your data and uncover hidden patterns with Holistics's Drill-through. Learn how to setup here"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dashboard Report Widget](/docs/dashboards#widget-types)
- [Dashboard Filter](/docs/filters/index)
:::

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/rcvuQ1Kv1Fs" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen;" allowfullscreen></iframe>
</figure>

*If you have any questions or feedback regarding drill-through, let us know by [filling in this form](https://form.jotform.com/201550651125444)! We'll get back to you asap.*


## Introduction

In Holistics, Drill-through allows viewers to explore additional data related to one or more data in the original report.

For example, we are looking at the total revenue of the T-shirt in New York. We might wonder what the customer demographic and their contact info are. With drill-through, we can easily navigate to that data with a click.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/44db720-Untitled1.gif" width="1412" height="719" />

## Mechanism

In Holistics, drill-through is the process of linking many **source dashboard [S]** to one **target dashboard [T]** that contains information relevant to all the sources.

- **Source dashboard**: the dashboard that contains the generic data that we want to explore further. In our example, the `Category analysis` dashboard is the source dashboard, the generic data is the revenue of New York.
- **Target dashboard**: the dashboard that contains more specific information that provides us with a more detailed understanding. In our example, the `Customer Demographics` dashboard is the target dashboard, the customer emails, age groups, and gender distribution are detailed information.

Technically, we are creating a filter (Filter X, Y, Z) at the target dashboard that can take the **value** of **any field (**`field_a`**,** `field_b`**)** from **any dataset (**`DSa`**,** `DSb`**)**

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/e371e7c-diagram_drill.png" width="1089" height="625" />

Then, whenever we want to drill through from any source dashboard (that contains those fields), we will be navigated to the target dashboard where that field's value is applied as a filter (Filter X = DSa.field_a, Filter Y = DSb.field_b, Filter Z = DSa.field_b)

For example:

- We create a filter of **Category Name** and **City Name** at the target dashboard `Customer Demographic` so that they can take the value of **T-Shirts** (as category) and **New York** (as city).
- When we click on the revenue column of **T-shirts** in **New York** from `Category Analysis`, we will navigate to the dashboard that contains customer demographics and information that buys **T-shirts in New York**.

<img alt="" title="" src="https://cdn.holistics.io/product/reporting-drill-through-mechanism-2-20240821-198.png" width="1165" height="390" />

## Setting up Drill-through

Before you set up drill-through, you should determine the [source dashboard](/docs/drill-through.md#holisticss-drill-through) that you want to drill from, and the target dashboard that you want to drill through to.

In our example, we have a `Category Analysis` dashboard that contains the total sales revenue by year and by city. This is our target dashboard.
<img alt="Category analysis dashboard" title="" src="https://cdn.holistics.io/docs/v3/Drill/cat-analysis.png" width="1666" height="851" />

On the other hand, our source dashboard is `Category revenue by country`
<img alt="category sales revenue by country" title="" src="https://cdn.holistics.io/docs/v3/Drill/cat-sales-by-country.png" width="1659" height="808" />

### Set up drill-through at the target dashboard

&#8291;1. On the target dashboard `Category Analysis`, select **Add Filters,** and create a filter with the field **Category Name.** In **Update Reports,** select the widgets that you want to apply the filter to.

Since we want to apply category T-shirts to both widgets, we will select both of them.

<img alt="Setting up filter" title="" src="https://res.cloudinary.com/holistics/image/upload/v1590378521/drill_hgmlnq.png" width="630" height="669" />

We are doing this so that when we click on the revenue field of Category **T-shirts** in `Category revenue by country`, we will be able to navigate to `Category Analysis` with filter **Category Name = T-shirts**


&#8291;2. In **Enable drill-through**, toggle on. After you complete this step, you can start drilling through from any widget (in any dashboard) that contain the field **Category.**

<img alt="enable drill-through toggle" title="" src="https://res.cloudinary.com/holistics/image/upload/v1590376543/drill-through_t6qdvf.png" width="585" height="114" />

> *At the moment, Holistics only supports fields that belong to the same dataset and has Field Type equals to **Field.** Therefore, if we change Field Type from **Field** to other types, it will automatically disable drill-through. To resolve this, simply change the Field Type to **Field**, then you can toggle drill-through on.*

<img alt="drill-through filter type" title="" src="https://res.cloudinary.com/holistics/image/upload/v1590655087/warning_vmd5oc.gif" width="1412" height="794" />

&#8291;3. Repeat this in other target dashboards.

Suppose that when you are looking at sales revenue by city, you notice one that is under-performing. You might want to explore the `Customer Demographics` of that city to find customer's contacts, so that you can launch a segmented marketing campaign to boost sales.

Now, the dashboard `Category Analysis` becomes a source dashboard and the dashboard `Customer Demographic` becomes a target dashboard.

We will repeat all the above steps at the target dashboard. Since you want to see the Customer Demographics of people who bought T-shirts and are in a certain city, you will need to set up two filters at `Customer Demographics` dashboard: **Category Name** and **City Name.**

### Use drill-through from the source dashboard

Now that you have enabled drill-through for filter **Category** at target dashboard, let's try drilling from the source dashboard `Category revenue by country`

&#8291;1. At dashboard `Category revenue by country`, right-click on any field that relates to Category **T-Shirts.** Choose **Drill-through**, then click on **Category Analysis.** A pop-up opens, showing you a dashboard of `Category analysis` with **Category** = **T-Shirts.**

<img alt="drill through from source to target dashboard " title="" src="https://res.cloudinary.com/holistics/image/upload/v1590655802/category_qso44o.gif" width="1412" height="719" />

T-shirts, despite being one of the top performers when it comes to revenue, actually has its sales going down in recent years.

&#8291;2. You see that Medan is performing slightly more poorly than other cities. Right-click on Medan's column to drill through one more time. You will navigate to the `Customer Demographic` dashboard where **Category = T-shirts** and **City = Medan** are applied as filters.

<img alt="drill through one more time " title="" src="https://res.cloudinary.com/holistics/image/upload/v1590656034/guide_mzyx0s.gif" width="1412" height="719" />

&#8291;3. Click the **left arrow button** (**←**) to go back to the previous `Category Analysis` dashboard. If you want to revisit `Customer Demographic` dashboard again, click the **right arrow button (→).** You can easily download or edit the drill-through dashboard by using the corresponding icons on the upper right.

<img alt="navigate between drilled dashboards " title="" src="https://res.cloudinary.com/holistics/image/upload/v1590656177/guide_-_navigate_gapp6r.gif" width="1412" height="719" />

Remember that once you set up drill-through filter at the target dashboard, you can drill from any source dashboard, as long as (for now) the source and the target contains reports that are created from the same dataset.

That's all for data drill-through! If you have any feedback or special use-case that you want us to cover, [let us know!](https://form.jotform.com/201550651125444)


## Using drill-through

Go to the source dashboard and right-click on the data point that has been set as our drill-through filter. In our example, right-click on New York.

A drill option menu will show up. Click on any option to navigate to the target dashboard.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/d6f0ead-drill_menu.png" width="927" height="618" />

After we navigate to the target dashboard, we can continue to drill through to another target dashboard (if any) or explore the current data.
- If we drill-through to another target dashboard, use the left/right arrow icon on the top right to go back and forth between dashboards.
- Also, we can share, download, or go to the main dashboard view to edit it by clicking on the corresponding icons.


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/54b034c-drill-last-2.gif" width="1412" height="719" />

## Supported visualization types

The following visualization types are supported for drill-through:
- Table
- Pivot Table
- Line chart family: Line/Bar/Column/Area/Combination chart
- Pie chart family: Pie/Funnel/Pyramid chart
- Custom charts (with proper setup following this [guide](/guides/create-interactive-custom-charts))

All other charts are not supported.