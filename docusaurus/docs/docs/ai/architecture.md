---
title: "Holistics AI Architecture"
sidebar_label: "Architecture"
description: "How Holistics AI works internally"
---

## What is Holistics AI?

Holistics AI enables end-users to get reliable analytics insights through natural language conversations - without the accuracy and reliability problems commonly faced by other AI-powered BI tools.

## Foundations

Three foundational pillars that enable Holistics to deliver reliable AI-assisted self-service analytics:
1. **Rich Semantic Modeling Layer:** Business metrics, dimensions, and relationships defined once to provide comprehensive business context for AI.
2. **Analytics Query Language (AQL):** A composable, analytics-centric query language that’s built for AI reasoning. It allows AI to focus on generating high-level analytics logic instead of low-level execution details.
3. **Analytics Definitions as Code:** Every analytics artifact is text-based code that enables AI to easily read existing definitions and generate new ones. Comes with built-in version control and governance.

## Mechanism & key differentiation

Unlike other natural-language BIs where they usually translate natural languages directly to SQL, Holistics makes use of our own intermediary semantic query language call AQL (Analytical Query Language).

Based on users’ natural-language queries, the AI system first generates the AQL query. These queries get compiled into SQL before sending off to customer’s data warehouse.

![Holistics text-to-sql mechanism](https://media.holistics.io/de8f082f-ai-aql-mechanism.webp)

Here are some unique attributes of AQL that’s relevant for our AI-assisted self-service:

- AQL is **database-agnostic** so the AI model doesn’t have to worry about the specifics of different databases (or even different database versions). Translating from AQL to SQL is handled deterministically by the AQL compiler.
- AQL comes with a library of **pre-built** **functions that handle common analytical use cases (**period comparison, percent of totals, nested aggregations, running total calculations, etc). This means AI model doesn’t have to generate wrangled SQL logic for these use cases.
- AQL is a **composable query language**. That means complex operations can be broken down into smaller, modular operations and combined them together (like lego blocks).
- AQL is **semantic layer-aware**. This means AI model will generate AQL that reuses existing definitions from the semantic layer, instead of coming up with its own metrics formulas. Also thanks to composability, it can derive new metrics based on existing definitions instead of starting entire formula from scratch.

## Unique benefits

Given all of the above, asking the AI’s language models to generate AQL (instead of SQL directly) gives us a few unique benefits (compared to other NLQ BI tools):

- **Verifiable & readable:** The generated AQL is often times a lot more compact (smaller in size) and contain higher-level logic. This makes it easier for humans to comprehend and verify the AI-generated answers.
- **Reliable:** Because AI now operates at the high-level languages, it doesn’t have to worry about lower-level details (like database specific syntaxes, or specific SQL aerobics to achieve common analytic use cases). Hence, it should be a lot more reliable (accurate), comparaed to LLM that generates the SQL directly.
- **Governed:** Because AQL works directly with the semantic layer logic (metrics and dimensions definition), the generated logic is ensured to use the correct definitions and gone through proper access control checking prior to serving to end users.
- **Capable:** It can handle a lot more complex use cases thanks to composability and pre-built high-level analytical functions.