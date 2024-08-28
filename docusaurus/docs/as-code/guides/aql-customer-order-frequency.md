---
title: "Analyze Customer Order Frequency"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Cross-Model Reference](/as-code/amql/cross-model-reference)
- [dimensionalize](/as-code/reference/dimensionalize)

:::

## dimensionalize
Understanding customer order frequency is essential for businesses seeking to optimize their sales and marketing strategies. By analyzing how often customers make purchases, businesses can uncover valuable insights into customer behavior, loyalty, and revenue potential. 

In this guide, we will walk you through how to produce effectively reusable metrics and visualizations in Holistics to showcase *Order Frequency* metrics

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/guides/aql-cus-ord-frequency/cus-ord-frequency-7.png" width="1501" height="1177" />
</div>

## Video Tutorial
<iframe width="560" height="315" src="https://www.youtube.com/embed/Tiy9gBcAgSc?si=yH4-9DWAqPY80iuo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Setup 
For this use case, we will work with `order_items` and `orders` tables from `e_commerce` datasets. `orders_items` has an N-1 relationship with orders 
<Tabs defaultValue="1.0"
values={[
{label: "Initial Setup", value: '1.0'},
{label: "Final Setup", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
// order_items.model.aml
Model order_items {
  ...
  dimension id {...}
  dimension name {...}
}
// orders.model.aml
Model orders {
  ...
  dimension id {...}
  dimension created_at {}
}
// e_commerce.dataset.aml
Dataset e_commerce {
  ...
  models: [order_items, orders]
  relationships: [
    relationship(order_items.user_id > orders.id, true)
  ]
}
```

  </TabItem>

  <TabItem value = "2.0">

```jsx
// order_items.model.aml
Model order_items {
  ...
  dimension id {...}
  dimension name {...}
}
// orders.model.aml
Model orders {
  ...
  dimension id {...}
  dimension created_at {}
}
// e_commerce.dataset.aml
Dataset e_commerce {
  ...
  models: [order_items, orders]
  relationships: [
    relationship(order_items.user_id > orders.id, true)
  ]

  dimension cohort_quantity_per_order {
    model: orders
    label: "Cohort Quantity per Order"
    type: "number"
    definition: @aql order_items 
      | sum(order_items.quantity) 
      | dimensionalize(orders.id)
    ;;
  }

  metric count_orders {
    label: "Count Orders"
    type: "number"
    definition: @aql count(orders.id);;
  }

  metric pot_orders {
    label: "% Orders"
    type: "number"
    definition: @aql (count_orders*1.0) / (count_orders | of_all(orders)) ;;
  }

  metric cumulative_percent_order_quantity {
    label: "Cumulative % Orders"
    type: "number"
    definition: @aql orders 
      | group(cohort_quantity_per_order)
      | sum(pot_orders) 
      | running_total(cohort_quantity_per_order) 
    ;;
  }
}
```

  </TabItem>
</Tabs>

## High-level flow 
1. **Dimensionalize the metric**:  We already have a `quantity` dimension in `order_items`,  and we’ll extract the same dimension for `orders` without making any changes upstream. This dimension will serve as the X-axis later on.
2. **Create `Count Orders` metric**: This metric will be used for the Y-Axis bar  
3. **Create percent of total metric**: This metric will be used to calculate cumulative percent.  
4. **Create nested aggregation and cumulative metric** : Once we have `Percent of Total` metric, we can use the `running_total` function to compute `Cumulative %` by running it on `Quanity per Order` dimension. This metric will be used for the second Y-Axis line

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/guides/aql-cus-ord-frequency/cus-ord-frequency-1.png" width="2479" height="2908" />
</div>

## Implementation 
### 1. Dimensionalize the metric 
Traditionally, in order to re-use an aggregation as a regular field within a model, the process requires pre-calculation in upstream modeling before bringing it to BI tool or either creating an additional Query Model at the BI layer. This constraint leads to a coupling between the BI and modeling layers.

In AQL, you can leverage `dimensionalize` along with cross-model calculation capability directly at the BI layer to bypass that constraint. In the definition of `cohort_quantity_per_order` below, `dimensionalize` helps perform `sum(orders_item.quantity)` expression to the specific grain of `orders` , without being coerced to a scalar value like other metrics. Due to this reason, we’re allowed to materialize this expression as dimension

```jsx
Dataset e_commerce {
  (...)
  
  dimension cohort_quantity_per_order {
    model: orders
    label: "Cohort Quantity per Order"
    type: "number"
    definition: @aql order_items 
      | sum(order_items.quantity) 
      | dimensionalize(orders.id)
    ;;
  }
}
```

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/guides/aql-cus-ord-frequency/cus-ord-frequency-3.png" width="576" height="249" />
</div>

### 2. Create `Count Orders` metric
This metric will be used for the Y-Axis bar to view the `Count Orders` of `Quantity per Order`

```jsx
Dataset e_commerce {
  (...)
  dimension cohort_quantity_per_order {...}

  metric count_orders {
    label: "Count Orders"
    type: "number"
    definition: @aql count(orders.id);;
  }

}
```

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/guides/aql-cus-ord-frequency/cus-ord-frequency-4.png" width="493" height="400" />
</div>

### 3. Create percent of total metric
Even though we don’t use [Percent of Total](/as-code/guides/aql-percent-of-total) directly for this use case, we still need this metric to define the `Cumulative % Orders` metric later on

```jsx
Dataset e_commerce {
  ...
  dimension cohort_quantity_per_order {...}
  metric count_orders {...}

  metric pot_orders {
    label: "% Orders"
    type: "number"
    definition: @aql (count_orders*1.0) / (count_orders | of_all(orders)) ;;
	}
}
```

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/guides/aql-cus-ord-frequency/cus-ord-frequency-5.png" width="520" height="401" />
</div>

### 4. Create cumulatively nested aggregation metric
This metric will be used to draw a percentage line on our combination chart. We’ll utilize running_total to calculate sum of `% Orders`

```jsx
Dataset e_commerce {
  ...
  dimension cohort_quantity_per_order {...}
  metric count_orders {...}
  metric _pot_orders {...}	

  metric cumulative_percent_order_quantity {
    label: "Cumulative % Orders"
    type: "number"
    definition: @aql orders 
      | group(cohort_quantity_per_order)
      | sum(orders.pot_orders) 
      | running_total(cohort_quantity_per_order) 
    ;;
  }
}
```

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/guides/aql-cus-ord-frequency/cus-ord-frequency-6.png" width="788" height="396" />
</div>

### 5. Bring it together 
<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/guides/aql-cus-ord-frequency/cus-ord-frequency-7.png" width="1501" height="1177" />
</div>
