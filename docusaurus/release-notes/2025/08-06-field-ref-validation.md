---
slug: 2025-08-field-ref-validation
date: 2025-08-06
---

# 🚀 Better syntax validation for Canvas Dashboard

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/mDMxgcMCqF4?si=2ftFDXc9miF2D3pO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## 🔥 Why this feature?

Some of our customers were struggling with cryptic field reference errors that only showed up when trying to publish dashboards. No clear error messages, no way to navigate to problems, and broken references went undetected when fields were renamed. This was creating a poor developer experience and blocking teams from scaling their analytics.

## 💡 How it works

* **Real-time validation**: Field reference errors now show up immediately with red underlines as you type
* **Click-to-navigate**: Click on errors to jump directly to the problematic code
* **New `r()` syntax**: Use `r(users.id)` instead of `ref('users', 'id')` for better IDE support

### Before vs After

<Tabs>
<TabItem value="before" label="Before (Old Syntax)">

```aml
// ❌ Old syntax - prone to typos, no IDE support
VizBlock {
  label: 'Revenue by Category'
  viz: PieChart {
    dataset: 'ecommerce'
    // highlight-next-line
    legend: ref('products', 'category')  // No validation
    series {
      field {
        // highlight-next-line
        ref: ref('orders', 'revenue')    // String-based, error-prone
        aggregation: 'sum'
      }
    }
  }
}

// 😰 Common issues:
// - Typo: ref('product', 'category') → No error until runtime
// - Renamed field: orders.revenue → orders.total_revenue → Broken reference
// - No autocomplete or navigation support
```

</TabItem>
<TabItem value="after" label="After (New Syntax)" default>

```aml
// ✅ New syntax - validated, IDE-friendly
VizBlock {
  label: 'Revenue by Category'
  viz: PieChart {
    dataset: 'ecommerce'
    // highlight-next-line
    legend: r(products.category)         // Real-time validation ✓
    series {
      field {
        // highlight-next-line
        ref: r(orders.revenue)           // Click to navigate to definition
        aggregation: 'sum'
      }
    }
  }
}

// 🎉 Benefits:
// - Typo: r(product.category) → Immediate red underline
// - Renamed field: Automatic detection of broken references
// - Full IDE support: autocomplete, go-to-definition, find usages
```

</TabItem>
</Tabs>

:::info Note
This applies everywhere we use field references - not just dashboards but also Pre-aggregates, etc.
:::

## 👀 Migration to new syntax

We don't support mass conversion yet, but the transition is seamless:
* New dashboards automatically use the new `r(model_name.field_name)` syntax
* Existing dashboards convert to new syntax whenever you edit and save a widget
* Old syntax still works - no breaking changes.