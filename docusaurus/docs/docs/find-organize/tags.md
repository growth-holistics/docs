---
title: "Tags"
description: "Tagging system is a categorical method that allows user to organize their content."
image: "https://media.holistics.io/ad3e0d43-docs-tags-thumbnail.png"
toc_max_heading_level: 3
--- 

## Introduction

Tags help you efficiently categorize analytics content, allowing users to quickly discover related items through meaningful categories and labels.

<img src="https://media.holistics.io/ad3e0d43-docs-tags-thumbnail.png" alt = "Tagging System" />

## High-level concept

Tags are a type of object metadata that helps organize and categorize your analytics content. Tags can be assigned to dashboards, datasets, and data models.

Key characteristics:

- **Unique name:** Each tag name must be unique and is case insensitive. Renaming a tag to an existing name will [merge these two tags](/docs/find-organize/tags#merging-tags).
- **Nested structure**: You can create nested tags up to one level deep (e.g., `status/done`).
- **Enrich details**: You can make your tags more meaningful and visually distinctive by adding descriptions and colors.

## How-to
<!-- 
:::warning important
- Changes are only fully applied after they are published to production.
- To ensure changes propagate across all linked files, **always use the Visual Editor when updating tags**. Updates made through the Code Editor will not automatically apply to related files.
- `tags.aml` file is not created by default. You can create it manually, or it will be auto-generated when you add your first tag.
- We don't recommend deleting the `tags.aml` file, all tags will become [ad hoc tags](/docs/find-organize/tags#ad-hoc-tags).
::: -->

### Create tags

:::tip
We provide a quick start to set up with our recommended tag list and configure two special tags ([endorsed](/docs/find-organize/content-endorsement)/[archived](/docs/find-organize/archive)) for you. Follow the tutorial [here](/docs/find-organize/tags#2-how-to-set-up-your-tagging-system).
:::

You can create tags in two ways:

- **Centralized in `tags.aml`**: All tags are centralized in the `tags.aml` file, located in Development > settings folder. Using the Code or Visual editor, you can:
    
    - Create, view, edit (name, description, and color), and delete tags
    - Manage all data models, datasets, and dashboards associated with a specific tag
    
- **Directly on objects:** Create tag by adding them directly to objects without pre-defining them.

<VideoPlayer src="https://media.holistics.io/a7662ff1-docs-tags-create-tags.mp4" autoplay loop muted />

### Add tags to an item

Tags can be assigned to (or removed from) items in both environments:
- **In Development**: You can either assign existing tags to an item, or create a new one.
- **In Reporting**: You can only assign existing tags to an item.

Any user with edit permissions on a specific item can assign and remove tags from that item.

<VideoPlayer src="https://media.holistics.io/7e03e274-docs-tags-add-tags.mp4" autoplay loop muted />

#### Supported objects

- Data model
- Dataset
- Dashboard
- Widget _(to be supported)_
- Field _(to be supported)_

## Syntax

**`tags.aml` file**: This file centralized as-code definition of all tags.

```aml {title="settings/tags.aml"}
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

**Object’s file (e.g., `dashboard.page.aml`)**: In each tagged object's file, tags are reference as-code.

```aml {title="dashboard.page.aml"}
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

Ad hoc tags are tags **created directly on an item, using the Code Editor.** These tags are visible in the Visual Editor but not available in the code file of the `tags.aml` file. They display with a dashed border to visually distinguish them from normal tags.

Once you add metadata (color, description) to these tags, they will be auto-added to `tags.aml` and become a normal tag.

<VideoPlayer src="https://media.holistics.io/aaaeb319-docs-tags-adhoc-tag.mp4" autoplay loop muted />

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

#### 2. How to set up your tagging system?
**Option 1: Auto setup** _(Available to admins without the `tags.aml` file)_
- Go to Development, open any object file
- Select **Set up for me** to automatically apply our recommended tag list and configure two special tags ([endorsed](/docs/find-organize/content-endorsement)/[archived](/docs/find-organize/archive)). 
- Publish to save your changes

<VideoPlayer src="https://media.holistics.io/e1ce9f9b-quick-set-up.mp4" autoplay loop muted />

**Option 2: Manual setup** _(Available to analysts and admins)_
- Go to Development, find your `tags.aml` file in **settings** folder or create it yourself
- Copy our recommended list of tags into your `tags.aml` file
- Publish to save your changes

<Tabs defaultValue="1.0"
values={[
    {label: "View the list", value: '1.0'},
    {label: "Get the code", value: '2.0'},
]}>
<TabItem value = "1.0">
<img alt="" title="" src="https://media.holistics.io/95582bbc-default-tag-list.png" width="75%"/>
</TabItem>

<TabItem value = "2.0">
```
// #############################################################
// 📘 TAGGING SYSTEM OVERVIEW
//
// This section defines a reusable tagging system to simulate how BI teams manage:
// - ✅ Trust: What is recommended?
// - 📊 Status: Is it up to date and ready to use?
// - 🚨 Issues: What are the known issue?
// - 🧑‍💼 Owner: Who is responsible for this content?
//
// 🎯 PURPOSE:
// Tags help BI teams communicate quality, lifecycle, and audience directly inside the reporting tool.
// It's part of a best practice for dashboard governance.
//
// 🛠️ SETUP INSTRUCTIONS:
// You can selectively uncomment relevant Tag blocks below to include in your demo or project.
// For more information, visit our public docs:
// - https://docs.holistics.io/docs/find-organize/tags
// - https://docs.holistics.io/docs/find-organize/content-endorsement
// - https://docs.holistics.io/docs/find-organize/archive
//
// #############################################################

// ---------------------
// ✅ TRUST TAGS
// Signal how trustworthy or recommended this content is
// ---------------------
Tag {
  name: 'Trust/Endorsed'
  description: 'The item is highly recommended.'
  color: '#00ff00'
}

// ---------------------
// 📊 STATUS TAGS
// Communicate lifecycle state of the content
// ---------------------
Tag {
  name: 'Status/Active'
  color: '#00ff00'
  description: 'The item is ready to use.'
}

Tag {
  name: 'Status/Archived'
  color: '#808080'
  description: 'The item is no longer maintained and only preserved for historical or reference purposes.'
}

Tag {
  name: 'Status/Deprecated'
  color: '#808080'
  description: 'The item is outdated and will eventually be removed.'
}

Tag {
  name: 'Status/In Development'
  color: '#ffa500'
  description: 'The item is still being developed and not ready to use.'
}

// ---------------------
// 🚨 ISSUE TAGS
// Call out known issues in the dataset or dashboard
// ---------------------
Tag {
  name: 'Issue/Stale Data'
  description: 'This item is temporarily outdated.'
  color: '#ff0000'
}

Tag {
  name: 'Issue/Missing Context'
  description: 'This item lacks documentation, explanation, or dimensions.'
  color: '#ff0000'
}

Tag {
  name: 'Issue/Data Mismatch'
  description: 'Values are inconsistent or conflict with other sources.'
  color: '#ff0000'
}

// ---------------------
// 🧑‍💼 OWNER TAGS
// Indicates which team or department owns and maintains this content
// ---------------------
Tag {
  name: 'Owner/Marketing'
  description: 'Maintained by the Marketing team. Related to campaigns, channels, or brand efforts.'
  color: '#800080'
}

Tag {
  name: 'Owner/Sales'
  description: 'Maintained by the Sales team. Related to sales performance or operations.'
  color: '#800080'
}

Tag {
  name: 'Owner/Finance'
  description: 'Maintained by the Finance team. Related to revenue, costs, budgets, and forecasts.'
  color: '#800080'
}

Tag {
  name: 'Owner/Product'
  description: 'Maintained by the Product team. Related to product analytics, feature usage, and insights.'
  color: '#800080'
}
```

</TabItem>

</Tabs>