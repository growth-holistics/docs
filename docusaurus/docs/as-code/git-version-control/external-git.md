---
title: "GitHub/GitLab Integration"
description: "Link Holistics project to GitHub/GitLab"
---

## Introduction

By default, your analytics code in Holistics is kept in an internal Git repository that Holistics maintains. In case you want to have more granular control of your code base, you can easily connect your Holistics account with an external online repository in GitHub or GitLab

Benefits of using an external repository:

- You have direct access to a backup version of your analytics code.
- You can apply proper data governance and quality control protocols by enforcing code review (i.e [pull requests/merge requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)) before someone click **Deploy to production**.
- You can leverage your own local editor (i.e VS Code) to manage Holistics modeling layer and push changes back to Holistics conveniently.

## How to connect to your External Git Repository

:::info
Ensure that your external Git repository is **a bare repository**. It must not have any commits, or contain any default file like `README.md`, `LICENSE.md`, etc.
:::


1. Create an **empty Git repository** (without a README) on **GitHub**, **GitLab** or any Git-based version control platform of choice.
   <details><summary><b>If you use Github to initialize a new repository</b></summary>
    <p>

   When initializing a new repository in <b>Github</b>, be careful **not to select the options to generate default files**.

    <img src="https://cdn.holistics.io/docs/as-code/github-option.png" width="500" height="500"    />
    </p>
    </details>

2. Navigate to the **Version Control Settings** page.
   <img alt="" title="" src="https://cdn.holistics.io/docs/v4/git-integration/connect-to-git.png" width="1694" height="752" />
3. Get the SSH URL for the external Git repository.
4. Paste the SSH URL into the “SSH URL” field on the **Version Control Settings** page.
5. Copy the **Deploy Key** which Holistics provides on the **Version Control Settings** page and paste it into the Settings for the repository:
   <img alt="" title="" src="https://cdn.holistics.io/docs/external-git/provider.png" width="5120" height="4176" />
   - Be sure to select the **Allow write access** option because Holistics requires this setting in order to make and deploy changes.
     <img alt="" title="" src="https://cdn.holistics.io/docs/external-git/allow-write.png" width="5120" height="2720" />
6. Navigate back to the **Version Control Settings** page and click **Test connection**.
7. Once the connection is successfully established, a new `master` branch will appear in the repository, along with a set of folders, one for each object type that is synced. Holistics will then sync with the `master` branch in the repository as the **Production** branch.

### Important Notes

- Any changes made in Holistics will be synced to the **External Repository** at the corresponding branches
- Any changes merged into the `master` branch in **Git** will be reflected in the Holistics. However, **it won't affect your production directly**. You will need to pull changes from master branch and merge to your current branch in Holistics. After that, you can click **Deploy to production**.

## Example workflow with External Git Repository

Besides the [three simple steps](/as-code/git-version-control/index.md#how-it-works) when using Holistics' default repository, the workflow should include a manually enforced **Code Review process** in the external repository.

<img alt="The workflow when using AML studio with External Git repository" title="" src="https://cdn.holistics.io/docs/external-git/aml-git-workflow.png" width="5120" height="2436" />

In AML Studio, after a data developer **Commit and Push** their code, instead of clicking **Deploy to production** right away, they should go through the code review process as follow:

1. The data developer goes to the external Git repository, and create a Pull Request (PR), then ask for a review from another team member.
2. If the PR is approved, the developer merges the PR to the `master` / `main` branch. Then go back to Holistics AML studio and click **Deploy to Production**.
3. If the reviewer requests some changes, the developer should go back to AML studio, modifies as requested, and push again. 

## How to enforce the Code Review process

Currently, Holistics have not implemented an internal code review feature similar to that of GitHub/GitLab, and users can deploy directly to production right after committing.

To make sure the changes must go through a review before deployment, you can use the **Branch Protection** feature of GitHub / GitLab. For example, in GitHub:

1. Go to your GitHub repository, go to **Settings -> Branches -> Add branch protection rule**. Input `master` to the **Branch name pattern** field, and select any protection rule you requires. **Require a pull request before emerging** is a must.

   ![](https://cdn.holistics.io/docs/v4/git-integration/branch-protection.png)

2. Now you will not be able to to deploy to production without first creating a Pull Request (PR). In this step, you **must use option `Create a merge commit`** instead of `Squash and merge` or `Rebase and merge`. 
   
   The reason is that our Git Actions depend on Commit History. Thus, if you use either `Squash and Merge` or `Rebase and merge` methods, the commit history is modified so that Holistics cannot detect if the deployed commit is merged to master or not.

   ![Merge Pull Request](https://cdn.holistics.io/docs/v4/git-integration/merge-pull-request.png)

3. After the PR has been successfully merged to `master`, return to Holistics and click **Deploy to Production**.

Here is a video demonstrating the whole process:

<video src="https://cdn.holistics.io/docs/v4/git-integration/Demo%20-%20PR%20Workflow%20-%20Workaround.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/docs/v4/git-integration/Demo%20-%20PR%20Workflow%20-%20Workaround.mp4">download it</a>
  and watch it with your favorite video player!
</video>

You can learn more about this process via the official docs of the Git providers:
- [GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)
- [GitLab](https://docs.gitlab.com/ee/user/project/protected_branches.html)