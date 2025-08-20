---
title: "Filtering Dimensionalized Measures"
description: "Learn how to apply filters to dimensionalized measures using parameter fields"
---

# Filtering Dimensionalized Measures

## Introduction

When using [`dimensionalize()`](/as-code/reference/dimensionalize) to convert metrics into dimensions, you may encounter situations where you need to filter the underlying data before the dimensionalization occurs. 

Since dimensions are static and dashboard filters don't directly affect the metrics defined inside them, you need a special approach to make these dimensions filterable.

This guide shows you how to use parameter fields to pass filter values into dimensionalized measures, enabling dynamic filtering while maintaining the benefits of Level of Detail (LoD) calculations.

## Current Setup with `dimensionalize()`

The `dimensionalize()` function evaluates a measure at a specific Level of Detail, converting it into a dimension that can be used for grouping and analysis. For example:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  models: [users, orders, order_items, products]
  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(order_items.order_id > orders.id, true),
    relationship(order_items.product_id > products.id, true)
  ]

  //highlight-next-line
  dimension customer_lifetime_value_category {
    label: 'Customer Lifetime Value Category'
    type: 'text'
    definition: @aql 
      case(
        when: sum(order_items.quantity * products.price) >= 10000, then: 'VIP',
        when: sum(order_items.quantity * products.price) >= 5000, then: 'High Value',
        when: sum(order_items.quantity * products.price) >= 1000, then: 'Regular',
        when: sum(order_items.quantity * products.price) >= 0, then: 'Low Value',
        else: 'No Purchase'
      )
      | dimensionalize(users.id)
    ;;
    model: users
  }

}

```

**The Challenge**: When you apply filters in your dashboard or visualization, they won't affect the metric calculation inside `dimensionalize()` because dimensions are evaluated before filters are applied. This means you cannot directly filter the underlying data (e.g., by date range) that contributes to the dimensionalized measure.

## How to Filter Dimensionalized Measures

To make dimensionalized measures filterable, you need to use parameter fields to pass filter values directly into the dimension definition. Here's how to implement this solution:

### Step 1: Create Parameter Fields in Your Model

First, define parameter fields in the model that contains the data you want to filter:

```aml title="orders.model.aml"
Model orders {
  type: 'table'
  
  dimension id {
    type: 'number'
  }
  
  dimension user_id {
    type: 'number'
  }
  
  dimension created_at {
    type: 'datetime'
  }
  
  dimension status {
    type: 'text'
  }
  
  // Define parameter to receive filter values
  //highlight-next-line
  param date_param {
    label: 'Order Date Filter' 
    type: 'datetime'
    description: 'Filter orders by date range'
  }

  //highlight-next-line
  param status_param {
    label: 'Order Status Filter'
    type: 'text'
    description: 'Filter orders by status'
  }
}
```

### Step 2: Apply the Parameter in Your Dimension Definition

Modify your dimensionalized measure to include a `where()` clause that uses the parameter field:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...
  models: [users, orders, order_items, products]
  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(order_items.order_id > orders.id, true),
    relationship(order_items.product_id > products.id, true)
  ]

  //highlight-next-line  
  dimension customer_lifetime_value_category {
    label: 'Customer Lifetime Value Category'
    type: 'text'
    definition: @aql 
      case(
        when: sum(order_items.quantity * products.price) >= 10000, then: 'VIP',
        when: sum(order_items.quantity * products.price) >= 5000, then: 'High Value',
        when: sum(order_items.quantity * products.price) >= 1000, then: 'Regular',
        when: sum(order_items.quantity * products.price) >= 0, then: 'Low Value',
        else: 'No Purchase'
      )
      //highlight-next-line
      | where(orders.created_at matches (orders.date_param | first()))
      | dimensionalize(users.id)
    ;;
    model: users
  }
  
  // Now you can use this dimension with your metrics
  metric customer_count {
    label: 'Customer Count'
    definition: @aql count_distinct(users.id) ;;
  }
  
  metric total_revenue {
    label: 'Total Revenue'
    definition: @aql sum(order_items.quantity * products.price) ;;
  }
}
```

### Step 3: Connect Dashboard Filters to the Parameter

In your dashboard, create a filter that maps to the parameter field:

```aml title="ecommerce_dashboard.page.aml"
Dashboard ecommerce_dashboard {
  
  // Create a filter block connected to the parameter
  block date_filter: FilterBlock {
    label: 'Order Date Range'
    type: 'field'

    //highlight-start
    source: FieldFilterSource {
      dataset: ecommerce
      field: r(orders.date_param)
    }
    default {
      operator: 'matches'
      value: 'last 90 days'
    }
    //highlight-end
  }
  
  // Your visualization using the filtered dimension
  block customer_segmentation: VizBlock {
    viz: ColumnChart {
      dataset: ecommerce
      x_axis: r(ecommerce, users.customer_lifetime_value_category)
      y_axis: r(ecommerce.customer_count)
    }
  }
  
  block revenue_by_segment: VizBlock {
    viz: PieChart {
      dataset: ecommerce
      legend: r(ecommerce, users.customer_lifetime_value_category)
      value: r(ecommerce.total_revenue)
    }
  }
}
```

## Advanced Examples

### Handling Multiple Filter Values

When your filter needs to accept multiple values, adjust your `where()` clause accordingly:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  models: [users, orders, order_items, products, param_model]
  
  // For single value filters
  dimension customer_segment_by_country {
    label: 'Customer Segment by Country'
    type: 'text'
    definition: @aql 
      sum(order_items.quantity * products.price)
      | where(users.country == (param_model.country_param | first()))
      | dimensionalize(users.id)
    ;;
    model: users
  }

  // For multi-value filters
  dimension customer_segment_by_categories {
    label: 'Customer Segment by Categories'
    type: 'text'
    definition: @aql 
      sum(order_items.quantity * products.price)
      | where(products.category in [param_model.category_param])
      | dimensionalize(users.id)
    ;;
    model: users
  }
}
```

### Combining Multiple Filters

You can apply multiple parameter-based filters in a single dimensionalized measure:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  models: [users, orders, order_items, products, param_model]
  
  dimension customer_value_filtered {
    label: 'Customer Value (Filtered)'
    type: 'number'
    definition: @aql 
      sum(order_items.quantity * products.price)
      | where(
          orders.created_at matches (orders.date_param | first())
          and orders.status in [orders.status_param]
          and products.category == (param_model.category_param | first())
        )
      | dimensionalize(users.id)
    ;;
    model: users
  }
}
```

## Best Practices

1. **Use `first()` for single-value filters**: When your business logic requires exactly one value (e.g., a specific date), use `| first()` to extract the first value from the parameter array.

2. **Use `in` operator for multi-value filters**: When allowing multiple selections (e.g., multiple regions or categories), use the `in` operator with the parameter array.

3. **Create a dedicated param model**: For complex scenarios with multiple parameters, consider creating a dedicated model just for parameters to keep your code organized:

```aml title="param_model.model.aml"
Model param_model {
  type: 'query'
  
  param date_param {
    label: 'Date Range'
    type: 'datetime'
  }
  
  param region_param {
    label: 'Region'
    type: 'text'
  }
  
  param category_param {
    label: 'Category'
    type: 'text'
  }
  
  query: @sql select 1;;
}
```

4. **Document your parameters**: Always include clear labels and descriptions for parameters so other users understand how to use them.

5. **Test filter behavior**: Verify that your dimensionalized measures respond correctly to different filter combinations before deploying to production.

## Common Use Cases

- **Customer Lifetime Value Analysis**: Filter customer value categories by order date ranges to analyze seasonal patterns
- **Product Performance Segmentation**: Apply date and category filters to product performance metrics
- **Revenue Cohort Analysis**: Filter revenue cohorts by specific time periods or order attributes
- **Dynamic Customer Grouping**: Create filterable segments based on purchase behavior and order history

## Related Documentation

- [dimensionalize() Function Reference](/as-code/reference/dimensionalize)
- [Parameter Fields Overview](/docs/modeling/param-fields)
- [Level of Detail Expressions](/as-code/amql/level-of-detail)
- [Dynamic Dimensions](/docs/modeling/dynamic-dimensions)