---
title: "Parameter Fields"
description: "Learn how to use parameter fields to make your models more flexible and dynamic"
---

# Parameter Fields

## Introduction

**Parameter fields** (aka param fields) are a special type of field defined in models. They act as variables that **carry user inputs from dashboard controls into your model's query or field definitions**, dynamically changing chart results.

![](https://media.holistics.io/d39bb7d5-param-demo-new.png)

Unlike [dimensions & measures](/docs/model-fields) which contain actual data, parameter fields act as variables that:
- Accept user inputs through dashboard filters or visualization conditions
- Pass these values into your model's query definitions (SQL or AQL)
- Create dynamic content (charts) based on user's selection

<!-- 
#TODO: Insert diagram
-->


## How it works

To use param fields, we:
1. Define param fields in model (can be table model or query model)
2. Reference to param fields in model's query, dimension or measure's definitions
3. Bind dashboard's filter to model's param fields

### Define Param Field

Add a parameter field to your model using this syntax:

```tsx
Model my_model {

  dimension xxx { ... }
  measure yyy { ... }

// highlight-start
  param my_param {
    label: 'Parameter Label'     // How it appears in the UI
    type: 'text'                             // Data type (text, number, datetime)
    description: 'What this parameter does'   // Helps other users understand the purpose
    allowed_values: ['value1', 'value2']    // Optional: restrict to specific values
  }
// highlight-end
}
```

Available parameter types:
- `text`: For string values
- `number`: For numeric inputs
- `datetime`: For date and time values
- `date`: For date values
- `truefalse`: For true/false options

### Reference Param Fields in Model

You can reference param fields in your model's query or dimension formulas.

```tsx title="Inject param fields to query model"
Model my_model {
  type: 'query'

  param my_param { ... }

  query: @sql
    SELECT *
    FROM your_table
// highlight-next-line
    WHERE {% filter(my_param) %} category {% end %} -- Injects filter condition from the 'my_param' parameter
  ;;
}
```

```tsx title="Inject param fields in field's definitions"
Model users {
  dimension age_group { ... }
  dimension gender { ... }

  param dim_selector {
    type: 'text'
    description: 'Select Dimension'
    allowed_values: ['age_group', 'gender']
  }

  dimension dynamic_field {
    type: 'text'
// highlight-start
    definition: @aql case(
      when: 'age_group' in my_model.dim_selector, then: my_model.age_group,
      when: 'gender' in my_model.dim_selector, then: my_model.gender
    );
// highlight-end

  }
}
```

### Apply Param Fields at Dashboard

In a dashboard, create a filter and bind it to the model's param field.

```tsx
Dashboard sales {
 
  block f1: FilterBlock {
    label: 'Select Dimension'
    type: 'field'
    source: FieldFilterSource {
      dataset: my_dataset
      // highlight-next-line
      field: r(users.dim_selector)
    }
    default {
      operator: 'is'
      value: ['value1']
    }
  }

  block f2: VizBlock {

  }
}
```

### Handling Multiple Values in Param Fields
Param fields can receive multiple values from dashboard filters. However, some AQL definitions may only accept a single value. 

**When your AQL expects a single value**, use the `first()` function to extract only the first value from the array:
```aml
Dataset your_dataset {
  ...
  models: [categories, orders, param_model]

  metric total_rev_cate_single {
    definition: @aql total_revenue | where(categories.name == (param_model.category_param | first())) ;;
  }

  metric total_rev_date {
    definition: @aql total_revenue | where(orders.created_at matches (param_model.date_param | first())) ;;
  }
}

```

By doing this, even if a user passes multiple values to the param field via a dashboard filter, Holistics will only use the first value in the calculation.

**When your AQL can handle multiple values**, you don't need `first()` - use the `in` operator instead:
```aml
Dataset your_dataset {
  ...
  models: [categories, orders, param_model]

  metric revenue_cate_multiple {
    definition: @aql total_revenue | where(categories.name in [param_model.category_param]) ;;
  }
}
```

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