---
title: "Parent-child filter"
sidebar_label: "Parent-Child Filter"
description: "Learn how to set up parent-child filters in Holistics to dynamically limit filter options based on viewer selections, creating cascading filter relationships in your dashboards."
---

## What is parent-child filter?

Parent-child filters limit the suggested values viewers can choose from in a filter (child) based on the selected values in other filters (parent)

<VideoPlayer src="https://media.holistics.io/3cl6x0-parents-child-filter.mp4" />

## How to set up parent-child filter

To set up the Parent-Child filter, you need at least 2 filters: one as the Parent and one as the Child. The Parent filter limits the suggested values of the Child filter.

In Holistics, we will start at the Parent filter and link it to the Child filter. In this example, the Parent filter is **Parent Category** and the Child filter is **Category**.

1. Edit the Country filter, then go to the **Child Filters** section. Toggle on to start linking.
2. Find the filter you want to limit the suggested values (in this case: **Category**), and toggle it on.

**Notes:**

- Some filters in the Child Filters section cannot be toggled on because the filter type is not [Field](/docs/filters/field-filters). For more information, please visit the Parent-child filter relationship section.
- One Parent filter can have many Child filters and vice versa.

## How does the parent-child filter work?

When viewers open the field suggestion of the Child filter, Holistics will run a query with the condition of the **Child filter's settings and the selected values of the Parent filter**.

Then it will return the results in a drop-down for users to choose from.

Let's take the Country - City filter example.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/parent-child-filter/pcfilter-before.png" width="594" height="333" />

When viewers select **Country** filter value = United States, nothing will happen, yet.

When viewers click on the **City** filter to open the drop-down, Holistics will find **all the cities in the database that belong to the United States**, then return the results as suggested values in the City filter drop-down.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/parent-child-filter/prfilter-after.png" width="691" height="414" />

### Parent-child relationship

Whether a Parent filter can limit the Child filter's values depends on 3 factors:

- The filter type of the Child filter
- The relationship of the models that contain the fields from which the Parent filter and Child filter are created
- The dataset that contains the models above

| Case no. | Parent filter type | Child filter type | Model relationship | Same dataset? | Result                                                   |
| -------- | ------------------ | ----------------- | ------------------ | ------------- | -------------------------------------------------------- |
| 1        | Field              | Field             | Yes                | Yes           | Linkable                                                 |
| 2        | Field              | Field             | Yes                | No            | Linkable                                                 |
| 3        | Field              | Field             | No                 | Yes           | Linkable but Parent's values do not limit Child's values |
| 4        | Field              | Field             | No                 | No            | Linkable but Parent's values do not limit Child's values |
| 5        | Field              | Non-field         |                    |               | Not linkable                                             |
| 6        | Non-field          | Field             | Yes                |               | Linkable                                                 |
| 7        | Non-field          | Field             | No                 |               | Linkable but Parent's values do not limit Child's values |

### Parent-child direction

When you link a Parent to Child filter, it's a one-way direction. This means when you select a value in Parent, it will limit the Child filter's suggested values. If you select a value in Child, it will not limit the Parent filter's suggested values.

If you want to make it a two-way direction, you can link the Child to the Parent following the same process in How to set up Parent-Child filter. Please be mindful that these might lead to unwanted results for viewers.
