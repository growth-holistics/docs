---
title: "AML TextBlock"
sidebar_label: "AML TextBlock"
description: "Reference for the TextBlock dashboard block type in AML."
---

TextBlock displays static or dynamic text content inside a dashboard. It accepts Markdown, HTML, or a combination of both.

## Syntax

```aml
block <name>: TextBlock {
  content: @md ... ;; // or @html ... ;;
  theme: BlockTheme { ... } // optional
}
```

## Parameters

Parameter | Description
--- | ---
`content` | The block's content. Use `@md ... ;;` for Markdown or `@html ... ;;` for HTML.
`theme` | Optional [`BlockTheme`](/reference/aml/theme#blocktheme) override for visual styling.

## Examples

### Markdown content

```aml
block header: TextBlock {
  content: @md
    # Sales Report
    Data refreshes every 6 hours.
  ;;
}
```

### HTML content

```aml
block banner: TextBlock {
  content: @html
    <div style="background: #1a1a2e; color: white; padding: 16px;">
      <h2>Welcome to the Dashboard</h2>
    </div>
  ;;
}
```

### With theme override

```aml
block hero: TextBlock {
  theme: BlockTheme {
    background { bg_color: 'transparent' }
    label { font_color: '#ffffff' }
  }
  content: @md # Welcome ;;
}
```

For dynamic, data-driven text content that updates with your data, see [Dynamic Content Blocks](/docs/charts/dynamic-content-block).

## See also

- [AML Dashboard](/reference/aml/dashboard) -- full dashboard syntax
- [AML Theme](/reference/aml/theme) -- `BlockTheme` parameter reference
