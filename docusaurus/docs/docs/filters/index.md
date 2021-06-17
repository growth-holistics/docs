---
title: "Work with filters in Dashboard"
slug: /docs/filters/
---
## Introduction

As a report creator, you can add filters to your dashboard so that dashboard consumers can restrict the data displayed.

When interacting with a dashboard filter (selecting operators, filter values...), an appropriate WHERE condition will be applied to the widgets that use the filter.

<!-- 
## Widget Filters and Dashboard Filters

**Widget filters (or Local filters)** are conditions that are applied on any specific report/widget. Here I'm going to apply conditions to my report when exploring it:

![filters](https://res.cloudinary.com/holistics/image/upload/v1586853782/Untitled_5_taa2mm.gif "filters")

**Dashboard filters** are the main filters created at Dashboard level. When you edit a filter, a filtering condition will be generated and applied to the widgets that filter is mapped to.

![filters](https://res.cloudinary.com/holistics/image/upload/v1586854338/Untitled_e2lxks.gif "filters")
 -->

## Structure of a filter

- **Operator**: specify the comparison type, for example IS, IS NOT...
- **Value**: the value of the filter. The value you can select/input depends on the [data type](/docs/data-types.md) of the filter.
- **Modifier** (optional): only available for some of the operators in Date filter (for example, `next`, `last` X days/months/years.

![](https://cdn.holistics.io/docs/readme/f0318e7-Selection_187.png)


## Adding a dashboard filter

The basic steps to ad a new dashboard filter are:

1. In the dashboard, click on **Add filter** icon on the top right corner. The Add filter view will appear.
2. Enter the name of your filter, and choose from the five types of filters (Field, Date, Text, Number, True/False). 
3. Enter a default value for your filter if necessary.
4. Toggle on the widgets that you want your filter to control, and map the filter to a field of that widget. 
  Notes: 
  - You can only map the filter to fields of the same data type.
  - You can map the filter to all fields available in the widget's dataset, not just the ones you used to create the visualization.

![filters](https://res.cloudinary.com/holistics/image/upload/v1586837581/filters_j1vnku.gif "filters")

In Holistics, filters are divided into two categories: Field filters and Manual filters. In the next section we will go deeper into the difference in their behaviors.

### Field filters

Field Filters get data from a model field available in a Dataset. The filter's data type will depend on the data type of the field itself.

When selecting Field Type as Field, you will be prompted to specify the path to the field you want. The path is in the form: **Dataset > Data Model > Field**. 

![](https://cdn.holistics.io/docs/readme/622ff29-Selection_188.png)


Properties of Field filter:

- **Take on the source field's data type:** For example, if the source field is of Date type, the filter will also have Date type, and so on.

  ![](https://cdn.holistics.io/docs/v3/filters/filter-map-same-type.png)

  *Category filter is created from the Category field and recognized as a Text filter*

- **Suggest filter values:** If the source field is of Text type, the filter will fetch the values from the source field to give you suggestions, along with the option of entering your own values. 
  By default, Holistics will fetch 100K distinct values of the field and cache the result. Any [permission rules](/docs/permission-system.md) for the user would be applied as well.

  ![](https://cdn.holistics.io/docs/v3/filters/filter-value-suggestion.png)

- **Automatically map to widgets:** 
  - If the filter is created from a field of dataset A, it will be automatically mapped to all widgets created from dataset A. 
  - When you add a **new widget** to a dashboard, if it is also created from dataset A, the filter will also be **automatically mapped to the new widget**

  ![](https://cdn.holistics.io/docs/v3/filters/filter-auto-map.gif)

**Notes:** 
  - Since the mapping is automated, please make sure that the filter is **mapped to the right field** in the widget. 
  - It is **not required** to map the field filter to the exact same field in the widget. You can **map it to any fields** of the same data type.


### Manual filters

Manual filters refer to the rest of the filter types: 
- [Text Filter](/docs/text-filters.md)
- [Number Filter](/docs/number-filters.md)
- [Date Filter](/docs/date-filters.md)
- [True/False Filter](/docs/truefalse-filters.md).

![](https://cdn.holistics.io/docs/v3/filters/filter-types.png)

Unlike Field filters, Manual filters do not draw information from any model field. This means:

- **No filter value suggestion**: If your filter is of Text type, you will need to manually enter the filter value instead of having a list of values to select from.
- **No automatic mapping**: When setting up the filter, you will need to manually map the filter to a suitable field in the dashboard widget.

### Which filter to use?

In general, Field filter is recommended because of its ease to set up, and especially when you want to use [Drill-through](/docs/drill-through.md). Field filter's auto-mapping feature is also convenient when most of your dashboard widgets are created from the same dataset and **should be filtered on the same field**. 

On the other hand, if your dashboard widgets are created from multiple different datasets, or if you want to be extra-careful when setting up filters, Manual filter is a great choice.

## Dashboard filters & Widget filters

As mentioned in the [Data Exploration](/docs/explore-data.md#saving-exploration-as-a-report) docs page, when you save an exploration as a dashboard widget, any filtering condition at the moment will be retained as a widget filter. 

In other words, widget filter is a filtering condition pre-applied to a widget. It will not be overridden by the dashboard filter. Instead, the two filtering conditions will be combined with an AND operator.

![](https://cdn.holistics.io/docs/v3/filters/filter-combination.png)

To know which conditions are applied on a widget, you can hover on the filter icon next to the widget's name:

![](https://cdn.holistics.io/docs/v3/filters/filter-dashboard-widget.png)

<!-- 
The Filters pane contains filters that were added to the dashboard by the creators. As a consumer/viewer, you can only interact with the filters to refine the dashboard data but can't add new filters.

Here I'd like to know data of all orders last year, so I simply change the dashboard filter as follows:

![filters](https://res.cloudinary.com/holistics/image/upload/v1586837724/Untitled_1_ia7spg.gif "filters")

Note: Due to the setup, not all widgets are affected by this filter. You can look at the widgets' visuals to find clues on whether the filter condition is being applied to the widget. -->

<!-- ## Automatic filter suggestions

By default, in dashboards or data explorations, when a user enters a value in a [text filter](text-filters.md), Holistics will suggest options that match what the user enters.

![](https://cdn.holistics.io/docs/readme/c8fa0eb-Filter_Suggestion.gif)

The suggestions are generated by running SELECT DISTINCT query on the dimension. We fetch 100K distinct values of the field and cache the result, any permission rules for the user would be applied as well.

```sql
SELECT DISTINCT(field_name)
FROM dataset.datamodel.table_name
WHERE <permission_rules>
```

Initially, we show 200 records in the suggestion dropdown. As user types in, we will search on the cached result on our own cache to optimize performance. The cache duration is 8 hours by default.

Other functionalities (coming soon)
- Enable/disable filter suggestions
- Set filter suggestion cache -->


<!-- Let's see some tips to know if any specific widget is under filter's control:

* **Check the Loading indicator**: When applying any dashboard filter, loading indicator only appears on widgets that are affected by this filter.

![filters](https://res.cloudinary.com/holistics/image/upload/v1586837725/Untitled_2_ndhb4e.gif "filters")

* **Check the Filter icon:** If a widget is currently applied any filter (Local filters or Dashboard filters), you will see a filter icon on the top left of this widget

![filters](https://res.cloudinary.com/holistics/image/upload/v1586837722/Screen_Shot_2020-04-10_at_10.51.55_AM_mzxous.png "filters")

* **Check the Filter tooltip:** To know if it's widget filters or dashboard filter, just hover on filter icon and check the conditions.

![filters](https://res.cloudinary.com/holistics/image/upload/v1586837723/Screen_Shot_2020-04-10_at_10.53.21_AM_mkcydx.png "filters")

* **Open the widget's full view:** When seeing the full-view of any widget, the filters that are not applied to this widget will be disable.

![filters](https://res.cloudinary.com/holistics/image/upload/v1586837725/Untitled_3_vle908.gif "filters") -->

