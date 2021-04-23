---
title: "Model Field"
---

## Dimension

Dimension syntax defines the dimension of a data model. Dimension represents a column in a table or a calculation.

### Syntax

```jsx
dimension dimension_name {
	label: 'Dimension Label'
	type: 'text | number | date | datetime | truefalse'
	description: 'Field Description'
	hidden: true|false
	definition: @sql {{#SOURCE.column_name}};;
}
```

### Parameter definition

Parameter name      | Description
--------------      | ------------
dimension           | Create Dimension
label               | Specifies how the dimension will appear in the Ready-to-explore Dataset
type                | Specifies the data type you want to apply to the dimension (currently Holistics only support text/number/date/datetime/truefalse)
description         | Add dimension description
hidden              | Hides dimension from the Exploration interface of Dataset and Report
definition          | Determines how the dimension will be define or calculate

## Measure

Measure syntax defines the measure of a data model. Measure represents an aggregated dimension in a model.

### Example Syntax

```jsx
measure measure_name {
	label: 'Measure Name'
	type: 'number'
	definition: @sql count({{#SOURCE.column_name}});;
 }

measure measure_name {
	label: 'Measure Name'
	type: 'number'
	definition: @sql {{#SOURCE.column_name}};;
	aggregation_type: 'count'
 }
```

### Parameter definition

Parameter name      | Description
--------------      | ------------
measure            | Create measure
label               | Specifies how the measure will appear in the Ready-to-explore Dataset
type                | Specifies the data type you want to apply to the measure (currently Holistics only support number/date/datetime)
description         | Add dimension description
hidden              | Hides dimension from the Exploration interface of Dataset and Report
definition          | Determines how the dimension will be define or calculate