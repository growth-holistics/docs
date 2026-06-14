---
title: "AML Dashboard"
description: "Reference syntax for AML Dashboard"
---
:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Canvas Dashboard](/docs/dashboards/)
:::
:::info
Please note that dashboard files have the extension `.page.aml`. 
Its full name is `dashboard_name.page.aml`.
:::

## Dashboard Components

There are five components that form a dashboard:

- Metadata
- Collection of blocks
- Block interactions
- Settings
- Views

## Parameter Definition

<details>
<summary><b>Tips:</b> Hover over any text to see supported parameters in the tooltip.</summary>

![hover-to-see-supported-paramters](https://cdn.holistics.io/product/canvas-dashboard-aml-dashboard-hover-help-text.png)

</details>

Parameter name                              | Description
--------------                              | ------------
dashboard                                   | Specify the dashboard’s unique name in the workspace
title                                       | Specify the dashboard’s display name in the Reporting layer
description                                 | Specify dashboard description
theme                                       | Apply a theme to the dashboard. Accepts a pre-built theme name, a custom `PageTheme` object, or an extended theme. See [AML Theme](/reference/aml/theme)
block                                       | Define blocks in the dashboard
interactions                                | Define how blocks interact with each other in the dashboard
view                                        | Define dashboard layout. Accepts `CanvasLayout`, `LinearLayout`, or `TabLayout`.
settings                                    | Define dashboard settings



## Dashboard syntax example

```aml title="my_dashboard.page.aml"
Dashboard myDashboard {

  // metadata
  title: 'My Dashboard'
  description: ''''''
  theme: my_custom_theme // or: PageTheme { ... } / H.themes.name

  // collection of blocks
  block t1: TextBlock {
    content: @md # Hello World!;;
  }
  block v1: VizBlock {
    label: 'GMV Over Time'
    viz: CombinationChart {
      dataset: demo_ecommerce
      ...
      settings {
        row_limit: 5000
        legend_label: 'top'
      }
    }
  }
  block v2: VizBlock {
    label: 'Order Details'
    viz: DataTable {
      dataset: demo_ecommerce
      fields: [
        ...
      ]
      settings {
        row_limit: 5000
      }
    }
  }
  block f1: FilterBlock {
    label: 'Order Created At'
    type: 'field'
    source: FieldFilterSource {
      dataset: demo_ecommerce
      field: r(order_master.order_created_at)
    }
    default {
      operator: 'matches'
      value: 'last 2 years'
    }
  }
  block d1: DateDrillBlock {
    label: 'Drill by'
    default: 'month'
  }

  // interactions
  interactions: [
    DateDrillInteraction {
      from: 'd1'
      to: [
        CustomMapping {
          block: 'v1'
          field: r(order_master.order_created_at)
        }
      ]
    }
  ]
	
  // settings
  settings {
    timezone: 'America/Los_Angeles'
    cache_duration: 360
  }
	
  // view
  view: CanvasLayout {
    label: 'View 1'
    width: 1080
    height: 620
    block t1 {
      position: pos(30, 30, 250, 60)
    }
    block v1 {
      position: pos(300, 30, 760, 250)
    }
    block v2 {
      position: pos(300, 300, 760, 300)
    }
    block f1 {
      position: pos(30, 190, 250, 80)
    }
    block d1 {
      position: pos(30, 100, 250, 80)
    }
  }
}
```

**Output:**

![aml-dashboard](https://cdn.holistics.io/product/canvas-dashboard-aml-dashboard.png)

## Theme syntax

Dashboard themes are defined using `PageTheme`, `BlockTheme`, and `VizTheme` AML objects. See [AML Theme](/reference/aml/theme) for the full parameter reference.

## See also

- [Dashboard Blocks](/reference/aml/dashboard-blocks): TextBlock, VizBlock, FilterBlock, DateDrillBlock parameter reference
- [Dashboard Interactions](/reference/aml/dashboard-interactions): DateDrillInteraction and CustomMapping reference
- [CanvasLayout](/reference/aml/canvas-layout): pixel-positioned view layout and block positioning reference
- [TabLayout](/reference/aml/tab-layout): tabbed view layout reference
- [Canvas Dashboards](/docs/dashboards/): concept guide and UI walkthrough
