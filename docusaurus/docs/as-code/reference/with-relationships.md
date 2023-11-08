---
title: 'with_relationships'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition

```jsx
with_relationships(measure, relationship1, relationship2, [,...])
```
:::note
`with_relationships` can only received the relationships that are already defined in the dataset.
:::
Specifies  existing relationships that are used to calculate a specific measure. 

This function comes into handy when you have 2 tables that are linked by more than one relationship, and only one of them can be activated to avoid [ambiguous path](/docs/relationships-in-dataset.md#ambiguity-in-join-paths). In such cases, `with_relationships` can be used to decide which relationships to activate during the execution

## Parameters
 Param | Definition | 
| --- | --- | 
| `measure` | A measure that you want to override the relationships. |
| `relationship` | The defined relationship(s) to be retrieved. |

## Return values
`measure` with the specified relationships.

---
## Examples
Consider the scenario where we have two facts models `order_items` and `shippings`, both connected to the dimension models `products`, `orders`, and `countries`. 

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/relationship/with_relationships_example.png" width="700" height="560"></img>
</div>


In order to avoid ambiguous paths, for `order_items` relationships, we can only activate one link between `order_items` and `products`, and deactivate the other links.  While deactivating these relationships, we still need to keep those definitions in order to reuse it in `with_relationships`. 

```jsx
Dataset e_commerce {
  (...)
  
  relationships: [
    // shippings relationships
    relationship(shippings.product_id > products.id, true),
    relationship(shippings.order_id > orders.id, true),
    relationship(shippings.country_id > countries.id, true),
    
    // order_items relationships
    relationship(order_items.product_id > products.id, true),
    relationship(order_items.order_id > orders.id, false), //deactivate 
    relationship(order_items.country_id > countries.id, false) //deactivate 
  ]
}
```

Then override the deactivated relationships in the measure/metric definition using `with_relationships`. We can also omit the link from `order-items`-`products` since we already activate it in the dataset. 

  ```jsx
  Model order_items {
    (...)
    
    measure total_sales {
      label: 'Total Sales'
      type: 'number'
      definition: @aql 
        sum(order_items.revenue) | 
        with_relatonships(
          // You can omit the first relationship as it is already activated in the dataset
          // order_items.product_id > products.id,
          order_items.order_id > orders.id,
          order_items.country_id > countries.id,
        )
      ;;
    }
  }
  ```

