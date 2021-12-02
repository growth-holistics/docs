---
title: "What is a Dashboard Filter?"
slug: /docs/filters/

---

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
