---
title: "Build Reusable Dashboards for Multiple Clients"
description: "Build reusable chart components that can be customized for each client"
---

## Introduction
Let's say that you're creating reports for multiple clients with the following requirements:
- **Reusability**. Reuse a standard dashboard template for all clients. Adding/editing charts to the template should propagate changes to all client dashboards.
- **Client-specific customizations**. Add and edit charts in specific client dashboards without affecting other clients.
- **Dynamic datasource**. Point client dashboard to each client datasource.

This docs shows you how to build a resuable dashboard for all clients but can be customized for specific purposes.

## High-level solution
- **Define a master dashboard template** with reusable chart components.
- **Build client dashboards from master dashboard template**. Updating the template should propagate changes to all client dashboards.
- **Customize specific client dashboards**. Point each client dashboard to respective client's datasource and add new charts into client dashboard.


## Step-by-step solution

### Define a master dashboard template

Create a master dashboard template, then define a reusable pie chart component in Holistics using `AML Function` and use it in the template.

```tsx
// In master_template.page.aml
// Define a reusable pie chart component
// highlight-next-line
Func getRevenueSharePieChart() {
  VizBlock {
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
}

// Define dashboard template
Dashboard master_dashboard_template {
  title: 'eCommerce Business Metrics'
  // ...
  // Use the reusable pie chart component here
  // highlight-next-line
  block v1: getRevenueSharePieChart()
  // ...
}
```

// Insert image here

Repeat for other charts in the dashboard template.

### Build client dashboards from the master dashboard template

Once you define a dashboard template, use [**AML Extend**](https://docs.holistics.io/as-code/aml/extend) to build client dashboards. Extending a dashboard lets you inherit all of its properties, including title, charts, filters and settings.

```tsx
// In client_dashboard.page.aml
// Extend the master dashboard template into a client dashboard
// highlight-next-line
Dashboard client_dashboard = master_dashboard_template.extend({})
```

// Insert image here

Let's edit the pie chart in the master dashboard template so that it shows a donut instead of a pie.

```tsx
// In master_template.page.aml
Func getRevenueSharePieChart() {
  VizBlock {
    viz: PieChart {
      //...
      settings {
        // Changed this to `true` to display a donut pie
        // highlight-next-line
        display_as_donut: true
        // ...
      }
    }
  }
}

```

You should see changes being reflected in the client dashboard.

// Insert gif here

By extending the master dashboard template, you can add/edit the template and have changes propagated to all client dashboards automatically.

### Customize specific client dashboards

You can also use `AML Extend` to override a chart in the dashboard template. Define a new bar chart and use this instead and of the pie chart.

```tsx
// In client_dashboard.page.aml
// Define a bar chart for revenue share instead of a pie chart
// highlight-next-line
Func getRevenueShareBarChart() {
  VizBlock {
    viz: BarChart {
      dataset: default_dataset
      // ...
    }
  }
}

// highlight-next-line
Dashboard client_dashboard = master_dashboard_template.extend({
  // Override the pie chart with the bar chart
// highlight-next-line
  block v1: getRevenueShareBarChart();
})

```

Now the client dashboard will use the bar chart instead of the pie chart. This doesn't affect the dashboard template any other client dashboards you may have.

// Insert image

Finally, you can refactor the `AML Function` that generate the bar chart to accept a dataset parameter. This will allow you to dynamically point any chart to a specific client's datasource.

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

