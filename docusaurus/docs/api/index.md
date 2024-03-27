---
title: Holistics API
slug: /api/v1
sidebar_label: Introduction
description: "With Holistics API, you can integrate Holistics into your workflow, enabling data retrieval, schedule management, job triggering, and user provisioning"
---

## Introduction

At Holistics, we treat API interface as a first-class citizen. Our goal is to allow you to flexibly integrate Holistics with your workflow as much as possible.

We do this by trying to design an extensive, easy to use API coupled with readily available libraries.

:::caution
**Holistics API version does not correlate with Holistics feature version**. For example, Holistics API v2 can support operations on Holistics 2.0, 2.7 and 3.0. 

The latest API version is API v2. 

API v1 and below is considered legacy API. Legacy API is functional but is not in active development/ maintenance anymore.
:::

## Use Cases
While there are many possible ideas, these are some common use cases that you could use our API for:

- **Get Report Data:** Use API to programmatically retrieve CSV, Excel data from any Holistics dashboard/chart. Useful if you need to pass live data to your other applications.
- **Trigger data schedule executions:** Integrate with your own workflow, use our API or CLI to trigger [data schedule jobs](https://www.holistics.io/product/data-delivery/).
- **Manage/CRUD of Dashboard Schedules:** Set up email report delivery to your customers when a new customer onboards.
- **User Management** (upcoming): Automatic provision/deprovision of users via our API.

:::info
Our API is currently work-in-progress, so some of the use cases/features might not be available. If you have an API use case you want to support/prioritize, please reach out to our Support.
:::

## Setup: Enable API Access

First of all, you need to grant User permission to access API in User Management. Edit the User and tick on the checkbox Allow API access.


<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/api/enable-user-api.mp4" autoplay="autoplay" muted loop controls width="1276" height="460">
  </video>
</figure>

## API Key

To retrieve the data without the need to manually log in, you can generate a unique API key from each user's account.

Please visit your user settings and generate a user token.

<img alt="" title="" src="https://cdn.holistics.io/docs/api/new_api_key.png" width="1840" height="614" />

## Authorization

When calling API endpoints, please set the custom X-Holistics-Key header to your API key:

```bash
curl -X POST \ 
  -H "Accept:application/json" \
  -H "Content-Type:application/json" \
  -H "X-Holistics-Key:api_key" \
  https://secure.holistics.io/data_imports/1/execute.json
```
