---
title: "Factless Fact Models Pattern"
description: "Learn how to use factless facts for event tracking and many-to-many relationships"
sidebar_label: "Factless Facts"
---

## What are Factless Fact Models?

Factless fact models contain only dimension keys (foreign keys) and no numeric measures. They're used to track relationships or events where you're interested in "did it happen?" rather than "how much?".

---

## When to Use Factless Facts

**Type 1: Event Tracking**
- Recording attendance (no measure, just presence)
- Tracking clicks without values
- Logging access events

**Type 2: Many-to-Many Bridge**
- Products ↔ Tags
- Students ↔ Courses
- Users ↔ Groups

---

## Type 1: Event Tracking

Track that something happened, without measuring anything.

```aml
// fct_student_attendance.model.aml
Model fct_student_attendance {
  type: 'table'
  table_name: 'school.attendance'

  dimension student_id {
    label: 'Student ID'
    type: 'number'
    hidden: true
  }

  dimension class_id {
    label: 'Class ID'
    type: 'number'
    hidden: true
  }

  dimension date {
    label: 'Date'
    type: 'date'
  }

  // No numeric measures, just count presence
  measure attendance_count {
    label: 'Attendance Count'
    type: 'number'
    definition: @sql {{ student_id }};;
    aggregation_type: 'count'
  }
}
```

**Use case:** "How many classes did each student attend?"

---

## Type 2: Many-to-Many Bridge

Connect two dimensions that have a many-to-many relationship.

```aml
// bridge_product_tags.model.aml (factless fact)
Model bridge_product_tags {
  type: 'table'
  table_name: 'ecommerce.product_tags'

  dimension product_id {
    label: 'Product ID'
    type: 'number'
    hidden: true
  }

  dimension tag_id {
    label: 'Tag ID'
    type: 'number'
    hidden: true
  }
}

// dim_products.model.aml
Model dim_products {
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
}

// dim_tags.model.aml
Model dim_tags {
  dimension id {
    label: 'Tag ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension name {
    label: 'Tag'
    type: 'text'
  }
}

// Dataset with bridge table
Dataset product_tags_analysis {
  models: [dim_products, bridge_product_tags, dim_tags]

  relationships: [
    relationship(bridge_product_tags.product_id > dim_products.id, true),
    relationship(bridge_product_tags.tag_id > dim_tags.id, true)
  ]
}
```

**Structure:**
```
[dim_products] ←─ [bridge_product_tags] ─→ [dim_tags]
                      (Factless Fact)
```

**Use case:** "Show all products tagged as 'bestseller'" or "How many tags does each product have?"

---

## Benefits

- ✅ Enables many-to-many relationships in Holistics
- ✅ Tracks events without measures
- ✅ Flexible for future metric additions
- ✅ Clear separation of concerns

---

## Example Query

```aql
// Find all products with the "bestseller" tag
explore {
  dimensions {
    dim_products.name
  }
  filters {
    dim_tags.name = 'bestseller'
  }
}

// Count tags per product
explore {
  dimensions {
    dim_products.name
  }
  measures {
    count(bridge_product_tags.tag_id)
  }
}
```

---

## Additional Resources

- [Back to Overview](/docs/modeling-patterns)
- [Star Schema](/docs/modeling/modeling-patterns/star-schema)
- [Galaxy Schema](/docs/modeling/modeling-patterns/galaxy-schema)
