---
title: "Pivot Table"
id: pivot-table
---
Pivot Table is a visualization type that aggregates data by combinations of dimensions and measures.  Pivoting data is a useful and essential technique in the business world, so we have written a dedicated blog post explaining [What is a Pivot Table](https://www.holistics.io/blog/what-is-a-pivot-table/) and how to use it.

# When to use Pivot Table?

Pivot Table is useful when you still want to present your data in table form, but with more meaningful aggregations like sum, average, min, max...


[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/b890500-pivot1.png",
        "pivot1.png",
        1513,
        574,
        "#f6f7f8"
      ]
    }
  ]
}
[/block]
# Create a Pivot Table

It is very easy to create Pivot Table in Holistics. In **Rows** and **Columns** fields**,** select the dimensions that you want to aggregate your data on. In Values field, select the column that you want to aggregate. Note that the Values field always contains an aggregation.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/8c20c60-pivot2.png",
        "pivot2.png",
        1515,
        633,
        "#f6f7f8"
      ]
    }
  ]
}
[/block]
# Sort

There are two ways to sort data in Pivot Table:  
- Go to Pivot Table → Add field to sort, and select sort order on Viz Settings → Get Result; or
- Click on Angle icon on Pivot Header

Note that you are only able to sort fields that are using in Pivot Table. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f0de943-Untitled.gif",
        "Untitled.gif",
        1416,
        900,
        "#f7f8f7"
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
        "https://files.readme.io/57f6405-styling_pivot.png",
        "styling_pivot.png",
        247,
        572,
        "#f5f6f7"
      ]
    }
  ]
}
[/block]
## **Display**

- Pagination Size: Number of rows displayed per page of table
- Display empty cell as 0: Enable it if you want to convert your empty cell to zero 
- Row Height: Clip (single-line) or wrap (multiple-line) long-content cell 

## **Conditional Formatting**

Conditional Formatting in Pivot Table works the same as in [Table](table.md).

## **Aggregation**

- Grand Total:
    - Row Total: the sum of all values on a row
    - Column Total: The sum of all values on a column
- Sub Total: Total of values by some dimensions
