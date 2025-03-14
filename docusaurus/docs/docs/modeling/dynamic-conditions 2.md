---
title: "Dynamic Explore Conditions"
description: "Learn how to create dynamic conditions in your explorations"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Explore](/docs/data-exploration)
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Condition](/as-code/reference/aql-condition)
:::

## Overview

Dynamic conditions allow you to create flexible conditions that can change their calculation method or aggregation based on context, user input, or other variables.

## Use Case: Filter Multiple Models with the Same Condition

In this example, we will create a dynamic condition that filters multiple models with the same condition.

### Step 1: Create a Query Model to store your parameters

```tsx
Model param_model {
    label: 'Param Model'
    type: 'query'
    data_source_name: 'your_db'
    query: @sql select 1 ;;
    
    param gender_param {
        label: 'Gender Param'
        type: 'text'
    }
}
```
    
### Step 2: Add the Query Model to Your Dataset

```tsx
Dataset your_dataset {
    label: 'Your Dataset'
    data_source_name: 'your_db'
    models: [model_1, model_2, param_model]
}
```
    
### Step 3: Create a new Filter Expression in the Condition
    
```tsx
buyers.buyer_gender == (param_model.gender_param | first())
and 
sellers.seller_gender == (param_model.gender_param | first())
```
        
### Step 4: Set Up Dashboard Filter

- Create a field filter called "Gender".
- Set its source to the any Gender field from Buyers or Sellers model.
- Map this filter to `gender_param`.
- Configure the filter to be single-select.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-filter-exp-param-20241211-481.mp4" />