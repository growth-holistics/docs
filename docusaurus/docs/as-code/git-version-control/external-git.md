---
title: "Github/Gitlab Integration"
description: "Link Holistics project to Github/Gitlab"
---

## Introduction

This page explains how you can link your Holistics project with Github/Gitlab.

## Benefits

- You can have a backup version of the analytics code.
- You can apply proper data governance and quality control protocols by enforcing review (i.e [pull requests/merge requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)) before someone click _Deploy to production_.
- You can leverage your own local editor (i.e VS Code) to manage Holistics modeling layer and push changes back to Holistics conveniently.

## How to connect to your External Git Repository

:::warning
Ensure that your external Git repository is **a bare repository**. It must not have any commit, or contain any default file like `README.md`, `LICENSE.md`, etc.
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
6. Navigate back to the **Version Control Settings** page and click _Test connection_.
7. Once the connection is successfully established, a new `master` branch will appear in the repository, along with a set of folders, one for each object type that is synced. Holistics will then sync with the `master` branch in the repository as the **Production** branch.

### Important Notes

- Any changes made in Holistics will be synced to the **External Repository** at the corresponding branches
- Any changes merged into the `master` branch in **Git** will be reflected in the Holistics. However, **it won't affect your production directly**. You will need to pull changes from master branch and merge to your current branch in Holistics. After that, you can click _Deploy to production_.

## The workflow when using AML studio with External Git repository

Besides 3 simple [steps](/as-code/git-version-control/index.md#how-it-works) when using Holistics' default repository, the workflow should include a manually enforced Pull Request (PR) process in External Git Repository.

<img alt="The workflow when using AML studio with External Git repository" title="" src="https://cdn.holistics.io/docs/external-git/aml-git-workflow.png" width="5120" height="2436" />

⚠️ **_IMPORTANT_**: After pushing, do not click **_Deploy_** right away.

Instead, go to the external Git repository, and create a Pull Request (PR). Ask for a review from another team member.

- If the PR is approved, merge the PR to master. Then go back to Holistics AML studio and _Deploy_.
- If the reviewer requests some changes, go back to AML studio, add more changes, and push. Repeat the review process.

## How to turn off direct production deployment via Holistics UI?

:::info
**Q: Can we turn off the ability to directly deploy to production in Holistics UI?** We require multiple code reviews before deployment, and want to do it within the Github's PR (or Gitlab's MR) workflow.
:::

Currently, we do not offer a feature to prevent users from directly deploying to production without enforcing the pull request (PR) process. However, there's a workaround: **Branch protection**.

1. Go to your Github repository and turn on branch protection rule for `master` branch ([Learn More](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule))

2. Now you're unable to deploy to production without going through a pull request review, followed by merging into `master` branch.
   
   In this step, you **must use option `Create a merge commit`** instead of either `Squash and merge` or `Rebase and merge`. 
   
   The reason is that our Git Actions depend on Commit History. Thus, if you use either Squash and Merge or Rebase and merge method, the commit history is modified so that Holistics cannot detect if the deployed commit is merged to master or not.
   ![Merge Pull Request](https://cdn.holistics.io/docs/v4/git-integration/merge-pull-request.png)

3. After the PR has been successfully merged to `master`, return to Holistics and click 'Deploy to Production'.

Refer to the video below:

<video src="https://cdn.holistics.io/docs/v4/git-integration/Demo%20-%20PR%20Workflow%20-%20Workaround.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/docs/v4/git-integration/Demo%20-%20PR%20Workflow%20-%20Workaround.mp4">download it</a>
  and watch it with your favorite video player!
</video>