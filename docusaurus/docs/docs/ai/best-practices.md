---
title: "Best Practices"
sidebar_label: "Best Practices"
slug: "/docs/ai/enrich-context"
description: "Enrich context for AI to improve answer's accuracy and relevance"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

## Introduction

Context is the information that guides Holistics AI to understand your specific business and analytics needs, such as business rules, goals, terms, possible values, and common analysis patterns.

## What does Holistics AI use for context?

### From the modeling layer

- **Datasets:**
   - Metadata: `name`, `label` and `description`
   - `relationships` between data models
   - `context > analysis` including [underlying views](/docs/interactions/view-underlying-data#customize-the-underlying-views) for View Underlying Data and [breakdown groups](/docs/interactions/drill-down#customize-the-dimension-list) for Drill Down & Break Down
   - `tags`

- **Data models:**
   - Metadata: `name`, `label` and `description`
   - `tags`

- **Fields (dimensions, measures, and metrics):**
   - Metadata: `name`, `label`, `type` and `description`
   - `definition`

### From the reporting layer

- **Dashboards:**
   - Metadata: `name` and `label`
   - `blocks`: visualization blocks, text blocks, controls and filters
   - `tags`

- **Visualizations:**
   - Metadata: `label`
   - Fields and filters used in the visualization
   - Result data (if shared with Holistics AI)

### Other context sources

- **Prebuilt context by the Holistics Engineering team:** Role and scope of the AI, product knowledge, feature guidelines, AQL foundations, and documentation knowledge.
- **User's current chat:** Questions asked within the ongoing conversation.
- **Auto-learning context:** User preferences (for example: concise responses, more suggestions)


## Where can you enrich context for AI?

You can enhance AI context by adding details to:
- `description` of any object: dataset, data model, field, tag
- `definition` (i.e. formula) of a metric or dimension
- `context > analysis`
- `tags`

### Object's description

Descriptions give you the most space and flexibility to add business context, goals, synonyms, and AI instructions. 

Below are examples of before & after enriching the context for AI:

**Example #1: Adding a business goal**

You can create a separate metric for the goal, or add it to the metric's description, to help your business executives get answers faster.

```aml
metric net_sales {
	label: "Net Sales"
   description: '''
   // highlight-start
      Business Goal: Average monthly Net Sales of this year should be 
      at least 20% more than that of last year
   // highlight-end
  '''
}
```
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-goal-compare-20250930-816.png" width="2464" height="744" />

**Example #2: Adding operational context**

Add operational context to let both your users and the AI know what isn't always reflected in the data.

```aml
metric return_ratio {
   label: "Return Ratio"
   description: '''
      // highlight-start
      Product quality issue: If the return ratio of a particular product_id is 
      higher than 30%, it means the product has quality issues 
      // highlight-end
   '''
   definition: @aql safe_divide(return_amount, gross_sales)
}
```
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-operational-context-20250930-817.png" width="2464" height="744" />

**Example #3: Add common breakdown**

With more declarative context for "Locations," "Continent" was added to the result.

```aml
dataset dataset ecommerce_sales {
   label: "Ecommerce - Sales"
   description: '''
      // highlight-start
      Common breakdowns: Locations (continent, country, city),
      // highlight-end
      Category (category name, product name),
      Demographics (gender, age group)
   '''
}
```
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-common-breakdown-20250930-815.png" width="2464" height="744" />

**Example #4: Add an instruction for the AI response's language**

The AI responded in Vietnamese - the language used in the user's question. 

For general instructions, please use "IMPORTANT INSTRUCTION" (all caps) to get more accurate answers.

```aml
dataset ecommerce_sales {
   label: "Ecommerce - Sales"
   description: '''
      // highlight-start
	   IMPORTANT INSTRUCTION: ALWAYS RESPOND IN THE LANGUAGE USED IN THE USER'S QUESTION
      // highlight-end
   '''
}
```
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-response-language-20250930-818.png" width="2464" height="744" />

### Metric and dimension definitions

For accuracy and consistency, encapsulate logic in metric and dimension formulas - especially for ambiguous terms or complex business rules.

Example of “Active User” with both description and formula:

```aml
metric active_user_count {
	label: 'Active user count'
	description: '''
        Active users are those who placed at least one order in the previous month
    '''
	definition: @aql
	  ecommerce_orders 
	  | where(ecommerce_orders.created_at is @(last month)) 
	  | count_distinct(ecommerce_orders.user_id)
}
```

### Analysis context

When you customize [underlying views](/docs/interactions/view-underlying-data#customize-the-underlying-views) for View Underlying Data or [breakdown groups](/docs/interactions/drill-down#customize-the-dimension-list) for Drill Down, you not only improve the end-user experience, you also give AI more signal.

For example, if Revenue has predefined underlying views of Orders, Users and Products, AI can surface top canceled orders, churned users, or least-selling products when investigating a Revenue drop.

### Object's tags

[Tags](/docs/find-organize/tags) help organize and categorize models, datasets, and dashboards, benefiting both users and AI. 

For example, a “verified” or “trusted” tag signals reliable content to prefer; a “deprecated” tag signals content to avoid.


## How to enrich context faster?

Holistics AI includes built-in features that help you enrich data context quickly and at scale.

### Create field descriptions with AI

Holistics AI helps automatically generate clear, contextual descriptions for your data fields. This helps business users to understand data fields better, as well as improve the quality of AI queries by providing better context.

<VideoPlayer src="https://cdn.holistics.io/product/ai-ai-bulk-field-descriptions-20250812-796.mp4" autoPlay={false} />


### Create tag descriptions with AI

Holistics AI quickly generates meaningful descriptions for your [tags](/docs/find-organize/tags) based on the tag name, user-provided keywords, or conventions from existing tags in your workspace. This improves documentation consistency and enhances context for other AI features.

<VideoPlayer src="https://media.holistics.io/53689786-launch-ai-generated-description-enrich-context.mp4" autoPlay={false} />

### Create metrics and dimensions with AI

As noted earlier, the most reliable way to encode context is to translate business rules into actual metrics or dimensions. Our [AI Explore Data](/docs/ai/modes/explore-data) helps you quickly create these. You can always review its analysis and AQL formula before adding the field back to the dataset.



### Refine and reuse metrics generated by AI with GUI

Every operation is visible and editable. If the answer isn't what you need, tweak the step in the GUI without to start over. Analysts can refine metrics and promote them for reuse in future analysis.

<VideoPlayer src="https://media.holistics.io/ef29b747-04-give-feedback-edit-field.mp4" autoPlay={false} />