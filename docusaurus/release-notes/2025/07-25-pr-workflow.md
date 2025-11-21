---
slug: 2025-07-pr-workflow
date: 2025-07-25
---

# 🚀 Pull Request (PR) Workflow in Holistics

:::info Open Beta
PR Workflow is in open beta and currently supports GitHub only
:::

We're introducing a new Pull Request (PR) workflow to help organizations maintain quality and control over their dashboard changes. This feature empowers administrators to implement a robust review process before changes go live.

<figure class='video-container'>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/Dp_crJM8rTk?si=ErFaG3UP1dAn2rP8&autoplay=1&loop=1&playlist=Dp_crJM8rTk&mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## Why We Built This

Have you ever discovered unexpected changes in your production dashboards? While you can track down who made the changes, by then the damage is already done.

The root cause? A lack of mandatory review process for dashboard changes. Without proper oversight, unrestricted publishing can compromise your project's reliability and integrity.

## Key Features

The new PR Workflow includes:

- **Company-wide Control**: Administrators can enable/disable the PR Workflow for their entire organization
- **Review Management**: Administrators and Dashboard Owners can review all changes before they go live
- **Streamlined Process for Analysts**: 
  - Easy submission of changes for review
  - Automatic publishing after PR approval and merge
  - Instant notifications if any errors occur during publishing

For detailed information, check out our [PR Workflow documentation](/docs/continuous-integration/pr-workflow-auto-deploy).