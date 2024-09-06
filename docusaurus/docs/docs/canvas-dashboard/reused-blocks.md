---
title: "Reused Blocks"
description: "Reused blocks are user-defined Analytics Blocks that can be re-used in multiple places and across multiple dashboards."
sidebar_label: Reused Blocks
---

A **Reused Block** is an Analytics Block that is explicitly and prorgrammatically defined by users to be used in Canvas Dashboards.

## Why do you need Reused Blocks?
Normally, when you use the Visual Editor to develop Canvas Dashboards, Holistics takes care of code generation under the hood to ensure that the generated code correctly reflects how your dashboard works. There are multiple ways to programmatically achieve the same outcome, so we pick a particular path to generate code so that you don't have to worry about it.

But there are cases where you may want to explicitly define Analytics Blocks as-code yourself:
- [Building Reusable Components in Canvas Dashboard](/docs/canvas-dashboard/reusable-components)
- [Build a Dashboard with Multiple Similar Charts](/docs/canvas-dashboard/build-similar-dashboards)
- [Build Reusable Dashboards for Multiple Clients](/docs/canvas-dashboard/build-resuable-dashboards-for-multiple-clients)

## What happens when you define Reused Blocks?

When you explicitly define an Analytics Block as a reusable piece of code, it becomes a **Reused Block** which cannot be edited using the Visual Editor. You must switch to code mode and edit the code yourself. This behavior aims to avoid accidentally replacing user-defined code with auto-generated code.

<img alt="aml-reused-block-cannot-be-edited-in-visual-editor" title="aml-reused-block-cannot-be-edited-in-visual-editor" src="https://cdn.holistics.io/product/aml-reused-block-cannot-be-edited-in-visual-editor-20240906-251.png" width="2126" height="1622" />

## Examples of Reused Blocks 
These are some examples of Reused Blocks that are not editable using the Visual Edtor.

### Defining a chart as a constant
More information about constant here: [AML Constant](/as-code/aml/constant)

```tsx
// Defining a chart as constant
// highlight-next-line
const userSignUpChart = VizBlock {
  label: 'Monthly signups'
  viz: ColumnChart {
    // ...
    }   
}

Dashboard dashboard_with_reused_blocks {
  title: 'Dashboard with Reused Blocks'
  // highlight-next-line
  block v2: userSignUpChart
}

```

### Referring to Analytics Blocks in another dashboard 

```tsx

// In base_dashboard.page.aml
Dashboard base_dashboard {
  title: 'Base Dashboard'
// highlight-next-line
  block v1: VizBlock {
    // ...
    }
}

// In dashboard_with_reused_blocks.page.aml

Dashboard dashboard_with_reused_blocks {
  title: 'Dashboard with Reused Blocks'
  // highlight-next-line
  block v1: base_dashboard.block.v1
}
```

### Defining a function that returns Analytics Blocks  
More information about Extend here: [AML Function](/as-code/aml/func)
```tsx
  // highlight-next-line
Func getUserSignUpChart(color_code) {
  VizBlock {
    label: 'Monthly signups'
    viz: ColumnChart {
        // ....
    }
  }
}

Dashboard dashboard_with_reused_blocks {
  title: 'Dashboard with Reused Blocks'
  // highlight-next-line
  block v3: getUserSignUpChart('#d6dc0d')
}

```

### Extending an Analytics Blocks
More information about Extend here: [AML Extend](/as-code/aml/extend)
```tsx
  // highlight-next-line
const userSignUpChart = VizBlock {
  label: 'Monthly signups'
  viz: ColumnChart {
    // ...
    }   
}

Dashboard dashboard_with_reused_blocks {
  title: 'Dashboard with Reused Blocks'
  // highlight-next-line
  block v1: userSignUpChart.extend({
    label: 'Weekly signups'
  })
}

```

### Defining block positions programmatically

```tsx
  // highlight-next-line
Func getPos(x, y) {
  pos(x, y, x + 300, y + 400)
}

Dashboard dashboard_with_reused_blocks {
  title: 'Dashboard with Reused Blocks'
  view: CanvasLayout {
    label: 'View 1'
    //..
  // highlight-next-line
    block v1: getPos(300, 400)
  }
}
```

