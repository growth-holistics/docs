---
title: 'Custom Dataset View'
description: 'This feature enables users to curate personalized dataset views by arranging fields and models intuitively'
---
:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [AML Dataset](/as-code/aml/dataset)
:::

:::info
This feature is currently only available on Holistics 4.0 (Analytics As-Code). Please [reach out](https://form.jotform.com/210530864627455) if you want access to Holistics 4.0.

[Discuss in community](https://community.holistics.io/t/launched-custom-dataset-views/1655)
:::

## Concept

When designing new datasets, it can be quite challenging to strike the right balance between comprehensiveness and usability

- **Comprehensiveness:** It’s important that the dataset involves a wide range of relevant information to provide a comprehensive view.
- **Usability:** The dataset should also be user-friendly, allowing users to quickly find the information they need. A usable dataset should be well-organized and easy to navigate.

To address this challenge, we introduce a feature called **Custom Dataset View**. This feature allows data analysts to curate the display of fields and models within datasets. With **Custom Dataset View**, analysts can:

- **Reorder** fields and models to **highlight frequently used** models and fields by putting them on top.
- **Hide** fields and models that are **not relevant** to end users.
- **Group** relevant fields and models to provide better context.

![datasetviewdoc.gif](https://cdn.holistics.io/docs/dataset-view/dataset-view-concept.gif)

## How It Works

By default, in dataset UI:

- **Fields** are grouped by dimensions and measures, then displayed by the order listed in model files.
- **Models** are displayed by the order listed in dataset files.

To create a **custom dataset view**, data analysts can define a `view` parameter in the dataset definition.

![view-syntax-structure.png](https://cdn.holistics.io/docs/dataset-view/view-syntax-structure.png)

### Definitions

| Name | Definitions |
| --- | --- |
| view { } | Creates a dataset view to customize the display of information |
| model model_name { } | Specifies a model to be included in the dataset view. The model name must be the name of a model that is defined in the dataset definition.  |
| group group_name { } | Creates a group of fields and models. Groups can contain fields within a model or contain different models. It is not possible to create a group directly in a group. |
| field field_name | Specifies a dimension or a measure to be included in the dataset view. The field name must be the name of a field that is defined in the model that is included in the view. |


## Example 
```jsx
Dataset ecommerce {
  ...

  models: [users, products. orders, dates]
  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(orders.product_id > products.id, true),
    relationship(orders.order_date > dates.id, true)
  ]
  view {
    model products { }  // Display all fields from Products
    model users {
      // Display selected fields from Users 
      field id
      field email
      field age


      // Create group "Customer Name" containing fields within model Users
      group customer_name {
        field first_name
        field last_name
        field full _name
      }
    }

    // Create group "Order Master" containing two models Orders and Dates 
    group order_master {
      model orders {
        field order_value
        field id
        field order_status
        field order_discount
      }
    
      model dates {
        field year
        field month name
        field day
        field week_number
        field quarter
      } 
    }
  }
}
```

When a dataset has custom views, the view is displayed by default. This makes it easy for end users to get started with curated datasets. You still have the option to switch to the original field list if you prefer.

![](https://cdn.holistics.io/docs/dataset-view/datasetview-exploration.gif)