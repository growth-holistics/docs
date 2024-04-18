---
title: "Basic Development Workflow"
description: "This documentation guides you through the process of getting started with As-code (Holistics 4.0), using tutorials for both code-based interface and GUI"
sidebar_label: Overview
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

:::info 
Please note that As-code features are only available by default on Holistics 4.0. If you are on Holistics 3.0 and would like to try them out, please submit a request to us at [support@holistics.io](mailto:support@holistics.io)
:::

In Holistics 4.0, the major update is the capability to implement software engineering best practices in the analytics workflow, which also known as As-code.

This documentation aims to guide you through the process of getting started with As-code, using tutorials for both the code-based interface and the GUI.

<img alt="" title="" src="https://cdn.holistics.io/assets/workflow-diagram.png" width="2000" height="607" />

These are the basic steps of the development workflow in Holistics:

1. Connect to a Database
2. Enable Development Mode
3. Develop Data Models
4. Develop Datasets
5. Validate Reports
6. Commit Changes & Deploy
7. Data Exploration & Reporting

In this document, we will briefly walk through each step.


## 1. Connect to a Database

Since Holistics only works with databases, make sure you have [connected to at least one database](/docs/connect/connect.md) so that you can start building models and datasets on top of your physical tables.


## 2. Enable Development Mode

After navigating to the **Modeling 4.0** page, click the toggle to switch from **Production Mode** to **Development Mode**. In the Development Mode, you can freely change your models and datasets without affecting the reports your end-users are viewing.

For more information about the two modes, please refer to [Mode & Deployment](/as-code/development/dev-prod-mode) docs.

<video src="https://cdn.holistics.io/docs/get-started/produc-enabling.mp4" width="600" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/get-started/produc-enabling.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## 3. Develop Data Models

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
There are two types of data model in Holistics 4.0: Table Model and Query Model.

### Table Model
A Table Model is used to make a table in your database available in Holistics's modeling layer. There are two ways to create a Table Model:

<Tabs defaultValue="1.0"
values={[
{label: "With code", value: '1.0'},
{label: "With GUI", value: '2.0'},
]}>

  <TabItem value = "1.0">

  **Step 1**: Add a model object in the model file and name it:
  ```jsx
  Model users { }
  ```
  **Step 2**: Inside the curly brackets `{ }`, add model's metadata:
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

  **Full example**:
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

A Query Model is used to centralize SQL logic and data transformations into a reusable model, enabling the reusability of business logic across reports and analyses. This helps reduce duplicate SQL queries and improve query performance.

<Tabs defaultValue="1.0"
values={[
{label: "With code", value: '1.0'},
{label: "With GUI", value: '2.0'},
]}>

<TabItem value = "1.0">

**Step 1**: **(Only if you are using AML 1.0)** Import all the files that store the models you want to include in your model's query. This step is no longer necessary in AML 2.0.
``` jsx
import 'path/to/model_a_file' {model_a}
import 'path/to/model_a_file' {model_a}
```

**Step 2**: Add a model object in the model file and name it:
```jsx
Model location{ }
```

**Step 3**: Define model's metadata inside the curly brackets `{ }` of model object:

```jsx
type: 'query'
label: 'Location'
description: ''
data_source_name: 'demodb'
owner: 'email@holistics.io'
```

**Step 4**: Add the names of the models that will be used in the query:
```jsx
models: [
  ecommerce_cities,
  ecommerce_countries
]
```

**Step 5**: Define the query of the model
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

**Step 6**: Specify which [dimensions and measures](/as-code/aml/field.md) you want to include in the model:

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


**Full example**:
```jsx
//Skip the import step if you are using AML 2.0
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

**Step 3**: Fill out the `Model name` and define the query of the model

**Full example**:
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


## 4. Develop Datasets
<Tabs defaultValue="1.0"
values={[
{label: "With code", value: '1.0'},
{label: "With GUI", value: '2.0'},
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


Once you have created a dataset, you can also create relationships between data models to allow more flexible data exploration.

<img alt="" title="" src="https://cdn.holistics.io/docs/get-started/relationship.png" width="1212" height="318" />
:::info
At the moment, we do not have the option to set-up multiple relationships at once.
:::

  </TabItem>

</Tabs>

## 5. Validate your reports

During your modeling process, if you have modified an existing model or dataset, your downstream reports may be affected. To check if the changes break any existing reports, you can use the **Reporting Validation** feature. The validation step will also detect if any of your current reports are already broken, so that you can trace the cause and fix them.

For more information about this feature, please refer to the [Reporting Validation](/as-code/reporting-validation) docs.

<img alt="" title="" src="https://cdn.holistics.io/product-newsletter/aug23/report-validation.gif" width="1080" height="608" />


## 6. Commit changes and Deploy to Production

:::info
If you have not connected to an external Git repository, you can **skip the Commit and Push step**. You only need to **Save changes** and then select **Deploy to Production**. To learn more about external Git provider integration, please refer to the [Github/Gitlab Integration](/as-code/git-version-control/external-git) doc.
:::

### Commit and Push

While developing your AML files, your changes will be automatically saved. If you have connected to an external Git repository, these changes need to be **committed** to your AML code base to be deployed. 

<img src="https://cdn.holistics.io/docs/get-started/autosave-changes.png" width="80%"></img>

After you have validated your models and dataset, click **Commit changes & Push**, change the commit message and description if necessary, and then **Commit and push**.

### Deploy to Production

Finally, to have your prepared data available for exploration and insights in Reporting tab, simply click **Deploy to Production**.

<video src="https://cdn.holistics.io/docs/get-started/deploy-to-prod.mp4" width="85%" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/get-started/deploy-to-prod.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## 7. Data Exploration & Reporting
After your code has been successfully deployed, the new datasets will appear in the **Reporting** tab. You can now begin exploring and analyzing your data.
<img src="https://cdn.holistics.io/docs/get-started/endresult.png" width="400" height="400"></img>


To learn about what you can do further with your dataset and how to create reports:, please refer to:

- [Visualizations](/docs/visualizations)
- [Data Exploration](/docs/data-exploration-actions)
