---
title: "Field Filters"
id: field-filters
---
# What is Field Filter

Field Filter gets data from a model field available in a Dataset. The filter's data type will depend on the data type of the field itself.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/4e4c773-Selection_184.png",
        "Selection_184.png",
        654,
        621,
        "#fafbfb"
      ]
    }
  ]
}
[/block]
# Set up Field Filter

When selecting Field Type as Field, you will be prompted to specify the path to the field you want. The path is in the form: **Dataset > Data Model > Field**. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/622ff29-Selection_188.png",
        "Selection_188.png",
        652,
        622,
        "#f9faf9"
      ]
    }
  ]
}
[/block]
# Properties of Field Filter
- When finish selecting a field, the filter will take on the data type of the field. 
- Holistics will check if any widgets are using the same Dataset as the filter and automatically map the filter to that widget.
- If the filter is of Text type, the values of the field will also be available for selection.
