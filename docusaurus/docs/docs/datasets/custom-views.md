---
title: "Dataset's Custom Views"
sidebar_label: "Custom Views"
description: 'Curate personalized dataset views by arranging fields and models intuitively'
image: "https://cdn.holistics.io/docs/dataset-view/datasetview-exploration.gif"
---

:::info Note
This feature is available from Standard plan and above.
:::

## Introduction

**Dataset views** allow admins/analysts to **customize how datasets are presented to end users** without changing the underlying models, fields, or metrics.

This makes datasets more user-friendly because end users now only see relevant, curated fields.

<img alt="datasetviewdoc.gif" title="" src="https://cdn.holistics.io/docs/dataset-view/dataset-view-concept.gif" width="1080" height="1080" />


## How it works

By default, in the Exploration view, all models, fields and metrics you defined will be displayed. Furthermore:

- **Models** are displayed by the order listed in dataset files.
- **Fields** are grouped by dimensions and measures, then displayed by the order listed in the model files.
- **Metrics** are displayed in a special group on top of the models

<details>
<summary><b>Before</b></summary>
<img align="center" alt="" title="" src="https://cdn.holistics.io/docs/modeling/dset-view-full.png" width="644" height="704"/>
</details>

By creating a dataset view, analysts can:

- **Reorder** fields and models to highlight frequently used models and fields, or indicating a hierarchy.
- **Display only relevant** models and fields to simplify large datasets with multiple models and fields.
- **Group** relevant models, fields and metrics to aid navigation.

<details>
<summary><b>After</b></summary>
  <img alt="" title="" src="https://cdn.holistics.io/docs/modeling/dset-view-curated.png" width="657" height="586"/>
</details>

When a dataset has a custom view, the view is displayed by default. This makes it easy for end users to get used to the dataset. You can switch to the original view if you prefer to.

<img alt="" title="" src="https://cdn.holistics.io/docs/dataset-view/datasetview-exploration.gif" width="1280" height="1280" />

## Syntax

Dataset view is declared with the `view` keyword. Properties to be included are declared with the form `property_type property_name`:


```aml
Dataset dataset_name {
  ...

  view {

    // Display a subset of models (model_1, model_2)
    model model_1 {
      // Display a subset of fields
      field dimension_1
      field measure_1

      // Declare a group of fields
      group field_group_name {
        field dimension_2
        field measure_2
      }
    }

    model model_2 { }  // Leave the inside blank to display all fields in this model

    // Declare a group of models
    group model_group_name {
      model model_4 { }
      model model_5 { }
    }

    // Declare a group of metrics
    group metric_group_name { 
      metric metric_1
      metric metric_1
    }
  }
}

```


<!-- | Name | Definitions |
| --- | --- |
| view { } | Creates a dataset view to customize the display of information |
| model model_name { } | Specifies a model to be included in the dataset view. The model name must be the name of a model that is defined in the dataset definition.  |
| group group_name { } | Creates a group of fields and models. Groups can contain fields within a model or contain different models. It is not possible to create a group directly in a group. |
| field field_name | Specifies a dimension or a measure to be included in the dataset view. The field name must be the name of a field that is defined in the model that is included in the view. | -->


Example view of ecommerce dataset:


```aml
Dataset ecommerce {
  ...

  models: [users, products, orders, dim_dates]
  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(orders.product_id > products.id, true),
    relationship(orders.order_date > dim_dates.id, true)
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

      model dim_dates {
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

<img alt="view-syntax-structure.png" title="" src="https://cdn.holistics.io/docs/dataset-view/view-syntax-structure.png" width="2406" height="1556" />


## Hierarchy of a properties

The following properties are accepted in the view definition:

- `model`: to specify models to be included in the view.
  - `field`: to specify model fields to be included. `field` covers both dimensions and measures.
  - `group`: within a model, this is used to create a group of fields.
- `group`: to create a group containing other objects, like `model` and `metric`.

The hierarchy of the properties can be visualized as follows:

```
Dataset
└── view
    ├── model
    │   ├── field
    │   └── group
    │       └── field
    ├── group
    │   └── model
    │       ├── field
    │       └── group
    │           └── field
    └── group
        └── metric
```

Notes:
- `metric` must be declared in a `group`.
- Currently we don't support declaring fields without a container model. That means you cannot do this:
    ```
    Dataset
    └── view
        └── group
            └── model.field
-  "Group of groups" is not allowed. In other words, the following structure **is invalid**:
    ```
    Dataset
    └── view
        └── group
            └── group
    ```

## Using Models from Modules in Dataset Views

When working with models defined in [AML modules](/as-code/aml/module), you need to import them using the `use` keyword before referencing them in your dataset view.

Unlike other parts of the dataset definition where you can use the `module.model` syntax, dataset views require explicit imports to reference models from modules.

### Syntax

To use models from a module in your dataset view:

1. Import the models using the `use` statement at the top of your dataset file
2. Reference the imported models directly in your view definition

```aml
use module_name { model_1, model_2 }

Dataset dataset_name {
  models: [model_1, model_2]

  view {
    model model_1 { }
    model model_2 { }
  }
}
```

### Example

Let's say you have a project structure like this:

```
📁 project/

  📁 models/

  📁 datasets/
    📄 ecommerce.dataset.aml
  
  📁 modules/

    📁 sales/
      📄 orders.model.aml
      📄 products.model.aml
      
    📁 customers/
      📄 users.model.aml
```

You can import and use models from the `sales` and `customers` modules in your dataset view:

```aml
use sales { orders, products }
use customers { users }

Dataset ecommerce {
  label: 'Ecommerce Dataset'
  data_source_name: 'demodb'

  models: [orders, products, users]

  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(orders.product_id > products.id, true)
  ]

  view {
    model products { }  // Display all fields from Products

    model users {
      // Display selected fields from Users
      field id
      field email
      field full_name
    }

    // Group models together
    group order_details {
      model orders {
        field id
        field order_value
        field order_status
      }
    }
  }
}
```

### Important Notes

- You **cannot** use the `module.model` syntax (e.g., `sales.orders`) directly in dataset views
- The `use` statement must appear before the `Dataset` definition
- You can import models from multiple modules by using multiple `use` statements
- Models must be imported before they can be referenced in the `view` block
