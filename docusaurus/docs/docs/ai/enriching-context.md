---
title: "Enrich Context Using AI"
sidebar_label: "Enrich Context"
description: "How Holistics AI helps you enrich your data context"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

import StickyTable from "react-sticky-table-thead"

## Introduction

When AI doesn't understand your business context, it can't provide accurate answers. Consider a scenario where a business executive asks an AI: “How’s our sales doing?” The AI might not know if they mean: gross sales or net sales, or whether to compare it to last month or last year.

Context is information that educates AI about your specific business and analytic needs - for example business rules, goals, terms, possible data values, and common analysis patterns.

## What does Holistics AI use for context?

Holistics AI uses the following properties for context:

<StickyTable height={1220}> 
    <table>
      <thead style={{ background: "#009F6F", color: "white" }}>
         <tr>
            <th>Property</th>
            <th>Description</th>
         </tr>
      </thead>
      <tbody>
         <tr>
            <td  style={{ background: "#77dd77", textAlign: "center" }} colspan="2"><b>Semantic layer</b></td>
         </tr>
         <tr>
            <td  style={{ background: "#ccede0", textAlign: "center" }} colspan="5"><b>Dataset's properties</b></td>
         </tr>
         <tr>
            <td > Dataset's metadata</td>
            <td > Including `name`, `label` and `description`</td>
         </tr>
         <tr>
            <td >`relationship`</td>
            <td > Relationships among data models within the dataset </td>
         </tr>
         <tr>
            <td >`context` (coming soon) </td>
            <td > Currently context includes analysis configuration for [view underlying data](/docs/interactions/view-underlying-data#feature-configurations-coming-soon) and [break down](/docs/interactions/break-down#customizing-list-of-dimensions-coming-soon) </td>
         </tr>
         <tr>
            <td >`tag` (coming soon) </td>
            <td > [Tags](/docs/find-organize/tags) assigned to the dataset, e.g. "finance", "marketing", "trusted," etc </td>
         </tr>
         <tr>
            <td  style={{ background: "#ccede0", textAlign: "center" }} colspan="5"><b>Data model's properties</b></td>
         </tr>
         <tr>
            <td > Data model's metadata</td>
            <td > Including `name`, `label` and `description` </td>
         </tr>
         <tr>
            <td >`tag` (coming soon) </td>
            <td > [Tags](/docs/find-organize/tags) assigned to the data model </td>
         </tr>
         <tr>
            <td  style={{ background: "#ccede0", textAlign: "center" }} colspan="5"><b>Field's properties</b></td>
         </tr>
         <tr>
            <td > Field's metadata </td>
            <td > Including `name`, `label`, `description`, and `type` </td>
         </tr>
         <tr>
            <td >`definition`</td>
            <td > e.g. `@aql sum(order_items.quantity * products.price) | where(orders.status == 'delivered')`</td>
         </tr>
         <tr>
            <td  style={{ background: "#77dd77", textAlign: "center" }} colspan="5"><b>Reporting layer</b></td>
         </tr>
         <tr>
            <td >Dashboard (coming soon)</td>
            <td >Including dashboard's metadata, charts, text blocks, and filters</td>
         </tr>
         <tr>
            <td > Visualization</td>
            <td > Currently you can only explore one visualization using AI at a time. For context, Holistics takes in the visualization's metadata, settings and result data (if shared)</td>
         </tr>
         <tr>
            <td  style={{ background: "#77dd77", textAlign: "center" }} colspan="5"><b>Others</b></td>
         </tr>
         <tr>
            <td > Context and tuning pre-built by the Holistics Engineering Team </td>
            <td > Including information such as: role and scope of the AI, basic knowledge about Holistics, instructions and guidelines for the specific feature, foundational knowledge of AQL, and Holistics documentation</td>
         </tr>
         <tr>
            <td > User's current chat </td>
            <td > Questions asked by users in one single conversation</td>
         </tr>
         <tr>
            <td > Auto-learning context (coming soon) </td>
            <td > AI learns about user’s preference, such as: more concise responses, more suggestions, etc</td>
         </tr>
      </tbody>
    </table>
</StickyTable>

## Where can you enrich context for AI?

You can enhance the context for AI by adding additional details for any property within the semantic layer.

## Teach AI about your business

### What’s good for users is also good for AI

Using meaningful names, labels, and descriptions benefits both your human users and AI. 

In descriptions of datasets, data models, and fields, include information such as business rules, synonyms, and guides for analysis. This helps users and AI understand what they can do with a given object.

Example of “Sales” metric with enriched context:

```aml
metric sales {
	label: "Sales"
  description: '''
    Definition: Total value from completed orders only, no cancellations or returns, and before any discounts.
    Synonyms: GMV, Revenue, Gross Sales.
    Common Breakdown and Filters: user's demographics, user's locations, product name 
    Related Metrics: Net Sales, Discounts, Refunds, Total Order Count, AOV (Average Order Value)  
  '''
  definition: @aql sum(order_items.quantity * products.price) | where(orders.status == 'delivered')
}
```

### Encapsulate context within metrics and dimensions

To ensure accuracy and consistency, you should encapsulate definitions within metric and dimension formulas, especially for easily confused terms or complex business logic.

Example of “Active User” with both text definition and formula:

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


## Use AI tools to build context faster

Holistics provides built-in AI features to help data team easily enrich the context of their data.

### AI field description

Holistics helps automatically generating clear, contextual descriptions for your data fields. This helps business users to understand data fields better, as well as improve the quality of AI-powered queries by providing better semantic context about your data.

<VideoPlayer src="https://cdn.holistics.io/product/ai-ai-bulk-field-descriptions-20250812-796.mp4" autoPlay={false} />


### AI tag description

Holistics automatically generates meaningful, contextual descriptions for your [tags](/docs/find-organize/tags) based on the tag name, user-provided keywords, or conventions from existing tags in your workspace. This helps teams maintain consistent tag documentation and ensures that tags provide clear context for content categorization.

<VideoPlayer src="https://media.holistics.io/53689786-launch-ai-generated-description-enrich-context.mp4" autoPlay={false} />

### Create metrics and dimensions with AI

As mentioned earlier, the best way to encapsulate context is to translate text-based business rules into actual metrics or dimensions. Our [AI Explore Data](/docs/ai/modes/explore-data) helps you quickly create these. You can always review its analysis and AQL formula before adding the field back to the dataset.