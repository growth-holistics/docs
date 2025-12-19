---
title: "Data Policy"
sidebar_label: "Data Policy"
description: "Data processing and sharing policies of Holistics AI"
slug: "/docs/ai/data-policy"
---

## Data settings
You can manage data sharing under [**Settings -> AI Settings**](/docs/ai/ai-settings) **-> Data Provided To AI**.

## Data provided to Holistics AI

Holistics AI ensures a secure and transparent approach to data processing. To provide helpful, context-aware responses, Holistics AI may access different kinds of data. These data types include:

- **Metadata**: Information of Holistics objects that the user is currently working with. This includes titles, labels, descriptions, text blocks, data types, model relationships, formulas, chart settings, AMQL codes, and git commit messages.

- **Sample Data (Optional)**: A few sampled values of the source database columns that the user is currently working with.

- **Result Data (Optional)**: Result data (in the form of csv and images) of the charts that the user is currently working with.


### AI providers

#### OpenAI

Holistics currently uses **OpenAI APIs**.
* All processing follows OpenAI's [usage policies](https://openai.com/policies/privacy-policy/) and [API data policies](https://platform.openai.com/docs/guides/your-data).
* OpenAI [**Zero-Data Retention (ZDR)**](https://platform.openai.com/docs/guides/your-data#zero-data-retention) is **enabled**.
* OpenAI [Data sharing](https://help.openai.com/en/articles/10306912-sharing-feedback-evaluation-and-fine-tuning-data-and-api-inputs-and-outputs-with-openai) is **disabled**.
* OpenAI API call logging is **disabled**.

#### Custom AI provider
When using [Custom AI providers](/docs/ai/custom-ai-providers), you can manage your provider's data settings, such as [Data sharing](https://help.openai.com/en/articles/10306912-sharing-feedback-evaluation-and-fine-tuning-data-and-api-inputs-and-outputs-with-openai), on the provider's platform.

**NOTE:** You are responsible for configuring your own data and security controls with your provider.


## Data shared by features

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
      <td>Explore Data</td>
      <td>✅ Yes</td>
      <td>🟡 Optional <br/><br/> Allow the AI to learn about the data structure and patterns to write filters more accurately.</td>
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

## Query execution

Query executions are done on Holistics on behalf of the caller user. Therefore, all [permission controls](/docs/access-control) (e.g. User Roles, Row-level Permissions, Column-level Permissions) are applied as if the user is using Holistics.	

Data (e.g. Sample Data and Result Data) is only sent to the AI provider if it is allowed in your [Holistics AI Settings](#data-provided-to-holistics-ai).	

Data is transmitted using secured connections.	

<img alt="ai-query-execution-flow2" title="ai-query-execution-flow2" src="https://cdn.holistics.io/product/ai-query-execution-flow2-20251015-821.png" width="4164" height="2618" />	

As illustrated above, the AI Provider	
* Do not have direct access to your database	
* Cannot write or execute SQLs directly	
  * Instead, it only writes AQLs. The AQL/Dataset querying is done on Holistics side and must go through user's permission controls.	

## Data storage and retention	
* Holistics stores your AI conversations for 30 days, allowing users to access their AI chat history before it expires.	
* Holistics stores your AI conversations encrypted (i.e. "Encrypted at rest").	
