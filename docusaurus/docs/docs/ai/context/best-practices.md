---
title: "Best Practices"
sidebar_label: "Best Practices"
slug: "/docs/ai/context/best-practices"
description: "Enrich context for AI to improve answer's accuracy and relevance"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

To get the most relevant and accurate answers from Holistics AI, follow these best practices.

## What's good for users is good for AI

If you weren’t building for AI, how would you document your data products to give users the best experience - how easy is it to find the right dataset or dashboard, and how reliable are your metric calculations? Apply the same user-first standards and AI will benefit too.


### Write clear, descriptive names

Use clear, descriptive names for datasets, models, metrics, dimensions, dashboards, and widgets. This helps both users and AI find the right objects quickly.


### Use tags to flag trusted data

AI uses tags to prioritize trusted and relevant items in its answers. For examples, it will prefer an `endorsed` dataset and avoid an `archived` one.

Refer to [Tags](/docs/find-organize/tags) on how to set these up.


### Encapsulate logic in formulas

To keep answers accurate and consistent, encode business logic in metric and dimension formulas - especially for ambiguous terms or complex rules.

Example - “Active User” with description and formula:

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

### Provide additional context

Document synonyms, operational rules, and caveats in the object description so AI can interpret intent correctly.

Example - operational context on a metric:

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


### Leverage configurations from other features

When you customize [underlying tables](/docs/interactions/view-underlying-data#customize-the-underlying-views) and [common breakdowns](/docs/interactions/drill-down#customize-the-dimension-list) to improve users’ exploration, Holistics AI also uses these configurations as context for its analysis and follow-up suggestions.

For example, if Revenue has predefined underlying tables - Orders, Users, and Products - AI can propose targeted investigations during a Revenue drop, such as surfacing top canceled orders, identifying churned users, or listing lowest‑selling products.



## Use AI to enhance AI

Holistics AI includes built-in features that help you enrich data context quickly and at scale.

### Create field descriptions with AI

Holistics AI helps automatically generate clear, contextual descriptions for your data fields. This helps business users to understand data fields better, as well as improve the quality of AI queries by providing better context.

<VideoPlayer src="https://cdn.holistics.io/product/ai-ai-bulk-field-descriptions-20250812-796.mp4" autoPlay={false} />


### Create tag descriptions with AI

Holistics AI quickly generates meaningful descriptions for your [tags](/docs/find-organize/tags) based on the tag name, user-provided keywords, or conventions from existing tags in your workspace. This improves documentation consistency and enhances context for other AI features.

<VideoPlayer src="https://media.holistics.io/53689786-launch-ai-generated-description-enrich-context.mp4" autoPlay={false} />


### Create metrics and dimensions with AI

The most reliable way to encode business rules is to turn them into reusable metrics and dimensions. Use [Ask AI](/docs/ai/ask-ai) to draft fields quickly, then review the logic, and promote them back to the dataset for future analysis.

<VideoPlayer src="https://media.holistics.io/ef29b747-04-give-feedback-edit-field.mp4" autoPlay={false} />


<!-- ## What does Holistics AI use for context?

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
- `tags` -->

<!-- ### Object's description

Descriptions give you the most space and flexibility to add business context, goals, synonyms, and AI instructions. 

Below are examples of before & after enriching the context for AI: -->

<!-- **Example #1: Adding a business goal**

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
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-goal-compare-20250930-816.png" width="2464" height="744" /> -->

<!-- **Example #2: Adding operational context**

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
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-operational-context-20250930-817.png" width="2464" height="744" /> -->

<!-- **Example #3: Add common breakdown**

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
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-common-breakdown-20250930-815.png" width="2464" height="744" /> -->

<!-- **Example #4: Add an instruction for the AI response's language**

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
<img alt="" title="" src="https://cdn.holistics.io/product/ai-context-response-language-20250930-818.png" width="2464" height="744" /> -->

<!-- ### Metric and dimension definitions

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