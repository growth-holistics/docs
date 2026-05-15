---
title: "Data Table"
description: "Quickly compare and style your data with the Table visualization in Holistics"
---
The table is the default visualization to display your result set when your query is finished processing. 

## When to use Table?

A table works well when you want to have a feel of your raw data, for example, if you want to quickly compare several variables.

![](https://cdn.holistics.io/product/reporting-table-20240902-230.png)

## How to create a Table
1. Open **Report Builder** or **Dataset Exploration**.
2. Select the Table Visualization option
3. Drag and drop the fields you want to visualize.
4. Click **Get Result** button

<VideoPlayer src="https://cdn.holistics.io/product/reporting-create-table-20240902-231.mp4" />

You can also:
- Drag and drop columns/fields to reorder them.
- Customize the display name (label) of a field.
- [Sort](/docs/charts/data-sort) table columns.
- Apply [filters](/docs/data-exploration#filtering-data) to the table.

## Show / Hide Columns

You can hide a column from a table in two ways:
1. **Click** on any fields in the Visualization Settings and select **Hide field**.
2. **Click to open the Context Menu** (arrow icon) of any columns in the table and choose **Hide in view**.

To unhide a column, click on that field in the Visualization Settings and select **Show field**.

<VideoPlayer src="https://cdn.holistics.io/product/reporting-table-hide-fields-doc-20241003-301.mp4" />

:::info Note
This is an aesthetic feature, not a security feature.
Hiding a column will remove it from the user’s report view and export, but the data is still accessible and not restricted in any way.
:::

## Styling Options

### Table styles
![](https://media.holistics.io/lrtkrf-GUI-styling---Table.png)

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
<img src="https://media.holistics.io/5a312627-table-config.png" width="30%" alt="Table configuration options: Pagination Size, Row Number, Text Wrap, Column Freeze, and Single-cell display." />


- **Pagination Size:** Define the number of rows displayed per page in the table.
- **Row Number:** Display the row number at the beginning of each table row.
- **Text Wrap:** Wrap text in long-content cell. For optimal performance, we recommend keeping these options disabled.
    - **Wrap header text:** Wraps text in column headers.
    - **Wrap cell text:** Wraps text in data cells.
- **Column Freeze:** Specify the number of columns to freeze from the left, including [hidden columns](/docs/charts/table#show--hide-columns), while excluding the Row Number column.
- **Single-cell display:** Choose how Holistics displays results that only contain a single cell. Select **Large** to show the value in a prominent, single-value layout, or **Normal** to keep the standard table layout.

### Conditional Formatting

Conditional Formatting helps you color table cells based on their values just like in Excel. There are two formatting modes:

#### Single Color Mode

Single Color Mode highlights only cells that satisfy a certain condition with the color you chose. This is useful when you want to single out some special values.

![](https://cdn.holistics.io/product/reporting-conditional-formatting-single-color-20240902-233.png)

####    Color Scale Mode

With Color Scale Mode, you can color cells in a color gradient. The color will depend on the cell's value in your specified data range.
Min and max points are required, and the midpoint is optional.

![](https://cdn.holistics.io/product/reporting-conditional-formatting-color-scale-20240902-234.png)

### Aggregation
- Sum Row: Display a row with columns' sums
- Average Row: Display a row with columns' averages

### Others
- [Show rows with no data](/docs/data-exploration#show-items-with-no-data)
