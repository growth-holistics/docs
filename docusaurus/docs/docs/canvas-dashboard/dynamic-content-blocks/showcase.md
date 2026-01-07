---
title: "Template Showcase"
description: "Ready-to-use Dynamic Content Block templates for executive insights, custom charts, product cards, user profiles, and interactive controls."
sidebar_label: Template Showcase
---

Browse our collection of ready-to-use templates. Each example includes the complete code you can copy and customize for your own dashboards.

## Executive Insights

Transform raw data into actionable narrative summaries with color-coded badges highlighting key metrics, trends, and opportunities.

**Best for**: Executive dashboards, funnel analysis, performance reviews

**Key techniques**: Row indexing (`rows[0]`, `rows[-1]`), conditional badge styling, narrative text generation

<img src="https://media.holistics.io/a4dc2d7f-dynamic-content-block-ex1.png" alt="Executive Insights Example" />

<details>
<summary>View Template Code</summary>

```html
<style>
  .insights-badge {
    display: inline-block;
    background: #EFF6FF;
    color: #1E40AF;
    padding: 0.08rem 0.5rem;
    border-radius: 4px;
    font-weight: 600;
    font-size: 0.85rem;
    white-space: nowrap;
  }

  .insights-badge.red {
    background: #FEF2F2;
    color: #DC2626;
  }

  .insights-badge.green {
    background: #F0FDF4;
    color: #16A34A;
  }

  .insights-container {
    padding: 1.5rem;
    max-width: 800px;
    font-size: 0.9rem;
    line-height: 1.6;
    color: #374151;
    background: #FFFFFF;
    border-radius: 8px;
    margin-bottom: 1.5rem;
  }

  .insights-container ul {
    margin-top: 0.5rem;
    padding-left: 1.5rem;
    list-style: none;
  }

  .insights-container li {
    margin-bottom: 0.75rem;
  }

  .insights-container li:last-child {
    margin-bottom: 0;
  }
</style>

<div class="insights-container">
  <ul>
  <li><p style="margin-bottom: 1rem; line-height: 1.8;">
    <strong>Top Performers:</strong>
    <span>{{ rows[0].`Product name` }}</span> (<span class="insights-badge">{{ rows[0].`Purchased` }}</span>),
    <span>{{ rows[1].`Product name` }}</span> (<span class="insights-badge">{{ rows[1].`Purchased` }}</span>),
    and <span>{{ rows[2].`Product name` }}</span> (<span class="insights-badge">{{ rows[2].`Purchased` }}</span>) lead in actual sales conversions.
  </p></li>
  <li><p style="margin-bottom: 1rem; line-height: 1.8;">
    <strong>Largest Cart Abandonment:</strong>
    <span>{{ rows[-1].`Product name` }}</span> shows the biggest gap with <span class="insights-badge red">{{ rows[-1].`Cart abandonment` }} </span> abandoned
    (<span style="color: #DC2626; font-weight: 600;">{{ rows[-1].`Added to cart` }}</span> added vs. <span style="color: #0891F2; font-weight: 600;">{{ rows[-1].`Purchased` }}</span> purchased),
    followed by <span>{{ rows[-2].`Product name` }}</span> (<span class="insights-badge red">{{ rows[-2].`Cart abandonment` }}</span>)
    and <span>{{ rows[-3].`Product name` }}</span> (<span class="insights-badge red">{{ rows[-3].`Cart abandonment` }} gap</span>).
  </p></li>
  <li><p style="margin-bottom: 1rem; line-height: 1.8;">
    <strong>High Conversion Rate:</strong>
    <span>{{ rows[0].`Product name` }}</span> demonstrates the strongest purchase intent with only a <span class="insights-badge green">{{ rows[0].`Cart abandonment` }}</span> unit gap,
    while <span>{{ rows[1].`Product name` }}</span> (<span class="insights-badge green">{{ rows[1].`Cart abandonment` }}</span>)
    and <span>{{ rows[2].`Product name` }}</span> (<span class="insights-badge green">{{ rows[2].`Cart abandonment` }} gap</span>) also show relatively strong conversion.
  </p></li>
  <li><p style="margin-bottom: 0; line-height: 1.8;">
    <strong>Opportunity Area:</strong> Products with <span class="insights-badge red">&ge;{{ rows[-3].`Cart abandonment` }}</span> gap suggest potential for targeted remarketing campaigns or checkout optimization.
  </p></li>
  </ul>
</div>
```

</details>

---

## Dumbbell Chart

A custom visualization comparing two related metrics side-by-side, perfect for showing gaps between values like cart additions vs. purchases.

**Best for**: Funnel analysis, before/after comparisons, gap visualization

**Key techniques**: `map(rows)` loop, percentage calculations for positioning, CSS-based chart rendering

<img src="https://media.holistics.io/06c02ec4-dynamic-content-block-ex2.png" alt="Dumbbell Chart Example" />

<details>
<summary>View Template Code</summary>

```html
<style>
  .dumbbell-container {
    padding: 1.5rem;
    max-width: 800px;
  }

  .dumbbell-row {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 1.5rem;
    align-items: center;
    padding: 1rem 0;
    border-bottom: 1px solid #F3F4F6;
  }

  .dumbbell-row:last-child {
    border-bottom: none;
  }

  .dumbbell-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #374151;
  }

  .dumbbell-plot-area {
    position: relative;
    height: 20px;
    display: flex;
    align-items: center;
  }

  .dumbbell-bar-container {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .dumbbell-line {
    position: absolute;
    height: 8px;
    background: linear-gradient(to right, #0891F2, #F1434B);
    border-radius: 4px;
    opacity: 0.6;
    top: 50%;
    transform: translateY(-50%);
  }

  .dumbbell-dot {
    position: absolute;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 2;
  }

  .dumbbell-dot.start {
    background-color: #0891F2;
  }

  .dumbbell-dot.end {
    background-color: #F1434B;
  }

  .dumbbell-value {
    position: absolute;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
    top: 50%;
    transform: translateY(-50%);
  }

  .dumbbell-value.start {
    color: #0891F2;
    transform: translate(calc(-100% - 12px), -50%);
  }

  .dumbbell-value.end {
    color: #F1434B;
    transform: translate(12px, -50%);
  }

  .dumbbell-legend {
    display: flex;
    gap: 2rem;
    padding: 0 0 0.5rem 0;
    font-size: 0.75rem;
    color: #6B7280;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .legend-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }

  .legend-dot.start {
    background-color: #0891F2;
  }

  .legend-dot.end {
    background-color: #F1434B;
  }

  @media (max-width: 768px) {
    .dumbbell-row {
      grid-template-columns: 1fr;
      gap: 0.5rem;
    }

    .dumbbell-label {
      font-weight: 600;
      padding-bottom: 0.5rem;
    }

    .dumbbell-plot-area {
      height: 60px;
    }
  }
</style>

<div class="dumbbell-legend">
  <div class="legend-item">
    <span class="legend-dot start"></span>
    <span>Purchased</span>
  </div>
  <div class="legend-item">
    <span class="legend-dot end"></span>
    <span>Added to Cart</span>
  </div>
</div>

<div class="dumbbell-container">
{% map(rows) %}
  <div class="dumbbell-row">
    <div class="dumbbell-label">{{ `Product name` }}</div>
    <div class="dumbbell-plot-area">
      <div class="dumbbell-bar-container">
        <div class="dumbbell-line" style="left: {{ `Start Percent`.raw }}%; width: {{ `Bar Width`.raw }}%;"></div>
        <div class="dumbbell-dot start" style="left: {{ `Start Percent`.raw }}%;"></div>
        <div class="dumbbell-value start" style="left: {{ `Start Percent`.raw }}%;">{{ `Purchased` }}</div>
        <div class="dumbbell-dot end" style="left: {{ `End Percent`.raw }}%;"></div>
        <div class="dumbbell-value end" style="left: {{ `End Percent`.raw }}%;">{{ `Added to cart` }}</div>
      </div>
    </div>
  </div>
{% end %}
</div>
```

</details>

---

## Product Cards Grid

A responsive grid of product cards with images, metrics, and clean layouts for displaying multiple items at a glance.

**Best for**: E-commerce dashboards, product catalogs, inventory displays

**Key techniques**: CSS Grid responsive layout, image handling with `.raw`, looped card generation

<img src="https://media.holistics.io/a801bd65-dynamic-content-block-ex3.png" alt="Product Cards Grid Example" />

<details>
<summary>View Template Code</summary>

```html
<style>
  .deals-container {
    display: grid;
    padding: 1.5rem;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    column-gap: 1.5rem;
    row-gap: 2rem;
    list-style: none;
  }

  @media (min-width: 1024px) {
    .deals-container {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 1536px) {
    .deals-container {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      column-gap: 2rem;
    }
  }

  .deal-container {
    overflow: hidden;
    border-radius: 0.75rem;
    border: 1px solid #E5E7EB;
    list-style: none;
  }

  .deal-header {
    display: flex;
    padding: 1.5rem;
    column-gap: 1rem;
    align-items: center;
    border-bottom: 1px solid rgb(17 24 39 / 0.05);
    background-color: #F9FAFB;
  }

  .deal-logo {
    object-fit: cover;
    flex: none;
    border-radius: 0.5rem;
    border: 1px solid rgb(229 231 235);
    width: 4rem;
    height: 4rem;
    background-color: #ffffff;
  }

  .deal-name {
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5rem;
    color: #111827;
  }

  .deal-details {
    padding: 1rem 1.5rem;
    font-size: 0.875rem;
    line-height: 1.5rem;
  }

  .deal-details-inner {
    display: flex;
    padding: 0.3rem 0;
    column-gap: 1rem;
    justify-content: space-between;
  }

  .text-gray-500 {
    color: rgb(107 114 128);
  }

  .text-gray-900 {
    color: rgb(17 24 39);
  }

  .font-medium {
    font-weight: 500;
  }

  .revenue-badge {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 0.375rem;
    font-weight: 500;
    color: rgb(21 128 61);
    background-color: rgb(240 253 244);
    border: 1px solid rgb(22 163 74 / 0.1);
  }
</style>

<ul class="deals-container">

{% map(rows) %}

<li class="deal-container">
  <div class="deal-header">
    <img src="{{ `Product Image Url`.raw }}" class="deal-logo" alt="{{ `Name`.raw }}">
    <div class="deal-name">{{ `Name` }}</div>
  </div>

  <dl class="deal-details">
    <div class="deal-details-inner">
      <dt class="text-gray-500">Revenue</dt>
      <dd><span class="revenue-badge">{{ values.`Revenue` }}</span></dd>
    </div>

    <div class="deal-details-inner">
      <dt class="text-gray-500">Category</dt>
      <dd class="font-medium text-gray-900">{{ `Category Name` }}</dd>
    </div>

    <div class="deal-details-inner">
      <dt class="text-gray-500">Price</dt>
      <dd class="font-medium text-gray-900">{{ values.`Total Price` }}</dd>
    </div>
  </dl>
</li>

{% end %}

</ul>
```

</details>

---

## User Profile Card

A detailed profile view combining images, metrics, and contact information in a polished card layout.

**Best for**: CRM dashboards, customer support tools, user management interfaces

**Key techniques**: Profile images, metric cards, external links (email, maps), status badges with dynamic classes

<img src="https://media.holistics.io/57897039-dynamic-content-block-ex4.png" alt="User Profile Card Example" />

<details>
<summary>View Template Code</summary>

```html
<style>
  .record-card {
    max-width: 600px;
    background-color: white;
    border-radius: 12px;
    border: 1px solid #E5E7EB;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }

  .record-header {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 1.5rem;
    padding: 1.5rem;
    background-color: #F9FAFB;
    border-bottom: 1px solid #E5E7EB;
  }

  .record-image {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .record-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.375rem;
  }

  .record-name {
    font-size: 1.25rem;
    font-weight: 600;
    color: #111827;
    line-height: 1.3;
  }

  .record-email {
    font-size: 0.875rem;
    color: #6366F1;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.375rem;
  }

  .record-email:hover {
    text-decoration: underline;
  }

  .record-location {
    font-size: 0.875rem;
    color: #6B7280;
    display: flex;
    align-items: center;
    gap: 0.375rem;
  }

  .record-location a {
    color: inherit;
    text-decoration: none;
  }

  .record-location a:hover {
    color: #4B5563;
    text-decoration: underline;
  }

  .record-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-bottom: 1px solid #E5E7EB;
  }

  .metric-item {
    padding: 1.25rem;
    text-align: center;
    border-right: 1px solid #E5E7EB;
  }

  .metric-item:last-child {
    border-right: none;
  }

  .metric-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: #111827;
    line-height: 1.2;
  }

  .metric-label {
    font-size: 0.75rem;
    color: #6B7280;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 0.25rem;
  }

  .record-details {
    padding: 1.5rem;
  }

  .detail-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid #F3F4F6;
  }

  .detail-row:last-child {
    border-bottom: none;
  }

  .detail-label {
    font-size: 0.875rem;
    color: #6B7280;
    font-weight: 500;
  }

  .detail-value {
    font-size: 0.875rem;
    color: #111827;
    font-weight: 600;
  }

  .status-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .status-badge.active,
  .status-badge.ACTIVE {
    background-color: #DEF7EC;
    color: #047857;
  }

  .status-badge.vip,
  .status-badge.VIP {
    background-color: #FEF3C7;
    color: #92400E;
  }

  .status-badge.new,
  .status-badge.NEW {
    background-color: #DBEAFE;
    color: #1E3A8A;
  }

  @media (max-width: 640px) {
    .record-header {
      grid-template-columns: 1fr;
      text-align: center;
      gap: 1rem;
    }

    .record-image {
      margin: 0 auto;
    }

    .record-email,
    .record-location {
      justify-content: center;
    }

    .record-metrics {
      grid-template-columns: 1fr;
    }

    .metric-item {
      border-right: none;
      border-bottom: 1px solid #E5E7EB;
    }

    .metric-item:last-child {
      border-bottom: none;
    }
  }
</style>

<div class="record-card">

<!-- Header Section -->
<div class="record-header">
  <img src="{{ rows.0.`Profile Image URL`.raw }}" alt="{{ rows.0.`Full Name`.formatted }}" class="record-image" />

  <div class="record-info">
    <div class="record-name">{{ rows.0.`Full Name` }}</div>

    <a href="mailto:{{ rows.0.`Email`.raw }}" class="record-email">
      <span>✉️</span>
      {{ rows.0.`Email` }}
    </a>

    <div class="record-location">
      <span>📍</span>
      <a href="https://www.google.com/maps/search/?api=1&query={{ rows.0.`Location`.raw }}" target="_blank" rel="noopener">
        {{ rows.0.`Location` }}
      </a>
    </div>
  </div>
</div>

<!-- Metrics Section -->
<div class="record-metrics">
  <div class="metric-item">
    <div class="metric-value">{{ rows.0.values.`Total Orders` }}</div>
    <div class="metric-label">Total Orders</div>
  </div>

  <div class="metric-item">
    <div class="metric-value">{{ rows.0.values.`Lifetime Value` }}</div>
    <div class="metric-label">Lifetime Value</div>
  </div>

  <div class="metric-item">
    <div class="metric-value">{{ rows.0.values.`Avg Order Value` }}</div>
    <div class="metric-label">Avg Order</div>
  </div>
</div>

<!-- Details Section -->
<div class="record-details">
  <div class="detail-row">
    <span class="detail-label">Status</span>
    <span class="status-badge {{ rows.0.`Status`.raw }}">{{ rows.0.`Status` }}</span>
  </div>

  <div class="detail-row">
    <span class="detail-label">Member Since</span>
    <span class="detail-value">{{ rows.0.`Member Since` }}</span>
  </div>

  <div class="detail-row">
    <span class="detail-label">Last Order</span>
    <span class="detail-value">{{ rows.0.`Last Order Date` }}</span>
  </div>

  <div class="detail-row">
    <span class="detail-label">User ID</span>
    <span class="detail-value">{{ rows.0.`User ID` }}</span>
  </div>
</div>

</div>
```

</details>

---

## Interactive Control Buttons

Clickable buttons that act as filter controls, allowing users to select options that filter other dashboard components.

**Best for**: Region selectors, category filters, interactive dashboards

**Key techniques**: `map(rows)` loop, `<h-drill>` component for interactivity, hover/active states

<img src="https://media.holistics.io/ad698fbc-dynamic-content-block-ex5.png" alt="Interactive Control Buttons Example" />

<details>
<summary>View Template Code</summary>

```html
<style>
  .country-selector {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    flex-wrap: wrap;
  }

  .country-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 1.25rem 1.5rem;
    background: #FFFFFF;
    border: 2px solid #E5E7EB;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.15s ease;
    min-width: 120px;
    text-align: center;
  }

  .country-card:hover {
    border-color: #3B82F6;
    background: #F8FAFC;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  }

  .country-card:active {
    border-color: #1B7CE4;
    background: #EFF6FF;
    transform: translateY(0);
  }

  .h-drill-selected > .country-card {
    border-color: #1B7CE4;
    background: #EFF6FF;
    transform: translateY(0);
  }

  .h-drill-selected > .country-card > .country-label {
    color: #1B7CE4;
  }

  .country-icon {
    font-size: 1.5rem;
    line-height: 1;
  }

  .country-label {
    font-size: 0.9375rem;
    font-weight: 600;
    color: #111827;
  }
</style>

<div class="country-selector">
{% map(rows) %}
  <h-drill row="0" value="{{ Country.raw }}">
    <div class="country-card">
      <span class="country-icon">{{ `Country Icon`.formatted }}</span>
      <span class="country-label">{{ `Country`.formatted }}</span>
    </div>
  </h-drill>
{% end %}
</div>
```

</details>

---

## What's Next?

- **[Getting Started](./getting-started.md)**: Learn the basics of creating Dynamic Content Blocks
- **[Syntax Reference](./syntax-reference.md)**: Deep dive into template syntax and troubleshooting
- **Have a template to share?** [Contact us](https://www.holistics.io/contact-us/). We'd love to feature community examples!
