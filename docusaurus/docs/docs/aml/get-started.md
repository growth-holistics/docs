---
title: "How to start working on AML Modeling"
sidebar_label: Getting Started with AML
slug: '/docs/aml/getting-started'
---

_(This feature is currently in active development. Please reach out if you want to become beta tester)_

## Initialize a development project

By default, we will help you to create a project in Data Modeling. You can create new files under the project for your development process.

For more information about Holistics project, you can refer to [How a project works in Holistics](/docs/aml/development/project.md).

## Connect to Data Warehouse

Database connection is necessary for Holistics to execute the generated query (from your AML project setup) agaist. As such, your analysts are able to run & validate *if their project setup returns expected result* and your end-users can *get data and build reports* from your prepared set of data. 

In order to check which database Holistics supports natively and how to connect, you can refer to our document about [Connect Database](/docs/connect/connect.md).


## Enable Development mode and start working on your project

Each project has two modes (development and production). You need to enable Development Mode to edit and create project files.

For more information about Project Mode, you can refer to [Development Mode, Production Mode and Deploy](/docs/aml/development/dev-prod-mode.md)


## Develop Data Model

:::info
For more information, please refer to [Model Syntax](/docs/aml/syntax/model.md) doc
:::

A Model object is being defined in a model file. You can first create a model file by adding a new file with the extension `.model.aml` (its full form is `model_name.model.aml`).

There are 2 types of model (Table Model and Query Model) and both of them comprise of model_name, model_type (table or query), its description, model's owner, data_source_name

### Table Model

- **Step 1**: Add a model object in the model file and name it (simply type `Model your_model_name { }`)
- **Step 2**: Inside the curly brackets `{ }`, define model's metadata (type, label. description, ...)
- **Step 3**:  Specify which [dimensions and measures](/docs/aml/syntax/field.md) you want to include in the model.

![](https://i.imgur.com/jibQMAf.png)


### SQL/Query Model

- **Step 1**: Import all the files that store the models you want to include in your model's query (simply add `import 'path/to/model_a_file' {model_a}`)
- **Step 2**: Add a model object in the model file and name it (simply type `Model your_model_name { }`)

Then inside the curly brackets `{ }` of model object

- **Step 3**: Define model's metadata (type, label. description, ...)
- **Step 4**: Insert model name which will be then used inside the query (simply add models `models: [model_a, model_b]`)
- **Step 5**: define the query of the model
- **Step 6**:  Specify which [dimensions and measures](/docs/aml/syntax/field.md) you want to include in the model.

![](https://i.imgur.com/fbumoDd.png)

## Develop Dataset

:::info
For more information, please refer to [Dataset Syntax](/docs/aml/syntax/dataset.md) doc
:::

A dataset object is defined in a dataset file. You can create a dataset file  by adding a new file with the extension `.dataset.aml` (its full form is `dataset_name.dataset.aml`). A dataset component includes its metadata, models used in the dataset, and the relationship among these models.  

Steps to create a dataset

- **Step 1**: Import all the files that store the models you want to include in the dataset (add `import 'path/to/model_a' {model_a}`)
- **Step 2**: Add dataset object in the dataset file and name it (simply type `Dataset dataset_name { }`)

Then inside the curly brackets `{ }` of dataset object

- **Step 3**: Define Dataset metadata (label, description, owner)
- **Step 4**: Specify the database that Holistics will execute the generated query against (`data_source_name: 'your_data_source'`)
- **Step 5**: Include all the models in the dataset
- **Step 6**: Define the [relationship](/docs/aml/syntax/relationship.md) among those models added in **step 5**.

![](https://i.imgur.com/OA8hbYy.png)

## Deploy to production

In order to publish what you have been preparing to production and let your business users to explore and get insights from your set of data, you need to click Deploy to Production.

**Step 1**: Do note that before deploying, you need to create a file called `index.aml` and include all the links to the datasets that you wish to deploy to production for your Business Users to explore.

![index.aml file example](https://i.imgur.com/Lz78ZJQ.png)

In the example above, I want to publish two datasets `raw_ecommerce` and `general_dataset` and leave other datasets untouched by Business Users in Reporting. 

**Step 2**: Click Deploy to Production

![Deploy to production](https://i.imgur.com/Ujtk93P.png)

**Step 3**: Check your Dataset in Reporting

![](https://i.imgur.com/62V7CSz.png)

For more information about the deployment process, please refer to [Getting your changes from Development to Production](/docs/aml/development/dev-prod-mode#getting-your-changes-from-development-to-production)