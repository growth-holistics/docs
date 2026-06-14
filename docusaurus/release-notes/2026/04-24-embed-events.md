---
slug: embed-events
title: "🔌 Embed events: Control embedded dashboards with JavaScript"
sidebar_label: "🔌 Embed Events"
description: "Send commands to an embedded dashboard and listen for events back in your host app using the standard postMessage API."
date: 2026-06-11
roadmap_status: released
tags: [new-feature]
---

**Embed Events** lets you control embedded Holistics dashboards from your application using JavaScript. Send commands, listen for user interactions, and keep your app and dashboard in sync — all through the browser's standard `postMessage` API.

![Embed events communication diagram](https://media.holistics.io/bf456ce7-embed-events.png)

Previously, embedded dashboards were one-directional — your app could configure the embed at load time but couldn't respond to user interactions or send commands afterwards. With Embed Events you can:

- **Sync filters** — push filter values from your app into the dashboard, or listen for user filter changes and reflect them in your app
- **Navigate dashboards** — build a custom tab switcher or menu that controls the iframe without a full reload
- **React to errors** — detect `embed_error` events and auto-refresh an expired JWT to keep the session alive

Learn more: [App & Embed Communication](/embedded/embed-events)
