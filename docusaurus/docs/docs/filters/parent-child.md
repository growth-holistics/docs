---
title: "Parent-Child Filter"
---

## What is Parent-Child Filter?

Parent-child filters limit the suggested values viewers can choose from in a filter (child) based on the selected values in other filters (parent)

For example, a dashboard has filters **Country** and **City**. If viewers choose Country = United States, they will only see the options of Chicago and New York in filter City

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/parent-child-filter/parent-child-filter-demo.mp4" autoplay="autoplay" muted loop controls width="1720" height="1080">
  </video>
</figure>

## How to Set Up Parent-Child Filter

To set up the Parent-Child filter, you need at least 2 filters: one as the Parent and one as the Child. The Parent filter limits the suggested values of the Child filter.

In Holistics, we will start at the Parent filter and link it to the Child filter. In this example, the Parent filter is **Country** and the Child filter is **City**.

1. Edit the Country filter, then go to the **Child Filters** section. Toggle on to start linking.
2. Find the filter you want to limit the suggested values (in this case: **City**), and toggle it on.

<figure class='video-container'>
  <video src="https://holistics-cdn.s3.amazonaws.com/docs/v3/parent-child-filter/parent-child-filter-setup.mp4" autoplay="autoplay" muted loop controls width="1906" height="972">
  </video>
</figure>

**Notes:**

- Some filters in the Child Filters section cannot be toggled on because the filter type is not [Field](https://docs.holistics.io/docs/filters/field-filters). For more information, please visit the Parent-child filter relationship section.
- One Parent filter can have many Child filters and vice versa.

## How Does The Parent-Child Filter Work?

When viewers open the field suggestion of the Child filter, Holistics will run a query with the condition of the **Child filter's settings and the selected values of the Parent filter**.

Then it will return the results in a drop-down for users to choose from.

Let's take the Country - City filter example.

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/docs/v3/parent-child-filter/pcfilter-before.png" width="594" height="333" />

When viewers select **Country** filter value = United States, nothing will happen, yet.

When viewers click on the **City** filter to open the drop-down, Holistics will find **all the cities in the database that belong to the United States**, then return the results as suggested values in the City filter drop-down.

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/docs/v3/parent-child-filter/prfilter-after.png" width="691" height="414" />

### Parent-Child Relationship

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

### Parent-Child Direction

When you link a Parent to Child filter, it's a one-way direction. This means when you select a value in Parent, it will limit the Child filter's suggested values. If you select a value in Child, it will not limit the Parent filter's suggested values.

If you want to make it a two-way direction, you can link the Child to the Parent following the same process in How to set up Parent-Child filter. Please be mindful that these might lead to unwanted results for viewers.
