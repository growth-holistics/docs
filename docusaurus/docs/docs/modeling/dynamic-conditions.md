---
title: "Dynamic Explore Conditions"
description: "Learn how to create dynamic conditions in your explorations"
---

- **(1) Create a Query Model to store your parameters**:
    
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
    
- **(2) Add the Query Model to Your Dataset**:
    
    ```tsx
    Dataset your_dataset {
    	label: 'Your Dataset'
    	data_source_name: 'your_db'
    	models: [model_1, model_2, param_model]
    }
    ```
    
- **(3)** **Edit the Dashboard Widget that you want to apply the condition**
    - Create a new Filter Expression in the Condition:
        
        ```tsx
        buyers.buyer_gender == (param_model.gender_param | first())
        and 
        sellers.seller_gender == (param_model.gender_param | first())
        ```
        
- **(4) Set Up Dashboard Filter**:
    - Create a field filter called "Gender".
    - Set its source to the any Gender field from Buyers or Sellers model.
    - Map this filter to `gender_param`.
    - Configure the filter to be single-select.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-filter-exp-param-20241211-481.mp4" />