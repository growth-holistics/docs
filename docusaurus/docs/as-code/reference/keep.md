---
title: 'keep_grains'
description: 'AQL syntax: Evaluate a metric against specific grain(s)/dimension(s), excluding others.'
slug: '/reference/aql/keep'
---

## Definition

The `keep_grains()` function is used when you want your metric to **only be evaluated against some specific grain(s)/dimension(s)**, excluding any other dimensions presented in the query. If the specified grain(s) are not included in the query, the metric will be **evaluated against the whole dataset**. Note that **all filters applied on the excluded dimensions are also ignored**.


:::tip Knowledge Checkpoint
This documentation assumes you are familiar with the following concepts:
- [Expressions](/reference/aql/expression)
- [Context](/as-code/aql/learn/metric-context)
:::

## Syntax

```aml
keep_grains(metric, model, ..., dimension, ...)
```

```aml title="Examples"
keep_grains(users.total_spent, users.email)
users.total_spent | keep_grains(users.email)

keep_grains(users.total_spent, users)
users.total_spent | keep_grains(users)
```

**Input**:
- `metric`: An AQL Metric
- `model` **(optional, repeatable)**: The model that contains the dimensions that you want to keep. If a model is specified, the function will keep all the dimensions in that model.
- `dimension` **(optional, repeatable)**: The dimension that you want to keep. If a dimension was not specified here, it will be ignored.
- `keep_filters` **(optional)**: A boolean value that specifies whether to keep the filters applied on the excluded dimensions. Default is false.

**Output:**

A metric that was only evaluated against **at most** the specified grain(s)/dimension(s).

## 1. When the grains is a specific Dimension

Let's say that you have defined a measure called `total_spent` in side model `users`:

```aml
Model users {
  dimension id {}
  dimension name {}
  dimension email {}
  measure total_spent {
    definition: @aql
      // Use a specific field as the dimension to keep
      sum(order_items.order_value) | keep_grains(users.email)
    ;;
  }
}
```


### **Explore 1**: 

When exploring the dataset, if you include the following fields:
- **Dimension**: `users.email`, `order_items.order_month`
- **Measure**: `users.total_spent`

Then the measure `users.total_spent` will be grouped by `users.email`, and the value will be duplicated for each month:
    
<table>
    <tr>
    <th>users.email</th>
    <th>order_items.order_month</th>
    <th>users.total_spent</th>
    </tr>
    <tr>
    <td>abc@mail.com</td>
    <td>1</td>
    <td>1000</td>
    </tr>
    <tr>
    <td>abc@mail.com</td>
    <td>2</td>
    <td>1000</td>
    </tr>
    <tr>
    <td>abc@mail.com</td>
    <td>3</td>
    <td>1000</td>
    </tr>
    <tr>
    <td>def@mail.com</td>
    <td>1</td>
    <td>1500</td>
    </tr>
    <tr>
    <td>def@mail.com</td>
    <td>2</td>
    <td>1500</td>
    </tr>
    <tr>
    <td>def@mail.com</td>
    <td>3</td>
    <td>1500</td>
    </tr>
</table>


### **Explore 2**:

If you do not include the `users.email` field when exploring data: 
- **Dimension**: `order_items.order_month`
- **Measure**: `users.total_spent`

Then the `users.total_spent` measure will not be grouped by any dimension, and will return the total value across all users (In this case: 1000 + 1500 = 2500):

<table>
    <tr>
    <th>order_items.order_month</th>
    <th>users.total_spent</th>
    </tr>
    <tr>
    <td>1</td>
    <td>2500</td>
    </tr>
    <tr>
    <td>2</td>
    <td>2500</td>
    </tr>
    <tr>
    <td>3</td>
    <td>2500</td>
    </tr>
</table>

## 2. When the grain is a Model

```aml
Model users {
    dimension id {}
    dimension name {}
    dimension email {}
    measure total_spent {
        definition: @aql sum(order_items.order_value) | keep_grains(users) ;; // Use the whole Model as the grain
    }
}
```

When using the whole `users` model as the grain to keep, if you do not include any fields from the `users` model when exploring, then the `users.total_spent` measure will not be grouped by any dimension, and will return the total value across all users:

<table>
    <tr>
    <th>order_items.order_month</th>
    <th>users.total_spent</th>
    </tr>
    <tr>
    <td>1</td>
    <td>2500</td>
    </tr>
    <tr>
    <td>2</td>
    <td>2500</td>
    </tr>
    <tr>
    <td>3</td>
    <td>2500</td>
    </tr>
</table>

### Examples

Suppose that you have a dataset containing the `order_items` and `users` model: 

```aml
Model order_items {
  dimension user_id {}
  dimension quantity {}
  dimension price {}
  dimension order_status {}

  dimension order_value {
    definition: @aql order_items.price * order_items.quantity
  }

  measures total_amount {
    definition: @aql sum(order_items.order_value) ;;
  }

  measures total_orders {
    definition: @aql count_distinct(order_items.order_id) ;;
  }
}

Model users {
  dimension full_name {}
}
```
    
You want to calculate the **Customer’s Average Order Value** metric with the following logic:

1. Calculate the customer’s total orders’ value
2. Calculate the customer’s total number of orders
3. Divide (1) by (2)

You would want the two aggregations (1) and (2) to always be calculated against the **customer**, and not any other dimensions.

The metric will be defined in the ecommerce dataset like this:

```aml
Dataset ecommerce {
  ...

  models: [order_items, users]
  relationships: [
    relationship(order_items_ext.user_id > users.id, true)
  ]

  // AOV measure definition
  measure customer_aov {
      label: 'Customer AOV'
      type: 'number'
      definition: @aql
        (order_items.total_amount * 1.0 / order_items.total_orders) | keep_grains(users) ;;
    }

  // With distributive property, you can also use keep_grains() on each measure:
  measure customer_aov_dist {
      label: 'Customer AOV'
      type: 'number'
      definition: @aql
        (order_items.total_amount * 1.0 | keep_grains(users))
        / (order_items.total_orders | keep_grains(users));;
    }
}
```

Result:

<img alt="keep-01" title="" src="https://cdn.holistics.io/docs/keep-01.png" width="2000" height="1042" />

Even when we add another dimension like Order Status, the Customer AOV metric will still only be calculated for Customers, and remain unaffected by the new dimension:

<img alt="keep-02" title="" src="https://cdn.holistics.io/docs/keep-02.png" width="2000" height="923" />

## See also

- [`of_all()`](/reference/aql/of_all) — opposite operation: exclude specified grains
- [`dimensionalize()`](/reference/aql/dimensionalize)
- [Level of Detail](/as-code/aql/learn/level-of-detail)
- [Order of Operations](/as-code/aql/order-of-operations)
