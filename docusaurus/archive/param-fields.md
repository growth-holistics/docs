---
title: "Parameter Fields"
description: "Learn how to use parameter fields to make your models more flexible and dynamic"
---

<!-- THIS FILE IS JUST BACKUP. -->

# Parameter Fields

Parameter fields are special fields that enable dynamic behavior in your data models and dataset explorations. 

Unlike [dimensions & measures](/docs/model-fields) which contain actual data and appear in result sets, parameter fields are designed specifically to receive user input and influence how your data is processed or displayed.

## What Are Parameter Fields?

Parameter fields act as variables that can receive values from user inputs (either through dashboard filters or visualization conditions) and pass these values into SQL definitions or AQL expressions. This creates dynamic content that adapts based on user choices without requiring changes to the underlying model.


## Key Use Cases

### 1. Dynamic Query Models

Parameter fields can pass user input values directly into the SQL definition of a Query Model. This allows for:

- **Dynamic column selection**: Let users choose which columns to include in a query
- **Performance optimization**: Apply filters at the SQL level rather than after data retrieval
- **Customizable calculations**: Allow users to input values for calculations (e.g., exchange rates)

For detailed implementation of this use case, see [Dynamic Query Model](/docs/query-parameters).

### 2. Dynamic Dimension Selection

<VideoPlayer src="https://cdn.holistics.io/product/aql-demo-dynamic-dim-20241219-510.mp4" />

Parameter fields enable users to change which dimension is used in a report through dashboard filters. This allows for:

- **Flexible grouping**: Switch between different grouping dimensions (e.g., by product, by region, by time period)
- **User-controlled analysis**: Let users decide how to slice the data without creating multiple reports
- **Simplified dashboards**: Reduce the number of visualizations needed by making existing ones adaptable

For detailed implementation, see [Dynamic Dimensions](/docs/modeling/dynamic-dimensions).

### 3. Dynamic Measures Selection

<VideoPlayer src="https://cdn.holistics.io/product/aql-demo-dynamic-metrics-20241219-511.mp4" />

Similar to dimensions, parameter fields can control which metrics are displayed in a report:

- **Comparative analysis**: Switch between different metrics for comparison
- **Contextual reporting**: Show metrics relevant to specific business contexts
- **User preference**: Allow users to focus on metrics they care about

For detailed implementation, see [Dynamic Measures](/docs/modeling/dynamic-measures).

### 4. Dynamic Explore Conditions

Parameter fields can control the filtering conditions applied to your data:

- **Adaptive security filters**: Apply different data access rules based on user roles
- **Flexible time windows**: Dynamically adjust date ranges based on user selection
- **Contextual filtering**: Apply different business rules based on selected parameters

For detailed implementation, see [Dynamic Explore Conditions](/docs/modeling/dynamic-conditions).

## How to Create Parameter Fields

### Step 1: Choose the Right Model

Parameter fields can be created in either:
- **Table Models**: For most use cases
- **Query Models**: Especially when implementing [Dynamic Query Models](/docs/query-parameters)

:::tip
If your use case is specifically for [Dynamic Query Models](/docs/query-parameters), create the parameter field directly in the Query Model where it will be used.
:::

### Step 2: Define the Parameter Field

In your model file, add a parameter field using the `param` syntax:

```aml
Model your_model {
  type: 'table' // or 'query'
  // other model properties...
  
  param your_parameter_name {
    label: 'User-friendly Parameter Name'
    type: 'text' // or 'number', 'datetime', etc.
    description: 'Description of what this parameter does'
    
    allowed_values: ['option1', 'option2', 'option3'] // optional
  }
  
  // other fields...
}
```

### Step 3: Use the Parameter in Your Model

Depending on your use case, you can reference the parameter in:

- **SQL definitions** (for Dynamic Query Models):
  ```aml
  Model your_model {
    type: 'query'
    query: @sql
      SELECT *
      FROM your_table
      WHERE category = {% filter(your_parameter_name) %} category {% end %}
    ;;
    param your_parameter_name { }
  }
  ```

- **Field definitions** (for Dynamic Dimensions/Measures):
  ```aml
  Model your_model {
    type: 'table'

    dimension field_a { }
    dimension field_b { }

    param your_parameter_name { 
        type: 'text'
        description: 'Description of what this parameter does'
        allowed_values: ['option1', 'option2'] // optional
    }

    dimension dynamic_field {
      type: 'text'
      definition: @aql case(
        when: 'option1' in your_model.your_parameter_name, then: your_model.field_a,
        when: 'option2' in your_model.your_parameter_name, then: your_model.field_b
      )
      ;
    }
  }
  ```

## Best Practices

- **Provide clear labels and descriptions** for parameters so users understand their purpose
- **Set appropriate default values** to ensure reports work even before user input
- **Consider performance implications** when using parameters in complex queries
- **Test thoroughly** with different parameter values to ensure correct behavior
- **Document parameter usage** for other analysts who might use your models

## Related Documentation

- [Dynamic Query Model](/docs/query-parameters)
- [Dynamic Dimensions](/docs/modeling/dynamic-dimensions)
- [Dynamic Measures](/docs/modeling/dynamic-measures)
- [Dynamic Explore Conditions](/docs/modeling/dynamic-conditions) 