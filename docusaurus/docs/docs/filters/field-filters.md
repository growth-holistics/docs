---
title: "Field Filters"

---

## Introduction

Field Filter gets data from a model field available in a Dataset. The filter's data type will depend on the data type of the field itself.

![](https://cdn.holistics.io/docs/readme/4e4c773-Selection_184.png)

## Setting up a Field Filter

When selecting Field Type as Field, you will be prompted to specify the path to the field you want. The path is in the form: **Dataset > Data Model > Field**. 

![](https://cdn.holistics.io/docs/readme/622ff29-Selection_188.png)

## Field filters's properties

Field filters have some neat properties:

- **Take on the source field's data type:** For example, if the source field is of Date type, the filter will also have Date type, and so on.

  ![](https://cdn.holistics.io/docs/v3/filters/filter-map-same-type.png)

  *Category filter is created from the Category field and recognized as a Text filter*

- **Suggest filter values:** If the source field is of Text type, the filter will fetch the values from the source field to give you suggestions, along with the option of entering your own values. 
  By default, Holistics will fetch 100K distinct values of the field and cache the result. Any [permission rules](/docs/permission-system.md) for the user would be applied as well.

  ![](https://cdn.holistics.io/docs/v3/filters/filter-value-suggestion.png)

- **Automatically map to widgets:** 
  - If the filter is created from a field of dataset A, it will be automatically mapped to all widgets created from dataset A. 
  - When you add a **new widget** to a dashboard, if it is also created from dataset A, the filter will also be **automatically mapped to the new widget**

  ![](https://cdn.holistics.io/docs/v3/filters/filter-auto-map.gif)



**Notes:** 
  - Since the mapping is automated, please make sure that the filter is **mapped to the right field** in the widget. 
  - It is **not required** to map the field filter to the exact same field in the widget. You can **map it to any fields** of the same data type.
