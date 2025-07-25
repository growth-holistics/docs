---
title: "Content Endorsement"
description: "Content endorsement provides your organization a powerful way to mark trusted and reliable content and data."
image: "https://media.holistics.io/58e96d78-docs-content-endorsement-thumbnail.png"
toc_max_heading_level: 3
--- 

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [**Tags**](/docs/find-organize/tags)
:::

## Introduction

**Content Endorsement** provides your organization a powerful way to mark trusted and reliable content and data. This helps users quickly identify the best information available for wider organizational use. 

<img src="https://media.holistics.io/58e96d78-docs-content-endorsement-thumbnail.png" alt = "Content Endorsement" />

## High-level mechanism

Content Endorsement is powered by Holistics's existing [**tagging system**](/docs/find-organize/tags). This means you will use your existing tag (or create a new one) and designate it as an **endorsed tag**. 

Once a tag is marked as endorsed, all objects associated with that tag will have a ✅ icon next to it.

<img src="https://media.holistics.io/9dd8c586-docs-content-endorsement-indicator.png" alt = "Endorsement indicator" />

:::warning important
Changes only apply after the code is pushed to production.
:::

## How-to

### Configure an endorsed tag

As an admin, you can can designate a tag as an **endorsed tag** in **Admin Settings > Endorsement & Archive**.

<img src="https://media.holistics.io/e446d04e-docs-content-endorsement-configure-endorsement.png" alt = "Configure endorsed tag" />

### Endorse an object
To endorse an object, simply add the endorsed tag to this object.

**Permissions:**
- **Development:** Anyone with access permission to Development can endorse an item.
- **Reporting:** Only admins and analysts have permission to endorse an item.

<VideoPlayer src="https://media.holistics.io/89b19b57-docs-content-endorsement-endorsing-an-item.mp4" autoplay loop muted />

## FAQ

#### 1. I couldn’t find Content Endorsement feature in our account. How can we get access to it?
This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 
If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. What would happen when I delete an endorsed tag?
When you delete an endorsed tag from the `tags.aml` file, it is permanently removed from your system. This leads to:
- All items that had this tag will lose both the tag itself and its **✅** endorsement icon.
- Your system will no longer have an active endorsed tag. To re-establish endorsement, you will need to designate another existing tag as endorsed.

#### 3. What would happen when I rename an endorsed tag?
Renaming affects both the items tagged and the behavior tied to the endorsed tag:

- **Case 1: Renaming a tag → an endorsed tag:**
    
    Similar to [merging tags](/docs/find-organize/tags#merging-tags):
    
    - All items from the renamed tag will be reassigned to the endorsed tag.
    - These items will now **inherit the [endorsed behavior](/docs/find-organize/content-endorsement#high-level-mechanism)**

- **Case 2: Renaming an endorsed tag → any other name**
    
    This tag will **no longer** be the endorsed tag: All tagged items will be reassigned to the new name and will now **lose the [endorsed behavior](/docs/find-organize/content-endorsement#high-level-mechanism).** 
     
    To reassign a new Endorsed tag, see [Configure an endorsed tag](/docs/find-organize/content-endorsement#configure-an-endorsed-tag).

:::note
A tag cannot be both endorsed and [archived](/docs/find-organize/archive). If the tag is already in one category, it cannot be reassigned to the other without removing the first role.
:::