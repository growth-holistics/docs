---
title: "Content Archiving"
description: "Content Archiving feature provides a way to hide outdated items without permanently deleting them."
image: "https://media.holistics.io/a5b39f15-docs-archive-thumbnail.png"
toc_max_heading_level: 3
--- 

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [**Tags**](/docs/find-organize/tags)
:::

## Introduction

**Content Archiving** provides a way to hide outdated items without permanently deleting them. This helps maintain a clean analytics environment while preserving access to historical content when needed.

<img src="https://media.holistics.io/a5b39f15-docs-archive-thumbnail.png" alt = "Archive feature thumbnail" />


## Setting up

Content Archiving is powered by Holistics's existing [**tagging system**](/docs/find-organize/tags). A special tag will be designated as archive tag. Objects assigned this tag will acquire archived status.

As an admin, go to **Admin Settings > Endorsement & Archive** to designate a tag as an **archive tag**.

<img src="https://media.holistics.io/46258da9-docs-content-endorsement-configure-archived.png" alt = "Configure archive tag"/>

## Archive an object

To archive an object, simply add the archive tag to this object.

<VideoPlayer src="https://media.holistics.io/8ebe05b6-docs-archived-archiving-an-item.mp4" autoplay loop muted />

Once an object is archived:

- **Visiblity:**
  - They will no longer show up on **Reporting**, and will instead appear on the [**Archives**](/docs/find-organize/archive#manage-archived-objects) page. However:
  - They remain visible in **Development** to preserve the file structure.
  - Users can still include them from search results using the **Show archived items** toggle.
- **Indication:** 
  - An archive banner appears on the object, indicating its archived status.
- **Functionality:**
  - Data schedules and alerts running on archived dashboards are paused. After unarchive, they would restore to their initial states.
  - Shareable links and embedded links of archived dashboards continue to work normally.
  - Dashboard auto-run is disabled
- Archived objects can still be edited as usual.



:::info
- On Reporting, dashboards can only be archived, unarchived, or deleted if **Edit on Reporting** settings is enabled.
- Otherwise, all changes — including for datasets and models — must be made in **Development**.
- Changes only apply after the code is pushed to production.
:::


## Manage archived objects

Admins and analysts can manage all archived objects through a dedicated **Archives** page in **Reporting**.

<img src="https://media.holistics.io/ea003a43-docs-content-endorsement-archived-item-list.png" alt="Managing archived objects" />

<br/>

:::info
Since the Archive feature is powered by the tagging system, you can also view all associated objects with the archive tag in the `tags.aml` file. 
:::


### Unarchiving items
You can unarchive an object by removing the archive tag from it, or clicking the **Unarchive** button.

Unarchiving an item automatically shows it back to its original location and removes it from the Archive section. Then, all automated features (auto-run, schedules, alerts) become available again. 

### Deleting archived items

Deleting an archived item removes it completely from all locations in the application. This action is irreversible, so use with caution. 

## Archive recommendations

:::info Coming soon
This feature is currently in development and will be released soon!
:::

Items that haven't been viewed in the past 30 days will be recommended for archival. It can be accessed via the "Archive recommendations" panel within the Archive page.

<VideoPlayer src="https://media.holistics.io/82a9cf1a-docs-archive-recommendation-demo.mp4" autoplay loop muted />

## FAQs

#### 1. I couldn’t find Archive feature in our account. How can we get access to it?

This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 

If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. What would happen when I delete the archive tag?

When you delete the archive tag from the `tags.aml` file, it is permanently removed from your system. This leads to:

- All items that had this tag will lose both the tag itself and its archive status. All related functions such as data schedule and alert will resume to work normally.
- Your system will no longer have an active archive tag. To re-establish this function, you will need to designate another existing tag as archive.
