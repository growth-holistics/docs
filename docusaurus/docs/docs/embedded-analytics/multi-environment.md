---
title: "Multi-Environment Setup"
description: "Learn about how to setup multiple environments for your Embedded Analytics"
---
# Holistics Multi-Environment

## I. Introduction

![Multi-environment setup](https://media.holistics.io/2fce5ce5-multi-environment-dev-1.png)

A multi-environment setup for embedded analytics involves using multiple Holistics accounts, each connected to its own isolated data source, analytics code is synchronized across all environments using GitHub or GitLab version control.

**Use Case 1 - Development Pipeline**: Analytics code is developed in a development environment, promoted to UAT for testing, and finally deployed to production for end-users.

**Use Case 2 - Regional Compliance**: Maintain data compliance across different regions (e.g., APAC, EU, US) while using identical analytics code across all regions.

By adopting a multi-environment setup, organizations can implement a robust Software Development Life Cycle (SDLC) for their analytics. This ensures that changes are thoroughly tested against isolated data sources before reaching end-users, reducing the risk of errors in production.


## II. High-Level Concept

In a multi-environment setup, each stage of your deployment process exists as a separate Holistics account (e.g., `dev-your-company.holistics.io`, `prod-your-company.holistics.io`).

- **Shared Codebase**: All environments connect to the same GitHub/Gitlab repository for code sharing and syncing.

- **Data Isolation**: Each environment connects to its own dedicated data source (e.g., Dev account connects to `dev_db`, Prod account connects to `prod_db`).

- **Consistency via Naming**: By keeping data source names identical across accounts, both accounts call their connection dw_main), the code remains portable without modification.

## III. Implementation Guide

**Step 1: Initial Account Configuration**
- Log into each Holistics account, connect your Github/Gitlab repository
- Setup Data Sources: Create data sources using **identical names** across all accounts.

<br/>

**Step 2: The Development Workflow (In QA/DEV)**
- Create a new branch in the Development tab e.g. `feature/mrr-dashboard`
- Develop your AML codes such as models, datasets, dashboards, etc.
- Commit and Publish

<br/>

**Step 3: Promotion to Production**

Once the dashboard is verified in the Dev environment:
- Log in to the **Production Environment** (e.g., `prod-your-company.holistics.io`).
- Choose a pre-release branch e.g. `pre-release`
- Pull Changes: Click **Pull from Production** to merge the changes from `master` branch to the `pre-release` branch
- Finally, publish the changes to production

## IV. Constraints
**1. What does NOT sync?**

Only items defined "as-code" in the Development tab (AML files) are synced via Git. The following items must be configured manually in each environment's Reporting tab:
- **Permissions**: Sharing settings for folders and dashboards.
- **Schedules**: Email/Slack data deliveries and alerts.
- **Dashboard Metadata**: Folder structures within the Reporting tab.

**2. Constraints on naming Rule**

Avoid renaming a dashboard/dataset in the Development (AML) code once it has been published.
Holistics maps the code-name to a Reporting ID internally. If you change dashboard `old_name` to dashboard `new_name`:
- Holistics treats this as deleting the old dashboard and creating a new one.
- Result: All existing schedules, permissions, and Embed URLs associated with that dashboard will be deleted.
