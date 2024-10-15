---
title: "Development Workflows"
description: "Canvas Dashboard gives greater control over the presentation of information. You can easily develop a wide range of presentations to satisfy your reporting needs, from executive dashboards, narrative reports, and beyond."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
sidebar_label: Development Workflows
---

### High-level Workflow

Unlike Dashboard 3.0, Canvas Dashboard is created and stored as code. Developing Canvas Dashboard goes through the same process of creating Data Models and Datasets. For more information, you can refer to [Development Workflow](/docs/development/dev-workflow).

<img alt="" title="" src="https://cdn.holistics.io/assets/workflow-diagram.png" width="2000" height="607" />


Create & Edit dashboards can be done in two main ways: either **directly in production (coming soon)** or **through the modeling phase**. This documentation will guide you through both methods, helping you decide which one fits your situation best.

## 1. Development on Reporting (Coming soon)

If your changes are minor and only affect a single dashboard, editing directly in production can be the quickest way to get them live.

**Use this method when:**


https://holistics-cdn.s3.amazonaws.com/product/modeling-modeling-new-branch.png

- Your changes are minor and affect only one dashboard.
- You’re confident with your changes and want them available immediately.
- You wish to avoid dealing with the git workflow: your changes are presented as a commit in master.

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/product/modeling-edit-canvas-dashboard-on-production.png" width="2000" height="607" />

**Step 1: Navigate to the dashboard you wish to update**

**Step 2: Click the Edit button**

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/product/modeling-edit-dashboard-edit-button.png" width="2000" height="607" />

**Step 3: Edit your dashboard right on Reporting**

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/product/modeling-edit-dashboard-save-button.png" width="2000" height="607" />

:::tip Development in Reporting 
Please refer to the [Development in Reporting ](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-reporting) document for more information.
:::


## 2. Development In Modeling

For more complex updates involving multiple files or when you need team review, the modeling approach is recommended.

**When to Use This Method:**

- You need to change multiple files and ensure everything is checked thoroughly before deploying.
- You're unsure about your changes.
- You require review or approval from your team.

### 2.1. Continue working on your current branch

If your current work-in-progress (WIP) changes may affect the dashboard:

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/product/modeling-modeling-current-branch.png" width="2000" height="607" />

**Step 1:  Commit Current WIP:** Save your ongoing work.

**Step 2: Pull from Production:**

- Sync your branch with the production environment.
- Resolve conflicts if necessary

**Step 3: Update Dashboard:** Find and update your dashboard.

**Step 4: Complete Your WIP Changes**

- Finish the WIP changes saved earlier to make sure nothings are broken

**Step 5:  Deploy All Changes:** Merge and push your updated dashboard along with your WIP Changes.

### 2.2 Create a new branch

By handling features and fixes in separate branches, you can work on multiple updates simultaneously and maintain a clean `main` branch free from questionable code:

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/product/modeling-modeling-new-branch.png" width="2000" height="607" />

**Step 1: Commit Current WIP:** Save your ongoing work.

**Step 2: Create a New Branch From Production:** Start a fresh branch based on the current production state.

**Step 3: Update Your Dashboard:** Find and update your dashboard.

**Step 4: Deploy Your Updates:** Merge and push the updates from the new branch to production.

:::tip Development in Modeling
Please refer to the [Development in Modeling](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-modeling) document for more information.
:::


# Conclusion

Choosing the right method for updating your dashboard depends on:

- the complexity of your changes
- whether or not you need team collaboration.

**Direct editing is quick for simple changes while using modeling helps manage larger, more uncertain updates efficiently.**

