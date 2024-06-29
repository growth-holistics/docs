---
title: "AML Dataset"
---
:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dataset](/docs/datasets)
- [Create an AML Dataset](/docs/datasets#creating-40-dataset)
:::

:::info
Please note that the dataset file has the extension `.dataset.aml`. Its full name is `dataset_name.dataset.aml`.
:::

_(This feature is currently in active development. Please reach out if you want to become beta tester)_

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Dataset syntax definition

Dataset syntax defines the Dataset inside a project which will be then deployed to production as Ready-to-explore Dataset for end users to explore and get insights.

The syntax of Dataset includes 5 main components

- Dataset metadata: dataset labels, descriptions, owners
- Data Source reference: users' exploration activities will use this source
- Data models included
- Relationships
- Metrics

## Parameter definition

Parameter name                              | Description
--------------                              | ------------
import                                      | Add other files to the current dataset file (Deprecated in AML 2.0)
dataset                                     | Specify the dataset's unique name in the workspace
label                                       | Specifies how the dataset will appear in the Ready-to-explore Dataset
description                                 | Add dataset description
owner                                       | Define who should be in charge of managing the current dataset
data_source_name                            | Specify the database that Holistics will execute the generated query against (in dataset)
[relationships](/as-code/aml/relationship)  | Specify relationship and their configuration among added models
[models](/as-code/aml/model)                | Specify which models will be used in the dataset
[view](/as-code/dataset-view)               | Define how models and fields are displayed in Preview / Dataset Exploration
[metric](/as-code/amql/aql-metrics)         | Define metrics to be used in the dataset

## Dataset syntax example
```jsx
Dataset demo_ecommerce {
  label: '[Demo] Ecommerce (Official)'
  description: "Official dataset for demoing E-commerce use cases test"
  owner: "demo@holistics.io"
  data_source_name: 'demodb'

  models: [
    order_master,
    ecommerce_orders,
    ecommerce_users,
    ecommerce_products,
    ecommerce_merchants,
    ecommerce_cities,
    ecommerce_countries
  ]

  relationships: [
    // define relationship between orders and users is many to one
    relationship(ecommerce_cities_ecommerce_countries, true)
  ]

  metric aql_metric1 {
    label: 'AQL Metric Label'
    type: 'text' | 'number' | 'datetime' | 'date' | 'truefalse'
    description: 'AQL Metric description'
    definition: @aql
      // AQL definition here
    ;;
  }

  metric aql_metric2 {
    // Metric definition here
  }
}
```
**The output**

<img alt="dataset-aml" title="" src="https://cdn.holistics.io/docs/dataset/dataset-aml.png" width="1273" height="978" />

## Dataset view example
Holistics provides the capability to break down your datasets into smaller groups, curate specific fields and models, and present them using [Dataset view](/as-code/dataset-view)
```jsx
Dataset raw_ecommerce {
  label: 'Raw Ecommerce'
  description: "This Dataset is about Ecommerce data"
  owner: 'demo@holistics.io'
  data_source_name: 'demodb'

  models: [users, orders]
  relationships: [relationship(orders.user_id > users.id, true)]

  view {
    model orders // Display all fields from model orders. Put model orders first

    model users {
      field first_name
      field last_name
      field full_name
      field id
      field sign_up_at
      field acquisition_cohort
      field number_of_orders
    }
  }
}
```
**The output**

<img alt="" title="" src="https://cdn.holistics.io/docs/dataset-view/dataset-view.png" width="1920" height="1080" />

<!-- If you can explore your AML Datasets using Preview mode, but are not able to see them in actual Data Exploration, **chances are that you have not included them in the `index.aml` file**.

To make AML Datasets available for Data Exploration, please follow these steps:

  > **Step 1:** If you do not have an `index.aml` file in your AML project, create one.

  > **Step 2:** Include your AML Dataset paths in the `index.aml` file.

  > **Step 3:** *Save* your changes.

  > **Step 4:** *Deploy to production* to make the changes live.

<img alt="" title="" src="https://cdn.holistics.io/docs/aml/index.aml.png" width="5608" height="880" /> -->

