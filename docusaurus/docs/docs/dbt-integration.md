---
title: "Introduce to dbt Integration in Holistics"
sidebar_label: Introduction
description: "Integrate Holistics and dbt so that metadata in dbt can exposed into Holistics BI layer"
---
:::info
This feature is only available on Holistics 4.0 (Analytics As-Code). Please [reach out](https://form.jotform.com/210530864627455) if you want early access to Holistics 4.0.
:::


![dbt-to-holistics](https://cdn.holistics.io/docs/v4/dbt-integration/dbt-to-holistics.png)

## Overview

dbt is a popular data transformation tool that data teams use to pre-transform data inside data warehouses before pushing to the BI layer. However, a common problem data teams face is: **dbt and BI tools don't talk to each other**. This leads to problems like:

1. **Disconnected metadata at BI layer:** The table fields’ descriptions defined in dbt are not exposed to business users in the BI interface.
2. **Discontinuous data flow trigger** (Stale data in BI reports when data refreshes)**:** when underlying data tables get rebuilt by dbt, the BI reports might still be using the cached, stale version.

Holistics supports "dbt integration" that solves the above 2 problems.

## Use Cases & Benefits

- **Metadata sync:** When you change metadata in dbt model (e.g descriptions of columns), you can push those metadata to Holistics to display at the BI layer.
- **Exposing dbt metadata to business users:** Business users can get access to schema metadata that data teams define in dbt docs.
- **Single code repository for analytics logic:** You can maintain a single Github repository with both the Transformation layer (dbt) and BI layer (Holistics AML).
- **Continuous flow trigger:** When dbt runs and underlying table data is updated, trigger will inform Holistics. Holistics can refresh data in relevant reports using that model.

:::info

Currently, Holistics dbt integration only supports "connected metadata" functionality. The "data flow trigger" has not been supported.

:::

## Getting started

Holistics supports two ways to integrate with dbt. These are:
- [dbt Cloud Integration](dbt-cloud-integration)
- [dbt Core Integration](/docs/dbt-core-integration)
