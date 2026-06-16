---
title: "Embedded Analytics"
slug: /embedded
sidebar_label: "Introduction"
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"
description: "This page will guide you through embedding your Holistics dashboard into your own application or website"
hide_title: true
---

<Hero
  title="Embedded Analytics"
  subtitle="Put dashboards and self-service analytics right inside your own product."
  image="https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"
  imageAlt="Embedded Analytics" />

With **Embedded Analytics**, you can embed specific dashboards (or a full
analytics portal) directly into your own application. Your users get analytics
that look and feel like a native part of your product, without ever leaving your app.

Under the hood, it works by generating a signed URL that you load in an iframe. The
URL identifies the content, the viewer, and their permissions. Each user only
sees the data they're allowed to.

Think: customer usage dashboards in your SaaS app, per-client reports filtered to
each organization's data, or internal operational dashboards for your team. Here's
what you get out of the box:

- **No build from scratch**: embed pre-built dashboards instead of writing custom analytics code
- **Your app, your brand**: white-label the look, domain, and experience to match your product
- **Secure multi-tenancy**: row-level permissions filter each report to the viewer's own data, mapped to your existing user system
- **Self-service exploration**: let users build their own dashboards and explore data
- **Developer friendly**: define portals as code, with Git integration, sandbox testing, and preview environments

## Get started

Pick the entry point that matches where you are. If you're new, start with the Quickstart.

<CardGrid cols={3}>
  <Card title="Quickstart" href="/embedded/quickstart" badge="Start here" cta="Embed in minutes">
    Spin up a working embed end to end: generate a signed URL and load it in an iframe.
  </Card>
  <Card title="Single Dashboard" href="/embedded/single-dashboard" cta="Set up in ~5 min">
    Embed one dashboard for viewing, filtering, and export. The quickest win.
  </Card>
  <Card title="Embed Portal" href="/embedded/embed-portal" cta="Set up in ~15 min">
    Embed a mini BI app with multiple dashboards and self-service exploration.
  </Card>
</CardGrid>

## Two approaches to embedding

Holistics offers two ways to embed analytics: **Single Dashboard** and **Embed Portal**.

<table style={{width: '100%', tableLayout: 'fixed'}}>
<colgroup>
  <col style={{width: '20%'}} />
  <col style={{width: '40%'}} />
  <col style={{width: '40%'}} />
</colgroup>
<thead>
  <tr>
    <th></th>
    <th><strong>Single Dashboard</strong></th>
    <th><strong>Embed Portal</strong></th>
  </tr>
</thead>
<tbody>
  <tr>
    <td><strong>What it is</strong></td>
    <td>Embed a single dashboard</td>
    <td>Embed a mini BI app with multiple dashboards.</td>
  </tr>
  <tr>
    <td><strong>Setup time</strong></td>
    <td>~5 minutes</td>
    <td>~15-20 minutes</td>
  </tr>
  <tr>
    <td><strong>User can</strong></td>
    <td>View, filter, export static dashboards</td>
    <td>Basic (single dashboards) + Explore, create, collaborate with others</td>
  </tr>
  <tr>
    <td><strong>Best for</strong></td>
    <td>Static reporting, quick wins</td>
    <td>Self-service analytics, more advanced functionalities</td>
  </tr>
  <tr>
    <td><strong>Navigation</strong></td>
    <td>Handled by your dev team, more flexible</td>
    <td>Provided by embed portal</td>
  </tr>
</tbody>
</table>

**Do your users need to create their own dashboards or explore data freely?**
- **Yes** → Use [Embed Portal](/embedded/embed-portal/index.md)
- **No** → Use [Single Dashboard](/embedded/single-dashboard/index.md)

:::tip Not sure which to pick?
Start with **Single Dashboard**. It takes about 5 minutes to set up. You can upgrade to Embed Portal later without losing any work.
:::

## Go further

Once you have a basic embed working, these guides cover production concerns.

<CardGrid cols={3}>
  <Card title="Security" href="/embedded/security" cta="Read the guide">
    How signed URLs, row-level permissions, and multi-tenancy keep each viewer's data isolated.
  </Card>
  <Card title="Authentication" href="/embedded/ea-authentication" cta="Read the guide">
    Map embedded viewers to your existing user system and manage their sessions.
  </Card>
  <Card title="Customization & styling" href="/embedded/customization-and-styling" cta="Read the guide">
    White-label the look, theme, and domain so the embed matches your product.
  </Card>
</CardGrid>
