---
title: "Build Reusable Dashboards for Multiple Clients"
description: "Build reusable chart components that can be customized for each client"
---

## Introduction
Let's say that you're creating reports for multiple clients with the following requirements:
- **Reusability**. Reuse a standard dashboard template for all clients. Updating the template and all client dashboards should be updated at once.
- **Client-specific customizations**. Customize charts in a specific client dashboard without affecting other clients.
- **Dynamic datasource**. Each client has a separate datasource that is used in their respective dashboards.

This docs shows you how to build a resuable dashboard for all clients but can be customized for specific purposes.

![Overview](
https://holistics-cdn.s3.amazonaws.com/aql/overview.png)

## Step-by-step solution
1. **Define a master dashboard template** with reusable chart components.
2. **Build client dashboards from master dashboard template**. Updating the template should propagate changes to all client dashboards.
3. **Customize specific client dashboards**. Point each client dashboard to respective client's datasource and add new charts into client dashboard.

### Define a master dashboard template

Create a master dashboard template as followed:

```tsx
// In master_template.page.aml

// Define master dashboard template
// highlight-next-line
Dashboard master_dashboard_template {
  title: 'eCommerce Business Metrics'
  // highlight-next-line
  block v1: VizBlock {
    viz: PieChart {
      // A default dataset. Can refer to client's dataset later
      // highlight-next-line
      dataset: default_dataset
      //...
      settings {
        // This draws the chart as a donut
        display_as_donut: false
        // ...
      }
    }
  }
  // ...
}
```

![Define master dashboard template](https://holistics-cdn.s3.amazonaws.com/aql/define-master-template-dashboard.png)

### Build client dashboards from the master dashboard template

Once you define a dashboard template, use [**AML Extend**](https://docs.holistics.io/as-code/aml/extend) to build client dashboards. Extending a dashboard lets you inherit all of its properties, including title, charts, filters and settings.

```tsx
// In client_dashboard.page.aml
// Extend the master dashboard template into a client dashboard
// highlight-next-line
Dashboard client_dashboard = master_dashboard_template.extend({})
```

The client dashboard will look the same as the master dashboard template.

Let's edit the pie chart in the master dashboard template so that it shows a donut instead of a pie.

```tsx
// In master_template.page.aml
Dashboard master_dashboard_template {
  title: 'eCommerce Business Metrics'
  block v1: VizBlock {
    viz: PieChart {
      // A default dataset. Can refer to client's dataset later
      dataset: default_dataset
      //...
      settings {
        // Changed this to `true` to display a donut pie
        // highlight-next-line
        display_as_donut: true
        // ...
      }
    }
  }
  // ...
}

```

You should see changes being reflected in the client dashboard.

![Edit and propagate](https://holistics-cdn.s3.amazonaws.com/aql/edit-and-propagate.png)

:::warning Important Note
Please note that, **once you use [Extend](https://docs.holistics.io/as-code/aml/extend), [Const](https://docs.holistics.io/as-code/aml/const) or [Function](https://docs.holistics.io/as-code/aml/func), you need to define charts, layouts and positions as code instead of UI**. Editing in UI mode will not work if your code contains AML Extend. This is a known limitation that we're working on removing in the near future.
:::

By extending the master dashboard template, you can add/edit the template and have changes propagated to all client dashboards automatically.

### Customize specific client dashboards

You can also use `AML Extend` to override a chart in the dashboard template. Define a new bar chart and use this instead and of the pie chart.

```tsx
// In client_dashboard.page.aml
// highlight-next-line
Dashboard client_dashboard = master_dashboard_template.extend({
// Define a bar chart for revenue share instead of a pie chart
// highlight-next-line
  block v1: BarChart {
      dataset: default_dataset
      // ...
    }
  }
})

```

Now the client dashboard will use the bar chart instead of the pie chart. This doesn't affect the dashboard template any other client dashboards you may have.

![Replace pie chart with bar chart](https://holistics-cdn.s3.amazonaws.com/aql/customize_replace_pie_with_bar_chart.png)

Finally, you can use [AML Function](https://docs.holistics.io/as-code/aml/func) that accepts a dataset parameter and returns a pie chart. This will allow you to dynamically point any chart to a specific client's datasource.

```tsx
// In client_dashboard.page.aml
// Refactor this function to accept a dataset param
// highlight-next-line
Func getRevenueShareBarChart(dataset_param) {
  VizBlock {
    viz: BarChart {
      // Use the dataset param instead of hard-coded value
      // highlight-next-line
      dataset: dataset_param
      // ...
    }
  }
}

Dashboard client_dashboard = master_dashboard_template.extend({
  // Call the function with client's actual datasource
// highlight-next-line
  block v1: getRevenueShareBarChart(client_dataset);
})

```

