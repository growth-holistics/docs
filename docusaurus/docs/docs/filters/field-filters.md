---
title: "Field Filters"

---

(Merged with /docs/filters/index.md)

## What is Field Filter

Field Filter gets data from a model field available in a Dataset. The filter's data type will depend on the data type of the field itself.

![](https://cdn.holistics.io/docs/readme/4e4c773-Selection_184.png)

## Setting up Field Filter

When selecting Field Type as Field, you will be prompted to specify the path to the field you want. The path is in the form: **Dataset > Data Model > Field**. 

![](https://cdn.holistics.io/docs/readme/622ff29-Selection_188.png)

## Properties of Field Filter
- When finish selecting a field, the filter will take on the data type of the field. 
- Holistics will check if any widgets are using the same Dataset as the filter and automatically map the filter to that widget.
- If the filter is of Text type, the values of the field will also be available for selection.
