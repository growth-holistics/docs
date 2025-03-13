---
title: "Dynamic Dimensions"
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

## How to set up 

Assuming that you have a model with 3 dimensions: `country_name`, `city_name`, and `gender`, and you want to use a dashboard filter to dynamically choose `country_name`, `city_name`, or `gender` to include in your calculation. This can be implemented using [Parameter Field](/docs/modeling/param-fields) and [AQL Expression](/as-code/reference/expression)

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
  param dim_selector {
    label: 'Dimension Selector'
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
  param dim_selector { }

  // Dynamic dimension that changes based on the selected parameter value
  dimension breakdown_dim {
    label: 'Dynamic Breakdown Dimension'
    type: 'text'
    
    //highlight-start
    definition: @aql case(
      when: 'Countries' in users_model.dim_selector
      , then: users_model.country_name

      , when: 'Cities' in users_model.dim_selector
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