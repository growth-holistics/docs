---
title: "AML Overview"
slug: "/as-code/aml/"
description: "Analytical Modeling Language (AML) is used to describe data semantic model and business metrics within Holistics."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Introduction

**AML (Analytical Modeling Language)** is a declarative language used to define data semantic models and other analytical objects in Holistics, like datasets and dashboards. It allows users to add more meaning to data without modifying the underlying structure, and make use of Holistics's powerful **Analytical Query Language (AQL)** to perform complex reports.


## Using AML in Holistics

AML are written in `.<object-type>.aml` files in the [AML Studio](/docs/development/aml-studio#supported-files). Currently the following objects are defined using AML:

- [Model](/as-code/aml/model): `model_name.model.aml`
- [Dataset](/as-code/aml/dataset): `dataset_name.dataset.aml`
- [Relationships](/as-code/aml/relationship): `relationships.aml`
- [Dashboard](/as-code/aml/dashboard): `dashboard_name.page.aml`

When users create a new object in the Modeling layer, base AML codes are automatically generated for the object. Users can extend on these bases either via the GUI, or manually write AML definitions (like dimension and measure definition, or model relationships...) which will also be reflected visually.

## Use cases highlights

Some common reporting use cases that can be solved easily with AML and AQL includes:

- [Cohort Retention](/as-code/guides/aql-cohort-retention)
- [Cumulative Metrics](/as-code/guides/aql-cumulative-metrics)
- [Nested Aggregation](/as-code/guides/aql-nested-aggregation)
- [Period comparison](/as-code/guides/aql-period-comparison)
- [Role-playing dimension](/as-code/guides/extend-role-playing-dimension)
- ...

Please visit our [Guides](/guides/) for more examples of how to leverage AML and AQL to answer your business questions.


<!-- For an example of AML, switch to "Code Mode" tab below to see the equivalent AML code of a dataset: -->

<!-- <Tabs defaultValue="visual"
values={[
  {label: "Visual Mode", value: 'visual'},
  {label: "Code Mode", value: 'code'},
]}>

<TabItem value="visual">

<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/modeling-list-view.png" width="913" height="947"/>

</TabItem>

<TabItem value="code">

<img alt="" title="" src="https://cdn.holistics.io/docs/modeling/modeling-code-view.png" width="913" height="606"/>

</TabItem>

</Tabs> -->



## Quick start

To quickly get used to AML, we suggest checking out the following pages:

- [AML Examples](/as-code/aml/examples)
- [AML Model](/as-code/aml/model)
- [AML Dimension & Measure](/as-code/aml/field)
- [AML Dataset](/as-code/aml/dataset)
- [AML Dashboard](/as-code/aml/dashboard)

More documents can be found in the sidebar.
