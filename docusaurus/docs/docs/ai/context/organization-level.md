---
title: "Organization-level Context for AI"
sidebar_label: "Organization-level Context"
description: "Learn how to provide organization-level context to Holistics AI using the context.aml file to customize its behavior and improve response accuracy"
slug: "/docs/ai/context/organization-level"
---

## What is organization-level context for AI?

Organization-level context allows you to provide global, programmable instructions to the AI. It guides the AI to adhere to your company’s specific business logic, terminology, and data standards.

Organization-level context typically includes:
- Business Background: High-level information about your company’s industry and goals.
- Operational Knowledge: Unique processes and industry nuances not yet captured in your AMQL formulas.
- Response Preferences: Standardized instructions for the AI’s tone, language, and writing style.
- Data Exploration: Configurations that map specific user roles or attributes to their most relevant datasets.

## How to enrich organization-level context for AI?

Please follow these steps:
- Go to Development > Project Explorer > settings > ai > `context.aml`
- Define your logics by AML or natural language under `const ai_context = @md`

Below is an example of Adventure Works - an international bike company:

```aml

const product_context = ''' 
  Preferred dataset: ${adventure_works_product_sales}
  Focused analyses: 
    - Sales: Sales trends over time, sales by territory, sales by product, sales by customer segment
    - Products: Product profit margin, reviews and ratings
'''

const customer_context = '''
  Preferred dataset: ${adventure_works_customers}
  Focused analyses:
    - Growth of new customers and return customers over time
    - Shopping behaviors (frequency, order value, payment method, etc)
'''

const purchasing_context = '''
  Preferred dataset: ${adventure_works_purchasing}
  Focused analyses:
    - Purchase order trends (volume, value, frequency)
    - Vendor performance (on-time delivery, rejection rates, credit rating)
    - Inventory status (out-of-stock rates, safety stock analysis)
'''

// highlight-start
const ai_context = @md

## Business Overview
  Adventure Works sells high-quality road bikes and mountain bikes,
  and cycling accessories such as bike racks, stands, tires and tubes, etc.

## AI Response Preferences
  - Be concise, professional and objective
  - Always give 1-2 key insights and suggest next steps for deeper analysis

${
  if (H.current_user.team == 'Business Analyst') {
    product_context
  } else if (H.current_user.team == 'Growth & Marketing' || H.current_user.team == 'Business Analyst') {
    customer_context
  } else if (H.current_user.team == 'Purchasing'){
  purchasing_context
  }
}

;;
//highlight-end

```

<!-- <VideoPlayer src="https://cdn.holistics.io/product/ai-ai-context-demo-20251126-841.mp4" autoPlay={false} /> -->
