---
title: "Resolve Merge Conflicts"
description: "Learn how to resolve merge conflicts in AML Studio when updating from a remote branch"
sidebar_label: Resolve Merge Conflicts
---


## Resolving Merge Conflicts

:::tip You should know

A **merge conflict** arises when two Analysts make changes in the same line in a file, or one Analyst deletes a file but other Analyst makes edits in the same file.

:::

There are bound to be merge conflicts when you pull changes from other branches. Should this happen, Holistics will use the standard Git syntax conflict markers ([Learn more](https://git-scm.com/docs/gitattributes#Documentation/gitattributes.txt-text)) to display conflicts during merging.

The merge cannot be executed automatically because **Git** cannot determine which changes to keep, so you will need to resolve the conflicts manually.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/merge-conflict.png" width="5120" height="2276" />

To resolve a merge conflict, follow these steps:

1. **Select which changes you want to keep**: their branches, your branches or both. If you want to discard a change, simply delete the corresponding code section.
2. Then, **Delete** the conflict markers.
3. **Commit** your changes.

## Syncing with External Repository

Holistics supports syncing from System repository into **your own external Git repository** stored in Github or Gitlab.

**Benefits**: The syncing will be two ways
- You can push from System Repository to External Repository for backup and external viewing purposes.
- You can make your own commits to External Repository, and push to System Repository to "deploy production"

**Develop locally:** You can use your own IDE code editors (e.g. VSCode) to do analytics development on your local environment, and deploy by simply pushing to System Repository.

**To enable Syncing with External Repository**: 
Simply go to Modeling 4.0 > Settings tab > click "Enable Git Workflow" > link to your own Github repository.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/enable-git-workflow.png" width="832" height="275" />