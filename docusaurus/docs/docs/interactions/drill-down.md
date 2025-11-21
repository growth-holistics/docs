---
title: "Drill down & break down"
sidebar_label: "Drill Down & Break Down"
description: "Quickly drill down into a data point to see what makes up its value"
---

## Introduction

Drill down and break down give your team instant analytical depth without leaving the dashboard. These powerful interactions transform static charts into exploratory tools—click any data point to understand what's driving the numbers.

**Break down** lets you split a metric by any dimension you choose — product, region, customer segment, and more. While viewing a chart, you can add or change breakdowns at will to see different perspectives of the same number.

**Drill down** is a filtered breakdown applied to a specific data point. When you click a value, the chart filters to that item and then shows its breakdown based on your selected dimension. Each click takes you one level deeper in the hierarchy.

Both features work immediately on your existing dashboards with **zero configuration required**.

<VideoPlayer src="https://cdn.holistics.io/product/reporting-dd-bd-cf-20250612-783.mp4" />

## Supported visualizations
- Line, column, bar, area and combination charts
- Pie, donut, pyramid and funnel charts
- Pivot table
- Conversion funnel chart (only Break Down available)

## Getting started

Simply right-click any data point in a supported chart or hover to see the drill-down options. No setup needed—if you can view a dashboard, these features are ready to use.

## Who has access to this feature

Users with permission to explore the associated dataset can access these interactions in a dashboard — typically those with the [Explorer, Analyst, or Admin roles](/docs/user-types#roles-in-holistics).

These features are not available to users accessing the dashboards via shareable links, as they are limited to Viewer role.

To customize the dimension list or disable these features, you must have either the Analyst or Admin role.

If you want to have this feature enabled for your [Embed Portal](/docs/embedded-analytics/embed-portal), please reach out to us.

## Customize the dimension list

When a user clicks "drill down" or "break down," the default dimension list displays all available dimensions from the dataset. Holistics allows you to customize this dimension list to enhance your users' experience.

For example, you can highlight the most relevant dimensions and organize them into groups such as locations, products, and user demographics as shown in the video below.

<VideoPlayer src="https://cdn.holistics.io/product/reporting-bd-customize-dim-list-20250908-802.mp4" />

You can configure the dimension list at either the dataset level or the visualization level. This customization will apply to all metrics within the selected dataset or visualization.

### In dataset

In Development, open your dataset definition, and add your breakdown group definition under: `dataset > context > analysis > breakdown > group`

Only dimensions are allowed in `group`

```aml
Dataset ecommerce {
  
  models: [users, orders, cities, products]
  
  relationships: [
    relationship(orders.user_id > users.id, true),
    ...
  ]
    
  context {
    analysis {
      // highlight-start
      breakdown{
        group location {
          label: 'Locations'
          fields: [
            r(users.continent),
            r(users.country),
            r(users.city),
          ]
        }

        group product {
          label: 'Products'
          fields: [
            r(products.category),
            r(products.name),
          ]
        }
      }
      // highlight-end
    }
  }
}
```

### In visualization

In Development, open your dashboard definition, and add your breakdown group definition under: `dashboard > VizBlock > analysis > breakdown > group`

Note that this will override any configuration defined at the dataset level.
        
```aml
block v23: VizBlock {
  label: 'Count of Users'
  viz: CombinationChart {
    dataset: ecommerce
    
    x_axis: VizFieldFull {
      ref: r(users.sign_up_date)
    }
    
    y_axis {
      series {
        field: VizFieldFull {
          ref: 'count_of_users'
        }
      }
    }

    context {
        analysis {
            // highlight-start
            breakdown {
                group user_attributes {
                    label: 'User attributes'
                    fields: [
                        r(users.country),
                        r(users.city),
                        r(users.gender),
                        r(users.age_group)
                    ]
                }
            }
        // highlight-end
        }
    }
  }
}
```
    

### Best practices

- Assign a clear and intuitive `label` to each breakdown group to improve the end-user experience.
- Arrange fields in the `group` according to the preferred order, as this will imply the drill-down hierarchy, for instance: continent > country > city.

## Disable the feature

In Development, you can disable the feature for an entire dataset or a specific visualization as follows:
    
```aml
Dataset ecommerce {

  models: [...]
  
  relationships: [...]

  metric {...}

  // highlight-start
  settings {
    analysis_interactions {
      breakdown {
        enabled: false
      }
    }
  }
  // highlight-end
}
```
Note that the most restrictive configuration applies. In other words, for "Drill down" and "Break down" to be available in a visualization, it must be enabled at both the dataset and visualization levels.

## Breakdown groups as context for AI

Holistics AI uses `context` to enhance its capabilities. We encourage you to configure the breakdown groups, as this benefits both end users and the AI, rather than relying on the default settings. Learn more about [Context for AI](/docs/ai/enrich-context).