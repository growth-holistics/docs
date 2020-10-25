---
title: "Filters"
id: filters
---
# How filters work

Filters can be added to Dashboards to control the data displayed in the widgets. When interacting with a dashboard filter (selecting operators, filter values...), a final condition will be applied to the widgets that use the filter.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/fe2c769-Untitled.png",
        "Untitled.png",
        1694,
        823,
        "#a0cabd"
      ]
    }
  ]
}
[/block]

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1659c33-Untitled_1.png",
        "Untitled 1.png",
        1653,
        879,
        "#c8e0d9"
      ]
    }
  ]
}
[/block]
# Structure of a filter

- **Operator**: specify the comparison type, for example IS, IS NOT...
- **Value**: the value of the filter. The value you can select/input depends on the [data type](data-types.md) of the filter.
- **Modifier** (optional): only available for some of the operators in Date filter (for example, `next`, `last` X days/months/years.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f0318e7-Selection_187.png",
        "Selection_187.png",
        703,
        243,
        "#f8f9f9"
      ]
    }
  ]
}
[/block]
# Filter types

Please follow the links for more details about each type of filter

- [Field Filters](field-filters.md): Filters of this type get values from a field available in a [Dataset](datasets.md) 
- **Manual-input Filters**: Filters that requires you to manually input filter values. These include:
  - [Text Filters](text-filters.md) 
  - [Number Filters](number-filters.md) 
  - [Date Filters](date-filters.md) 
  - [True/False Filters](truefalse-filters.md) 


# Add filters to a dashboard

In Dashboard editor view, create filters by clicking the funnel icon along the top right corner.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/4f7bf89-Untitled_2.png",
        "Untitled 2.png",
        1139,
        463,
        "#e6f0ed"
      ],
      "caption": "Add filters to a dashboard"
    }
  ]
}
[/block]
A modal will pop up for you to start setting up the filter:

- **Filter Label**: required
- **Filter Types**: Select from the list of filter types. If you select Field type, you will be prompted to select the model field you want to get data from
- **Default value**: (Optional) Specify the default operator and value you want to apply to the widgets when you open the dashboard.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3e16907-Selection_184.png",
        "Selection_184.png",
        654,
        621,
        "#fafbfb"
      ]
    }
  ]
}
[/block]
After setting up a filter, you need to map it to the widgets and the field that will be filtered on.
- Field filters will be automatically mapped to the widgets that use the same Dataset
- Manual-input filters need to be manually mapped to widgets and fields.

Filters can only be mapped to the fields of the same data type.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/0ac0184-Untitled_6.png",
        "Untitled 6.png",
        1136,
        499,
        "#a0a4a3"
      ]
    }
  ]
}
[/block]
Click "Submit" to finish creating a filter. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/51287bf-Selection_185.png",
        "Selection_185.png",
        1136,
        625,
        "#eaf3f0"
      ]
    }
  ]
}
[/block]
