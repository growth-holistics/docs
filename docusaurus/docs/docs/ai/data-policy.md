---
title: "Data Policy"
sidebar_label: "Data Policy"
description: ""
slug: "/docs/ai/data-policy"
---

## Data provided to Holistics AI

Holistics AI ensures a secure and transparent approach to data processing. To provide helpful, context-aware responses, Holistics AI may access different kinds of data. These data types include:

- **Metadata**: Information of Holistics objects that the user is currently working with. This includes titles, labels, descriptions, text blocks, data types, model relationships, formulas, chart settings, AMQL codes, and git commit messages.

- **Sample Data**: A few sampled values of the source database columns that the user is currently working with.

- **Result Data**: Result data (in the form of csv and images) of the charts that the user is currently working with.

We currently use the **OpenAI API**. All processing follows OpenAI's [usage policies](https://openai.com/policies/privacy-policy/).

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

You can manage data sharing under **Settings -> AI Settings -> Data Provided To AI**.
