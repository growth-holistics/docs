---
title: "Single Dashboard Embedding"
sidebar_label: "Overview"
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"
slug: "/embedded/single-dashboard/"
description: "Embed a single Holistics dashboard into your own web application."
---

## Introduction

<img alt="Embedded Dashboard" title="" src="https://cdn.holistics.io/product/embedded-og-image-20240916-284.png" />

**Single Dashboard embedding** lets you integrate a Holistics dashboard into your own web application — so it looks and feels like a native part of your product. It's a popular choice for B2B companies that need to deliver analytics to their customers.

- **Skip building from scratch** — embed a fully-featured dashboard without custom development
- **Seamless experience** — your users see their data inside your app, no separate Holistics login needed
- **Data security built in** — viewers only see the data you allow through row-level permissions
- **White-labeling** — remove Holistics branding to keep your UI consistent


## How it works

<img alt="Embed architecture diagram" title="" src="https://cdn.holistics.io/product/embedded-doc-how-it-works-20241007-305.png" width="3510" height="1740" />

On the **frontend**, the dashboard is loaded in an **iframe**. The iframe URL contains two pieces of information: an `embed_code` that identifies the dashboard, and a time-sensitive `token` that controls what the viewer can see.

On the **backend**, your server generates the `token` using a secret key. The token is a JWT that encodes dashboard settings, filter defaults, and row-level permissions for the current user.

Here's the high-level flow:

1. **Create an embed link** — From your dashboard's settings, generate an `embed_code` (identifies the dashboard) and a `secret_key` (used to sign tokens).
2. **Generate a token on your backend** — Build a JWT payload with settings, permissions, and filters, then sign it with the secret key. The Embedded Analytics Sandbox helps you generate this code interactively.
3. **Embed the iframe in your frontend** — Construct the embed URL with `embed_code` and `token`, and add it to your page via an iframe.

:::tip Ready to implement?
Head to the **[Quickstart](/embedded/quickstart)** for a full walkthrough with code examples in JavaScript, Python, and Ruby.
:::

For more advanced use cases — like embedding multiple dashboards or enabling self-service analytics — check out [Embed Portal (Beta)](/embedded/embed-portal/).


## Next Steps

- **[→ Quickstart](/embedded/quickstart)** - Embed your first dashboard in ~10 minutes with step-by-step code examples
- **[→ Basic Settings](/embedded/single-dashboard/basic-settings)** - Configure dashboard behavior, appearance, and user controls
- **[→ Permission Settings](/embedded/single-dashboard/permission-settings)** - Set up advanced row-level data access and security
- **[→ Drill-Through](/embedded/single-dashboard/drill-through-embed)** - Enable interactive data exploration and drill-down capabilities

---

**Need help?** Check our [FAQs](/embedded/faqs) or contact support for assistance with your implementation.
