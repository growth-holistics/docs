---
title: "AML Constant"
description: "This document describes how to use AML Constant to declare and reuse values across an AML project"
sidebar_label: "AML Constant"
---

## Introduction

An AML constant allows you to specify a value that can be reused throughout a project.

- Once a constant is declared, user can not change its value through reassignment (it is immutable)
- Cannot declare same name constant in the same scope (i.e. AML modules and functions)

## Syntax

There are two equivalent ways to declare a new constant. You can declare the constant using the `const` keyword without explicit [type](/as-code/aml/types):

```tsx
const <constant-name> = <expression>
```

or you can explicitly declare the constant’s type

```tsx
<constant-type> <constant-name> = <expression>
```

In the first case, the type of const variable is **automatically inferred** from its value.

## Example usages

### Basic types

```tsx
const a = 'hello' // a's type is String
const b = 2 // b's type is Number

// Explicit type declaration
String c = 'world'
Number d = 2.5 + b // 4.5
Int e = 3
```

### Lists and dictionaries

- Declare with `const` keyword

```jsx
// AML list
const models = ['users', 'countries', 'orders']
// access to list's elements
models(0) // 'users'
models(1) // 'countries'
models(2) // 'orders'

// AML dictionary
const modelDict = {
	users: 'users'
	countries: 'countries'
	orders: 'orders'
}
// access to dictionary's elements
modelDict('users') // 'users'
modelDict('countries') // 'countries'
modelDict('orders') // 'countries'
```

- Explicit type

```jsx
// AML list
List<String> models = ['users', 'countries', 'orders']
// access to list's elements
models(0) // 'users'
models(1) // 'countries'
models(2) // 'orders'

// AML dictionary
Dict<String, String> modelDict = {
	users: 'users'
	countries: 'countries'
	orders: 'orders'
}
```

### Object types

```jsx
const my_filter = FilterBlock { // my_filter's type is FilterBlock
  type: 'field'
  label: 'User role'
  source: FieldFilterSource {
    dataset: 'tenant_user'
    field: ref('public_users', 'role')
  }
}

const my_dashboard_1 = Dashboard {
	...
	block f1: my_filter // reuse my_filter in multiple dashboards
	...
}

Dashboard my_dashboard_2 {
	...
	block f2: my_filter // reuse my_filter in multiple dashboards
	...
}

Model extended_users = users.extend({
	label: 'Extended users'
	measure count {
    label: 'count'
    type: 'number'
    definition: @aql sum(extended_users.id) ;;
  }
}

// equivalent to
const extended_users2 = users.extend({
	label: 'Extended users'
	measure count {
    label: 'count'
    type: 'number'
    definition: @aql sum(extended_users.id) ;;
  }
}
```

## Use-cases
- Define a set of variables and reuse them in multiple places
- [Build a Dashboard with Multiple Similar Charts](/docs/canvas-dashboard/build-similar-dashboards)

### Define global SQL definitions and reuse them in multiple data models

Let's say that you define a dimension called `price_category` using SQL in one data model. As you work on other data models, you notice that the same SQL definition is also needed. With AML Constant, you can declare the SQL definition as a const within a separate AML file, and then reuse it in any relevant data models in your AML project. This will help reduce code duplication, and eliminate the need to update multiple piece of code.

```jsx

// Create a `reused_dim_definitions.aml` in your AML project and declare a SQL definition as const

// highlight-next-line
const price_category_sql = @sql select 
	case when price >= 3000 then 'Expensive' 
	else 'Cheap' end as price_category;;

// In order.model.aml
DataModel order {
	// ...
	table_name: 'ecommerce_orders'
	data_source_name: 'ecommerce'
	dimension price_category {
		label: "Price Category"
		type: "text"
		hidden: false
		// highlight-next-line
		definition: price_category_sql
	}
}

// In order_item.model.aml
DataModel order_item {
	// ...
	table_name: 'ecommerce_order_items'
	data_source_name: 'ecommerce'
	dimension price_category {
		label: "Price Category"
		type: "text"
		hidden: false
		// highlight-next-line
		definition: price_category_sql
	}
}
```
