---
title: "Create and explore a Dataset"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dataset concept](../docs/datasets)
:::


To explore data from Data Models, we will need to put it in a [Dataset](../docs/datasets). A **Dataset** is a container of multiple related Data Models which enable you to explore the data and create visualizations.

Dataset can contain multiple Models, but at this point it will only include the `movies_metadata` model we have just created.

<!-- To learn more about Dataset concept in Holistics, head over to [Data Exploration Concept: Dataset](../docs/datasets). -->

Let's go over the basic steps to create and explore a dataset in Holistics!

## Create a dataset

1. From the model page, click on **Explore data**

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/create-explore-dataset-00.png" width="1259" height="509" />

2. The **Create Dataset** screen will open, with the `movies_metadata` model pre-selected.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/create-explore-dataset-01.png" width="986" height="892" />

    Click **Save** to complete, and a link to the created Dataset will appear:

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/create-explore-dataset-02.png" width="1042" height="206" />

## Explore the dataset and start building your first visualization
Click on the link and you will be navigated to the Dataset Exploration UI. From here you can start to drag and drop fields to analyze your data.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/create-explore-dataset-03.png" width="1516" height="625" />

For example, a simple question: How many movies were released each year? To answer this:

- Drag in **Release Date** field, change time period to **Year**
- Drag in **All Movies Count** field
- Select **Column Chart** from the list of visualizations
- Click **Get Result**

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/create-explore-dataset-04.png" width="1511" height="1228" />