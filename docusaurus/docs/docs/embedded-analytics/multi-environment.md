---
title: "Multi-Environment Setup"
description: "Learn about how to setup multiple environments for your Embedded Analytics"
---

# Holistics Multi-Environment Setup & Deployment Guide

This document outlines the architecture and operational procedures for managing multiple Holistics environments (e.g., Development, QA, UAT, and Production).

By adopting a multi-environment setup, organizations can implement a robust Software Development Life Cycle (SDLC) for their analytics, ensuring that changes are tested against isolated data sources before reaching end-users.

## I. High-Level Concept

In a multi-environment setup, each stage of your deployment process exists as a separate Holistics account (e.g., company-dev.holistics.io, company-prod.holistics.io).

### 1. The Core Principles

- Unified Codebase: All environments connect to the same GitHub repository. Git acts as the single source of truth and the bridge between environments.

- Data Isolation: Each environment connects to its own dedicated data source (e.g., Dev account connects to dev_db, Prod account connects to prod_db).

- Consistency via Naming: By keeping data source names identical across accounts (e.g., both accounts call their connection dw_main), the code remains portable without modification.

### 2. Environment Mapping Example

| Environment | URL | Purpose | Data Source |
|-------------|-----|---------|-------------|
| QA/DEV | dev.holistics.io | Feature development & Sandboxing | dev_db |
| UAT | uat.holistics.io | User acceptance testing | uat_db |
| PROD | prod.holistics.io | Production | prod_db |

## II. Branching Strategy

To maintain stability, we recommend a "Release Branch" workflow:
- Feature Branches: Analysts create individual branches in the QA/DEV environment for specific tasks (e.g., `feat/mrr-dashboard`).
- The Release Branch: A dedicated branch (e.g., `release`) used to promote code Production.
- The Master Branch: Represents the currently "Published" state within a specific environment.

### III. Step-by-Step Implementation Guide

**Step 1: Initial Account Configuration**

For each Holistics environment: Connect GitHub:
- Go to Settings > Source Control and link the account to your central repository.
- Setup Data Sources: Create data sources using **identical names** across all accounts.

**Step 2: The Development Workflow (In QA/DEV)**
- Branch: Create a new branch in the Development tab.
- Build: Write your AML code, create datasets, and build dashboards.
- Internal Test: Validate that the visualizations work correctly against the Dev data source.
- Commit & Push: Save your changes to GitHub.
- Click Publish. This merges your code to master (in Git) and updates the Reporting tab in the Dev environment for final validation.

**Step 3: Promotion to UAT/Production**

Once the dashboard is verified in the Dev environment:
- Log in to the **Production Environment** (e.g., `prod.holistics.io`).
- Switch Branch: In the Development tab, switch to the release branch e.g. `release`.
- Pull Changes: Click **Pull from Production** to bring in the new code committed from the Dev environment.
- Publish: Click Publish. This updates the Reporting tab in the Production environment.

### IV. Critical Constraints & "Gotchas"
**1. What Does NOT Sync?**

Only items defined "as-code" in the Development tab (AML files) are synced via Git. The following items must be configured manually in each environment's Reporting tab:

Permissions: Sharing settings for folders and dashboards.

Schedules: Email/Slack data deliveries and alerts.

Dashboard Metadata: Folder structures within the Reporting tab.

Embed Settings: Secret keys and embedded dashboard configurations.

**2. The Naming Golden Rule**

Never rename a dashboard/dataset in the Development (AML) code once it has been published.
Holistics maps the code-name to a Reporting ID internally. If you change dashboard: old_name to dashboard: new_name:

Holistics treats this as deleting the old dashboard and creating a new one.

Result: All existing schedules, permissions, and Embed URLs associated with that dashboard will be permanently deleted.

es or specific database roles, these must be audited in each environment to ensure they point to the correct production/dev user groups.