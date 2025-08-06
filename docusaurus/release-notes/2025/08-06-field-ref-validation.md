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

:::info Note
This applies everywhere we use field references - not just dashboards but also Pre-aggregates, etc.
:::

## 👀 Migration to new syntax: 

We don't support mass conversion yet, but the transition is seamless:
* New dashboards automatically use the new r(model_name.field_name) syntax
* Existing dashboards convert to new syntax whenever you edit and save a widget
* Old syntax still works - no breaking changes!