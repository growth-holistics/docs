---
title: "Embed events: Control embedded dashboards with JavaScript"
sidebar_label: "Embed Events"
description: "Control embedded Holistics dashboards with JavaScript: sync filters, navigate between dashboards, and handle errors through the postMessage API"
---

:::info Upcoming Feature
This feature is under development and will be coming soon!
:::

## Introduction

**Embed events** let you control embedded Holistics dashboards from your application using JavaScript. Send commands, listen for user interactions, and keep your app and dashboard in sync, all through the browser's standard [`postMessage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) API.

Use cases include:

- **Filter sync:** Push filter values from your app into the dashboard, or listen when users change filters inside the iframe and apply those values elsewhere in your app.
- **Dashboard navigation:** Build a custom menu (horizontal nav, tab-style switcher) in your app that triggers dashboard changes inside the iframe with a smooth, no-reload experience.
- **Error handling & token refresh:** React to errors from the iframe by showing contextual messages to users, notifying admins, or automatically refreshing an expired JWT token to keep the session alive.

## How it works

Communication flows in two directions between your application (the host) and the Holistics iframe (embedded analytics):

```
┌─────────────────────────────────┐       ┌─────────────────────────────────┐
│         YOUR APPLICATION        │       │       HOLISTICS IFRAME          │
│           (host app)            │       │     (embedded dashboard)        │
│                                 │       │                                 │
│  Send commands via              │ host  │   Receive & execute             │
│  iframe.postMessage()     ──────┼──to───┼─> (e.g,navigate, update filter) │
│                                 │ iframe│                                 │
│                                 │       │                                 │
│  Listen for events via          │iframe │   Emit status & data via        │
│  window.addEventListener  <─────┼──to───┼── parent.postMessage()          │
│                                 │ host  │                                 │
└─────────────────────────────────┘       └─────────────────────────────────┘
```

**Host to iframe:** Your app sends commands (e.g., update filters, navigate to a different dashboard) by calling `iframe.contentWindow.postMessage()`.

**Iframe to host:** The embedded dashboard emits events (e.g., filter changed, navigation completed) via `parent.postMessage()`, and your app listens with `window.addEventListener("message", ...)`.

## Supported events

:::warning UNDER DEVELOPMENT
Embed events are currently under design and development. The event names, payloads, and behavior described below may change before general availability.
:::

### Host to iframe

Your app sends these commands to control the embedded dashboard:

| Event | Description |
|---|---|
| `page:change` | Switch the iframe to a different dashboard or object without reloading |
| `dashboard:filters:apply` | Apply filter values to the embedded dashboard and reload its data without reloading the iframe |
| `dashboard:run` | Refresh the current dashboard (e.g., after applying new filter values) |
| `embed:token:refresh` | Pass a new JWT token to extend the embed session without reloading |

### Iframe to host

The embedded dashboard emits these events to notify your app:

| Event | Description |
|---|---|
| `embed:loaded` | Fires when the embed is ready; provide information about available dashboards and datasets in the embed portal |
| `dashboard:loaded` | Fires when a dashboard finishes loading; provide information about dashboard height and width so your app can adjust the iframe size (useful for preventing double scrollbars) |
| `page:changed` | Confirms navigation succeeded; echoes back the new page path so the host can track which action completed |
| `dashboard:filters:applied` | Notifies the host when a filter is applied inside the embedded dashboard |
| `embed:error` | Reports errors back to the host (e.g., invalid object name, permission denied, token expired) |

## Use cases

The examples below assume you have a Holistics dashboard embedded in an iframe like this:

```html
<iframe
  id="holistics-embed"
  src="https://your-holistics-domain.com/embed/EMBED_KEY?_token=JWT_TOKEN"
  style="width: 100%; height: 700px; border: 0"
  allowfullscreen
></iframe>
```

All code samples reference this iframe by its `id="holistics-embed"` and use `https://your-holistics-domain.com` as the origin for `postMessage` calls.

### Sync filters between your app and the dashboard

Your app has its own UI controls (dropdowns, date pickers, search bars) alongside an embedded dashboard. When a user interacts with filters on either side, you want both to stay in sync.

**Example:** An e-commerce platform has a region dropdown in the app's header bar. Below it, a sales dashboard is embedded. When a user picks "Europe" from the dropdown, the dashboard should filter to European data. Conversely, if the user changes the region filter inside the dashboard, the app's dropdown should update to match.

This works in two directions:

**App to dashboard:** Your app pushes filter values into the iframe when the user interacts with your UI.

```js
// Push filters back into the iframe
const iframe = document.getElementById("holistics-embed");

iframe.contentWindow.postMessage(
  {
    eventName: "dashboard:filters:apply",
    payload: {
      filters: {
        building_id: {
          operator: "is",
          values: ["123"],
        },
        date_range: {
          operator: "is_in_the_range",
          values: ["last_30_days"],
        },
      },
    },
  },
  "https://your-holistics-domain.com"
);
```

**Dashboard to app:** The iframe emits a `dashboard:filters:applied` event when the user changes a filter inside the dashboard, and your app listens and updates its own state.

```js
// Listen for filter changes from the iframe
window.addEventListener("message", (event) => {
  if (event.origin !== "https://your-holistics-domain.com") return;

  if (event.data?.eventName === "dashboard:filters:applied") {
    const { filters } = event.data.payload;
    // Store filter state in your app
    myApp.filters.set(filters);
  }
});
```



### Navigate between dashboards without reloading the iframe

You may want to build your own navigation for embedded dashboards: a tab-style switcher, a sidebar menu, or dashboards nested inside your app's existing navigation hierarchy. Instead of reloading the iframe each time, use `page:change` to switch dashboards seamlessly.

**Example:** A SaaS platform has a horizontal tab bar with "Overview", "Sales", and "Support" tabs. Each tab maps to a different embedded dashboard. Clicking a tab sends a `page:change` command, and the iframe swaps the dashboard instantly without a full reload.

```js
const iframe = document.getElementById("holistics-embed");

function switchDashboard(dashboardName) {
  iframe.contentWindow.postMessage(
    {
      eventName: "page:change",
      payload: { path: `/objects/${dashboardName}` },
    },
    "https://your-holistics-domain.com"
  );
}

// Wire up your custom tab navigation
document.querySelector('[data-tab="overview"]').onclick = () => switchDashboard("overview");
document.querySelector('[data-tab="sales"]').onclick = () => switchDashboard("sales_overview");
document.querySelector('[data-tab="support"]').onclick = () => switchDashboard("support_metrics");
```

The iframe confirms the navigation with a `page:changed` event, echoing back the new path so your app can track which action completed and update the active tab state.

### Trigger a dashboard refresh after external changes

When your app modifies data that the dashboard depends on (e.g., user submits a form, imports a file, or completes an action), you can tell the embedded dashboard to refresh so it reflects the latest data.

```js
async function handleFormSubmit(data) {
  await saveToDatabase(data);

  const iframe = document.getElementById("holistics-embed");
  iframe.contentWindow.postMessage(
    { eventName: "dashboard:run", payload: {} },
    "https://your-holistics-domain.com"
  );
}
```

### Track user interactions for analytics or logging

Listen for events from the embedded dashboard to understand how your users interact with analytics. You can log filter changes, navigation, and errors to your own analytics or monitoring system.

```js
window.addEventListener("message", (event) => {
  if (event.origin !== "https://your-holistics-domain.com") return;

  const { eventName, payload } = event.data;

  switch (eventName) {
    case "dashboard:filters:applied":
      analytics.track("embed_filter_changed", payload);
      break;
    case "page:changed":
      analytics.track("embed_navigation", payload);
      break;
    case "embed:error":
      errorTracker.capture("embed_error", payload);
      break;
  }
});
```

### Handle errors and refresh expired tokens

The iframe emits `embed:error` events when something goes wrong (invalid object name, permission denied, or an expired token). Your app can listen for these and respond accordingly: show a contextual error message, notify an admin, or automatically refresh the token to keep the session alive.

```js
const iframe = document.getElementById("holistics-embed");

window.addEventListener("message", async (event) => {
  if (event.origin !== "https://your-holistics-domain.com") return;

  if (event.data?.eventName === "embed:error") {
    const { error } = event.data.payload;

    if (error.code === "token_expired") {
      // Generate a new token and push it into the iframe without reloading
      const newToken = await generateEmbedToken();
      iframe.contentWindow.postMessage(
        {
          eventName: "embed:token:refresh",
          payload: { token: newToken },
        },
        "https://your-holistics-domain.com"
      );
    } else {
      // Show error to the user or notify your team
      showErrorToast(`Embed error: ${error.message}`);
      notifyAdmin(error);
    }
  }
});
```

## Security best practices

Always validate the `event.origin` before processing any message. This prevents other iframes or windows from spoofing events:

```js
window.addEventListener("message", (event) => {
  // Only accept messages from your Holistics domain
  if (event.origin !== "https://your-holistics-domain.com") return;

  // Process event...
});
```
