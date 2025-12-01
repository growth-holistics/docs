---
title: "Embedded Analytics"
slug: /docs/embedded-analytics
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"
description: "This page will guide you through embedding your Holistics dashboard into your own application or website"
---

## Introduction

<img alt="Embedded Dashboard" title="" src="https://cdn.holistics.io/product/embedded-og-image-20240916-284.png" />

**Embedded Analytics** helps you **integrate sophisticated data analytics directly into your applications**, making analytics feel like a native part of your product rather than a separate tool.

Whether you're a B2B SaaS platform serving thousands of customers or an internal team needing targeted dashboards, Holistics embedded analytics provides the flexibility and power to deliver exactly the analytics experience your users need.

**Key Benefits:**
- **No custom development required** - Your engineers do not need to build a custom analytics dashboard from scratch
- **Seamless user experience** - Your viewers/users can access their app statistics from your app without logging into Holistics
- **Secure data access** - Prevent data leakage by ensuring viewers can only see data that you allow them to see
- **Complete white-labeling** - Remove Holistics' logo so you can keep your brand consistent in your applications
- **Scalable architecture** - Supports everything from single dashboard embeds to complete multi-tenant analytics platforms

## What Makes Holistics Different

**Multi-Tenancy**
- Built-in user organization with strict data boundaries between different organizations
- Workspace isolation prevents cross-tenant data access
- No separate Holistics accounts needed - identify users through your app's existing user system

**Self-Service**
- Users can explore data, interact with visualizations, and create custom dashboards
- Dashboard builder embedded directly in your application
- Personal and shared workspaces for collaboration

**Look & Feel Customization**
- Remove Holistics' logo to keep your brand consistent
- White-label embedding with your domain and branding
- Customize appearance to match your application's design

**Developer Friendly**
- Define portals as code with Git integration and version control
- Intuitive sandbox UI for configuration and testing
- Preview environments to streamline development workflow

## Two Approaches to Embedded Analytics

Holistics provides **two distinct approaches** to embedded analytics, each designed for different business objectives and user requirements:

### 🚀 Embed Portal (Beta)
**Complete analytics platform for SaaS and customer-facing applications**

Embed a mini BI application within your application where users can explore data, create dashboards, and collaborate with their teams. Think of it as **embedding an entire BI application** with full self-service capabilities.

**[→ Overview](/docs/embedded-analytics/embed-portal/)** | **[→ Getting Started](/docs/embedded-analytics/embed-portal/getting-started)** | **[→ Interactive Embedding ](/docs/embedded-analytics/embed-portal/interactive-embedding)**

### 📊 Single Dashboard
**Quick integration for targeted dashboard embedding**

Targeted embedding of specific dashboards using secure iframes. Think of it as **embedding individual views** exactly where you need them in your existing workflows. Perfect for quick implementation and specific use cases.

**[→ Overview](/docs/embedded-analytics/single-dashboard/)** | **[→ Getting Started](/docs/embedded-analytics/single-dashboard/#high-level-mechanism)** | **[→ Settings & Configuration](/docs/embedded-analytics/single-dashboard/basic-settings)**

### Key Differences

| **Aspect** | **Single Dashboard** | **Embed Portal (Beta)** |
|------------|---------------------|------------------|
| **User Experience** | Single dashboard view only | Multi-dashboard navigation with built-in UI |
| **User Capabilities** | View and filter only | View, filter, create, explore, and collaborate |
| **Development Approach** | Fast setup with minimal configuration | As-code approach following software development best practices |
| **Best For** | Static reporting without self-service requirements | Self-service analytics where users create their own dashboards |

## Enable Embedded Analytics

By default, the Embedded Analytics feature is not enabled in your account. To enable it, go to **Tools** → **Embedded Analytics** to control which embedding features you want to enable.

<VideoPlayer src="https://media.holistics.io/482fb8f3-enable-embed.mp4" />

You can configure:

- **Basic features** - [Single Dashboard embedding](/docs/embedded-analytics/single-dashboard/) for quick, targeted dashboard integration
- **Advanced features** - [Embed Portal](/docs/embedded-analytics/embed-portal/) for full self-service analytics capabilities

Each feature can be set to **Off**, **Trial**, or **On**. Enable [Trial mode](/docs/embedded-analytics/embed-workers#embed-preview-mode) to try out embedding features without worrying about cost changes. You can also configure the number of [embed workers](/docs/embedded-analytics/embed-workers) to handle your embedded content load.

