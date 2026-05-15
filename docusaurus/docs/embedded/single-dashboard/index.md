---
title: "Single-dashboard embedding"
sidebar_label: "Overview"
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"
slug: "/embedded/single-dashboard/"
description: "Embed a single Holistics dashboard into your own web application."
---

## Introduction

Single Dashboard embedding lets you **embed a single Holistics dashboard** into your web application via an iframe. Your users see the dashboard directly inside your app with no separate login required. You control what data each viewer can access through row-level permissions.

If you need to embed multiple dashboards or enable self-service analytics for your users, check out [Embed Portal](/embedded/embed-portal/).

![Embedding a single dashboard using Holistics](https://media.holistics.io/c093d29e-embed-single-dashboard.png)

## How it works

On the **frontend**, the dashboard is loaded in an **iframe**. The iframe URL contains two pieces of information: an `embed_code` that identifies the dashboard, and a time-sensitive `token` that controls what the viewer can see.

On the **backend**, your server generates the `token` using a secret key. The token is a JWT that encodes dashboard settings, filter defaults, and row-level permissions for the current user.

<img alt="Embed architecture diagram" title="" src="https://cdn.holistics.io/product/embedded-doc-how-it-works-20241007-305.png" width="3510" height="1740" />


Here's the high-level flow:

1. **Create an embed link**: From your dashboard's settings, generate an `embed_code` (identifies the dashboard) and a `secret_key` (used to sign tokens).
2. **Generate a token on your backend**: Build a JWT payload with settings, permissions, and filters, then sign it with the secret key. The Embedded Analytics Sandbox helps you generate this code interactively.
3. **Embed the iframe in your frontend**: Construct the embed URL with `embed_code` and `token`, and add it to your page via an iframe.

:::tip Ready to implement?
Head to the **[Quickstart](/embedded/quickstart)** for a full walkthrough with code examples in JavaScript, Python, and Ruby.
:::


## Next Steps

- **[→ Quickstart](/embedded/quickstart)** - Embed your first dashboard in ~10 minutes with step-by-step code examples
- **[→ Basic Settings](/embedded/single-dashboard/basic-settings)** - Configure dashboard behavior, appearance, and user controls
- **[→ Permission Settings](/embedded/single-dashboard/permission-settings)** - Set up advanced row-level data access and security
- **[→ Drill-Through](/embedded/single-dashboard/drill-through-embed)** - Enable interactive data exploration and drill-down capabilities

---

**Need help?** Check our [FAQs](/embedded/faqs) or contact support for assistance with your implementation.
