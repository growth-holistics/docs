---
title: "Code Review Process"
description: "Implement a pull request/code review process for analytics development in Holistics, just like software development."
image: "https://cdn.holistics.io/docs/external-git/aml-git-workflow.png"
---

## Introduction

After [connecting to an external Git repository](/docs/git-version-control/external-git), to make full use of your new setup, you can enforce a pull request & code review process. 

## Example workflow with Code Review

Aside from the steps in the [default workflow](/docs/git-version-control#high-level-workflow) with version control in Holistics, the code review process should happen before **Publish**.

<img alt="The workflow when using AML studio with External Git repository" title="" src="https://cdn.holistics.io/docs/external-git/aml-git-workflow.png" width="5120" height="2436" />

In Development, after a data developer **Commit** their code, instead of clicking **Publish** to production right away, they should go through the code review process as follows:

1. The data developer goes to the external Git repository, and creates a Pull Request (PR), then asks for a review from another team member.
2. If the PR is approved, the developer merges the PR to the `master` / `main` branch. Then go back to Holistics Development and click **Publish** to Production.
3. If the reviewer requests some changes, the developer should go back to Holistics Development, modify as requested, and push again. 


## How to enforce the Code Review process

Currently, Holistics **has not implemented** an internal code review feature similar to that of GitHub/GitLab, and users can publish directly to production right after committing. 

To make sure the changes must go through a review before publishing, you can use the **Branch Protection** feature of GitHub / GitLab. For example, in GitHub:

1. Go to **your GitHub repository**. After that: 

   a. go to **Settings -> Branches -> Add branch protection rule**. 
      ![add-branch-protection-rule](https://cdn.holistics.io/product/modeling-branch-protection-rule-20241120-413.png)

   b. Input `master` to the **Branch name pattern** field, and select any protection rule you need. 
      ![add-branch-name-pattern](https://cdn.holistics.io/product/modeling-add-branch-name-pattern-20241120-414.png)

   c. Select **Require a pull request before merging** 
      ![](https://cdn.holistics.io/product/modeling-branch-production-rule-20241030-353.png)

   d. Select **Do not allow bypassing the above settings**
      ![](https://cdn.holistics.io/product/modeling-code-review-not-bypassing-20241120-412.png)


2. Now you will not be able to to publish to production without first creating a Pull Request (PR). In this step, you **must use option** `Create a merge commit` instead of `Squash and merge` or `Rebase and merge`. 
   
   The reason is that our Git Actions depend on Commit History. Thus, if you use either `Squash and Merge` or `Rebase and merge` methods, the commit history is modified so that Holistics cannot detect if the published commit is merged to master or not.

   ![Merge Pull Request](https://cdn.holistics.io/docs/v4/git-integration/merge-pull-request.png)

3. After the PR has been successfully merged to `master`, you have 2 options to Publish your changes to Production:

   a. **Manual approach**: return to Holistics and click **Publish** to Production.

   b. **Auto-publish**: or you can leverage our **[Publish API](/docs/continuous-integration/auto-publish)** to auto Publish your changes whenever your PR is merged to master (via your GitHub)


Here is a video demonstrating the whole process (using Manual Approach):

<video src="https://cdn.holistics.io/docs/v4/git-integration/Demo%20-%20PR%20Workflow%20-%20Workaround.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/docs/v4/git-integration/Demo%20-%20PR%20Workflow%20-%20Workaround.mp4">download it</a>
  and watch it with your favorite video player!
</video>

You can learn more about this process via the official docs of the Git providers:
- [GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)
- [GitLab](https://docs.gitlab.com/ee/user/project/protected_branches.html)

