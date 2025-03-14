---
title: "Dynamic Dimensions Selection"
description: "Learn how to create dimensions that change based on context or user input"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Expression](/as-code/reference/expression)
:::

## Overview

Dynamic dimensions allow you to create flexible fields that can change their behavior or calculation based on context, user input, or other variables.

<VideoPlayer src="https://cdn.holistics.io/product/aql-demo-dynamic-dim-20241219-510.mp4" />

## Dynamic Dimension Selection (in a single model)

Assuming that you have a model `users_model` with 3 dimensions: `country_name`, `city_name`, and `gender`, and you want to use a dashboard filter to dynamically choose `country_name`, `city_name`, or `gender` to include in your calculation. This can be implemented using [Parameter Field](/docs/modeling/param-fields) and [AQL Expression](/as-code/reference/expression)

```typescript
// This is a model with a dynamic dimension set via a parameter
Model users_model {
  dimension country_name { }
  dimension city_name { }
  dimension gender { }
}
``` 

In the video, you want your metric to be dynamically broken down by `Countries`, `Cities`, and `Genders`

<VideoPlayer src="https://cdn.holistics.io/product/aql-dynamic-dim-selection-20241219-507.mp4" />

### Step 1: Create a Parameter Field

First, create a [Parameter Field](/docs/modeling/param-fields) in the model. 

```typescript
// This is a model with a dynamic dimension set via a parameter
Model users_model {
  
  dimension country_name { }
  dimension city_name { }
  dimension gender { }
  
  // Parameter to allow users to choose which dimension to use dynamically
  //highlight-start 
  param dim_choice {
    label: 'Dimension Choice'
    type: 'text'
    allowed_values: ['Countries', 'Cities', 'Gender']
  }
  //highlight-end

}
```

### Step 2: Create a Dynamic Dimension

Create a Dynamic Dimension that changes based on the selected parameter value.

```typescript
// This is a model with a dynamic dimension set via a parameter
Model users_model {
    
  dimension country_name { }
  dimension city_name { }
  dimension gender { }
  
  // Parameter to allow users to choose which dimension to use dynamically
  param dim_choice { }

  // Dynamic dimension that changes based on the selected parameter value
  dimension breakdown_dim {
    label: 'Dynamic Breakdown Dimension'
    type: 'text'
    
    //highlight-start
    definition: @aql case(
      when: 'Countries' in users_model.dim_choice
      , then: users_model.country_name

      , when: 'Cities' in users_model.dim_choice
      , then: users_model.city_name

      , when: 'Gender' in users_model.dim_choice
      , then: users_model.gender
    ) ;;
    //highlight-end
  }
}
```

### Step 3: Use `Dynamic Breakdown Dimension` in the report

In the report, you can use `Dynamic Breakdown Dimension` as a dimension to break down your metric.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-add-dynamic-dim-to-explore-20250313-698.mp4" />

### Step 4: Use `Dimension Selector` Parameter Field in the dashboard filter

In the dashboard filter, you can use `Dimension Selector` Parameter Field to dynamically choose which dimension to use in the report.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-param-dashboard-filter-20250313-699.mp4" />

## Dynamic Dimension Selection (in a multiple models of a Dataset)

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dataset](/docs/datasets)
- [Relationships](/docs/relationships)
- [Parameter Fields](/docs/modeling/param-fields)
- [Dimensions in Datasets](/docs/dimensions-in-datasets)
- [AQL Expression](/as-code/reference/expression)
:::

Assume that you have a dataset ecommerce with 4 models: `countries`, `cities`, `users`, and `orders`. You want to use a dashboard filter to dynamically choose which dimension among these 4 models to use in the report.

```typescript
Model countries { 
  dimension code { }
  dimension name {}
}
Model cities {
  dimension id { }
  dimension name { }
  dimension country_code { }
}
Model users { 
  dimension id { }
  dimension name { }
  dimension city_id { }
  dimension gender { }
}
Model orders { 
  dimension user_id { }
  measure total_orders { }
}

// This is a dataset with 4 models: countries, cities, users, and orders
Dataset ecommerce {
  
  models: [countries, cities, users, orders]
  
  relations: [
    relationship(orders.user_id > users.id, true),
    relationship(users.city_id > cities.id, true),
    relationship(users.country_code > countries.code, true),
  ]

}
```

### Step 1: Create a model to store Parameter Field

```typescript
Model param_model {
  type: 'query'

  query: @sql select 1 ;;

  // Parameter to allow users to choose which dimension to use dynamically
  //highlight-start
  param dim_choice {
    label: 'Dimension Choice'
    type: 'text'
    allowed_values: ['Countries', 'Cities', 'Gender']
  }
  //highlight-end

}
```

Note that at this step, the param_model can be either a Table or Query model.

### Step 2: Add the Param Model to the Dataset 

```typescript
Dataset ecommerce {
  
  // Add the Param Model to the Dataset
  //highlight-start
  models: [countries, cities, users, orders, param_model]
  //highlight-end

  // No need to add relationship between param_model and other models
  relations: [
    relationship(orders.user_id > users.id, true),
    relationship(users.city_id > cities.id, true),
    relationship(users.country_code > countries.code, true),
  ]

}
```

### Step 3: Create a Dynamic Dimension in the Dataset

```typescript
Dataset ecommerce {
  models: [countries, cities, users, orders, param_model]

  relations: [
    relationship(orders.user_id > users.id, true),
    relationship(users.city_id > cities.id, true),
    relationship(users.country_code > countries.code, true),
  ]

  // Add the Dynamic Dimension to the Dataset
  dimension breakdown_dim {
    label: 'Dynamic Breakdown Dimension'
    type: 'text'

    model: users // Specify the model that the dynamic dimension belongs to
    
    //highlight-start
    definition: @aql case(
      when: 'Countries' in param_model.dim_choice
      , then: countries.name

      , when: 'Cities' in param_model.dim_choice
      , then: cities.name

      , when: 'Gender' in param_model.dim_choice
      , then: users.gender
    ) ;;
    //highlight-end
  }
}
```

Note that a [Dimension created in a Dataset](/docs/dimensions-in-datasets) need to specify the model that it belongs to. In this Dynamic Dimension Selection use case, it's recommended that you need to use the model has the most granular level of data to avoid fanout issue

For example, in the case above, as the definition of the `Dynamic Breakdown Dimension` has models in both countries, cities, and users, as users is the most granular model, it's recommended to set the `model` to `users` to avoid fanout issue.

A tip here is: use the model in the `many` side of the relationship (countries 1-n cities 1-n users, so users is on the many side).

### Step 4: Use `Dynamic Breakdown Dimension` in the report

In the report, you can use `Dynamic Breakdown Dimension` as a dimension to break down your metric.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-explore-dynamic-multi-dim-20250314-708.mp4" />

### Step 5: Use Parameter Field in the dashboard filter

In the dashboard filter, you can use Parameter Field to dynamically choose which dimension to use in the report.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-create-filter-dynamic-multi-dim-20250314-709.mp4" />



