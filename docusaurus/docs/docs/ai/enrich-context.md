---
title: "Enrich Context for AI"
sidebar_label: "Enrich Context for AI"
slug: "/docs/ai/enrich-context"
description: "Enrich context for AI to improve answer's accuracy and relevance"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

import StickyTable from "react-sticky-table-thead"

## Introduction

Context is the information that guides Holistics AI to understand your specific business and analytics needs — such as business rules, goals, terms, possible values, and common analysis patterns.

## What does Holistics AI use for context?

### From the modeling layer

- **Dataset:**
   - Metadata: `name`, `label` and `description`
   - `relationships` between data models
   - `context > analysis` including [underlying views](/docs/interactions/view-underlying-data#customize-the-underlying-views) for View Underlying Data and [breakdown groups](/docs/interactions/drill-down#customize-the-dimension-list) for Drill Down & Break Down
   - `tags`

- **Data model:**
   - Metadata: `name`, `label` and `description`
   - `tags`

- **Field:**
   - Metadata: `name`, `label`, `type` and `description`
   - `definition`

### From the reporting layer

- **Dashboard:**
   - Metadata: `name` and `label`
   - `blocks`: visualization blocks, text blocks, controls and filters
   - `tags`

- **Visualization:**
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

### Object description

Descriptions give you the most space and flexibility to add business context, synonyms, and AI instructions.

**Include business context for a dataset**

```aml
dataset marketing_campaigns {
	label: "Marketing Campaigns"
   description: '''
      This dataset lists all campaigns you run (ID, name, platform, start/end dates, etc.) 
      and their key metrics (spend, impressions, reach, clicks, CTR, CVR, etc.),
      so you can easily compare performance across channels and creatives.
  '''
}
```

**Include synonyms for a metric**

```aml
metric cvr {
	label: "CVR"
   description: '''
      Synonyms: Conversion Rate, CR, Sign-up Rate
  '''
  definition: @aql ...
}
```

**Include instructions for AI**

```aml
dataset marketing_campaigns {
	label: "Marketing Campaigns"
   description: '''
      Instruction for AI:
      - Language: Always respond in both English and Chinese.
      - Clarify: If user says "Facebook", clarify if they also means "Thread", and "Instagram".
      - Rounding: Show currency with 2 decimals; percentages with 2 decimal places.
  '''
}
```
### Metric and dimension definitions

For accuracy and consistency, encapsulate logic in metric and dimension formulas — especially for ambiguous terms or complex business rules.

Example “Active User” with both description and formula:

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

Use context > analysis to customize:
- Underlying views for View Underlying Data ([learn more](/docs/interactions/view-underlying-data#customize-the-underlying-views))
- Breakdown groups for Drill Down and Break Down ([learn more](/docs/interactions/drill-down#customize-the-dimension-list))

This configuration improves end-user exploration and gives AI more signal. For example, if Revenue’s `context > analysis` defines underlying views for Orders, Users, and Products, AI can surface top canceled orders, churned users, or least-selling products when investigating a Revenue drop.


### Object's tags

Tags help organize and categorize models, datasets, and dashboards, benefiting both users and AI. For example, a “verified” or “trusted” tag signals reliable content to prefer; a “deprecated” tag signals content to avoid. [Learn more about tags](/docs/find-organize/tags)


## How to enrich context faster?

Holistics AI includes built-in features that help you enrich data context quickly and at scale.

### Create field descriptions with AI

Holistics helps automatically generate clear, contextual descriptions for your data fields. This helps business users to understand data fields better, as well as improve the quality of AI-powered queries by providing better semantic context about your data.

<VideoPlayer src="https://cdn.holistics.io/product/ai-ai-bulk-field-descriptions-20250812-796.mp4" autoPlay={false} />


### Create tag descriptions with AI

Holistics automatically generates meaningful, contextual descriptions for your [tags](/docs/find-organize/tags) based on the tag name, user-provided keywords, or conventions from existing tags in your workspace. This helps teams maintain consistent tag documentation and ensures that tags provide clear context for content categorization.

<VideoPlayer src="https://media.holistics.io/53689786-launch-ai-generated-description-enrich-context.mp4" autoPlay={false} />

### Create metrics and dimensions with AI

As noted earlier, the most reliable way to encode context is to translate business rules into actual metrics or dimensions. Our [AI Explore Data](/docs/ai/modes/explore-data) helps you quickly create these. You can always review its analysis and AQL formula before adding the field back to the dataset.