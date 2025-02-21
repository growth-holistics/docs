---
title: "High-level Guide (Looker to Holistics)"
description: "A comprehensive guide on how to migrate from Looker to Holistics"
---

## Overview

This guide provides a high-level overview of migrating from Looker to Holistics, covering project organization and the step-by-step migration process.

## Concept Mapping

| Looker | Holistics |
|--------|-----------|
| View (.view) | Model (.model.aml) | 
| Model (.model) | Collection of Dataset (.dataset.aml) | 
| Dimension | Dimension | Field for grouping and filtering |
| Measure | Measure or Metric | 
| Explore | Dataset (.dataset.aml) | 

## Project Structure

In Holistics, we organize analytics code into a clear folder structure:

```
📁 project/
  📁 models/              # Similar to Looker views
    📁 tables/           # Table-based models
      📄 orders.model.aml
      📄 users.model.aml
    📁 queries/          # Derived table models
      📄 active_users.model.aml
      
  📁 datasets/           # Similar to Looker explores
    📄 ecommerce.dataset.aml
    📄 marketing.dataset.aml
    
  📁 dashboards/         # Dashboard definitions
    📄 sales.page.aml
    📄 performance.page.aml
```

For more details on project organization, see our [Project Structure documentation](/docs/development/project).

## Migration Steps

:::info High-level Flow

1. **Environment Setup**
   - Set up Holistics project
   - Configure data sources
   - Plan migration strategy

2. **Migration Views, Models, and Explores**
   - Views → Models
     - [View Migration Guide](/docs/from-others/looker-migration/views-migration)
     - [Dimension Migration Guide](/docs/from-others/looker-migration/dimension-migration)
     - [Measure Migration Guide](/docs/from-others/looker-migration/measure-migration)
   
   - Models & Explores → Datasets
     - [Model Migration Guide](/docs/from-others/looker-migration/model-migration)
     - [Explore Migration Guide](/docs/from-others/looker-migration/explore-migration)

3. **Migrate Dashboards**
   - Migrate dashboards (will update later)

:::

### 1. Prepare Your Environment
1. Set up your Holistics project
2. Configure your data sources
3. Plan your model and dataset organization

### 2. Migrate Views to Models

In Looker, business logic starts with Views (.view files):
```tsx
# orders.view.lkml
view: orders {
  sql_table_name: public.orders ;;
  
  dimension: order_id {
    primary_key: yes
    sql: ${TABLE}.id ;;
  }
  
  measure: total_amount {
    type: sum
    sql: ${amount} ;;
  }
}
```

In Holistics, this becomes a Model (.model.aml file):
```tsx
// models/tables/orders.model.aml
Model orders {
  type: 'table'
  data_source_name: 'warehouse'
  table_name: 'public.orders'
  
  dimension order_id {
    type: 'number'
    definition: @sql {{ #SOURCE.id }};;
  }
  
  measure total_amount {
    type: 'number'
    definition: @sql sum({{ amount }});;
  }
}
```

Follow the [Views Migration Guide](/docs/from-others/looker-migration/views-migration) for detailed steps.

### 3. Migrate Models and Explores to Datasets

In Looker, explores are defined in model files that join multiple views:
```tsx
# ecommerce.model.lkml
connection: "warehouse"

explore: orders {
  join: users {
    sql_on: ${orders.user_id} = ${users.id} ;;
    relationship: many_to_one
  }
  join: products {
    sql_on: ${orders.product_id} = ${products.id} ;;
    relationship: many_to_one
  }
}
```

In Holistics, this becomes a Dataset that combines multiple models:
```tsx
// datasets/ecommerce.dataset.aml
Dataset ecommerce {
  models: [orders, users, products]
  
  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(orders.product_id > products.id, true)
  ]
}
```

Follow the [Model Migration Guide](/docs/from-others/looker-migration/model-migration) and [Explore Migration Guide](/docs/from-others/looker-migration/explore-migration) for details.

### 4. Configure Access Control

In Looker, access control is defined in LookML:
```tsx
access_grant: sales_team {
  user_attribute: department
  allowed_values: ["sales"]
}
```

In Holistics, permissions are managed through the UI:
- Resource Access Control ([Dataset](/docs/datasets#share-dataset) and [Dashboard](/docs/permission-system#dashboard-level-permission))
- [Role-level Perrmission](/docs/access-control/row-level-permission) 
- [Column level permission](/docs/access-control/column-level-permission) 

See our [Permission System documentation](/docs/permission-system) for details.

### 5. Migrate Dashboards

After your models and datasets are set up:

1. Recreate your Looker dashboards in Holistics
2. Set up dashboard schedules (equivalent to Looker datagroups)
3. Configure drill-downs and actions

## Best Practices

1. **Organize by Domain**
   - Group related models in the same folder
   - Create datasets around business domains

2. **Consistent Naming**
   - Keep similar naming conventions from Looker where possible
   - Follow Holistics' recommended naming patterns

3. **Documentation**
   - Document your models and datasets
   - Include business context and usage notes

4. **Testing**
   - Test each component after migration
   - Compare results with Looker
   - Validate business logic

## Additional Resources

- [Project Structure](/docs/development/project)
- [Development Workflow](/docs/development/dev-workflow)
- [AML Documentation](/as-code/aml)
- [Permission System](/docs/permission-system) 