---
title: "Dimensions & Measures"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';


## Introduction

Each data model in Holistics has two types of field:

- **Dimensions**: These are **non-aggregated fields** in a model which can refer directly to the underlying table's columns, or is created using non-aggregate functions to transform other dimensions.
- **Measures**: These are created by using **aggregate functions** (SUM, COUNT, etc) and do not need to pre-define grouping dimension. Instead, the grouping will be added dynamically to the generated SQL when you combine Dimensions and Measures.

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/405776e-Data_Model_Explained_-_v2.png" width="3006" height="1244" /> -->
:::info
In the Business Intelligence (BI) world, the words “metric” and “measure” are often used interchangeably. Some BI tools use the term “metric”, while others use “measure”. However, in general, these terms are intended to convey the same meaning. This makes sense, as the word “metric” is derived from the Greek word “metron”, which translates to “a means of measure”.

In Holistics, we have **both “metric” and “measure”**, where “measure” is defined in a model, while [“metric” is defined at the dataset level](/docs/metrics-in-datasets).
:::

## Dimensions

<img alt="" title="" src="https://cdn.holistics.io/docs/v4/modeling/model-fields-dimensions.png" width="979" height="318"/>


### Adding new dimensions

  
When creating a new Table Model or Query Model using Holistics's GUI, the model will be initialized with some dimensions:
- In the case of Table Model, the dimensions represent the underlying columns of the table in the database
- In the case of Query Model, the dimensions represent the columns in the result of your SQL

When you add a new column to the underlying table or query, you can click **Refresh Model** to automatically create new dimensions for them.

Dimensions can also be added manually:

1. Go to the model view UI, click **Add -> Custom Dimension**,
2. Input field name and SQL formula.
3. Click **Create**, and a new column named will be created
   
<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v4/modeling/demo-custom-dimension.mp4" width="100%" controls autoplay loop>
  </video>
</figure>

Below is the general form of the dimension's syntax. You can define dimension in **either SQL or [AQL](/as-code/aql)**. For more details on how to define dimension with AQL, please refer to [single model dimension](/docs/dimensions-in-datasets#single-model-dimension).

```jsx
// SQL-based dimension
dimension dimension_name {
  label: 'Dimension Label'
  type: 'text' | 'number' | 'date' | 'datetime' | 'truefalse'
  description: 'Field Description'
  hidden: true|false
  definition: @sql {{ dimension }};;
}

// AQL based dimension
dimension dimension_name {
  label: 'Dimension Label'
  type: 'text' | 'number' | 'date' | 'datetime' | 'truefalse'
  description: 'Field Description'
  hidden: true|false
  definition: @aql aql_expression ;;
}
```

:::info
Please refer to [AML Dimension Reference](/as-code/aml/field#dimension) to learn more about all available parameters and their example usage.
:::


### When to manually add dimensions

Some common scenarios you might want to manually defined dimensions:

- To discretize a field with continuous value:

  ```sql
  CASE
      WHEN {{ age }} > 30 then 'Older than 30 years old'
      WHEN {{ age }} >= 18 and {{ age }} < 30 then '18 - 30 years old'
      ELSE 'Under 10 years old'
  END
  ```

- To combine values of two fields to create a new value (e.g `field_a + field_b`)

  ```sql
  {{ price }} - {{ discount }}
  ```

- To convert the data type of a field, such as converting an integer to a string: 

  ```sql
  CAST( {{ ranking }} AS STRING )
  ```
        

## Measures

<img alt="" title="" src="https://cdn.holistics.io/docs/v4/modeling/model-fields-measures.png" width="801" height="353"/>

### Adding new measures

:::info
Please refer to [AML Measure Reference](/as-code/aml/field#measure) to learn more about all available parameters and their example usage.
:::
  
To add a Measure in your Data Model: 

1. Go to the model view UI, click **Add -> Measure**,
2. Input field name and SQL formula.
3. Click **Create**, and a new measure will be created


<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v4/modeling/demo-measure.mp4" width="100%" controls autoplay loop>
  </video>
</figure>


You can define a measure using **either SQL or [AQL](/as-code/aql)**. For more details on how to use AQL to define measure, please refer to [how to define metrics in AQL](/docs/what-is-a-metric#how-are-metrics-defined-in-aql).

```jsx
// you can define measure using SQL aggregation functions
measure measure_name {
	label: 'Measure Name'
	type: 'number' | 'date' | 'datetime'
	definition: @sql count( {{ dimension }} );;
 }

// alternatively, you can explicitly use `aggregation_type` to declare the aggregation
measure measure_name {
	label: 'Measure Name'
	type: 'number | date | datetime'
	definition: @sql {{ dimension }};;
	aggregation_type: 'count' | 'count distinct' | 'sum' | 'avg' | 'max' | 'min'
 }

// you can also use AQL instead of SQL for measure definition
measure total_orders {
  label: 'Total Orders'
  type: 'number'
  definition: @aql count(orders.id) ;;
}

// AQL measure allows more complex use case not available in SQL measure, such as percent
// of total use case below
measure total_orders_of_all_countries {
  label: 'Total Orders of all Countries'
  type: 'number'
  definition: @aql orders.total_orders | of_all(countries) ;;
}

measure country_orders_pct {
  label: 'Country Orders Pct'
  type: 'number'
  definition: @aql orders.total_orders * 1.0 / orders.total_orders_of_all_countries ;;
}
```

### When to use measures

Measure is suitable when you have a complicated logic that the basic aggregation in the Exploration UI cannot satisfy. For example: 

- When your aggregation involves conditions:
    
  ```sql
  // Count only delivered orders
  SUM(CASE WHEN {{ status }} == 'delivered' then 1 else 0 end)
  ```
    
- When your aggregation involves multiple fields:

  ```sql
  // Calculate profit
  SUM( {{quantity}} * {{ price }} - {{ cost }})
  ```

<!-- ## How to convert a SQL statement to a custom measure?

Holistics also has the **SQL Editor** to run SQL queries for ad-hoc analysis. After perfectly executing SQL queries to do a calculation, you want to put it into a custom measure. Please see how to do it via the below example:

**Use-case:** You want to create a custom measure to find the total number of rows created in the last 30 days from a specific table.

Here's the SQL query written and executes perfectly,

```sql
SELECT COUNT(*) FROM company_checklists 
WHERE created_at between (NOW() - INTERVAL 1 MONTH) AND NOW()
```

But when putting it into a **custom measure** (without the SELECT word) gives you an error:

<img alt="" title="" src="https://cdn.holistics.io/docs/best-practices/modeling/create_measure.png" width="984" height="730" />

**Solution**: 

The Custom Measure can only be **an expression** that will be put in the SELECT ****clause of the Model's query. Therefore, you should use this expression:

```sql
COUNT(
  CASE {{ created_at }} BETWEEN (NOW() - INTERVAL '1 MONTH') AND NOW()
  WHEN TRUE THEN 1
  ELSE NULL END  
)
``` -->

## Important Notes

- Manually defined dimensions and measures can only refer to fields **within the same model**. If you need to create a **cross-model field**, you can use a [Query Model](/docs/query-models) to join the related models and combine fields in the SQL. Alternatively, you can use Holistics's [Cross-model Calculation feature](/as-code/amql/cross-model-reference) with AQL metrics. More details about AQL metrics can be found in [creating metrics in datasets](/docs/what-is-a-metric).
- The value of manually defined dimensions and measures are calculated **at run time**, and when you use Persistence feature, they are not recorded to your database.

## Advanced Use Case

### Dynamic Dimension Selection

<video src="https://cdn.holistics.io/product/aql-demo-dynamic-dim-20241219-510.mp4" width="100%" autoplay="autoplay" muted loop>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/aql-demo-dynamic-dim-20241219-510.mp4">download it</a>
  and watch it with your favorite video player!
</video>

Assuming that you have a model with two dimensions: `dim1` and `dim2`, and you want to use a dashboard filter to dynamically choose `dim1` or `dim2` to include in your calculation. This can be implemented using Query Parameter and AQL Expression

In the video, you want your metric to be dynamically broken down by Countries, Cities, and Genders

<video src="https://cdn.holistics.io/product/aql-dynamic-dim-selection-20241219-507.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/aql-dynamic-dim-selection-20241219-507.mp4">download it</a>
  and watch it with your favorite video player!
</video>

First, create a Param field in the model. Then, use AQL to create a Dimension that dynamically switches based on the user's selection through a Dashboard filter.

```typescript
// This is a model with a dynamic dimension set via a parameter
Model users_model {
  dimension country_name { }
  dimension city_name { }
  dimension gender { }
  
  // Parameter to allow users to choose which dimension to use dynamically
  param dim_selector {
    label: 'Dimension Selector'
    type: 'text'
    allowed_values: ['Countries', 'Cities', 'Gender']
  }

  // Dynamic dimension that changes based on the selected parameter value
  dimension breakdown_dim {
    label: 'Dynamic Breakdown Dimension'
    type: 'text'
    definition: @aql case(
      when: 'Countries' in dynamic_model.dim_choice
      , then: dynamic_model.country_name

      , when: 'Cities' in dynamic_model.dim_choice
      , then: dynamic_model.city_name

      , when: 'Gender' in dynamic_model.dim_choice
      , then: dynamic_model.gender
    ) ;;
  }
}
```


### Dynamic Metrics Selection

<video src="https://cdn.holistics.io/product/aql-demo-dynamic-metrics-20241219-511.mp4" width="100%" autoplay="autoplay" muted loop>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/aql-demo-dynamic-metrics-20241219-511.mp4">download it</a>
  and watch it with your favorite video player!
</video>

Similar to dynamic dimension selection, you can also use Param Field to switch the metrics displayed in the visualization.

<video src="https://cdn.holistics.io/product/aql-dynamic-metrics-selection-20241217-503.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/aql-dynamic-metrics-selection-20241217-503.mp4">download it</a>
  and watch it with your favorite video player!
</video>

```typescript
// A model used to store parameters (you don't need to define any dimensions or metrics)
Model param_model {

  // Parameter to allow users to select a specific metric dynamically
  param metric_selection {
    label: 'Metric Selection'
    type: 'text'
    allowed_values: ['Revenue', 'Total Orders', 'Total Users']
  }
}

Dataset ecommerce {
  // Include both your core models and param_model in the dataset to enable dynamic adjustments to dimensions, metrics, or conditions using parameters from param_model
  models: [ your_models, param_model ]
  relationships: [ ]

  metric revenue {
    label: 'Revenue'
    type: 'number'
    definition: @aql sum(order_items, order_items.quantity * products.price) ;;
  }

  metric total_orders {
    label: 'Total Orders'
    type: 'number'
    definition: @aql count(orders.id) ;;
  }

  metric total_users {
    label: 'Total Users'
    type: 'number'
    definition: @aql count(users.id) ;;
  }

  // Dynamic metric that adjusts based on user selection from param_model.metric_selection
  metric dynamic_metric {
    label: 'Dynamic Metric'
    type: 'number'
    definition: @aql
      case(
        when: 'Revenue' in param_model.metric_selection
        , then: revenue

        , when: 'Total Orders' in param_model.metric_selection
        , then: total_orders

        , when: 'Total Users' in param_model.metric_selection
        , then: total_users
      )
     ;;
  }
} 
```