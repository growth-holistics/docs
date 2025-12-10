---
title: "Dynamic Currency Conversion"
description: "Learn how to let users view metrics in different currencies using parameter fields"
sidebar_label: "Dynamic Currency Conversion"
slug: "/docs/modeling/dynamic-metric-definition/dynamic-currency-conversion"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Expression](/as-code/reference/expression)
:::

## Introduction

Dynamic currency conversion allows users to view revenue and other monetary metrics in their preferred currency. Instead of creating separate metrics for each currency, you can use parameter fields to let users switch currencies on-the-fly from a dashboard filter.

<figure class='video-container'>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/XpKeox-WUmk?si=A07c9HXFO1ku7iMm&autoplay=1&mute=1&loop=1&playlist=XpKeox-WUmk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## Example: Multi-Currency Revenue Display

Suppose you have an international e-commerce platform and want users to view revenue in their preferred currency (MYR, USD, or THB).

### Step 1: Create a Currency Parameter Model

```aml title="currency_param.model.aml"
Model currency_param {
  type: 'query'
  label: 'Currency Parameter'
  data_source_name: 'your_datasource'

  query: @sql select 1 ;;

  //highlight-start
  param currency {
    label: 'Display Currency'
    type: 'text'
    allowed_values: ['USD', 'MYR', 'SGD', 'THB', 'VND', 'AUD']
  }
  //highlight-end
}
```

### Step 2: Define Dynamic Metric with Currency Conversion

Add the parameter model to your dataset and create a metric that switches calculation based on the selected currency.

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  label: 'Ecommerce'
  data_source_name: 'your_datasource'

  models: [orders, currency_param]

  // Base metric in original currency
  metric gmv {
    label: 'GMV (Original Currency)'
    type: 'number'
    definition: @aql sum(orders.value) ;;
  }

  //highlight-start
  // Dynamic metric that converts to selected currency
  metric gmv_converted {
    label: 'GMV (Converted)'
    type: 'number'
    definition: @aql case(
      when: 'USD' in currency_param.currency, then: gmv * 1,
      when: 'MYR' in currency_param.currency, then: gmv * 4.47,
      when: 'SGD' in currency_param.currency, then: gmv * 1.35,
      when: 'THB' in currency_param.currency, then: gmv * 35.5,
      when: 'VND' in currency_param.currency, then: gmv * 25450,
      when: 'AUD' in currency_param.currency, then: gmv * 1.57
    ) ;;
    // the above conversion rate might be adjusted in the future
  }
  //highlight-end
}
```

### Step 3: Create Dashboard Currency Selector

1. Add a dashboard filter linked to `currency_param.currency`
2. Configure the filter as single-select (since the case statement expects one value)
3. Set a default value (e.g., 'USD') to ensure the metric always has a valid calculation

Users can now switch between currencies, and the revenue metric will automatically display values in their selected currency.

## See Also

- [Dynamic Metric Conditions](./dynamic-metric-condition) - For filtering metrics
- [What-If Analysis](./what-if-analysis) - For scenario modeling with numeric inputs
- [Parameter Fields](/docs/modeling/param-fields)
