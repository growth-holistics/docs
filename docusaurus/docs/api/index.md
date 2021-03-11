---
title: Holistics API
slug: /api/
sidebar_label: Introduction
---

## Introduction

Holistics exposes a simple REST API for you to work with. Some of the use cases the API supports:

* You can programmatically retrieve CSV, XLSX and JSON data from any Holistics report.
* You can use our API to trigger execution of an email schedule, transform or data import.
* etc...

This is useful especially if you need to pass live data to your other applications.

For example, you may want to feed a live CSV endpoint of your user segmentation list into your email marketing application so that you can always get fresh data upon retrieving them.


:::info
We're still updating the documentation for our API. Please contact us directly if you have further questions.
:::

## Setup: Enable API Access

First of all, you need to grant User permission to access API in User Management. Edit the User and tick on the checkbox Allow API access.


<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/api/enable-user-api.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

## API Key

To retrieve the data without the need to manually log in, you can generate a unique API key from each user's account.

Please visit your user settings and generate a user token.

![](https://cdn.holistics.io/docs/api/new_api_key.png)

## Authorization

When calling API endpoints, please set the custom X-Holistics-Key header to your API key:

```bash
curl -X POST \ 
  -H "Accept:application/json" \
  -H "Content-Type:application/json" \
  -H "X-Holistics-Key:api_key" \
  https://secure.holistics.io/data_imports/1/execute.json
```