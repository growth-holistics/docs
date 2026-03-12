---
title: "Connect to GitHub, GitLab, Bitbucket, and more"
description: "Link Holistics project to GitHub, GitLab, Bitbucket, or any SSH-compatible Git provider"
---

:::info Note
External Git is available to all customers in **Standard Plan and above**.
:::

## Introduction

Holistics stores your analytics code in an internal Git repository by default. Connecting it to your own external repository lets you use your team's existing Git tools and workflows on GitHub, GitLab, Bitbucket, or any SSH-compatible provider.

Benefits of connecting an external repository:

- **Enforce code review before changes go live.** Require [pull request approvals](/docs/continuous-integration/pr-workflow-auto-deploy) so no change reaches production without a review.
- **Integrate with your CI/CD pipeline.** Auto-publish to Holistics production whenever a PR is merged to `master`.
- **Work in your local editor.** Use VS Code or any editor to write and manage your analytics code, then push changes directly.
- **Keep your code in your own account.** Your team gets a full copy of the analytics codebase, visible in your company's Git history.

## How it works

When you connect an external repository, Holistics mirrors your analytics code there. 

* Any change made in Holistics, on any branch, is pushed to the corresponding branch in your external repo. 
* The `master` branch is treated as production: pushing or merging changes into `master` externally will trigger an auto-publish to Holistics production, but only if you've set up the [Pull Request workflow](/docs/continuous-integration/pr-workflow-auto-deploy) or [Publish API](/docs/continuous-integration/auto-publish).

## How to connect {#how-to-connect}

:::info
Your external repository must be **completely empty**: no commits, no README, no LICENSE, no default files of any kind.
:::

1. Create an **empty Git repository** on your provider of choice.
  
    Regardless of which provider you use, make sure **not to initialize the repository with any default files** (README, LICENSE, etc.). Below is an example for GitHub:

    <img src="https://cdn.holistics.io/docs/as-code/github-option.png" width="500" height="500" />

2. In Holistics, navigate to the **Version Control Settings** page.

    <img alt="Holistics Version Control Settings page with 'Connect to Git Provider' button." title="" src="https://cdn.holistics.io/docs/v4/git-integration/connect-to-git.png" width="1694" height="752" />

3. In the **Connect Git Provider** dialog, select your provider, **GitHub**, **GitLab**, or **Other** (for Bitbucket and any other SSH-compatible provider). Then enter your repository's **SSH URL** and click **Continue**.

4. Holistics will generate a **Deploy Key** for your repository. Copy it and add it to your repository's settings:

    <img alt="Holistics 'Connect Git Provider' dialog showing the generated Deploy Key to be copied." title="" src="https://cdn.holistics.io/docs/external-git/provider.png" width="5120" height="4176" />

    Make sure to enable **Allow write access** — Holistics needs this to sync changes back to your repo.

    <img alt="Git provider settings page for adding a deploy key, with the 'Allow write access' option highlighted." title="" src="https://cdn.holistics.io/docs/external-git/allow-write.png" width="5120" height="2720" />

    :::info
    The Deploy Key is a public key, even if exposed, it can't be used to access your repository on its own. Learn more about [how Deploy Keys are secured](#how-secure-deploy-key).
    :::

5. Navigate back to the **Version Control Settings** page and click **Test connection**.

6. Once the connection is established, Holistics initializes your repository with a `master` branch and a set of folders — one for each object type that's synced.

## After connecting

Here's how the sync works once you're connected:

- **Holistics → external repo:** Any commit made in Holistics is automatically pushed to the corresponding branch in your external repository.
- **External repo → Holistics production:** Changes merged into `master` in your external repo will be auto-published to Holistics production, as long as:
  - You've set up auto-publish via [**Pull request workflow**](/docs/continuous-integration/pr-workflow-auto-deploy) (recommended) or the [**Publish API**](/docs/continuous-integration/auto-publish)
  - Your changes have no validation errors

To get the most out of this setup, consider enforcing a [**pull request & code review process**](/docs/continuous-integration/pr-workflow-auto-deploy) on your external repository.

:::danger
Do not rewrite or modify commit history (e.g. force push) in your external repository. Holistics' sync depends on linear commit history, modifying it can cause unexpected behavior.
:::


## Frequently Asked Questions

### 1. What happens if I unlink my connection to an external repository?

![Dialog box confirming unlinking from an external Git repository](https://cdn.holistics.io/product/modeling-unlink-external-git-20250203-580.png)

No worries, unlinking won't delete your changes or break anything. Your projects and dashboards keep working normally because everything is stored in Holistics' internal repository. **You can unlink anytime without any impact**.

### 2. Can I connect Holistics to an existing repository?

Yes, but only if the repository is either:
- Completely empty, or
- Was previously connected to Holistics (i.e., you unlinked it and want to reconnect)

Otherwise, the Git histories won't match and the connection will fail.

### 3. How can I migrate my repository (e.g., from GitHub to GitLab or Bitbucket)?

Here's how to switch providers:

1. Import your repository to the new platform (e.g., [GitHub to GitLab](https://docs.gitlab.com/ee/user/project/import/github.html), [GitHub to Bitbucket](https://support.atlassian.com/bitbucket-cloud/docs/import-a-repository-from-github-or-gitlab/))
2. In Holistics, unlink your current repository
3. Connect to the newly imported repository

### 4. Does Holistics support Bitbucket or other Git providers?

Yes, **Bitbucket** and any Git provider that supports SSH connections will work. In the Connect Git Provider dialog, select **Other** and enter your repository's SSH URL.

For custom Git domains (e.g. a self-hosted GitLab or Gitea instance), we'll need to verify them first for security. Just [submit a verification request](https://form.jotform.com/201562151159045?ticketType[2]=true&priority14[1]=true&subject=Git%20Domain%20Verification%20Request) and our team will review and approve it.

### 5. How secure is the Deploy Key method? {#how-secure-deploy-key}

Short answer: Holistics only stores the **private key** on our servers, your Git provider only ever receives the **public key**, which is harmless on its own.

In more detail, when you connect, Holistics generates an SSH key pair:
- **Public Key**: This is what you paste into your Git provider's settings. Even if exposed, it grants no repository access without the corresponding private key.
- **Private Key**: Stays on Holistics servers and is never exposed. It's protected with multiple layers:
  - Encrypted with a passphrase
  - The passphrase itself is also encrypted
  - Stored in secure infrastructure with strict access controls

Additional security properties:
- The Deploy Key is scoped to a single repository, no broader account access
- You control write permissions via the "Allow write access" toggle in your Git provider
- You can revoke access instantly by removing the key from your repository settings
- No OAuth tokens or app credentials are stored
