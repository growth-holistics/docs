---
title: Dashboard Filter
---

As a report creator, you can add filters to your dashboard so that dashboard consumers can restrict the data displayed. In Holistics, you can set filters at two different levels: dashboard-level, and widget-level. 

As mentioned in the [Save your Data Exploration](https://docs.holistics.io/docs/save-data-exploration) docs page, when you save an exploration as a dashboard widget, any filtering condition at the moment will be retained as a widget filter. 

This article explains how to work with dashboard filters.

<video src="https://cdn.holistics.io/docs/filter/filter.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/as-code/Development-Mode.mp4">download it</a>
  and watch it with your favorite video player!
</video>

<!-- 
slug: /docs/filters/
## Widget Filters and Dashboard Filters

**Widget filters (or Local filters)** are conditions that are applied on any specific report/widget. Here I'm going to apply conditions to my report when exploring it:

![filters](https://res.cloudinary.com/holistics/image/upload/v1586853782/Untitled_5_taa2mm.gif "filters")

**Dashboard filters** are the main filters created at Dashboard level. When you edit a filter, a filtering condition will be generated and applied to the widgets that filter is mapped to.

![filters](https://res.cloudinary.com/holistics/image/upload/v1586854338/Untitled_e2lxks.gif "filters")
 -->

## What is a dashboard filter?

A dashboard filter will let the viewers restrict the dashboard’s results to only the data the viewer is interested in. When interacting with a dashboard filter (selecting operators, filter values...), an appropriate WHERE condition will be applied to the widgets that use the filter.

Dashboard filters can apply to all widgets on a dashboard, or to a few widgets based on your settings. Any field in your dataset can become a filter.

The following example creates a filter called `Country` and maps the filter with the field of 2 reports `GMV` and `Registered User`. 

Behind the scene, the filter `Country` will be attached to the model field `countries.country_name`. Now, when applying a filter with a condition such as `country="Indonesia"`, the WHERE condition will be applied to that model field (`countries.country_name="Indonesia"`). Then, the reports built from that data model like `GMV` and `Registered User` will be changed correspondingly, only showing the numbers of Indonesia.

![Filter Example](https://cdn.holistics.io/docs/filter/filter_example_v2.jpg)

>***Note:***
You also don’t necessarily need to add a field to your results to filter on it. For example, you can create a query that filters the Order Country in Indonesia, even though your results only show **Register Users** and **Number of Orders.** 
>

## Filter Types

In Holistics, filters are divided into two categories: 

- **[Field filters](/docs/filters/field-filters.md)**: This category of filter gets information from a model field, and will take on the field's data type (Text, Number, Date, True/False)
- **Manual filters**: This category of filter is not backed by any model fields, and need to be set up manually. This includes:
  - [Text Filter](/docs/filters/text-filters.md)
  - [Number Filter](/docs/filters/number-filters.md)
  - [Date Filter](/docs/filters/date-filters.md)
  - [True/False Filter](/docs/filters/truefalse-filters.md)

![Filter Types](https://cdn.holistics.io/docs/filter/filter_work.jpeg)

Please follow the links to the docs page for detailed information about each filter type.

![](https://cdn.holistics.io/docs/v3/filters/filter-types.png)

## Structure of a filter

- **Operator**: specify the comparison type, for example IS, IS NOT...
- **Value**: the value of the filter. The value you can select/input depends on the [data type](/docs/data-types.md) of the filter.
- **Modifier** (optional): only available for some of the operators in Date filter (for example, `next`, `last` X days/months/years.

![](https://cdn.holistics.io/docs/readme/f0318e7-Selection_187.png)

## How to add dashboard filters?

1. From the dashboard page click **Add → Add Filter**.
    
    ![https://cdn.holistics.io/docs/v3/tutorials/add-filters-02.png](https://cdn.holistics.io/docs/v3/tutorials/add-filters-02.png)
    
2. Chose the Filter Type, and map the filter with the report’s fields. When this filter changes these reports will be updated.
    
    For each type of filter, we have separate sections for setting up step-by-step.
    ![https://cdn.holistics.io/docs/v3/tutorials/add-filters-03.png](https://cdn.holistics.io/docs/v3/tutorials/add-filters-03.png)


## Field Filter or Manual Filter?

In general, **Field filters** are recommended because of its ease to set up, and especially when you want to use [Drill-through](/docs/drill-through.md). Field filter's auto-mapping feature is also convenient when most of your dashboard widgets are created from the same dataset and **should be filtered on the same field**. 

On the other hand, **Manual filters** are recommended if your dashboard widgets are created from multiple different datasets, or if you want to be extra-careful when setting up filters. However, Manual filters do not have some convenient features like filter value suggestion or automatic mapping.

## Dashboard filters & Widget filters

Widget filter is a filtering condition pre-applied to a widget. It will not be overridden by the dashboard filter. Instead, the two filtering conditions will be combined with an AND operator.

![](https://cdn.holistics.io/docs/v3/filters/filter-combination.png)

To know which conditions are applied on a widget, you can hover on the filter icon next to the widget's name:

![](https://cdn.holistics.io/docs/v3/filters/filter-tooltip.png)

## Filtering Order of Operations

If there are filters in the exploration, they are executed in the following order:

1. Filters on dimensions 

  Holistics will apply the filter condition from the dimension on the top to the dimension on the bottom of the Table Fields section (Dimension 1(*D1*) first, then Dimension 2(*D2*), then Dimension 3(*D3*),…, then Dimension n(*Dn*)).
    
2. Filters on measures.

This means that if the report is filtered by Dimension 2, then only Dimension 3, .., Dimension n, measures will be affected.

![Filter Order Mechanism](https://cdn.holistics.io/docs/filter/filter_order_mechanism.jpg)

For example, you’re exploring 2 dimensions (D1: `product_name`, D2: `merchant_name`) and 2 measures (M1: `order_count`, M2: `revenue`). The filters will be applied in this order: D1 first, then D2, then measures (M1, M2).

![Filter Order Explanation](https://cdn.holistics.io/docs/filter/filter_order.png)

- When you apply the condition on D1 (`product_name= 'Sofa 2'`), then D2, M1, M2 will be affected.
- But if you applythe condition on D2(`merchant_name` is in value `("Anderson-Bednar", "Auer Group")`, then only D2 and 2 measures (M1, M2) will be affected. 

  As you can see in the below image, the value in D2 will be filtered to show values `"Anderson-Bednar", "Auer Group"`, and all other values other than `"Anderson-Bednar", "Auer Group"` will be shown as null. 
  
  Why this happen when you have applied “not null” values to D2? This dues to our current behavior of our dataset exploration when applying both the “**filter**” and the “**Show item with no data**” feature, check out [this guide](/docs/filters/show-row-no-data-applying-filter.md) for more explanation.

![Filter Order Example](https://cdn.holistics.io/docs/filter/filter_order_example.png)