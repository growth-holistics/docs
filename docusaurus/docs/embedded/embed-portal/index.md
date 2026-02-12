---
title: "Embed Portal"
slug: "/embedded/embed-portal/"
description: "Allow embedded users to self-serve and customize their own dashboards with Embed Portal"
image: "https://media.holistics.io/e9790219-Embed-Portal.png"
---

:::warning BETA FEATURE
This is a beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

Embed Portal allows developers to embed a mini BI application within their application. Developers can distribute multiple dashboards to embed users, as well as allow embed users to self-serve and customize their own dashboards.

![A screenshot of the Holistics Embed Portal interface, showing a customizable dashboard with various charts and metrics integrated within a host application](https://media.holistics.io/a7215f21-embed-portal.png)
<!-- https://www.figma.com/board/L6HcRuuV2SVLcZFWY75W0O/Diagrams-for-Docs--Figjam-?node-id=81-693&t=t8LMZTldeDel2Fih-4 -->

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/5C0FH87xcRU?si=ZFqua9FPzp127den&autoplay=1&loop=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

Benefits:
- **Easy Content Management**: Add or remove embedded dashboards and datasets through a simple interface. Your analysts can manage embedded content directly without involving your engineering team.
- **Self-Service Analytics**: Let your users [explore data, interact with charts](/embedded/embed-portal/interactive-embedding#feature-2-data-exploration), and [build their own custom dashboards](/embedded/embed-portal/identity-workspace-settings) right within your application.
- **Multi-Tenant Collaboration**: Set up separate organizations with secure data boundaries, where each organization only sees their own data. Within each organization, users can share dashboards and collaborate with customizable permissions for different user roles.
- **Subscription-Based Access**: Control what analytics features each user sees based on their subscription level or user tier. Give premium users access to advanced features while keeping basic features for standard users.
- **Developer-Friendly Setup**: Configure everything through code, test integrations in a sandbox environment, and use preview environments to streamline your development process.


## How it works

1. **Define:** Developers define an *embed portal* that contains multiple data assets (dashboards and datasets) along with settings and permission rules in code.
2. **Publish & Integrate:** After publishing, integrate the portal into your web application using a single embed secret key and iframe.
3. **Access Control:** Row-level permissions defined in datasets apply automatically to all embedded content, with user attributes in the payload determining what data is visible.
4. **User Organization:** Embedded users and organizations are identified via `embed_user_id` and `embed_org_id` parameters, enabling personal workspaces and shared organizational environments.
5. **Self-service Analytics:** Embedded users can explore data, create dashboards, and collaborate based on their permissions—all within your application.

![embed portal overview diagram](https://media.holistics.io/347e2a6d-embed-portal-getting-started.png)


## Prerequisites

Before using Embed Portal, make sure you have enabled Advanced features in your account. See [Enable Embedded Analytics](/embedded/quickstart#enable-embedded-analytics) for instructions.

<VideoPlayer src="https://media.holistics.io/482fb8f3-enable-embed.mp4" />
