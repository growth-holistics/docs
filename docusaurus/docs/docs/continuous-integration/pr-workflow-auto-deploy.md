---
title: "Pull Request Workflow in Holistics"
description: "Learn how to setup PR Workflow in Holistics"
---

:::info Beta Feature
The PR/MR Workflow is currently in beta:
- **GitHub**: Fully available
- **GitLab**: Coming soon
:::

## Introduction

In a typical development process, when you make changes in the development branch, you need to create a Pull Request (in GitHub) or a Merge Request (in GitLab) before publishing to production. This allows other users to review your changes and triggers the CI workflow for testing and validation.

This step is essential to ensure no downtime and maintain code quality in the production environment.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/Dp_crJM8rTk?si=ErFaG3UP1dAn2rP8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## How PR Workflow works in Holistics

The PR Workflow in Holistics seamlessly integrates with your GitHub repository to enforce code review practices. Here's how it works:

1. **Create PR from Holistics**: When you've made changes and committed them in your Development workspace, Holistics provides a "Create PR" button that takes you directly to GitHub with a pre-filled pull request for your branch.

2. **Track PR status**: Once created, Holistics displays the PR status right in your workspace. You can continue making commits, and they'll automatically update the existing PR.

3. **Auto-publish on merge**: When your PR is approved and merged to `master` branch in GitHub, Holistics automatically detects this and publishes your changes to production. Your dashboards and reports become immediately available to end users - no manual publish step required.

4. **Error handling**: If there are any errors during the auto-publish process, Holistics will notify you and provide options to resolve them before the changes go live.

This workflow ensures that all production changes go through proper review while maintaining a smooth, automated deployment process.

## How to setup PR Workflow in Holistics

The setup process depends on your Git provider. Each provider has specific requirements for access tokens and permissions:

- **GitHub users**: Follow our [GitHub Pull Request setup guide](/docs/continuous-integration/github-pr-workflow) to configure Personal Access Tokens and enable the workflow
- **GitLab users**: Check our [GitLab Merge Request setup guide](/docs/continuous-integration/gitlab-mr-workflow) for Project Access Token configuration (coming soon)

Both workflows provide the same core functionality - enforcing code review before production deployment - but use different terminology and authentication methods based on your Git provider.

## Using the PR/MR Workflow

After setting up the workflow for your Git provider, the process is the same regardless of whether you use GitHub or GitLab:

### Step 1: Create a Pull/Merge Request

1. Make your changes in the Development Workspace and commit them
2. Click the **Create PR** button (GitHub) or **Create MR** button (GitLab) in the top right corner
3. You'll be redirected to your Git provider to complete the PR/MR creation
4. Return to Holistics to see the PR/MR status tracked as "Open"

### Step 2: Collaborate and iterate

- Team members can review your changes and leave comments in your Git provider
- Continue making commits in Holistics - they'll automatically update the existing PR/MR
- No need to create new PRs/MRs for additional changes

### Step 3: Auto-publish on merge

- Once approved and merged to the `master` branch, changes automatically publish to production
- If auto-publish fails, use the **Publish** button in Holistics to retry manually
- For custom publish logic (e.g., avoiding weekend deployments), use our [Publish API](/docs/continuous-integration/auto-publish)

### Workflow flexibility

Admins can configure whether PRs/MRs are:
- **Optional** (default): Allow direct publishing for quick fixes while encouraging PRs/MRs for major changes
- **Required**: Enforce code review for every change, ensuring all modifications are reviewed

This setting is configured in **Settings > Project Settings > Git Integration**.