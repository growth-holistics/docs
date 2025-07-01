---
title: "Archive"
description: "Archive feature provides a way to hide outdated items without permanently deleting them."
image: "https://media.holistics.io/6342c935-docs-archive-thumbnail.png"
toc_max_heading_level: 3
--- 

<!-- :::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [**Tags**](/docs/find-organize/tags)
::: -->

:::tip Coming soon
This feature is currently in development and will be available soon.
:::

## Introduction

**Archive** feature provides a way to hide outdated items without permanently deleting them. This helps maintain a clean analytics environment while preserving access to historical content when needed.

<img src="https://media.holistics.io/6342c935-docs-archive-thumbnail.png" alt = "Archive feature thumbnail" />

## High-level mechanism

Archive is powered by Holistics's existing [**tagging system**](/docs/find-organize/tags). This means you will use your existing tag (or create a new one) and designate it as **archive tag**. 
Once a tag is marked as archived, the following happens to all objects associated with that tag:
Once a tag is marked as archived, the following happens to all objects associated with that tag:

- They will no longer show up on **Reporting**, and will instead appear on the [**Archives**](/docs/find-organize/archive#managing-archived-objects) page. However:
    - They remain visible in **Development** to preserve the file structure.
    - Users can still include them from search results using the **Show archived items** toggle.
- An archive banner appears on the object, indicating its archived status.
- Dashboard auto-run is disabled and cannot be re-enabled.
- Data schedules and alerts running on archived dashboards are paused and cannot be resumed or newly created.

:::warning important
- Changes only apply after the code is pushed to production.
- Archived objects can still be edited as usual.
- Shareable links and embedded links of archived dashboards continue to work normally.
:::

## How-to

### Configure archived tag

As an admin, you can designate a tag as an **archive tag** in **Admin Settings > Endorsement & Archive**.

<img src="https://media.holistics.io/46258da9-docs-content-endorsement-configure-archived.png" alt = "Configure archived tag"/>

### Archive an object

To archive an object, simply add the archived tag to this object.

<VideoPlayer src="https://media.holistics.io/8ebe05b6-docs-archived-archiving-an-item.mp4" autoplay loop muted />

### Manage archived objects

Admins and analysts can manage all archived objects through the dedicated **Archives** page in **Reporting**.

Since Archive feature is powered by [**tagging system**](/docs/find-organize/tags), you can also view all associated objects with archived tag in `tags.aml` file. 

<img src="https://media.holistics.io/ea003a43-docs-content-endorsement-archived-item-list.png" alt = "Managing archived objects" />

#### Unarchiving items

You can unarchive an object by removing the archive tag from it, or click “**Unarchive**” button.

Unarchiving an item automatically shows it back to its original location, and removes it from the Archive section. Then, all automated features (auto-run, schedules, alerts) become available again. 

#### Deleting archived items

Deleting an archived item removes it completely from all locations in the application. This action is irreversible, so use with caution. 

<!-- #### Archive recommendations

This section helps you identify content that may be ready for archiving. It provides a list of items that have not been viewed in **Reporting** in the last 30, 60, or 90 days.

<img src="https://media.holistics.io/9106ec6d-docs-content-endorsement-archive-recommendation.png" alt = "Archive recommendations" /> -->

## FAQs

#### 1. I couldn’t find Archive feature in our account. How can we get access to it?

This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 

If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. What would happen when I delete the archive tag?

When you delete the archive tag from the `tags.aml` file, it is permanently removed from your system. This leads to:

- All items that had this tag will lose both the tag itself and its archive status. All related functions such as data schedule and alert will resume to work normally.
- Your system will no longer have an active archive tag. To re-establish this function, you will need to designate another existing tag as archive.
