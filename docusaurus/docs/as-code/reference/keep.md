---
title: 'keep'
description: 'AQL syntax: always evaluate expression with certain dimensions or grains'
slug: '/as-code/reference/keep'
---

:::warning Warning
This doc is still in construction.
:::

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

:::tip Knowledge Checkpoint
This documentation assumes you are familiar with the following concepts:
- [Expressions](/as-code/reference/expression)
- [Context](/as-code/amql/aql-concepts-context)
:::

### Definition

```jsx
keep(expression, Dimension | Model, Dimension | Model, ...) -> expression
(aliases: keep_grains)                                 
```

<!-- TODO: Rephrase this definition -->
The `keep()` function is used when you are defining a Measure, and you want an aggregation expression to **only be evaluated against some specific grain(s)/dimension(s)**, when your exploration includes both the grains that you want to aggregate to, and the grains that you want to exclude.

*Parameters*:

- **expression**: the expression that you want to evaluate
- **Dimension | Model**: the grain or grains that you want your expression to always be evaluated with. If the grain is a model, then the function will keep all the dimensions in that model. If the grain is a dimension, it must be written in the field reference form (like `orders.status`)

*Returns:*
Expression

### Behaviors

#### When the grains is a specific Dimension

Let's say that you have defined a measure called `total_spent` in side model `users`:

```jsx
Model users {
    dimension id {}
    dimension name {}
    dimension email {}
    measure total_spent {
        definition: @aql sum(order_items.order_value) | keep_grains(users.email) ;; // Use a specific field as the dimension to keep
    }
}
```

When exploring the dataset, if you include the following fields:
you include the following fields:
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
    <td>abc</td>
    <td>1</td>
    <td>1000</td>
    </tr>
    <tr>
    <td>abc</td>
    <td>2</td>
    <td>1000</td>
    </tr>
    <tr>
    <td>abc</td>
    <td>3</td>
    <td>1000</td>
    </tr>
    <tr>
    <td>def</td>
    <td>1</td>
    <td>1500</td>
    </tr>
    <tr>
    <td>def</td>
    <td>2</td>
    <td>1500</td>
    </tr>
    <tr>
    <td>def</td>
    <td>3</td>
    <td>1500</td>
    </tr>
</table>

If you do not include the `users.email` field when exploring data, the `users.total_spent` measure will not be grouped by any dimension, and will return the total value across all users (In this case: 1000 + 1500 = 2500):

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

#### When the grain is a Model

```jsx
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


---
### Examples

Suppose that you have a dataset containing the `order_items` and `users` model: 

```jsx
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

```jsx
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
