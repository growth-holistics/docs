---
title: "Filters"
id: filters
---

## How filters work

Filters can be added to Dashboards to control the data displayed in the widgets. When interacting with a dashboard filter (selecting operators, filter values...), a final condition will be applied to the widgets that use the filter.

![](https://cdn.holistics.io/docs/readme/fe2c769-Untitled.png)



![](https://cdn.holistics.io/docs/readme/1659c33-Untitled_1.png)

## Structure of a filter

- **Operator**: specify the comparison type, for example IS, IS NOT...
- **Value**: the value of the filter. The value you can select/input depends on the [data type](data-types.md) of the filter.
- **Modifier** (optional): only available for some of the operators in Date filter (for example, `next`, `last` X days/months/years.

![](https://cdn.holistics.io/docs/readme/f0318e7-Selection_187.png)

## Filter types

Please follow the links for more details about each type of filter

- [Field Filters](filters/field-filters.md): Filters of this type get values from a field available in a [Dataset](datasets.md) 
- **Manual-input Filters**: Filters that requires you to manually input filter values. These include:
  - [Text Filters](filters/text-filters.md) 
  - [Number Filters](filters/number-filters.md) 
  - [Date Filters](filters/date-filters.md) 
  - [True/False Filters](filters/truefalse-filters.md) 


## Add filters to a dashboard

In Dashboard editor view, create filters by clicking the funnel icon along the top right corner.

![](https://cdn.holistics.io/docs/readme/4f7bf89-Untitled_2.png)

A modal will pop up for you to start setting up the filter:

- **Filter Label**: required
- **Filter Types**: Select from the list of filter types. If you select Field type, you will be prompted to select the model field you want to get data from
- **Default value**: (Optional) Specify the default operator and value you want to apply to the widgets when you open the dashboard.

![](https://cdn.holistics.io/docs/readme/3e16907-Selection_184.png)

After setting up a filter, you need to map it to the widgets and the field that will be filtered on.
- Field filters will be automatically mapped to the widgets that use the same Dataset
- Manual-input filters need to be manually mapped to widgets and fields.

Filters can only be mapped to the fields of the same data type.

![](https://cdn.holistics.io/docs/readme/0ac0184-Untitled_6.png)

Click "Submit" to finish creating a filter. 

![](https://cdn.holistics.io/docs/readme/51287bf-Selection_185.png)

