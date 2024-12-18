---
title: "Resolve Merge Conflicts"
description: "Learn how to resolve merge conflicts in AML Studio when updating from a remote branch"
sidebar_label: Resolve Merge Conflicts
---


## Introduction

:::tip You should know
A **merge conflict** arises when two Analysts make changes in the same line in a file, or one Analyst deletes a file but another Analyst makes edits in the same file.
:::

Merge conflicts are bound to happen when you pull changes from other branches. Should this happen, Holistics will use the standard Git syntax [conflict markers](https://git-scm.com/docs/gitattributes#Documentation/gitattributes.txt-text) to display conflicts during merging.

The merge cannot be executed automatically because **Git** cannot determine which changes to keep, so you will need to resolve the conflicts manually.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/merge-conflict.png" width="5120" height="2276" />

## How to resolve merge conflicts
<figure class="video-container">
    <iframe src="https://www.youtube.com/embed/6o7HaSnOBEE?si=8t4E6AjyVjS3zdPq" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

1. **Navigate to the conflicted files**: 
    - Click on the "Show Conflicts" button to see the list of conflicted files
    - You can jump to each file from this list
2. **Quickly choose which version you want to keep for a file**
    - Upon arriving at a conflicted file, you will open the **Quick resolve** option by default
    - From here, you can choose to keep your version or the incoming version for this file
    - Click Resolve, and Confirm to finish resolving the file
3. **Manually resolve the conflict for a file**
    - Aside from the **Quick resolve** option, you can always switch to the **Manual resolve** option to work in the code editor
    - Remember to delete the conflict markers as well
    - Click Resolve, and Confirm to finish resolving the file
4. **Quickly choose which version you want to keep for all files**
    - From the "Show Conflicts" button, click on the "Resolve all" button
    - Then, choose to apply either your version, or the incoming version for all files.
    - Confirm to finish

