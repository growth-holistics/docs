---
title: 'Dataset'
description: "Learn how to create, explore, and share datasets with ease in Holistics"
slug: /docs/datasets
---

import Admonition from '@theme/Admonition';

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Data Model in Holistics](data-model)
- [Create Relationships between Data Models](relationships)
:::

## Introduction

In Holistics, a **Dataset** is a "container" holding several [data models](/docs/data-model.md) together so they can be explored together, and dictating which join path to be used in a particular analytics use case.

In other words, Dataset is like a mini **data mart** that enables two things:

- **Data Exploration:** Dataset can be shared to Explorers (non-technical users) to do self-service exploration of the data.
- **Creating Charts:** All Charts in Holistics have to be created from a dataset. This is done either by the Analyst or the Explorer

<img alt="" title="" src="https://cdn.holistics.io/features/datasets.gif" width="1058" height="669" />
<i>UI of a dataset exploration</i>


## Creating a dataset

Go to **Modeling 4.0** tab, click on the `+` symbol, select **Add Dataset**.

<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/datasets-add-dataset.png" width="663" height="325" />

A new screen will appear, and here you can add more details to your datasets and select models to be included.

<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/datasets-model-selecting.png" width="992" height="1009" />

After clicking **Create Dataset**, the new dataset will appear in your the folder tree as a file with the following format: `my_dataset_name.dataset.aml.`.

<!-- TODO: refactor this into a doc introducing the modeling workspace -->
### Dataset view modes

When working on a dataset, you will be presented with three view modes:
- **List mode**: This mode displays information about the dataset visually, and provides graphical UI for basic actions like adding/removing models and relationships.

  <img alt="" title="" src="https://cdn.holistics.io/docs/modeling/datasets-list-mode.png" width="918" height="483" />

- **Code mode**: In this mode, you will see the code representation of all the elements in the List mode. Through this mode, you can define more complex features of the dataset, such as [Dataset Views](/docs/dataset-view) and [Dataset Metrics](/docs/metrics/what-is-a-metric). All of your changes in List mode will be reflected to the Code mode. and vice versa.

  <img alt="" title="" src="https://cdn.holistics.io/docs/modeling/datasets-code-mode.png" width="918" height="372" />

- **Data mode** : In this mode, you can explore the data with the Data Exploration UI to quickly check if your dataset definitions work as expected.

### Dataset definition syntax

:::info
Please refer to [AML Dataset Reference](/as-code/aml/dataset) to learn more about all available parameters and their example usage.
:::

In general, a dataset has the following components:

1. **Dataset metadata:** dataset labels, descriptions, owners, and the data source that the dataset will query from.
2. [**Data models**](/docs/data-model) included in the model
3. [**Relationships**](/as-code/aml/relationship) between data models
4. [**Metrics**](/docs/metrics/what-is-a-metric): definition of cross-model aggregations

Putting together, a dataset definition has the following form: 

```jsx
// 1. Define your Dataset's metadata
Dataset dataset_name {
  label: 'Dataset Label'
  description: "Dataset description here"
  owner: 'your_email@domain.com'
  data_source_name: 'data_source_name'

// 2. Define your Dataset's models
  models: [
    model_a,
    model_b
  ]

  // 3. Define your Dataset's relationships
  relationships: [
    // Define many-to-one relationship
    relationship(model_a.field_name > model_b.field_name, true)

    // Define one-to-one relationship
    relationship(model_a.field_name - model_b.field_name, true)
  ]

  // 4. Define AQL Metrics here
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

## Explore a dataset

With Dataset, business users can ask and answer questions themselves without relying on the analyst to write SQL at every step in their exploration.

If you want to start fresh, simply go to the **Dataset** section on Reporting page and click on a Dataset. You will be presented with the Explore screen where you can start dragging in fields, measures, apply conditions, and tweak the visualizations.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/7bb2550-data_explore_3.0.1.gif" width="1058" height="669" />

When you are satisfied with the exploration result, you can save it as a widget in a dashboard.

You can also explore a report / dashboard widget's result by clicking on it and choose "Explore Data". For more details, please refer to [Explore Data](how-data-exploration-works).

## Share a Dataset

Just like with your reports, dashboard or KPI metric sheets, you can share Datasets to specific users or groups. Sharing a folder will automatically share all items inside.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/614d7f0-share_ds.png" width="786" height="474" />
