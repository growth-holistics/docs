---
title: Setup
---

## Allow API access for specific user 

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