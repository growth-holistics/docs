---
title: "Data Table"
description: "Quickly compare and style your data with the Table visualization in Holistics"
---
Table is the default visualization to display your result set when your query finished processing. 

## When to use Table?

Table works well when you want to have a feel of your raw data, for example, if you want to quickly compare several variables.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/1df930d-table.png" width="916" height="728" />

## Create a Table

By default, when you finish running your query, the result set will be displayed with all columns included, and their display name defaults to the name you gave them in the query.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/e2411d0-create_table.gif" width="800" height="449" />

If you want to display only some columns and change their display name, you can drag the fields in **Table fields** area and modify their labels.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/cea686e-3f0c6f2-dropToCreate.gif" width="800" height="447" />

The table can be sorted along a column that was already dragged in. You can either specify the column and sort direction at Sort section in the Settings tab, or directly click on the column name.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/11ebbe4-sort_table.png" width="783" height="695" />

## Styling options

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/1d1fcc3-styling_table.png" width="248" height="565" />

### Display

- Pagination Size: Number of rows displayed per page of table
- Row Number: Display the row number in front of table rows
- Row Height: Clip (single-line) or wrap (multiple-line) long-content cell. We recommend Single-line option for better performance 

### Aggregation

- Sum Row: Display a row with columns' sums
- Average Row: Display a row with columns' averages

### Conditional Formatting

Conditional Formatting helps you color table cells based on their values just like in Excel. There are two formatting modes:

#### Single Color Mode

Single Color Mode highlights only cells that satisfy a certain condition with the color you chose. This is useful when you want to single out some special values.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/763fa49-single_color.png" width="800" height="719" />

#### Color Scale Mode

With Color Scale Mode, you can color cells in a color gradient. The color will depend on the cell's value in your specified data range.
Min and max points are required, and the mid point is optional.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/f9c8402-color_scale.png" width="801" height="720" />

