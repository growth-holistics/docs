---
title: "Parent-Child Filters (coming soon)"
---
*This feature is currently in active development. Please reach out if you want to become a beta tester.*

## What is the Parent-Child Filters?

Parent-child filters limit the options viewers can choose from in a filter (child) based on the selected values in other filters (parent)

For example, a dashboard has filters Country and City. If viewers choose Country = United States, they will only see the cities of the U.S in City suggested values.

![https://cdn.holistics.io/docs/v2/readme/a6579bb-parent_child_filters.gif](https://cdn.holistics.io/docs/v2/readme/a6579bb-parent_child_filters.gif)



## How does the Parent-Child filter work?

When viewers open the field suggestion of the Child filter, Holistics will run a query with the condition of the **Child filter's definition and the selected values of the Parent filter**.

Then it will return the results in the drop-down for users to choose from.

Let's take the Country - City filter example.

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/parent-child-filter/pcfilter-before.png)

When viewers select Country filter value = United States, nothing will happen, yet.

When viewers click on the City filter to open the drop-down, Holistics will find **all the cities in the database that belong to the United States**, then return the results as suggested values in the City filter drop-down.

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/parent-child-filter/prfilter-after.png)

### Parent-Child relationship

Whether a Parent filter can limit the Child filter's values depending on a few factors as below:

| Case no. | Parent filter type | Child filter type | Model relationship | Same dataset? | Result |
| -- | -- | -- |-- |-- |-- |
| 1 | Field | Field | Yes | Yes | Linkable |
| 2 | Field | Field | Yes | No | Linkable |
| 3 | Field | Field | No | Yes | Linkable but Parent's values do not limit Child's values |
| 4 | Field | Field | No | No | Linkable but Parent's values do not limit Child's values |
| 5 | Field | Non-field | | | Not linkable |
| 6 | Non-field | Field | Yes | | Linkable |
| 7 | Non-field | Field | No | | Linkable but Parent's values do not limit Child's values |
