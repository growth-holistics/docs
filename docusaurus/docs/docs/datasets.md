---
title: 'Dataset'
description: "Learn how to create, explore, and share datasets with ease in Holistics"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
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

<!--
In Holistics, a **dataset** is a collection of related [data models](data-model.md) (and their [relationships](relationships.md)). A dataset has 2 main purposes:
- **Data exploration:** Datasets can be shared to end users for self-service exploration
- **Report/chart creations**: In Holistics, charts can only be created from datasets. -->

<!-- <img alt="" title="" src="https://cdn.holistics.io/guides/full-data-flow.png" width="1117" height="444" /> -->

<!-- A dataset can be thought of as a **virtual datamart**. A datamart is a physical database with a curated set of database tables shared for a specific department/business unit for analytics purpose. A dataset can achieve similar results with a datamart, while no physical database being created. -->

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/75381a7-Holistics_work_flow.png" width="1800" height="1597" /> -->

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/7bb2550-data_explore_3.0.1.gif" width="1058" height="669" /> -->


## Creating a dataset


<!-- ### Creating 3.0 Dataset

To create a Dataset, you can go to <b>Datasets</b> section under Reporting. From here you can either create datasets directly or create a folder to organize your datasets.

First, start with selecting all the Data Models that you want to add to your Dataset. Then, activate or deactivate relationships that enable the join paths you need.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/a2332a0-docs_-_create_dynamic_root_model_dataset.gif" width="1364" height="768" />

In this example, since model Users, Orders and Order Items have relationships with each other, if you choose Order Items as root model, you will be able to select Users and Orders as peripheral models.

You also have the option to create a Dataset directly from Data Models to explore it

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/fdefb6b-Annotation_2019-09-07_163151.png" width="1489" height="874" /> -->


<Admonition type="info">
  <p>  Please refer to <a href="/as-code/aml/dataset">AML Dataset Reference</a> to learn more about all available parameters and their example usage.</p>
</Admonition>

Go to **Modeling 4.0** tab and create a new dataset in your AML project.

<img alt="" title="" src="https://cdn.holistics.io/docs/best-practices-dataset/add-new-dataset-4.0.png" width="2252" height="1216" />

Your AML Dataset file will typically have the format `my_dataset_name.dataset.aml.`.


## Dataset syntax

<Admonition type="info">
  <p>  Please refer to <a href="/as-code/aml/dataset">AML Dataset Reference</a> to learn more about all available syntax.</p>
</Admonition>

The syntax of Dataset includes 5 main components:

- Dataset metadata: dataset labels, descriptions, owners
- Data Source reference: users' exploration activities will use this source
- Data models included
- [Relationships](/as-code/aml/relationship) between data models
- [Metrics](/as-code/amql/defining-aql#aql-metrics) (optional) - cross-model aggregation definitions


<!-- ```jsx
// 1. Import relevant AML model files to your dataset
import 'path/to/model_a.model.aml' { model_a }
import 'path/to/model_b.model.aml' { model_b }

// 2. Define your Dataset's metadata
Dataset dataset_name {
  label: 'Dataset Label'
  description: "Dataset description here"
  owner: 'your_email@domain.com'
  data_source_name: 'data_source_name'

// 3. Define your Dataset's models
  models: [
    model_a,
    model_b
  ]

// 4. Define your Dataset's relationships
  relationships: [

    // define many-to-one relationship
    relationship(model_a.field_name > model_b.field_name, true)

    // define one-to-one relationship
    relationship(model_a.field_name - model_b.field_name, true)
  ]

}
``` -->

```jsx
// You do not need import statements in AML 2.0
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



<!-- To create a Dataset, you can go to **Datasets** section under Reporting. From here you can either create datasets directly or create a folder to organize your datasets.

First, start with selecting all the Data Models that you want to add to your Dataset. Then, activate or deactivate relationships that enable the join paths you need.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/a2332a0-docs_-_create_dynamic_root_model_dataset.gif" width="1364" height="768" />

In this example, since model Users, Orders and Order Items have relationships with each other, if you choose Order Items as root model, you will be able to select Users and Orders as peripheral models.

You also have the option to create a Dataset directly from Data Models to explore it

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/fdefb6b-Annotation_2019-09-07_163151.png" width="1489" height="874" /> -->

## Explore a dataset

With Dataset, business users can ask and answer questions themselves without relying on the analyst to write SQL at every step in their exploration.

If you want to start fresh, simply go to the **Dataset** section on Reporting page and click on a Dataset. You will be presented with the Explore screen where you can start dragging in fields, measures, apply conditions, and tweak the visualizations.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/7bb2550-data_explore_3.0.1.gif" width="1058" height="669" />

When you are satisfied with the exploration result, you can save it as a widget in a dashboard.

You can also explore a report / dashboard widget's result by clicking on it and choose "Explore Data". For more details, please refer to [Explore Data](how-data-exploration-works).

## Share a Dataset

Just like with your reports, dashboard or KPI metric sheets, you can share Datasets to specific users or groups. Sharing a folder will automatically share all items inside.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/614d7f0-share_ds.png" width="786" height="474" />
