---
slug: github-app-integration
title: "🔗 Connect GitHub at the org level with the Holistics GitHub App"
description: "Install the Holistics GitHub App on your GitHub organization to connect repos at the org level. No SSH keys, no PATs, no per-person setup."
date: 2026-05-08
tags: [new-feature, enhancement]
---

<VideoPlayer src="https://media.holistics.io/286ff40b-Holistics-GitHub-App-demo.mp4" title="Holistics GitHub App demo" />

**GitHub App integration** is coming to Holistics. You will be able to connect external Git repositories at the organization level through a single OAuth install, replacing the per-person Deploy Key (SSH) and Personal Access Token (HTTPS) setup.

What is coming:

- **One-click connect**: install the Holistics GitHub App on your GitHub org, pick the repos you want, and both git sync and PR Workflow are enabled in one step. No SSH keys to upload, no PATs to copy.
- **Org-level auth**: the connection belongs to your GitHub organization, not to any one person's account. Team changes will not break the integration.
- **HTTPS only, no SSH required**: works for orgs that prohibit org-wide SSH.
- **Centralized control**: permissions, repo access, and revocation are managed from your GitHub org settings, with a full audit log.
- **Smooth migration**: existing Deploy Key users can switch via "Reconnect with GitHub App" without recreating repos or losing branches.

Deploy Key and Personal Access Token remain available as fallbacks for non-GitHub providers and for orgs that prefer them.

We are sharing this early to gather feedback. If your team has specific requirements around permissions, install flow, or migration, we would like to hear about them.

## Learn more

- [Connect to GitHub with the Holistics GitHub App](/docs/git-version-control/connect-with-github-app)
- [External Git: overview](/docs/git-version-control/external-git)
- [Connect with SSH Deploy Key](/docs/git-version-control/connect-with-ssh-deploy-key)
