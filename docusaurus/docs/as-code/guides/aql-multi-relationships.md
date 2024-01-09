---
title: "Multi Relationship Use Case"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info
This is part of our beta expression language AQL. [Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533). [Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Introduction

There may be instances when you need to disable certain relationships within your Dataset to avoid [ambiguities in the join path](/docs/relationships-in-dataset#ambiguity-in-join-paths). Yet, there are a lot of cases where the disabled relationships are required to compute a metric.

For clarity on these scenarios, please refer to the two examples provided below.

## Example 1: Role-playing Dimension

### What is Role-playing Dimension

In Star Schema design, a **role-playing dimensions** are dimensions that are used more than once in a fact table, each time with a different meaning or role.

In Holistics, this design can be imitated by creating multiple relationships between two tables. for example, in an Ecommerce company, the date dimension model has three relationships to the `Orders` facts. The same dimension table can be used to filter the facts by order date, delivery date, or cancelled date.

![Role Playing Dim Date Orders](https://cdn.holistics.io/docs/v4/amql/muilti-relationships/role-playing-dim-date-orders.png)

While this design is possible, it's important to understand that there can only be one active relationship between two Holistics models. All remaining relationships must be disabled to make this Dataset not being ambiguous. 

Having a single active relationship means there is a default filter propagation from `date` dim model to `orders` fact model. In this instance, the active relationship is set to the most common filter that is used by reports, which is the `Date → Orders Created Date` and what you can only answer is how many orders has been created (instead of how many orders that has been `delivered` or `cancelled`)

### How to overcome this problem

There are 2 possible approaches for you to handle this situation

#### Approach 1: Use `with_relationship()` function to define AQL Metrics

The method is to handle inactive relationship is to use a function in AQL called `with_relationship()` ([Learn more here](docs/as-code/reference/with-relationships.md)). The function literally telling Holistics that for this expression, use this relationship, even if it is inactive.

Let’s say that we want to understand how many Orders have been delivered, cancelled, refunded, you can create the measure as below

```tsx
Dataset role_playing_dim {
  models: [
    fct_orders,
    dim_dates
  ]
  relationships: [
    relationship(fct_orders.created_at > dim_dates.date, true),
    relationship(fct_orders.cancelled_at > dim_dates.date, false),
    relationship(fct_orders.delivered_at > dim_dates.date, false),
    relationship(fct_orders.refunded_at > dim_dates.date, false)
  ]

	// AQL Metrics
	metric total_created_orders { 
		label: 'Total Created Orders'
		type: 'number'
		definition: @aql fct_orders | count(fct_orders.id);;
	}
	
	metric total_delivered_orders {
		label: 'Total Delivered Orders'
		type: 'number'
		definition: @aql 
			fct_orders 
			  | count(fct_orders.id)
			  | with_relationships(fct_orders.delivered_at > dim_dates.date)
		;;
	}

	metric total_cancelled_orders {
		label: 'Total Cancelled Orders'
		type: 'number'
		definition: @aql 
			fct_orders 
			  | count(fct_orders.id)
			  | with_relationships(fct_orders.cancelled_at > dim_dates.date)
		;;
	}
	
	metric total_refunded_orders {
		label: 'Total Refunded Orders'
		type: 'number'
		definition: @aql 
			fct_orders 
			  | count(fct_orders.id)
			  | with_relationships(fct_orders.refunded_at > dim_dates.date)
		;;
	}
}
```

And then when you use these metrics altogether, you will get the Result like below

```tsx
explore {
	dimensions {
		dim_dates.date
	}
	measures {
		total_created_orders,
		total_delivered_orders,
		total_cancelled_orders,
		total_refunded_orders
	}
}
```

![Chart Role Playing Dim](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/v4/amql/muilti-relationships/chart-role-playing.png)

#### Approach 2: Duplicate Date Dim model into multiple Dim Models

There are limitations with the first approach (using `with_relationship()` function) 

- For users who’re not familiar with AQL (especially non-technical users), they cannot solely rely on the Dataset Explore to do calculation for the inactive relationships.
- With only 1 active relationship path between `date` and `orders`, it’s not possible to simultaneously filter `orders` by different types of dates. For example, you can’t produce a report that tells the **Total Orders** where **Created Date is in June** and the **Delivered Date is in July**.

To overcome these limitations, another approach you can consider creating a dimension-type table for each role-playing instance.

![Separate Date Dim](https://cdn.holistics.io/docs/v4/amql/muilti-relationships/separate-into-dim.png)

## Example 2: Fact Constellation Schema Design

### What is Fact Constellation Schema?

Fact Constellation Schema is also known as Galaxy Schema that further divides Star Schema in small Star Schema(s) where there are more than one Fact Tables and Reusable dimension to connect multiple Fact Tables.

For example, you could have a fact table for `orders` and another fact table for `inventory`, both linked to the same dimension tables for `products`, `dates`. 

In Holistics, in order for this Dataset to be functional without facing the ambiguous error, you would have to disable 1 relationship from dim to fact. For example, in this case, I will disable the relationship from Products to Inventory

![Fact Constellation Schema](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/v4/amql/muilti-relationships/fact_constellation_schema.png)

With this relationship setup, you’re unable to find out what are the Total Quantity Available for a specific product just by using the Drag and Drop in the Dataset Explore because the direct relationship between Products and Inventory is inactive. 

This implies that, in the Dataset Explore, when you use the combination of Product Name and Sum of Quantity Available, instead of the filtering direction goes from `Products → Inventory`, it will go from `Products → Orders → Dates → Inventory` which is analytically incorrect.

### What is the solution?

What is you want to build a Report that tells

- Total Quantity Available by Product
- Total GMV by Product
- Filtered by Month

One of the solution can be done here is to use `with_relationship()` in the context of the metric Total Quantity Available by Product

```tsx
Dataset galaxy_schema {
  models: [
    fct_inventory,
    dim_products,
    fct_orders,
    dim_dates
  ]
  relationships: [
    relationship(fct_orders.product_id > dim_products.id, true),
    relationship(fct_inventory.product_id > dim_products.id, false),
    relationship(fct_orders.created_at > dim_dates.date, true),
    relationship(fct_inventory.created_at > dim_dates.date, true)
  ]

  // AQL Metrics here
  metric total_available_products {
    label: 'Total Avaiable Quantity Product'
    type: 'number'
    definition: @aql 
      fct_inventory 
        | sum(fct_inventory.quantity_avaiable) 
        | with_relationships(fct_inventory.product_id > dim_products.id) 
      ;;
  }
}
```

And then when using it in the Dataset Explore to build the report, you will get the Result like below

```tsx
explore {
	dimensions {
		dim_products.name
	}
	measures {
		total_available_products,
		total_gmv_by_products: sum(fct_orders.item_values)
	}
	filters {
		dim_dates.date matches @(last 6 months)
	}
}
```

![Result Fact Constellation Schema](https://cdn.holistics.io/docs/v4/amql/muilti-relationships/result_fact_constellation_schema.png)