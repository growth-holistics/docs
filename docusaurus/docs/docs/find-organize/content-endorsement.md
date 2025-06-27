---
title: "Content Endorsement"
description: "Content endorsement provides your organization a powerful way to mark trusted and reliable content and data."
image: "https://media.holistics.io/2418b383-docs-content-endorsement-thumbnail.png"
toc_max_heading_level: 3
--- 
:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [**Tags**](/docs/find-organize/tags)
:::
## Introduction

**Content endorsement** provides your organization a powerful way to mark trusted and reliable content and data. This helps users quickly identify the best information available for wider organizational use. 

<img src="https://media.holistics.io/2418b383-docs-content-endorsement-thumbnail.png" alt = "Content Endorsement" />

## High-level mechanism

Content endorsement is powered by Holistics's existing [**tagging system**](/docs/find-organize/tags). This means you'll use your existing tag (or create a new one) and designate it as an **endorsed tag.** 

Once a tag is marked as endorsed, all objects associated with that tag will auto display a ✅ icon next to it.

<img src="https://media.holistics.io/9dd8c586-docs-content-endorsement-indicator.png" alt = "Endorsement indicator" />

## How-to
:::warning important
Changes only apply after the code is pushed to production.
:::

### Configure endorsed tag

As an admin, you can can designate a tag as an **endorsed** **tag** in **Admin Settings > Endorsement & Archive**.

<img src="https://media.holistics.io/e446d04e-docs-content-endorsement-configure-endorsement.png" alt = "Endorsement indicator" />

### Endorse an object

To endorse an object, simply add the endorsed tag to this object.
<video src="https://media.holistics.io/89b19b57-docs-content-endorsement-endorsing-an-item.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/89b19b57-docs-content-endorsement-endorsing-an-item.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## FAQ

#### 1. I couldn’t find Content Endorsement feature in our account. How can we get access to it?

This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 

If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. What would happen when I delete an endorsed tag?

When you delete an endorsed tag from the `tags.aml` file, it is permanently removed from your system. This leads to:

- All items that had this tag will lose both the tag itself and its **✅** endorsement icon.
- Your system will no longer have an active endorsed tag. To re-establish endorsement, you will need to designate another existing tag as endorsed.