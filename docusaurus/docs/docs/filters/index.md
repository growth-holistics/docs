---
title: Dashboard Filter
---

As a report creator, adding filters to your dashboard enables users to control the displayed data according to their preferences. Filters can be set at two different levels: dashboard-level, and widget-level.

When saving an exploration as a dashboard widget, any existing filtering conditions are retained.

This article explains how to work with dashboard filter.

<video src="https://cdn.holistics.io/docs/filter/filter.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/filter/mass_input_filter.mp4">download it</a>
  and watch it with your favorite video player!
</video>

<!--
slug: /docs/filters/
## Widget Filters and Dashboard Filters

**Widget filters (or Local filters)** are conditions that are applied on any specific report/widget. Here I'm going to apply conditions to my report when exploring it:

<img alt="filters" title="filters" src="https://res.cloudinary.com/holistics/image/upload/v1586853782/Untitled_5_taa2mm.gif" width="1920" height="1038" />

**Dashboard filters** are the main filters created at Dashboard level. When you edit a filter, a filtering condition will be generated and applied to the widgets that filter is mapped to.

<img alt="filters" title="filters" src="https://res.cloudinary.com/holistics/image/upload/v1586854338/Untitled_e2lxks.gif" width="1920" height="1038" />
 -->

## What is a Dashboard Filter?

A dashboard filter allows viewers to limit results to specific data of interest. When interacting with the dashboard filter (selecting operators, filter values...), a relevant WHERE condition applies to widgets using it.

Dashboard filters can apply to all widgets on a dashboard, or to a few widgets based on your settings. Any field in your dataset can become a filter.

Dashboard filters can be applied universally or selectively to widgets based on settings, and any dataset field can serve as a filter.

### Behind the Scene

1. This example creates a **Country** filter, linking it to the fields **GMV** and **Registered User** in 2 reports.<br />
2. The filter connects to the model field `countries.country_name` <br />
3. Apply condition `country="Indonesia` adjusts the WHERE condition to `countries.country_name="Indonesia`.<br />
4. Consequently, reports based on this data model, such as **GMV** and **Registered User**, exclusively show numbers for Indonesia.

<img alt="Filter Example" title="" src="https://cdn.holistics.io/docs/filter/filter_example_v2.jpg" width="2000" height="1049" />

:::info note

You also don’t necessarily need to add a field to your results to filter on it. For example, you can create a query that filters the Order Country in Indonesia, even though your results only show **Register Users** and **Number of Orders.**

:::

## Filter Types

In Holistics, filters are divided into two categories:

- **[Field filters](/docs/filters/field-filters.md)**: This category of filter gets information from a model field, and will take on the field's data type (Text, Number, Date, True/False)
- **Manual filters**: This category of filter is not backed by any model fields, and need to be set up manually. This includes:
  - [Text Filter](/docs/filters/text-filters.md)
  - [Number Filter](/docs/filters/number-filters.md)
  - [Date Filter](/docs/filters/date-filters.md)
  - [True/False Filter](/docs/filters/truefalse-filters.md)

<img alt="Filter Types" title="" src="https://cdn.holistics.io/docs/filter/filter_work.jpeg" width="1888" height="1105" />

Please follow the links to the docs page for detailed information about each filter type.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/filter-types.png" width="595" height="312" />

## Structure of a Filter

- **Operator**: specify the comparison type, for example IS, IS NOT...
- **Value**: the value of the filter. The value you can select/input depends on the [data type](/docs/data-types.md) of the filter.
- **Modifier** (optional): only available for some of the operators in Date filter (for example, `next`, `last` X days/months/years.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/f0318e7-Selection_187.png" width="703" height="243" />

### Supported Field Types and Operators

<table>
  <thead>
    <tr>
      <th>Field type</th>
      <th>Supported operators</th>
      <th>Multiple values supported</th>
      <th>Mass input supported</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Text</td>
      <td>is, is not</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td></td>
      <td>contains, does not contain, starts with, ends with, is null, is not null</td>
      <td>❌</td>
      <td>❌</td>
    </tr>
    <tr>
      <td>Number</td>
      <td>equal, not equal</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td></td>
      <td>less than, greater than, between, is null, is not null</td>
      <td>❌</td>
      <td>❌</td>
    </tr>
    <tr>
      <td>Date</td>
      <td>(all operators)</td>
      <td>❌</td>
      <td>❌</td>
    </tr>
    <tr>
      <td>True/False</td>
      <td>(all operators)</td>
      <td>❌</td>
      <td>❌</td>
    </tr>
  </tbody>
</table>

### Mass Input of Filter Values

To filter on a large set of values, you can copy and paste a list of values into the Dashboard filter directly from a spreadsheet or clipboard.

Our mass input feature supports lists seperated by: `,` `enter` `tab`.
This allows you to copy and paste a list of up to 2000 values.
This feature is available for the following filters:

- <a href= "/docs/filters/field-filters"> Field filter </a>
- <a href= "/docs/filters/text-filters"> Text filter </a>
- <a href= "/docs/filters/number-filters"> Number filter </a>

<video src="https://cdn.holistics.io/assets/videos/Mass+input+for+Filter.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/assets/videos/Mass+input+for+Filter.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## How to Add Dashboard Filter?

1. From the dashboard page click **Add → Add Filter**.

   <img alt="https://cdn.holistics.io/docs/v3/tutorials/add-filters-02.png" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-02.png" width="745" height="476" />

2. Chose the Filter Type, and map the filter with the report’s fields. When this filter changes these reports will be updated.

   For each type of filter, we have separate sections for setting up step-by-step.
   <img alt="https://cdn.holistics.io/docs/v3/tutorials/add-filters-03.png" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-03.png" width="721" height="753" />

## Field Filter or Manual Filter?

In general, **Field filters** are recommended because of its ease to set up, and especially when you want to use [Drill-through](/docs/drill-through.md). Field filter's auto-mapping feature is also convenient when most of your dashboard widgets are created from the same dataset and **should be filtered on the same field**.

On the other hand, **Manual filters** are recommended if your dashboard widgets are created from multiple different datasets, or if you want to be extra-careful when setting up filters. However, Manual filters do not have some convenient features like filter value suggestion or automatic mapping.

## Dashboard Filter & Widget Filter

Widget filter is a filtering condition pre-applied to a widget. It will not be overridden by the dashboard filter. Instead, the two filtering conditions will be combined with an AND operator.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/filter-combination.png" width="553" height="960" />

To know which conditions are applied on a widget, you can hover on the filter icon next to the widget's name:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/filter-tooltip.png" width="447" height="228" />

## FAQs

### Why doesn't the default filter value reapply after refresing the browser page?

In Holistics, modifying and submitting a filter creates a URL parameter called "fstate". This is intended for saving or sharing your dashboard with the chosen filter values. <br />

Refreshing the page **won't reset the filter** to its default value. To revert to default filter values, you can either **go back a page** in your browser or **delete the "fstate" URL parameter**.
