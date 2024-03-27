---
title: "Getting started with Holistics As-code (Holistics 4.0)"
description: "This documentation guides you through the process of getting started with As-code (Holistics 4.0), using tutorials for both code-based interface and GUI"
sidebar_label: Getting started
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dimension and Measure](/docs/model-fields)
- [Data Model](/docs/data-model)
- [Dataset](/docs/datasets)
:::
## Introduction
In Holistics 4.0, the major update is the capability to implement software engineering best practices in the analytics workflow, which also known as As-code.

This documentation aims to guide you through the process of getting started with As-code, using tutorials for both the code-based interface and the GUI.

<img alt="" title="" src="https://cdn.holistics.io/assets/workflow-diagram.png" width="2000" height="607" />

Please note that As-code features are only available by default on Holistics 4.0. If you are on Holistics 3.0 and would like to try them out, please submit a request to us at [support@holistics.io](mailto:support@holistics.io)

## Holistics 4.0 Demo Environment
If you only want to try out Holistics 4.0 demo environment, please click [here](https://demo4.holistics.io/demo) or visit: https://demo4.holistics.io/demo

<!-- You can toggle between AML Syntax/ SQL syntax when creating a new dimension/ measure.

<img alt="" title="" src="https://cdn.holistics.io/docs/as-code/aml-toggle.png" width="1704" height="1218" /> -->

## Connect to Data Warehouse

The first thing to do is to connect Holistics to your SQL database (usually data warehouse). This allows your analysts to run and validate the project setup and confirm that the expected results are returned.

If you set up Holistics the first time, simply follow the in-app guide.

If you're adding additional SQL connection, go to `Settings` ⇒ `Data Sources` ⇒ `New Data Source` and fill in your connection details.

<img src="https://cdn.holistics.io/docs/get-started/datasource-setup.png" width="500" height="500"></img>



In order to check which database Holistics supports natively and how to connect, you can refer to our document about [Connect Database](/docs/connect/connect.md).


## Enable Development mode and start working on your project

Each project has two modes (development and production). Development mode allows for changes without affecting end-users, while Production mode is the finalized version of datasets for end-users.

For more information about Project Mode, you can refer to [Development Mode, Production Mode and Deploy](https://docs.holistics.io/docs/as-code/development/dev-prod-mode)
<video src="https://cdn.holistics.io/docs/get-started/produc-enabling.mp4" width="600" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/get-started/produc-enabling.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## Develop Data Model

:::info
For more information, please refer to [Model Syntax](/as-code/aml/model.md) doc
:::
<!-- Both of them consist of this metadata:
``` jsx
Model name { //name of the model
  model_type: //"table" or "query"
  label: //"label of the model"
  description: //"description of the model"
  model_owner: //"the owner's email"
  data_source_name: //"name of the data source"
}
```
<img alt="" title="" src="https://cdn.holistics.io/docs/get-started/metadata.png" width="982" height="464" />
-->
There are two types of data model in version 4.0: Table Model and Query Model.

### Table Model
To make an existing SQL table available in Holistics modeling layer.

<Tabs defaultValue="1.0"
values={[
{label: "By code-based", value: '1.0'},
{label: "By GUI", value: '2.0'},
]}>

  <TabItem value = "1.0">

  **Step 1**: Add a model object in the model file and name it
  ```jsx
  Model users { }
  ```
  **Step 2**: Inside the curly brackets `{ }`, define model's metadata
  ```jsx
  type: 'table'
  label: 'Users'
  description: ''
  data_source_name: 'demodb'
  owner: 'email@holistics.io'
  table_name: '"ecommerce"."users"'
  ```
  **Step 3**:  Specify which [dimensions and measures](/as-code/aml/field.md) you want to include in the model.
  ```jsx
  dimension id {
    label: 'Id'
    type: 'number'
  }
  dimension sign_up_date {
    label: 'Sign Up Date'
    type: 'date'
  }
  ```

<img src="https://cdn.holistics.io/docs/get-started/table-model-code.png" width="700" height="400"></img>

  **Example**:
```jsx
Model users {
  type: 'table'
  label: 'Users'
  description: ''
  data_source_name: 'demodb'
  owner: 'email@holistics.io'
  table_name: '"ecommerce"."users"'

  dimension id {
    label: 'Id'
    type: 'number'
  }
  dimension sign_up_date {
    label: 'Sign Up Date'
    type: 'date'
  }
  dimension sign_up_at {
    label: 'Sign Up At'
    type: 'datetime'
  }
  dimension first_name {
    label: 'First Name'
    type: 'text'
  }
  dimension last_name {
    label: 'Last Name'
    type: 'text'
  }
}
```
  </TabItem>
  <TabItem value = "2.0">
<video src="https://cdn.holistics.io/docs/get-started/table-model-tutorial.mp4" width="80%" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/get-started/table-model-tutorial.mp4">download it</a>
  and watch it with your favorite video player!
</video>

  **Step 1**: Click the “Add (+)” button to add Table Model. Alternatively, you can select the “Add” button located under the folder where you want to organize your Data Models

  **Step 2**: Choose a Data Source that contains the model you want to use.

  **Step 3**: From the list of available models within the dataset, select the model that you would like to use

  **Step 4**: Finally, select `CREATE`
<img src="https://cdn.holistics.io/docs/get-started/table-model.png" width="500" height="400"></img>

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/get-started/table-model.png" width="1121" height="1012" /> -->

  </TabItem>
</Tabs>


### Query Model

To centralize SQL logic and data transformations from multiple tables or models into a single, reusable model, enabling the reusability of business logic across reports and analyses. This helps reduce duplicate SQL queries and improve query performance.

<Tabs defaultValue="1.0"
values={[
{label: "By code-based", value: '1.0'},
{label: "By GUI", value: '2.0'},
]}>

  <TabItem value = "1.0">

**Step 1**: Import all the files that store the models you want to include in your model's query. Please **skip this step** if you are using **AML 2.0**
``` jsx
import 'path/to/model_a_file' {model_a}
import 'path/to/model_a_file' {model_a}
```

**Step 2**: Add a model object in the model file and name it
```jsx
Model location{ }
```
Then inside the curly brackets `{ }` of model object

**Step 3**: Define model's metadata

```jsx
type: 'query'
label: 'Location'
description: ''
data_source_name: 'demodb'
owner: 'email@holistics.io'
```

**Step 4**: Insert model name which will be then used inside the query
```jsx
models: [
  ecommerce_cities,
  ecommerce_countries
]
```

**Step 5**: define the query of the model
```jsx
//These queries select data from two tables, "ecommerce_cities" and "ecommerce_countries",
//and combine them to show the name of each city and its corresponding country.
query: @sql
      SELECT {{ #ci.name }} as city_name,
             {{ #co.name }} as country_name
      FROM {{ #ecommerce_cities as ci }}
      LEFT JOIN {{ #ecommerce_countries as co }}
      ON {{ #co.code }} = {{ #ci.country_code }}
:::
```

**Step 6**:  Specify which [dimensions and measures](/as-code/aml/field.md) you want to include in the model.
```jsx
dimension city_name {
  label: 'City Name'
  type: 'text'
}
dimension country_name {
  label: 'Country Name'
  type: 'text'
}
```

<img src="https://cdn.holistics.io/docs/get-started/query-model-code.png" width="80%"></img>


**Example**:
```jsx
//Skip this step if you are using AML 2.0
import '../path/to/cities.model.aml' {cities}
import '../path/to/countries.model.aml' {countries}

Model location {
  type: 'query'
  label: 'Location'
  description: ''
  data_source_name: 'demodb'
  owner: 'email@holistics.io'

  models: [
    ecommerce_cities,
    ecommerce_countries
  ]
  query: @sql
          SELECT {{ #ci.name }} as city_name,
              {{ #co.name }} as country_name
          FROM {{ #ecommerce_cities as ci }}
          LEFT JOIN {{ #ecommerce_countries as co }} ON {{ #co.code }} = {{ #ci.country_code }}
  ;;
  dimension city_name {
    label: 'City Name'
    type: 'text'
  }
  dimension country_name {
    label: 'Country Name'
    type: 'text'
  }
}
```

  </TabItem>

  <TabItem value="2.0">

  **Step 1**: Click the “Add (+)” button to add Query Model. Alternatively, you can select “Add” button located under the folder where you want to organize your Data Models

  **Step 2**: Choose a Data Source that contains the model you want to use (We choose “demodb” in this walk-through)

<img src="https://cdn.holistics.io/docs/get-started/query-model.png" width="50%"></img>

  **Step 3**: Fill out the`Model name` and define the query of the model

  **Example**:
  ```jsx
  //These queries select data from two tables, "ecommerce_cities" and "ecommerce_countries",
  //and combine them to show the name of each city and its corresponding country.
  SELECT {{ #ci.name }} as city_name,
        {{ #co.name }} as country_name
  FROM {{ #ecommerce_cities as ci }}
  LEFT JOIN {{ #ecommerce_countries as co }} ON {{ #co.code }} = {{ #ci.country_code }}
  ```
  </TabItem>
</Tabs>

## Develop Dataset
<Tabs defaultValue="1.0"
values={[
{label: "By code-based", value: '1.0'},
{label: "By GUI", value: '2.0'},
]}>

  <TabItem value="1.0">

:::info
For more information, please refer to [Dataset Syntax](/as-code/aml/dataset.md) doc
:::

A dataset object is defined in a dataset file. You can create a dataset file by **adding a new file with the extension `.dataset.aml`** (its full form is `dataset_name.dataset.aml`).

A dataset component includes its metadata, models used in the dataset, and the relationship among these models.

**Step 1**: Import all the files that store the models you want to include in the dataset.

**Skip this step** if you are using AML 2.0
```jsx
import 'path/to/model_a' {model_a}`
```
**Step 2**: Add dataset object in the dataset file and name it
```jsx
Dataset dataset_name { }
```

Then inside the curly brackets `{ }` of dataset object

**Step 3**: Define Dataset metadata
```jsx
label: "General Dataset"
description: "Short Descritpion"
data_source_name: 'your_data_source'
```
**Step 4**: Include all the models in the dataset
```jsx
models: [model_a, model_b, model_c]
```
**Step 5**: Define the [relationship](/as-code/aml/relationship.md) among those models added in **step 4**.
```jsx
relationships: [
  // define many-to-one relationship
  relationship(model_a.field_name > model_c.field_name, true),

  //define one-to-one relationship
  relationship(model_a.field_name - model_c.field_name, true)
]
```

<img src="https://cdn.holistics.io/docs/get-started/dataset_code.png" width="80%"></img>

**Example**:
```jsx
//Skip the import step if you use AML 2.0
import '../path/to/users.model.aml' { users }
import '../path/to/cities.model.aml' {cities}
import '../path/to/countries.model.aml' {countries}

Dataset demo_dataset {
  label: 'Demo Dataset'
  description: ''
  data_source_name: 'demodb'

  models: [
    ecommerce_users,
    ecommerce_countries,
    ecommerce_cities,
  ]
  relationships: [
    relationship(users.city_id > cities.id, true),
    relationship(cities.country_code - countries.code, true)
 ]
}
```

  </TabItem>

  <TabItem value="2.0">

  **Step 1**: Click the “Add (+)” button to add Dataset. Alternatively, you can select “+” button located under the folder where you want to organize your Data Models

  **Step 2**: Fill out `Dataset Name` field

  **Step 3**: Choose a `Data Source` that contains the model you want to use.

  **Step 4**: From the `list of available models` within the dataset, select the model that you would like to use

  **Step 5**: Finally, select `Create Dataset`

<img src="https://cdn.holistics.io/docs/get-started/dataset.png" width="80%"></img>


Once you’ve created a dataset, you’ll  have the option to create a relationship between fields from different data models you select.

<img alt="" title="" src="https://cdn.holistics.io/docs/get-started/relationship.png" width="1212" height="318" />
:::info
At the moment, we do not have the option to set-up multiple relationships at once.
:::

  </TabItem>

</Tabs>

## Save changes and Deploy to Production

### Save changes
While developing your AML files, your changes will be automatically saved. These saved changes are not committed yet.

<img src="https://cdn.holistics.io/docs/get-started/autosave-changes.png" width="80%"></img>

### Deploy to Production

Finally, to have your prepared data available for exploration and insights in Reporting tab, follow these steps:

**Step 1**: Choose **"Commit changes & Push"**

**Step 2**: Write a commit message, then press the **"Commit and push"** button

**Step 3**: Click **"Deploy to Production"**

:::info
If you have not connected to an external Git repository, you can **skip step 1 and 2**. You only need to `Save changes` and then select `Deploy to Production`. Learn how to connect to an external Git repository [here](https://docs.holistics.io/docs/git-version-control/external-git)
:::

<video src="https://cdn.holistics.io/docs/get-started/deploy-to-prod.mp4" width="85%" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/get-started/deploy-to-prod.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## Explore the dataset in Reporting tab
After your dataset has been successfully deployed to our Reporting tab, you can now begin exploring and analyzing your data.
<img src="https://cdn.holistics.io/docs/get-started/endresult.png" width="400" height="400"></img>


To learn about what you can do further with your dataset, refer to:

- [Visualizations](https://docs.holistics.io/docs/visualizations)
- [Data Exploration](https://docs.holistics.io/docs/data-exploration-actions)
