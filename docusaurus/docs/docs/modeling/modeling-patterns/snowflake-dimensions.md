---
title: "Snowflake Dimensions Pattern"
description: "Learn how to implement snowflake dimensions with normalized dimension hierarchies"
sidebar_label: "Snowflake Dimensions"
---

## What are Snowflake Dimensions?

A snowflake dimension is a set of normalized tables for a single business entity. Instead of storing all attributes in one denormalized table, you create a chain of related dimension tables, forming a snowflake-like structure when visualized.

For example, products can be classified by category and subcategory. In a snowflake design:
- Products are assigned to subcategories
- Subcategories are assigned to categories

This creates a hierarchy: **Product → Subcategory → Category**

**Conceptual Visual:**
```
                    [dim_categories]
                           ↑
                  [dim_subcategories]
                           ↑
    [fct_sales] ─→  [dim_products]
       (Fact)           (Dim)
```

If you imagine the normalized dimension tables positioned outwards from the fact table, they form a snowflake design - hence the name.

---

## Snowflake vs Star: Key Trade-offs

### Snowflake Design (Normalized)
**Pros:**
- ✅ Avoids data redundancy
- ✅ Easier to maintain when hierarchy attributes change
- ✅ Clearer logical data model

**Cons:**
- ❌ More tables to manage in Holistics
- ❌ Longer relationship chains (potential performance impact)
- ❌ More complex for report authors
- ❌ Cannot create hierarchies spanning multiple tables

### Star Design (Denormalized)
**Pros:**
- ✅ Simpler model with fewer tables
- ✅ Faster queries (fewer joins)
- ✅ Easier for report authors
- ✅ Can create hierarchies within a single table

**Cons:**
- ❌ Redundant data storage (e.g., category name repeated for every product)
- ❌ Potentially larger model size

**Recommendation:** In Holistics, we generally recommend **denormalized (star) dimensions** for better usability and performance, unless you have specific reasons to normalize.

## Implementation Example: Product Hierarchy

Let's implement a snowflake dimension for products with category and subcategory classifications.

### Normalized (Snowflake) Approach

```aml title="dim_products.model.aml"
Model dim_products {
  type: 'table'
  table_name: 'products'

  dimension id {
    label: 'Product ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension name {
    label: 'Product Name'
    type: 'text'
  }

  dimension subcategory_id {
    label: 'Subcategory ID'
    type: 'number'
    hidden: true
  }  // FK to subcategories
}
```

```aml title="dim_subcategories.model.aml"
Model dim_subcategories {
  type: 'table'
  table_name: 'product_subcategories'

  dimension id {
    label: 'Subcategory ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension name {
    label: 'Subcategory'
    type: 'text'
  }

  dimension category_id {
    label: 'Category ID'
    type: 'number'
    hidden: true
  }  // FK to categories
}
```

```aml title="dim_categories.model.aml"
Model dim_categories {
  type: 'table'
  table_name: 'product_categories'

  dimension id {
    label: 'Category ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension name {
    label: 'Category'
    type: 'text'
  }
}
```

```aml title="snowflake_dataset.dataset.aml"
// Dataset with snowflake product dimensions
Dataset product_sales {
  models: [fct_sales, dim_products, dim_subcategories, dim_categories]

  relationships: [
    // Fact to product
    relationship(fct_sales.product_id > dim_products.id, true),

    // Product hierarchy chain (snowflake)
    relationship(dim_products.subcategory_id > dim_subcategories.id, true),
    relationship(dim_subcategories.category_id > dim_categories.id, true)
  ]
}
```

**Result:** Users can analyze sales by category and subcategory, even though sales records only directly link to products.

**Limitations:**
- ❌ Cannot create a drill-down hierarchy (Category → Subcategory → Product) across multiple tables
- ❌ Report authors see three separate product-related tables
- ❌ Longer relationship filter chains may impact performance


---

## Recommended: Denormalized (Star) Approach

For most use cases in Holistics, we recommend combining the snowflake tables into a single denormalized dimension table.

### Denormalized Product Dimension

```aml title="dim_products.model.aml"
Model dim_products {
  type: 'table'
  table_name: 'products'

  dimension id {
    label: 'Product ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension name {
    label: 'Product Name'
    type: 'text'
  }

  dimension subcategory {
    label: 'Subcategory'
    type: 'text'
  }

  dimension category {
    label: 'Category'
    type: 'text'
  }
}
```

### Benefits of Denormalization

**1. Simpler Model**
- Only one product table for report authors to understand
- Fewer relationships to manage

**2. Better Performance**
- Faster queries (no additional joins needed)
- Shorter relationship chains

**3. Hierarchies Supported**
You can create a drill-down hierarchy within a single table:

```aml
dimension category {
  label: 'Category'
  type: 'text'
  drill_fields: [subcategory, name]  // Category → Subcategory → Product
}
```

**4. Easier Data Exploration**
Users can directly group by category or subcategory without understanding the underlying relationships.

### Trade-off: Redundant Data

The main downside is data redundancy - if a category name changes, you need to update multiple product records instead of one category record. However, dimension attributes typically change infrequently, making this an acceptable trade-off for improved usability and performance.

---

## When Should You Use Snowflake Dimensions?

Despite the recommendation to denormalize, there are valid scenarios for keeping snowflake dimensions:

### 1. Source Data is Already Normalized
If your source database uses normalized tables and you're using Holistics models directly on top (without a transformation layer), you may need to work with the snowflake structure as-is.

### 2. Very Large Dimension Tables
For dimensions with millions of rows, storing redundant denormalized data could significantly increase storage size. Normalization may be necessary.

### 3. Frequently Changing Hierarchy Attributes
If category names or hierarchy attributes change often, and you need a single source of truth, normalized tables make updates easier.

### 4. Shared Across Many Facts
If the dimension hierarchy is used by many different fact tables, normalization ensures consistency and easier maintenance.

### Decision Framework

| Factor | Snowflake (Normalized) | Star (Denormalized) |
|--------|----------------------|---------------------|
| Model simplicity | ❌ More complex | ✅ Simpler |
| Query performance | ⚠️ Potentially slower | ✅ Faster |
| Hierarchy support | ❌ Not supported | ✅ Supported |
| Data redundancy | ✅ None | ❌ Some redundancy |
| Dimension updates | ✅ Easier | ⚠️ More updates needed |
| Storage size | ✅ Smaller | ❌ Larger (for big dims) |

**Bottom line:** Choose denormalized (star) by default. Only use snowflake if you have compelling reasons related to storage, data freshness, or source system constraints.

---

## Additional Resources

- [Back to Overview](/docs/modeling-patterns)
- [Star Schema](/docs/modeling/modeling-patterns/star-schema)
- [Galaxy Schema](/docs/modeling/modeling-patterns/galaxy-schema)
