---
title: "AML Quick Reference"
---

<table align="center" class="aml_quick_reference_table">
    <tr>
        <td align="left"><b>AML Dataset File</b></td>
        <td align="left"><a href="#dataset-file">Jump to example</a></td>
        <td align="left"><a href="../as-code/aml/dataset">Go to Reference Page</a></td>
    </tr>
    <tr>
        <td align="left"><b>AML Field File</b></td>
        <td align="left"><a href="#field-file">Jump to example</a></td>
        <td align="left"><a href="../as-code/aml/field">Go to Reference Page</a></td>
    </tr>
    <tr>
        <td align="left"><b>AML Model File</b></td>
        <td align="left"><a href="#model-file">Jump to example</a></td>
        <td align="left"><a href="../as-code/aml/model">Go to Reference Page</a></td>
    </tr>
     <tr>
        <td align="left"><b>AML Relationship File</b></td>
        <td align="left"><a href="#relationship-file">Jump to example</a></td>
        <td align="left"><a href="../as-code/aml/relationship">Go to Reference Page</a></td>
    </tr>
</table>

## Dataset File

### Dataset Syntax Example

```jsx
import '../models/base-model/users.model.aml' { users }
import '../models/base-model/orders.model.aml' { orders } 

Dataset raw_ecommerce {
  label: 'Raw Ecommerce'
  description: "This Dataset is about Ecommerce data nha"
	owner: 'khai@holistics.io'
  
  data_source_name: 'demodb'

  models: [
    users,
    orders
  ]

relationships: [
  // define relationship between orders and users is many to one
  rel(rel_expr: orders.user_id > users.id, active: true, direction: 'two_way')
]
}
```
## Field File

### Measure Syntax Example 

```jsx
measure measure_name {
	label: 'Measure Name'
	type: 'number' | 'date' | 'datetime'
	definition: @sql count( {{ dimension }} );;
 }

measure measure_name {
	label: 'Measure Name'
	type: 'number | date | datetime'
	definition: @sql {{ dimension }};;
	aggregation_type: 'count' | 'count distinct' | 'sum' | 'avg' | 'max' | 'min'
 }
```

### Dimension Syntax Example 

```jsx
dimension dimension_name {
	label: 'Dimension Label'
	type: 'text' | 'number' | 'date' | 'datetime' | 'truefalse'
	description: 'Field Description'
	hidden: true|false
	definition: @sql {{ dimension }};;
}
```

## Model File 

### Table Model Syntax Example 


```jsx
Model users {
  type: 'table'
  label: "Users"
  data_source_name: 'bigquery_dw'
  table_name: 'users'

  dimension id {
    label: 'ID'
    type: 'number'
    hidden: false // optional
    definition: @sql {{#SOURCE.id}};; // optional
  }

  dimension email {
    label: 'Email'
    type: 'number'
    // without "definition", it automatically uses the same column name as the dimension name ('email')
  }

  measure user_count {
    type: 'number'
    label: 'Count Users'
    definition: @sql count({{#SOURCE.id}});;
  }
}
```

### Query Model Syntax Example 

```jsx
// import cities model and countries model to this file 

import '../base-model/cities.model.aml' {cities}
import '../base-model/countries.model.aml' {countries}

Model location {
  type: 'query'
  label: 'Location'
  data_source_name: 'demodb'
  models: [cities, countries]
  
  query: @sql 
    select {{ #ci.id }} as city_id
        , {{ #ci.name }} as city_name
        , {{ #co.code }} as country_code
        , {{ #co.name }} as country_name
        , {{ #co.continent_name }}
    from {{ #cities as ci }}
      left join {{ #countries as co }} on {{ #co.code }} = {{ #ci.country_code }};;

  
  dimension city_id {
    label: 'City Id'
    type: 'number'
  }

  dimension city_name {
    label: 'City Name'
    type: 'text'
  }

  dimension country_code {
    label: 'Country Code'
    type: 'text'
  }

  dimension country_name {
    label: 'Country Name'
    type: 'text'
  }

  dimension continent_name {
    label: 'Continent Name'
    type: 'text'
  }

}
```

## Relationship File

### Full-form Relationship Syntax Example



```jsx

// Relationship full form defined in dataset file
RelationshipConfig {
    rel: Relationship { 
    type: 'many_to_one'
    from: ref('products','merchant_id')
    to: ref('merchants','id') 
    }
    active: true
    direction: 'two_way'
},

// Relationship defined in model file
Relationship relationship_name {
  type: 'many_to_one'
  from: ref('orders', 'user_id')
  to:  ref('users', 'id')
}

```

### Short-form Relationship Syntax Example

#### Many to One relationship:
```jsx

// Relationship short form defined in dataset file, relationship type > is many_to_one
rel(rel_expr: orders.user_id > users.id, active: true, direction: 'two_way')

```
#### One to One relationship:

```jsx
// Relationship short form defined in dataset file, relationship type - is one_to_one
rel(rel_expr: users.id - accounts.user_id, active: true, direction: 'two_way')

```








