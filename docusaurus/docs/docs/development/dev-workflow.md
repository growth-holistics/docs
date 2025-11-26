---
title: "Development Workflow"
description: "This documentation guides you through the process of getting started with As-code (Holistics 4.0), using tutorials for both code-based interface and GUI"
toc_max_heading_level: 3
---
:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Development workspace](/docs/development/aml-studio)
- [Dimension and Measure](/docs/model-fields)
- [Data Model](/docs/data-model)
- [Dataset](/docs/datasets)
:::
## Introduction

:::info Note
As-code features are only available on Holistics 4.0. If you are on Holistics 3.0 and would like to try them out, please submit a request to us at [support@holistics.io](mailto:support@holistics.io)
:::

In Holistics 4.0, the major update is the capability to implement software engineering best practices in the analytics workflow, which also known as As-code.

This documentation aims to guide you through the process of getting started with As-code, using tutorials for both the code-based interface and the GUI.

![Workflow Diagram](https://cdn.holistics.io/assets/workflow-diagram.png)

These are the basic steps of the development workflow in Holistics:

1. [Connect to a Database](/docs/development/dev-workflow#1-connect-to-a-database)
2. [Enable Development Mode](/docs/development/dev-workflow#2-enable-development-mode)
3. [Develop Data Models](/docs/development/dev-workflow#3-develop-data-models)
4. [Develop Datasets](/docs/development/dev-workflow#4-develop-datasets)
5. [Validate Reports](/docs/development/dev-workflow#5-validate-your-reports)
6. [Commit Changes & Deploy](/docs/development/dev-workflow#6-commit-changes-and-publish)
7. [Data Exploration & Reporting](/docs/development/dev-workflow#7-data-exploration--reporting)

In this document, we will briefly walk through each step.


## 1. Connect to a Database

Since Holistics only works with databases, make sure you have [connected to at least one database](/docs/connect/connect.md) so that you can start building models and datasets on top of your physical tables.


## 2. Enable Development Mode

After navigating to the **Development workspace** page, click the toggle to switch from **Production Mode** to **Development Mode**. In the Development Mode, you can freely change your models and datasets without affecting the reports your end-users are viewing.

For more information about the two modes, please refer to [Mode & Deployment](/docs/development/dev-prod-mode) docs.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-enable-dev-mode-20250103-534.mp4" />

## 3. Develop Data Models

:::info
For more information, please refer to [Data Model](/docs/data-model) doc
:::

There are two types of data model in Holistics 4.0: Table Model and Query Model.

### Table Model
A Table Model is used to make a table in your database available in Holistics's modeling layer. There are two ways to create a Table Model:

<Tabs defaultValue="1.0"
values={[
{label: "With GUI", value: '1.0'},
{label: "With Code", value: '2.0'},
]}>

  <TabItem value = "2.0">

  **Step 1**: Add a model object in the model file and name it:
  ```aml
  Model users { }
  ```
  **Step 2**: Inside the curly brackets `{ }`, add model's metadata:
  ```aml
  type: 'table'
  label: 'Users'
  description: ''
  data_source_name: 'demodb'
  owner: 'email@holistics.io'
  table_name: '"ecommerce"."users"'
  ```
  **Step 3**:  Specify which [dimensions and measures](/as-code/aml/field.md) you want to include in the model.
  ```aml
  dimension id {
    label: 'Id'
    type: 'number'
  }
  dimension sign_up_date {
    label: 'Sign Up Date'
    type: 'date'
  }
  ```

![Table Model Code](https://cdn.holistics.io/docs/get-started/table-model-code.png)

  **Full example**:
```aml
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
  <TabItem value = "1.0">

<VideoPlayer src="https://cdn.holistics.io/product/modeling-table-model-creation-demo-20250106-540.mp4" />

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
{label: "With GUI", value: '1.0'},
{label: "With Code", value: '2.0'},
]}>

<TabItem value = "2.0">


**Step 1**: Add a model object in the model file and name it:
```aml
Model location{ }
```

**Step 2**: Define model's metadata inside the curly brackets `{ }` of model object:

```aml
type: 'query'
label: 'Location'
description: ''
data_source_name: 'demodb'
owner: 'email@holistics.io'
```

**Step 3**: Add the names of the models that will be used in the query:
```aml
models: [
  ecommerce_cities,
  ecommerce_countries
]
```

**Step 4**: Define the query of the model
```aml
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

**Step 5**: Specify which [dimensions and measures](/as-code/aml/field.md) you want to include in the model:

```aml
dimension city_name {
  label: 'City Name'
  type: 'text'
}
dimension country_name {
  label: 'Country Name'
  type: 'text'
}
```

<!-- <img src="https://cdn.holistics.io/docs/get-started/query-model-code.png" width="80%"></img> -->


**Full example**:
```aml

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

<TabItem value="1.0">

<VideoPlayer src="https://cdn.holistics.io/product/modeling-query-model-creation-demo-20250106-541.mp4" />

**Step 1**: Click the “Add (+)” button to add Query Model. Alternatively, you can select “Add” button located under the folder where you want to organize your Data Models

**Step 2**: Choose a Data Source that contains the model you want to use (We choose “demodb” in this walk-through)

<img src="https://cdn.holistics.io/docs/get-started/query-model.png" width="50%"></img>

**Step 3**: Fill out the `Model name` and define the query of the model

**Full example**:
```aml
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

:::info
For more information, please refer to [Dataset](/docs/datasets) doc
:::

<Tabs defaultValue="1.0"
values={[
{label: "With GUI", value: '1.0'},
{label: "With Code", value: '2.0'},
]}>

<TabItem value="2.0">

:::info
For more information, please refer to [Dataset Syntax](/as-code/aml/dataset.md) doc
:::

A dataset object is defined in a dataset file. You can create a dataset file by **adding a new file with the extension `.dataset.aml`** (its full form is `dataset_name.dataset.aml`).

A dataset component includes its metadata, models used in the dataset, and the relationship among these models.

**Step 1**: Add dataset object in the dataset file and name it
```aml
Dataset dataset_name { }
```

Then inside the curly brackets `{ }` of dataset object

**Step 2**: Define Dataset metadata
```aml
label: "General Dataset"
description: "Short Descritpion"
data_source_name: 'your_data_source'
```
**Step 3**: Include all the models in the dataset
```aml
models: [model_a, model_b, model_c]
```
**Step 4**: Define the [relationship](/as-code/aml/relationship.mdx) among those models added in **step 3**.
```aml
relationships: [
  // define many-to-one relationship
  relationship(model_a.field_name > model_c.field_name, true),

  //define one-to-one relationship
  relationship(model_a.field_name - model_c.field_name, true)
]
```

<!-- <img src="https://cdn.holistics.io/docs/get-started/dataset_code.png" width="80%"></img> -->

**Example**:
```aml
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

  <TabItem value="1.0">

  **Step 1**: Click the “Add (+)” button to add Dataset. Alternatively, you can select “+” button located under the folder where you want to organize your Data Models

  **Step 2**: Fill out `Dataset Name` field

  **Step 3**: Choose a `Data Source` that contains the model you want to use.

  **Step 4**: From the `list of available models` within the dataset, select the model that you would like to use

  **Step 5**: Finally, select `Create Dataset`

<img src="https://cdn.holistics.io/docs/get-started/dataset.png" width="80%"></img>


Once you have created a dataset, you can also create relationships between data models to allow more flexible data exploration.

<img alt="" title="" src="https://cdn.holistics.io/docs/get-started/relationship.png" width="1212" height="318" />

  </TabItem>

</Tabs>

## 5. Validate your reports

During your modeling process, if you have modified an existing model or dataset, your downstream reports may be affected. To check if the changes break any existing reports, you can use the **Reporting Validation** feature. The validation step will also detect if any of your current reports are already broken, so that you can trace the cause and fix them.

For more information about this feature, please refer to the [Reporting Validation](/docs/development/reporting-validation) docs.

<img alt="" title="" src="https://cdn.holistics.io/product-newsletter/aug23/report-validation.gif" width="1080" height="608" />

## 6. Commit changes and Publish

### Commit changes

:::info
This step is necessary only if you're using the [Holistics Git Flow](/docs/git-version-control). Otherwise, you may skip it and proceed directly to the [Public step](/docs/development/dev-workflow#publish).
:::

While developing your AML files, your changes will be automatically saved. If you have connected to an external Git repository, these changes need to be **committed** to your AML code base to be deployed. 

<VideoPlayer src="https://cdn.holistics.io/product/modeling-demo-commit-20250103-535.mp4" />

After you have validated your models and dataset, click **Commit changes & Push**, change the commit message and description if necessary, and then **Commit and push**.

### Publish

Finally, to have your prepared data available for exploration and insights in Reporting tab, simply click **Publish**.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-demo-publish-20250103-536.mp4" />

## 7. Data Exploration & Reporting
After your code has been successfully deployed, the new datasets will appear in the **Reporting** tab. You can now begin exploring and analyzing your data.

To learn about what you can do further with your dataset and how to create reports:, please refer to:

- [Visualizations](/docs/visualizations/)
- [Data Exploration](/docs/data-exploration)

## FAQs
#### 1. What happens if my modeling changes break existing dashboards and reports?
During your modeling process, if you have modified an existing model or dataset, your downstream dashboards and reports may be affected. 
- **Dashboards in [Public workspace](/docs/workspaces.md#public-workspace)**: You'll need to fix the errors before you can publish your changes. This ensures that shared content remains functional for all users.
- **Dashboards in [Personal workspace](/docs/workspaces.md#personal-workspace-old-private-workspace)**: You can still publish your changes, but you'll receive a notification about which personal dashboards are broken. This applies to both your own personal content and other users' personal items.
  <img alt="Notification showing a list of broken personal dashboards after publishing changes." src="https://media.holistics.io/54f412fa-broken-personal-dashboard-1.png"/>

The broken dashboard in Personal workspace will look like this in Reporting: 
<img alt="Example of a broken dashboard in the Personal workspace, showing an error message." src="https://media.holistics.io/4c88c689-broken-personal-dashboard-2.png"/>

:::info 
[Personal Canvas dashboards](/docs/workspaces.md#personal-workspace-old-private-workspace) can only be viewed and edited in **Reporting**, not in **Development**. If you need to fix a broken personal dashboard, contact [support@holistics.io](mailto:support@holistics.io). 

We're considering adding support for personal Canvas dashboards in Development in the future. 
:::