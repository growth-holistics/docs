---
title: "Sources of Context"
sidebar_label: "Sources of Context"
slug: "/docs/ai/context/context-sources"
description: "Enrich context for AI to improve answer's accuracy and relevance"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

Holistics AI uses the following sources for context. To improve the accuracy and relevance of AI answers, you can add more information to these sources.

## From the modeling layer

- **Datasets:**
   - Metadata: `name`, `label` and `description`
   - `relationships` between data models
   - `context > analysis` including [underlying views](/docs/interactions/view-underlying-data#customize-the-underlying-views) for View Underlying Data and [breakdown groups](/docs/interactions/drill-down#customize-the-dimension-list) for Drill Down & Break Down
   - `tags`

- **Data models:**
   - Metadata: `name`, `label` and `description`
   - `tags`
   - dbt description (via [dbt integration](/docs/dbt-integration))

- **Fields (dimensions, measures, and metrics):**
   - Metadata: `name`, `label`, `type` and `description`
   - `definition`
   - dbt description (via [dbt integration](/docs/dbt-integration))

## From the reporting layer

- **Dashboards:**
   - Metadata: `name` and `label`
   - `blocks`: visualization blocks, text blocks, controls and filters
   - `tags`

- **Visualizations:**
   - Metadata: `label`
   - Fields and filters used in the visualization
   - Result data (if shared with Holistics AI)

## Organization settings 

When you go to **Development > settings > ai**, you will find a file `context.aml`. This file is a dedicated place to provide organization-level context to Holistics AI. Refer to [Organization Level Context](/docs/ai/context/organization-level) for more details.

## Other context sources

- **Prebuilt context by the Holistics Engineering team:** Role and scope of the AI, product knowledge, feature guidelines, AQL foundations, and documentation knowledge.
- **User's current chat:** Questions asked within the ongoing conversation.
- **Auto-learning context:** User preferences (for example: concise responses, more suggestions)


<!-- ## Examples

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
``` -->