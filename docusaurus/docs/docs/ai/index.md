---
title: "Holistics AI"
sidebar_label: "Introduction"
description: "Your thought partner for self-service analytics"
slug: "/docs/ai"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

:::info Early Access
Holistics AI is now in Beta! [Request access](https://www.jotform.com/230511857392457?betaFeature=Holistics%20AI) to be among the first to try it.
:::

## Overview

Holistics AI is your thought partner for self-service analytics. Instead of writing code, dragging and dropping fields, or waiting for an analyst, you can simply chat with your data using natural language to explore insights and build visualizations.

Built on top of our governed semantic layer and composable query language, Holistics AI is designed to help teams explore data through conversation while staying grounded in trusted, curated datasets.

<VideoPlayer src="https://media.holistics.io/842a620d-holistics-ai-sneak-peak.mp4" />

## Core capabilities

Holistics AI allows you to:

- [**Ask AI in natural language**](/docs/ai/modes/explore-data.md) - Type your question and receive a table or visualization plus a short answer. Inspect how results are formed with generated AQL/SQL. Go deeper with guided analysis and next steps (e.g. break down by product or segment to diagnose a drop).
- [**Connect to your AI Agents on MCP**](/docs/ai/modes/mcp-server.md) - Combine Holistics’ governed analytics with your agent’s reasoning/research (e.g., Claude Desktop, Cursor, Slack bot).
- [**Streamline development workflow**](/docs/ai/streamline-workflow.md) - Automate repetitive tasks like drafting commit messages or PR descriptions.
- [**Customize AI experience for your users**](/docs/ai/ai-context.md) - Feed domain context and role-based instructions so AI’s answers are more accurate and relevant to users.
- [**Run AI queries inside your data warehouse**](/docs/ai/perform-ai-queries.md) - For “AI queries,” the model is invoked from your cloud data warehouse and runs on your columns; processing occurs within your secure environment for privacy and compliance.

<!-- ## Getting access

Holistics AI is currently in alpha. If you're interested in trying it out:

- [Join the waitlist](https://www.jotform.com/230511857392457?betaFeature=Holistics%20AI)
- We'll contact you when access becomes available
- Your organization admin can enable/disable Holistics AI in workspace settings

## Settings
In Holistics, on the top right corner, select **Your Tenant name** > **Organization Settings** > **More Settings**.  
At the Settings screen, navigate to **AI Settings**.

<img alt="ai-ai-settings" title="ai-ai-settings" src="https://cdn.holistics.io/product/ai-ai-settings-20250910-808.png" width="2344" height="2425" />

On this page, you can control workspace-level settings:
* Enable/disable **AI entirely**
* Enable/disable specific **data provided to AI**
* Enable/disable specific **AI features** -->


<!-- ## AI data policy

### Data provided to Holistics AI

Holistics AI ensures a secure and transparent approach to data processing. To provide helpful, context-aware responses, Holistics AI may access different kinds of data. These data types include:

- **Metadata**: Information of Holistics objects that the user is currently working with. This includes titles, labels, descriptions, text blocks, data types, model relationships, formulas, chart settings, AMQL codes, and git commit messages.

- **Sample Data**: A few sampled values of the source database columns that the user is currently working with.

- **Result Data**: Result data (in the form of csv and images) of the charts that the user is currently working with.

We currently use the **OpenAI API**. All processing follows OpenAI's [usage policies](https://openai.com/policies/privacy-policy/).

### Data shared by features

Each AI capability uses only the data it needs. You stay in control of what’s shared.

<table>
  <thead>
    <tr>
      <th>Mode</th>
      <th>Metadata</th>
      <th>Sample Data</th>
      <th>Result Data</th>
    </tr>
  </thead>
  <tbody>
    <tr class="align-top">
      <td>Explore Data (with thinking)</td>
      <td>✅ Yes</td>
      <td>⚪ No</td>
      <td>🟡 Optional <br/><br/> Allow the AI to provide summary, insights, and analysis on the result.</td>
    </tr>
    <tr>
      <td>Search Docs</td>
      <td>⚪ No</td>
      <td>⚪ No</td>
      <td>⚪ No</td>
    </tr>
    <tr>
      <td>Generate data model field description</td>
      <td>✅ Yes</td>
      <td>🟡 Optional <br/><br/> Allow the AI to learn about the data structure and patterns to generate more useful descriptions.</td>
      <td>⚪ No</td>
    </tr>
    <tr>
      <td>Generate tag description</td>
      <td>✅ Yes</td>
      <td>⚪ No</td>
      <td>⚪ No</td>
    </tr>
    <tr>
      <td>Generate commit message</td>
      <td>✅ Yes</td>
      <td>⚪ No</td>
      <td>⚪ No</td>
    </tr>
    <tr>
      <td>Generate PR description</td>
      <td>✅ Yes</td>
      <td>⚪ No</td>
      <td>⚪ No</td>
    </tr>
  </tbody>
</table>

You can manage data sharing under **Settings -> AI Settings -> Data Provided To AI**. -->
