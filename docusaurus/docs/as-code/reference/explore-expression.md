---
title: 'Explore Expressions'
---

Explore expressions are expressions that represent a Holistics [Explore](/docs/how-data-exploration-works).

### Structure
```jsx
explore {
    dimensions {
        dimension1,
        dimension2
        ...
    }
    measures {
        measure1,
        measure2
        ...
    }
    filters { //optional
        logical_expression1,
        logical_expression2
        ...
    }
    relationships { // optional
        relationship1,
        relationship2
        ...
    }
}
```

### Examples

```jsx
explore {
    dimensions {
        merchants.name
    }

    measures {
        count_merchants_products: count(products.id) | with_relationships(products.merchant_id > merchants.id),
        count_products_bought: count(products.id)
    }

    filters {
        merchants.name == "John"
    }
}
```