---
title: "Pull Request Workflow in Holistics"
description: "Learn how to setup PR Workflow in Holistics"
---

:::info Open Beta
PR Workflow is in open beta and currently supports GitHub only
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

- If you're using GitHub, please refer to [Set up Pull Request Workflow (for GitHub)](/docs/continuous-integration/github-pr-workflow)
- If you're using GitLab, please refer to [Set up Merge Request Workflow (for GitLab)](/docs/continuous-integration/gitlab-mr-workflow)

## Using the PR Workflow

Once you have set up the PR workflow, here's how to use it:

### Step 1: Make changes and create a PR

* Make changes to your files in Development Workspace. And then Commit 
* Click on **Create PR** button in the top right corner
* After that, you will be redirected to GitHub to create a PR.
* Once the PR is created, back in Holistics, you will see the PR status has been updated in Holistics with `Open status`.

### Step 2: Review, update, and approve the PR

* Once the PR is created, other people can review your PR and make comments.
* In the meantime, you can make changes to your PR in Holistics.

### Step 3: Publish the PR

* Once the PR is approved and merged to `master` branch, the changes will be published to production automatically.
* If somehow the Publish process failed, you can try to publish it manually by clicking on **Publish** button in Holistics.
* In case you want to customize the Publish logic (for e.g., don't publish to production in weekend), you can use our [Publish API](/docs/continuous-integration/auto-publish) instead of our normal Auto-Publish workflow.