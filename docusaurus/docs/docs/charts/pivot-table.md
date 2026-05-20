---
title: "Pivot Table"
description: "How to use the powerful pivot table in Holistics"
---
**Pivot Table**, which is similar to Excel Pivot, is a visualization type that aggregates data in a meaningful way by combinations of dimensions and measures.

It is particularly useful if you still want to present your data in table form but with more meaningful aggregations like sum, average, min, max...

<img alt="" title="" src="https://cdn.holistics.io/docs/pivots/pivot_1.png" width="1040" height="669" />

In general, pivoting data is a useful and essential technique in the business world, so we have written a dedicated blog post detailed explaining [What is a Pivot Table](https://www.holistics.io/blog/what-is-a-pivot-table/) and how to use it.

## Basic Setup

It is very easy to create a Pivot Table in Holistics. A Pivot Table requires at least one Row, Column, or Value field:
- In **Rows** and **Columns** fields, select the dimensions that you want to aggregate your data on.
- In **Values** field, select the column that you want to aggregate. Note that the Values field always contains an aggregation.
- **Show as Column/Row:** By default, values appear as columns. Switch to "Show as rows" to display them as rows.

<VideoPlayer src="https://cdn.holistics.io/product/reporting-pivot-table-20250314-714.mp4" />

## Show / Hide Columns

You can hide a Row Field column from a pivot table in two ways:
1. **Click** on any Row Fields in the Visualization Settings and select **Hide field**.
2. **Click to open the Context Menu** (arrow icon) of any Row Field column in the pivot table and choose **Hide in view**.

To unhide a Row Field column, click on that field in the Visualization Settings and select **Show field**.

<VideoPlayer src="https://cdn.holistics.io/product/reporting-pivot-hide-field-doc-20241010-311.mp4" />

:::info Note
- Currently, we only support hiding Row Field columns.
- This is an aesthetic feature, not a security feature. Hiding a column will remove it from the user's report view and export, but the data is still accessible and not restricted in any way.
:::

## Filter / Condition

You can use our Conditions to filter out your data:  
<img alt="" title="" src="https://cdn.holistics.io/docs/pivots/pivot_filter.gif" width="1920" height="1035" />

:::caution
Holistics will first apply the filter, and then pivot the data. 
:::

## Sort

**Sort function in Pivot** allows you to get insights by re-ordering your pivot table in a more meaningful way. 
There are two ways to sort data in the Pivot Table:
- Go to Pivot Table → Add field to sort, and select sort order on Viz Settings → Get Result; or
- Click on the Angle icon on Pivot Header

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/f0de943-Untitled.gif" width="1416" height="900" />

Note that you are only able to sort fields that are used in the Pivot Table. 

## Totals and Sub-totals
### Grand totals
Grand totals are the final amounts aggregating all values in a pivot table:
- **Column Grand total** is the row that displays summary totals calculated against all rows.
- **Row Grand total** is the column that displays summary totals calculated against all columns.
To enable Grand totals for Pivot Table, you can **open the Styling tab** **> Enable Row total / Column total toggle.**  

### Subtotal
Similarly, Holistics also supports **Sub-totals** in the Pivot Table. Sub-totals are the amount aggregating values in a specific sub-category. <br/>
To enable Sub-totals for Pivot Table, you can **open the Styling tab** **> Enable Sub-totals toggle.**

## Styling options 

### Table styles
![](https://media.holistics.io/du7kxo-GUI-styling---Pivot-Table.png)
You can customize the appearance of your tables using these styling options:

- **Table color**: Select a color theme that automatically applies different shades to table components (headers, banding, body, font color, etc.)
- **Text and spacing**: Choose from three presets to control text size and cell padding:
    - Compact: Smaller font size and reduced padding for dense data displays
    - Normal: Balanced spacing and font size (default setting)
    - Wide: Larger font size and increased padding for enhanced readability
- **Border styles**: Customize which borders to include or remove in your table.

:::info Note
Custom table styles applied here will override any table theme styles defined in your [Dashboard Theme](/docs/admin/dashboard-themes/index.md).
:::

### Configuration

<img src="https://media.holistics.io/5e59dfd5-Text-wrap---Pivot.png" width="30%" alt="Table configuration" />


- **Pagination Size:** Define the number of rows displayed per page in the table.
- **Display empty cell as 0:** Enable it if you want to convert your empty cell to zero.
- **Text Wrap:** Wrap text in long-content cell. For optimal performance, we recommend keeping these options disabled.
    - **Wrap header text:** Wraps text in column headers.
    - **Wrap cell text:** Wraps text in data cells.
- **Column Freeze:** Specify how many **Row Field columns** to be frozen from the left. 

### Conditional Formatting

Conditional Formatting in the Pivot Table works the same as in [Table](table.md).

## How Holistics calculates Totals / Sub-totals

Technically, the Total concept refers to the total value of a measure within a category (a category is a group of zero or more dimension values).
- When the category has all the dimensions of the Explore, **Total** is the Measure (Value field) itself
- When the category has fewer dimensions than the Explore, **Totals** are the Sub-totals. The biggest Subtotals are called **Row Totals** or **Column Totals** according to their placement in the result. 
- When the category has zero dimensions, **Totals** are the Grand totals.
Thus, Holistics calculates Totals by running additional queries that contain fewer dimensions than the original Explore.

## FAQs

**1. I want to enable/disable Row sub-totals and Column sub-totals separately. How should I do?** <br/>
Currently, we haven't supported turning on/off these two types of sub-totals independently. If it has a high impact on your business, you can share with us more details about your case via a support ticket.

**2.  I want to use some Pivot functions, such as collapsing rows/columns, and resizing...,  but I can find them in Holistics. How can I use it?** <br/>
Currently, we haven't supported these functions yet, but our team is actively developing them. If it has a high impact on your business, you can share with us more details about your case via a support ticket.
