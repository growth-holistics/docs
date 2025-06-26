---
title: "Tags"
description: "Tagging system is the categorical method that allows user to organize their content."
image: "https://media.holistics.io/9f728f6d-docs-tags-thumbnail.png"
toc_max_heading_level: 3
--- 

## Introduction

Tags help you efficiently categorize the analytics content, allowing users to quickly discover related items through meaningful categories and labels.

For highlighting important items or hiding outdated ones, check out [**Content Endorsement**](/docs/find-organize/content-endorsement) and [**Archive**](/docs/find-organize/archive).

<img src="https://media.holistics.io/9f728f6d-docs-tags-thumbnail.png" alt = "Tagging System" />

## High-level concept

Tags are a type of object metadata that helps organize and categorize your analytics content. Tags can be applied to data models, datasets, and dashboards. 

Key characteristics:

- **Unique name:** Each tag name must be unique and are case insensitive. Renaming a tag to an existing name will [merge these two tags](/docs/find-organize/tags#merging-tags).
- **Nested structure**: You can create nested tags up to one level deep (e.g., `status/done`).
- **Enrich details**: You can make your tags more meaningful and visually distinctive by adding descriptions and colors.

## How-to
:::warning important
Changes are only fully applied after they are published to production.
:::

### Create tags

You can create tags in two ways:

- **Centralized in `tags.aml`**: Create and manage tags in the `tags.aml` file located in the **Development** workspace, under the `settings` folder. You can modify that file using either the Visual editor or Code editor. Using this file, you can:
    
    - Create, view, edit, and delete tags
    - Manage all data models, datasets, and dashboards associated with a specific tag
    
    
- **Directly on objects:** Create tags on-the-fly by adding them directly to objects without pre-defining them.

<video src="https://media.holistics.io/a7662ff1-docs-tags-create-tags.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/a7662ff1-docs-tags-create-tags.mp4">download it</a>
  and watch it with your favorite video player!
</video>

:::warning important
- `tags.aml` file is not created by default. You can create it manually, or it will be auto-generated when you add your first tag.
- To ensure changes propagate across all linked files, **always use the Visual Editor when updating tags**. Updates made through the Code Editor will not automatically apply to related files.
:::

### Add tags to an item

Tags can be assigned to (or removed from) items in both environments:

- **In Development**: You can either assign existing tags to an item, or create a new one.
- **In Reporting**: You can only assign existing tags to an item.

<!-- Any user with edit permissions on a specific item can assign and remove tags from that item. -->
<video src="https://media.holistics.io/7e03e274-docs-tags-add-tags.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/7e03e274-docs-tags-add-tags.mp4">download it</a>
  and watch it with your favorite video player!
</video>

 #### Supported objects

- Data model
- Dataset
- Dashboard
- Widget _(to be supported)_
- Field _(to be supported)_

### Syntax

#### `tags.aml` file

```tsx
// Create a new tag in tags.aml
Tag {
	name: 'Sales'	
	description: 'Relates to Sales team.' // Optional
	color: '#C53BFF7'  // Optional
}

Tag {
	name: 'status/WIP' // Nested tag is supported	
	description: "Don't use these items." // Use double quote if the content includes quote marks.
}
```

#### Object’s file (e.g., `dashboard.page.aml`)

```tsx
// Add a tag to a data model
@tag('marketing', 'high-level metrics')
Model facebook_ads {
  type: 'table'
  label: 'Facebook Ads Data'
  description: ''
  data_source_name: ''
}

// Add a tag to a dashboard
@tag('status/WIP', 'verified')
Dashboard ecommerce {
	block v1: VizBlock {
	}
}
```

## Special cases

### Ad hoc tags

Ad hoc tags are tags **created directly on an item, using Code Editor.** These tags are visible in the Visual Editor but not available in the code file of the `tags.aml` file. They display with a dashed border to visually distinguish them from normal tags.

Once you add metadata to these tags, they will be auto-added to `tags.aml` and become a normal tag.

<video src="https://media.holistics.io/aaaeb319-docs-tags-adhoc-tag.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/aaaeb319-docs-tags-adhoc-tag.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### Merging tags

You can merge two existing tags **by renaming one tag to match another in the `tags.aml`** file. This is useful when you have duplicate or similar tags that should be consolidated.

After merging:

- All items previously tagged with tag A are auto-reassigned to tag B
- The merged tag retains all metadata and characteristics of the original tag B
- Tag A is removed from the system

For example, if you rename “Marketing Dept” to “Marketing,” all dashboards and datasets tagged with “Marketing Dept” will automatically be retagged as “Marketing". 

<img src="https://media.holistics.io/6cb14a53-docs-tags-merge-tags.png" alt = "Merging tags" />

### Tags of extended items

When you extend an item from a master item using [AML Extend](/as-code/aml/extend), the extended item automatically inherits all tags from its master. However, if you add new tags directly to the extended item using code, these new tags will override the inherited tags. 

For example, imagine you have a master dashboard called “**Original Ecommerce**” with two tags `status/WIP` and `high-level metrics` .

<img src="https://media.holistics.io/8f097d19-docs-tags-extend-original.png" alt = "Tags of extended items - Original" />

When you create an extended dashboard named “**Extend Ecommerce**” from “**Original Ecommerce**”, it will initially inherit these two tags:

<img src="https://media.holistics.io/a204c003-docs-tags-extend-inherit.png" alt = "Tags of extended items - Inherit" />

But, if you then add a new tag, `dept/Sales`, directly to the “**Extend Ecommerce**” dashboard, it will only have the `dept/Sales` tag. The inherited tags (`status/WIP` and `high-level metrics`) will be replaced.

<img src="https://media.holistics.io/a1315ea4-docs-tags-extend-overwrite.png" alt = "Tags of extended items - Overwrite" />

## FAQs

#### 1. We’re on version 3.0. How can we use Tags and Endorsement features?

Tagging System is available exclusively on **Holistics version 4.0**. Please ensure you are using this version. 

If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration).