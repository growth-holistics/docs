---
title: "Build reusable components in Canvas Dashboard"
description: "With Canvas Dashboards As Code, you can define and reuse components in dashboard like charts and filters."
sidebar_label: Build Reusable Components
image: "https://holistics-cdn.s3.amazonaws.com/canvas/canvas-dashboard-thumbnail.png"
---

Sometimes you need to build dashboards with lots of similar visualization blocks. You can make them maintainable and scalable by defining and reusing dashboard components such as charts and filters.

## Build a visualization block once and use it everywhere
Let’s say that you want to build a dashboard that has 5 similar pie charts for 5 different countries. 

![Dashboard with 5 pie charts](https://holistics-cdn.s3.amazonaws.com/docs/amql/amql_reusability.png)

You can duplicate code for each visualization block, but then you'd have to update all duplicated code when there are changes (and there will be).

A more reusable way is to use **AML Function** to define a pie chart once and use it everywhere:

```tsx

// Define a function that takes in a string parameter `country`
// highlight-next-line
Func get_order_pie_chart(country: String) {
  VizBlock {
  // Use `country` variable in viz label
  // highlight-next-line
    label: '# of Orders in ${country}'
    viz: PieChart {
      dataset: demo_ecommerce
      filter {
        field: ref('ecommerce_countries', 'name')
        operator: 'is'
        // Use `country` variable in viz filter
        // highlight-next-line
        value: '${country}'
      }
      // ...
      series {
        field {
          label: ' '
          ref: ref('ecommerce_orders', 'total_orders_count')
          format {
            type: 'number'
            pattern: 'inherited'
          }
        }
      }
    }
  }
}

Dashboard demo_func_ecommerce {
  title: 'Ecommerce dashboard'
  view: CanvasLayout {
    label: 'View'
    width: 2000
    height: 1000
    block v9 {
      position: pos(90, 200, 350, 400)
    }
    block v10 {
      position: pos(450, 200, 350, 400)
    }
    block v11 {
      position: pos(810, 200, 350, 400)
    }
    block v12 {
      position: pos(1150, 190, 350, 400)
    }
    block v13 {
      position: pos(1530, 200, 350, 400)
    }
  }

  block v9: get_order_pie('Vietnam')
  block v10: get_order_pie('Germany')
  block v11: get_order_pie('France')
  block v12: get_order_pie('India')
  block v13: get_order_pie('Singapore')
  // ...
}

```

## Position visualization blocks programmatically

Let's say you want to position visualization blocks so that they form a perfect grid.

You can drag and drop visualization blocks on a Canvas Dashboard to accomplish this goal, but you have to be extra careful when arranging them to avoid visual misalignment.

A more reusable way is to use **AML Const** to declare the variables necessary for calculating positions, and create an **AML Function** to calculate positions for each visualization block automatically.


```tsx
// Define width and height of your Canvas Dashboard
// highlight-next-line
const width = 2000
// highlight-next-line
const height = 1000

// y-cordinate of our pie charts
// highlight-next-line
const heightPos = 150

// highlight-next-line
const heightPie = 400
// Declare the number of pie charts to automatically calculate the width of each chart
// highlight-next-line
const numOfPie = 5
// highlight-next-line
const widthPie = (width  - padding * numOfPie) / numOfPie

// Define the margin for each pie chart
// highlight-next-line
const margin = 50
// highlight-next-line
const padding = 50

// Define a function to calculate the positions for each visualization block based on their indices and information defined above
// highlight-next-line
Func get_pos(index: Number) {
  pos(
    margin + widthPie * index + padding,
    heightPos,
    widthPie,
    heightPie
  )
}

// Other code ...

Dashboard demo_func_ecommerce {
  title: 'Ecommerce dashboard'
  view: CanvasLayout {
    label: 'View'
    // Use variables instead of hard-coded sizes
    width: width
    height: height
    // Call the same function with different index to automagically calculate the right positions
    // highlight-next-line
    block v9 { position: get_pos(0)}    
    // highlight-next-line
    block v10 { position: get_pos(1)}    
    // highlight-next-line
    block v11 { position: get_pos(2)}    
    // highlight-next-line
    block v12 { position: get_pos(3)}
    // highlight-next-line
    block v13 { position: get_pos(4)}
  }

  block v9: get_order_pie('Vietnam')
  block v10: get_order_pie('Germany')
  block v11: get_order_pie('France')
  block v12: get_order_pie('India')
  block v13: get_order_pie('Singapore')
  
  // Other code ...
}
```

You can manipulate different variables in the code to change the arrangement of visualization blocks automatically.


## Reuse a visualization block with different measures

All the visualization blocks are displaying number of total orders (`total_orders_count`). 

Let's say that you're not only interested in how many orders there are in total, but also how many orders are already delivered. 

You want some visualization blocks to display number of total ordered that have been delivered (`total_orders_delivered`).

You can define `total_orders_count` and `total_orders_delivered` using **AML Const**, refactor the **AML function** `get_order_pie_chart` to take in a variable and use that in the visualization.

```tsx
// Other code ...

// Define a metric for the total number of orders
    // highlight-next-line
const total_orders_count = ref('ecommerce_orders', 'total_orders_count')
// Define a metric for the total number of orders deliverered
    // highlight-next-line
const total_orders_delivered_count = ref('ecommerce_orders', 'delivered_orders_count')

// This function is refactored to take a variable
    // highlight-next-line
Func get_order_pie(metric: FieldRef, country: String) {
  VizBlock {
    label: '# of Orders in ${country}'
    viz: PieChart {
    // Other code
      series {
        field {
          label: ' '
          // Use the variable here instead of hard-coding
          // highlight-next-line
          ref: metric
          format {
            type: 'number'
            pattern: 'inherited'
          }
        }
      }
      // Other code ...
    }
  }
}

// Other code ...
 
Dashboard demo_func_ecommerce {
  title: 'eCommerce func demo'
  
  // Other code ...

	// Call the function multiple times and pass different metrics as needed
  // highlight-next-line
  block v9: get_order_pie(total_orders_delivered_count, 'Vietnam')
  // highlight-next-line
  block v10: get_order_pie(total_orders_count, 'Germany')
  // highlight-next-line
  block v11: get_order_pie(total_orders_delivered_count, 'France')
  // highlight-next-line
  block v12: get_order_pie(total_orders_count, 'India')
  // highlight-next-line
  block v13: get_order_pie(total_orders_delivered_count, 'Singapore')
  
  // Other code ...
}
```

