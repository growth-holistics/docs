---
title: "Dashboard Templates"
description: "Create dashboard templates and Configure the default template for new dashboards"
sidebar_label: "Dashboard Templates"
slug: /docs/dashboards/dashboard-templates
toc_max_heading_level: 3
---

# Dashboard Templates

## Introduction

**Templates** (in Canvas Dashboard) are reusable blueprints that speed up dashboard creation while keeping your team's work consistent. Instead of building from scratch, start with templates that include layouts, styling, and components already configured.

#### Why use templates?
- **Save time**: Build new dashboards in minutes instead of hours by reusing proven layouts
- **Stay consistent**: Ensure every dashboard matches your design standards and brand identity
- **Onboard faster**: New team members can create professional dashboards immediately with ready-to-use structures

#### When to create templates
Templates work best when you're building similar dashboards regularly — like weekly reports, regional analytics, or team scorecards — or when you need to enforce design standards across your organization.

#### Real-world use cases
- Marketing teams create weekly campaign dashboards in 2 minutes instead of 30 using their standard performance template
- Sales organizations deploy regional dashboards instantly with pre-configured KPIs and filters
- Product teams standardize feature analytics across all product lines with consistent metrics tracking

## Template components
Templates can include everything you need to build a complete dashboard, including:
- **Dashboard layouts**: Predefined component positioning and arrangements
- **[Visual themes](/docs/dashboards/themes/index.md)**: Standardized colors, fonts, and styling
- **Pre-configured blocks**: Ready-to-use charts, filters, and text elements
- **Block interactions**: Pre-established connections and filters between components

## How-to

Now that you understand what templates can do, let's walk through creating and managing them. You'll learn two approaches: using the visual interface for quick setup, and code-based configuration for version control and automation.

### Create dashboard templates

You can create and manage templates in Development environment using either GUI or code:
- **GUI**: Create a dashboard with your desired visual theme and layout. Then create a new template from this dashboard. 
    <VideoPlayer src="https://media.holistics.io/c23df70c-create-dashboard-templates.mp4" autoplay loop muted/>
- **Code**: Create a new `.page.tpl.aml` file in **library > dashboard_templates** folder with this syntax:
    ```tsx
    //highlight-start
    @template(
        title='Sales Template',   
        description='',             // optional
        thumbnail=''                // optional, leaving it blank returns Holistics's default thumbnail
    )
    //highlight-end
    Dashboard sales_template {      // dashboard structure included in the template 
    }
    ```



### Set a default template across organization
Admins can set a default template that automatically applies to all new dashboards in the project. This ensures every dashboard starts with your organization's approved layout and styling.

Two ways to set the default template: 
- **GUI**: Go to **Project Settings** > **Dashboard Settings** > **Default template** and select your default template from the dropdown 
    <VideoPlayer src="https://media.holistics.io/71aa4971-set-a-default-template.mp4" autoplay loop muted/>
- **Code**: Update the `settings.aml` file in your **Development > settings** folder:
    ```tsx
    ProjectSettings project_settings {
        dashboard {
    //highlight-next-line
            default_template: template_name
        }
    }
    ```
:::info       
Currently, [reused blocks](/docs/reused-blocks) in templates become **detached copies** when you [create dashboards in Reporting](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-reporting). Support for preserving these connections will be added in a future release.
:::
## FAQs

#### Can users choose which template to use when creating new dashboards?

Not yet. Currently, all new dashboards automatically use the default template configured in your project settings. If you haven't set a custom default template, new dashboards will use Holistics's built-in template. We're planning to add template selection during dashboard creation in a future release, allowing users to choose from all available templates.