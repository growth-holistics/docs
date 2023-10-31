---
title: "Reusable Visuals in Dashboard"
description: "With Dashboards As Code, you can define and reuse visuals in dashboard like charts and filters."
---

## Introduction

With the [upcoming Dashboards As Code](https://docs.holistics.io/release-notes/2023-10-dashboard-as-code-demo), you can define reusable visuals and components within the dashboard. This doc goes through a simple example to demonstrate the reusability capability.

## The Setup

Let’s say you have a dashboard with the following syntax:

```js
Dashboard {
  // metadata
  title: 'My Dashboard'
  description: 'My new 4.0 dashboard'

  // collection of blocks
  block t1: TextBlock {
    content: @md
      Hello world
    ;;
  }

  block f1: FilterBlock {
    type: 'field'
    label: 'User role'
    source: FieldFilterSource {
      dataset: 'tenant_user'
      field: ref('public_users', 'role')
    }
  }

  block f2: FilterBlock {
    type: 'field'
    label: 'Signed up at'
    source: FieldFilterSource {
      dataset: 'tenant_user'
      field: ref('public_users', 'created_at')
    }
  }

  block v1: VizBlock {
    label: 'A pie chart'
    viz: PieChart {
      dataset: 'tenant_user'
      legend: ref('public_users', 'role')
      series {
        field {
          ref: ref('public_users', 'id')
          aggregation: 'sum'
        }
      }
    }
  }

  block v2: VizBlock {
    label: 'A line chart'
    viz: LineChart {
      dataset: 'tenant_user'
      x_axis {
        ref: ref('public_users', 'created_at')
        transformation: 'datetrunc month'
      }
      legend: ref('public_users', 'role')
      y_axis {
        series {
          field {
            ref: ref('public_users', 'id')
            aggregation: 'count'
          }
        }
      }
      settings {
        show_data_points: true
      }
    }
  }

  block v3: VizBlock {
    label: 'Raw data'
    viz: DataTable {
      dataset: 'tenant_user'
      fields: [
        ref('public_users', 'id'),
        ref('public_users', 'email'),
        ref('public_users', 'role'),
        ref('public_users', 'deleted_at'),
        ref('public_users', 'created_at'),
        ref('public_users', 'updated_at'),
      ]
      settings {
        row_height: 'single_line'
      }
    }
  }

  // interactions
  interactions: [
    FilterInteraction {
      from: 'f1'
      to: ['v1', 'v2', 'v3', 'v4']
    },
		CrossFilterInteraction {
      from: 'v1'
      to: 'v2'
    }
  ]

  // layout
  layout: CanvasLayout {
    width: 1200
    height: 1200
    margin: 10
    block f1 {
      position: pos(600, 0, 300, 70)
    }
    // block f2 {
    //   position: pos(600, 720, 400, 80)
    // }
    block v1 {
      position: pos(0, 70, 600, 600)
    }
    block v2 {
      position: pos(200, 250, 200, 200)
    }
    block v3 {
      position: pos(600, 70, 600, 600)
    }
  }
}
```

## Reusing Block and Filters

You can reuse block and filter like so:

```js
const myviz = VizBlock {
  label: 'A pie chart'
  viz: PieChart {
    dataset: 'tenant_user'
    legend: ref('public_users', 'role')
    series {
      field {
        ref: ref('public_users', 'id')
        aggregation: 'sum'
      }
    }
  }
}

cons myfilter = FilterBlock {
  type: 'field'
  label: 'User role'
  source: FieldFilterSource {
    dataset: 'tenant_user'
    field: ref('public_users', 'role')
  }
}
```

Then you can create a new dashboard

```js
Dashboard {
  title: 'My reused Dashboard'

  block f1: myfilter
  block v1: myviz
}
```

## Parameterizing components

You can also use `Func` to parameterize your component, like so:

```js
Func myvizBlockWithDataset(dataset: String) {
  VizBlock {
    label: 'A pie chart'
    viz: PieChart {
      dataset: dataset
      legend: ref('public_users', 'role')
      series {
        field {
          ref: ref('public_users', 'id')
          aggregation: 'sum'
        }
      }
    }
  }
}
```

and use it like this

```js
Dashboard {
...
  block viz1: myvizBLockWithDataset('tenant_user')
...
}
```