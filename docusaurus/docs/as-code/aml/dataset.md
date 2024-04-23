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

The syntax of Dataset includes 4 main components

- Dataset metadata: dataset labels, descriptions, owners
- Data Source reference: users' exploration activities will use this source
- Data models included
- Relationship

<!-- ## Dataset syntax

```jsx
import 'path/to/model_a.model.aml' { model_a }
import 'path/to/model_b.model.aml' { model_b }

Dataset dataset_name {
  label: 'Dataset Label'
  description: "Dataset description here"
  owner: 'your_email@domain.com'

  data_source_name: 'data_source_name'

  models: [
    model_a,
    model_b
  ]

  relationships: [
    // Relationship syntax go here

    // relationship between model_a and model_b is many to one
    rel(rel_expr: model_a.field_name > model_b.field_name, active: true, direction: 'two_way')

    // relationship between model_a and model_b is one to one
    rel(rel_expr: model_a.field_name - model_b.field_name, active: true, direction: 'two_way')

  ]

}
```

For more information about **relationship syntax**, please go to this [doc](/docs/as-code/aml/relationship.md) -->


## Parameter definition

Parameter name      | Description
--------------      | ------------
import              | Add other files to the current dataset file
dataset             | Create Dataset
label               | Specifies how the dataset will appear in the Ready-to-explore Dataset
description         | Add dataset description
owner               | Define who should be in charge of managing the current dataset
data_source_name    | Specify the database that Holistics will execute the generated query against (in dataset)
relationships       | Specify relationship and their configuration among added models
models              | Specify which models will be used in the dataset
view                | Define how models and fields are displayed in Preview / Dataset Exploration

## Dataset syntax example

<Tabs defaultValue="2.0"
values={[
{label: "AML 1.0", value: '1.0'},
{label: "AML 2.0", value: '2.0'},
]}>

  <TabItem value="1.0">

```jsx
import 'path/to/model_a.model.aml' { model_a }
import 'path/to/model_b.model.aml' { model_b }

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
}
```
  </TabItem>

  <TabItem value="2.0">

```jsx
// You don't need import statements in AML 2.0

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
}
```
  </TabItem>
</Tabs>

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

## FAQs

### Why is my AML Datasets only available in Preview, but not in Reporting Tab?

:::caution

This page is applicable to **AML 1.0** only. AML 2.0 deprecates the use of `index.aml`. For more information, refer to [index.aml file](as-code/development/index-aml-file.md).
:::

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/aml/issue.png" width="4436" height="880" /> -->

See [Your Dataset is able to be explored in Preview mode, but it is not available in Production](as-code/development/index-aml-file.md#your-dataset-is-able-to-be-explored-in-preview-mode-but-it-is-not-available-in-production) for mor information.

<!-- If you can explore your AML Datasets using Preview mode, but are not able to see them in actual Data Exploration, **chances are that you have not included them in the `index.aml` file**.

To make AML Datasets available for Data Exploration, please follow these steps:

  > **Step 1:** If you do not have an `index.aml` file in your AML project, create one.

  > **Step 2:** Include your AML Dataset paths in the `index.aml` file.

  > **Step 3:** *Save* your changes.

  > **Step 4:** *Deploy to production* to make the changes live.

<img alt="" title="" src="https://cdn.holistics.io/docs/aml/index.aml.png" width="5608" height="880" /> -->

