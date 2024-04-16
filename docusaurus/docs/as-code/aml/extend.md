---
title: "AML Extend"
description: "This document describes how to use AML Extend to enhance reusability in Holistics projects"
sidebar_label: "AML Extend"
---

## Introduction

As your Holistics project grows in size and complexity, you’ll likely encounter situations where it’s useful to define and extend new analytics logic based on existing ones to reduce duplication. 

Here are some situations where having a reusability mechanism makes sense:

- Implementing role-playing dimensions.
- Adapting existing data models, datasets and dashboards for different purposes with slight modifications (users in different geographical locations may want the same data represented in different currencies).
- Defining a set of base models, datasets, dashboards and let different teams extend and build upon them.
- Sharing best practices and design patterns across your data organization.

## What is AML Extend?

AML Extend is a function that is applied on an analytics object to produce a new object that takes on the original properties.

We make a distinction between two types of objects when using AML Extend:

- **Base objects:** analytics objects in Holistics that you want to extend from.
- **Extending objects:** analytics objects that are extending from base objects.

AML Extend has several benefits for reusability:

- When you make changes to the base objects, they will be propagated to all extending objects.
- You can add new properties in the extending objects that do not exist in the base objects.
- You can modify properties that the extending objects inherit from the base objects, without modifying the original properties.

## How to use AML Extend?

You can extend an object and define additional metrics or measures. You can also override existing dimensions or measures in the extending objects.

```tsx
Model users {
	dimension id {}	
	dimension email {}
	dimension signed_up_at {}
	dimension first_logged_in {}
}

Model activatedUsers = users.extend({
	dimension activated_at {},
});

Model anonymizedUsers = users.extend({
	dimension email { hidden: true }
});
```

## Use cases for AML Extend

### Role-playing dimension

AML Extend enables you to implement role-playing dimensions in a concise way without duplication.

Let’s say that you have an Order model that contains information about when an order is first created and delivered. You want to enable users to analyze how many orders are created or received on a given date.

![AML Extend Diagram](https://holistics-cdn.s3.amazonaws.com/docs/aml/aml_extend_diagram.png)

With AML Extend, you can define just one Date model, extend it into different models and use them in your dataset.

You can use AML Extend in the following way:

```tsx
Model date {
  label: 'Dates'
  dimension date {}
}

Model createdDate = date.extend({
	label: "Created Date"
	dimension date { label: "Created at" }
})

Model receivedDate = date.extend({
	label: "Received Date"
	dimension date { label: "Received at" }
})

Dataset ecommerce {
  models: [orders, createdDate, receivedDate]
  relationships: [
    relationship(orders.created_date > createdDate.date, true) ,
    relationship(orders.received_date > receivedDate.date, true) ,
  ]
}

```

The dataset exploration will look like this:

![Exploring with AML Extend](https://holistics-cdn.s3.amazonaws.com/docs/aml/aml_extend.png)

### Let different teams see different data without duplication

Let’s say that you have a data model that represents employee information that you want to let the  HR department and the Finance department use for different purposes.

```tsx
Model employeeInfo {
	dimension employeeID {},
	dimension first_name {},
	dimension last_name {},
	dimension email {},
	dimension salary {}
}
```

You can put this data model into a dataset and share that to both departments. 

However, the Finance department may be interested in certain dimensions, such as employee’s ID and salary, so that they can calculate relevant financial metrics. Exposing names/emails are not necessary, and can pose a security risk to your company.

You can duplicate the data model into one for HR and one for Finance, but you’ll have to pay extra efforts to ensure consistency when introducing new dimensions or changing existing dimensions.

With AML Extend, you can define the base model for employee information:

```tsx
Model employeeInfo {
	dimension employeeID {},	
	dimension first_name {},
	dimension last_name {},
	dimension email {},	
	dimension salary {},
}
```

Then you can extend the base model and define additional dimensions or metrics for HR team.

```tsx
Model employeeInfoHR = employeeInfo.extend({
	dimension employeeEngagementScore {}
	dimension recruited_from {}
});

// Add this model into a dataset and then expose the dataset to HR team
```

You can also extend the base model and hide irrelevant fields for Finance team. 

```tsx
Model employeeInfoFinance = employeeInfo.extend({
	dimension first_name { hidden: true }
	dimension last_name { hidden: true }
	dimension email { hidden: true }
	dimension performanceMetric {}
});
// Add this model into a dataset and then expose the dataset to Finance team
```
