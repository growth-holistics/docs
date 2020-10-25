---
title: "Table"
id: table
---
Table is the default visualization to display your result set when your query finished processing. 

# When to use Table?

Table works well when you want to have a feel of your raw data, for example, if you want to quickly compare several variables.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1df930d-table.png",
        "table.png",
        916,
        728,
        "#f9f9f9"
      ]
    }
  ]
}
[/block]
# Create a Table

By default, when you finish running your query, the result set will be displayed with all columns included, and their display name defaults to the name you gave them in the query.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/e2411d0-create_table.gif",
        "create_table.gif",
        800,
        449,
        "#f2f1f3"
      ]
    }
  ]
}
[/block]
If you want to display only some columns and change their display name, you can drag the fields in **Table fields** area and modify their labels.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/cea686e-3f0c6f2-dropToCreate.gif",
        "3f0c6f2-dropToCreate.gif",
        800,
        447,
        "#efeef0"
      ]
    }
  ]
}
[/block]
The table can be sorted along a column that was already dragged in. You can either specify the column and sort direction at Sort section in the Settings tab, or directly click on the column name.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/11ebbe4-sort_table.png",
        "sort_table.png",
        783,
        695,
        "#f8f9f9"
      ]
    }
  ]
}
[/block]
# Styling options
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1d1fcc3-styling_table.png",
        "styling_table.png",
        248,
        565,
        "#f5f6f7"
      ]
    }
  ]
}
[/block]
## **Display**

- Pagination Size: Number of rows displayed per page of table
- Row Number: Display the row number in front of table rows
- Row Height: Clip (single-line) or wrap (multiple-line) long-content cell 

## **Aggregation**

- Total Row: Display a row with columns' totals
- Average Row: Display a row with columns' averages

## **Conditional Formatting**

Conditional Formatting helps you color table cells based on their values just like in Excel. There are two formatting modes:

### Single Color Mode

Single Color Mode highlights only cells that satisfy a certain condition with the color you chose. This is useful when you want to single out some special values.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/763fa49-single_color.png",
        "single_color.png",
        800,
        719,
        "#f7faf8"
      ]
    }
  ]
}
[/block]
### Color Scale Mode

With Color Scale Mode, you can color cells in a color gradient. The color will depend on the cell's value in your specified data range.
Min and max points are required, and the mid point is optional.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f9c8402-color_scale.png",
        "color_scale.png",
        801,
        720,
        "#f3f7f1"
      ]
    }
  ]
}
[/block]
