---
title: "Holistics AI"
description: "Your Thought Partner for Self-Service Analytics"
slug: "/docs/holistics-ai"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

:::info Early Access
🚀 Holistics AI is now in alpha! [Read our announcement](https://www.holistics.io/blog/introducing-holistics-ai/) and [join our waitlist](https://www.jotform.com/230511857392457?betaFeature=Holistics%20AI) to be among the first to try it.
:::

## Introduction

Holistics AI is your thought partner for self-service analytics. Instead of writing code, dragging and dropping fields, or waiting for an analyst, you can simply chat with your data using natural language to explore insights and build visualizations.

Built on top of our governed semantic layer and composable query language, Holistics AI is designed to help teams explore data through conversation while staying grounded in trusted, curated datasets.

<VideoPlayer src="https://media.holistics.io/842a620d-holistics-ai-sneak-peak.mp4" autoPlay={false} />

## Key capabilities

Here’s a quick look at how it works in action.

### Explore Data (Basic)
Basic mode gives you a fast, code-free way to build visualizations.

Just type your question and let Holistics AI pick the existing fields without needing to drag and drop components or write a single line of SQL.


<VideoPlayer src="https://media.holistics.io/1748423003528-675d64be-b166-40fd-b220-b3533bbd7faf.mp4" autoPlay={false} />

### Explore Data (Thinking)

Advanced analysis for complex questions that require multi-step logic
Ideal when you need period comparisons, calculations, or deeper analysis:

- How do this month's numbers compare to last month? (Period Comparison)
- What's the percent of total by category? (Percent of Total)
- Can I track cumulative sign-ups over time? (Cumulative Totals)
- What are our top 5 performing stores by revenue? (Top/Bottom N)

This mode thinks step-by-step, dynamically building the logic needed to answer complex queries. Responses may take a few extra seconds, but that's the tradeoff for smarter, more capable answers.

<VideoPlayer src="https://media.holistics.io/1748423003526-e5612e18-2119-4774-861a-bf3607653919.mp4 autoPlay={false}" />

Users can see how it breaks down a question step by step, revealing the logic behind the insights. This transparency builds trust and ensures users always understand how their data-driven decisions are formed.

<img alt="holistics-ai-thinking-process" title="" src="https://media.holistics.io/ccd69b06-ai-thinking-process.png" width="1600" height="1393" />
<br/><br/>

**Supported questions**
- **Listing**: "List all products launched in the last quarter"
- **Filtering**: "Show transactions over $1000 from new customers"
- **Top/Bottom N**: "What are our top 5 performing stores by revenue?"
- **Metric calculations**: "Calculate average order value by customer segment"
- **Aggregation and breakdown**: "Break down sales by category and region"
- **Percent of Total**: "What percentage of total revenue comes from each product line?"
- **Period Comparison**: "Compare this month's sales to the same month last year"

**🚧 Coming Soon**

- **Customize Chart**: Make quick adjustments using natural language
- **Explain Chart**: Understand trends and patterns through auto-generated insights



### Search docs

Search Docs lets you quickly search and browse documentation without leaving Holistics, so you don’t have to hunt through shared folders or ask your team for links.

<VideoPlayer src="https://media.holistics.io/1748423117371-f9e8e19c-b731-4a80-a9e0-13c78a8cbfc4.mp4" autoPlay={false} />

## How to use

### Getting access

Holistics AI is currently in alpha. If you're interested in trying it out:

- [Join the waitlist](https://www.jotform.com/230511857392457?betaFeature=Holistics%20AI)
- We'll contact you when access becomes available
- Your organization admin can enable/disable Holistics AI in workspace settings

### Basic workflow

#### Start with your question
You can start with **Explore data (with thinking)** and can go try straightforward questions: 

- Show me revenue by product category


#### Slice & dice with follow-up questions
Once you have initial results, you can ask follow-up questions right in the same conversation thread:

- Break down by country and city
- Show me the trend of average order value over the last year
- Compare the average order value between different categories
- List the top 5 products by revenue
- Compare the number of orders placed in this quarter vs the last quarter

Not sure what to ask next? Let AI guide you with helpful suggestions!

<VideoPlayer src="https://media.holistics.io/1748423109846-1c9f90da-1f82-4399-9124-733ba2a35bfc.mp4" autoPlay={false} />

#### Work with AI to provide more context

Holistics AI may occasionally miss the mark. That’s expected. By asking follow-up questions or offering clarifying input, you help guide the tool to better understand your context and intent - making sure it works as a helpful sidekick instead of some too-good-to-be-true know-it-all.

<VideoPlayer src="https://media.holistics.io/24ca3edc-04-give-feedback.mp4" autoPlay={false} />

#### Refine and reuse metrics generated by AI with GUI

Every operation is visible and editable. If the answer isn’t what you need, tweak the step in the GUI without to start over. Analysts can refine metrics and promote them for reuse in future analysis.

<VideoPlayer src="https://media.holistics.io/ef29b747-04-give-feedback-edit-field.mp4" autoPlay={false} />

## A few things to know
- Holistics AI uses the OpenAI API to help generate insights. 
- Holistics AI ensures a secure and transparent approach to data processing.
  + When you use Search Docs, it doesn't access your data at all.
  + When using Explore Data, it only looks at metadata, like your modeling schema, labels, descriptions, and formulae, not your raw data.
- All processing follows OpenAI’s usage policies. If you’re curious, you can check out their Privacy Policy here.
- As this is still an early (alpha) release, there may be times when we need to temporarily pause the AI feature for updates or maintenance.
- If needed, organization admins can turn off Holistics AI at any time in your workspace settings.