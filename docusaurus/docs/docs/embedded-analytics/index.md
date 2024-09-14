---
title: "Embedded Analytics"
slug: /docs/embedded-analytics/
description: "Learn how to use Embedded Analytics to create Holistics dashboards in your web application for customized data visualization and access control"
---

<!-- Deprecated -->

<head>
  <meta name="robots" content="noindex, nofollow"/>
</head>


## Introduction

<img alt="Embedded Dashboard" title="" src="https://cdn.holistics.io/docs/embedded/embedded-dashboard-example.png" width="2332" height="1460" />

**Embedded Analytics** feature helps you integrate a Holistics dashboard into your own web applications, as if the dashboard is a part of your application itself.

**Use Cases**

- Embed inside your CRM Application, set up the right dashboards for the right customers
- E-commerce/Retails: Embed dashboards into Web/Mobile App to deliver insights to each merchant
- Include your Dashboard or Report publicly on your website

**Benefits**

- Your Engineers do not need to build analytics dashboard for your application from scratch.
- Your Viewers/Users can have access to their related statistics from your app without having to log into Holistics.t
- Prevent data leakage: your viewers can only see data that you allow them to see.
- White-labeling: Remove Holistics’ logo so you can keep your brand consistent in your applications.

## How it works

<img alt="" title="" src="https://cdn.holistics.io/docs/embedded/embedded-analytics-high-level.png" width="3510" height="1740" />

On the front-end side, Holistics dashboard is embedded into your website or application using iframe. The source link of the iframe contains an identification code (`embed_code`) of the dashboard, and a `token` which define how your users can see the dashboard.

On the backend side, you will need to generate the `token` while taking into account the settings of your dashboards, the permissions that you want to grant to your logged in user, the filters that you want them to use... With Holistics's Embedded Analytics Sandbox, you can interactively generate the code necessary for the token generation.

For a more detailed walk-through, please refer to our [Embed Holistics Dashboard guide](/docs/embedded-analytics/how-to-embed-your-holistics-dashboard).



## How to set up Embedded Analytics

Here are some useful links which can help you set up your embedded dashboard:

- [Guide: Embed your Holistics Dashboard](/docs/embedded-analytics/how-to-embed-your-holistics-dashboard)
- Configure your embedded dashboard:
  - [General Settings](/docs/embedded-analytics/other-configurations)
  - [Controls Settings](/docs/embedded-analytics/controls-settings)
  - [Permission Settings](/docs/embedded-analytics/permission-settings)
- Other features:
  - [Embed Drill-Through](/docs/embedded-analytics/drill-through-embed)
  - [Timezone Settings](/docs/embedded-analytics/ea-timezone-settings)


## Video Guide

<!-- Watch the below video to understand how we set up embedded dashboards step-by-step. -->

<figure class='video-container'>
  <video src="https://cdn.holistics.io/product/landing-page-embedded-demo-20240725-162.mp4" width="100%" controls autoplay loop>
  </video>
</figure>


## Security

Please refer to our [Security in Embedded Analytics](/docs/embedded-analytics/security) docs for general security matters.

## FAQs

For all the common questions about Holistics Embedded Analytics, please refer to our [FAQs](/docs/embedded-analytics/faqs) here.


<!-- ## Sample Code

Below is the sample code of Holistics Embedded Analytics, and we use `Ruby` as the example.

```sql
# Example code below uses JWT for encoding
# Execute 'gem install jwt' (or add gem 'jwt' to your GemFile) to install it first

embed_code = 'your_embed_code'
secret_key = 'your_secret_key'

# Will expire after 1 day, change it to the value you want.
expired_time = Time.now.to_i + 24 * 60 * 60
settings = {
  "enable_export_data": false/true
}

# Row-level Permission Settings
permissions = {
  "row_based": [
    # permission rule 1
    {
      "path": "data_set_name.data_model_name.field_name",
      "operator": "expected_operator",
      "modifier": nil,
      "values": [
      "your_expected_value"
      ]
    },

    # permission rule 2
    {
      "path": "data_set_name.data_model_name.field_name",
      "operator": "expected_operator",
      "modifier": nil,
      "values": [
      "your_expected_value"
      ]
    }

  ]
}

# Controls Settings
filters = {
    "your_filter_name": {
      "hidden": false/true,
      "default_condition": {
        "operator": "THE_OPERATOR",
        "values": ["your default value"],
        "modifier": "THE_MODIFIER"
    }
  }
}

# Enable Drill-Through for your Embedded Dashboard
drillthroughs = {
  "destination_dashboard_id_1": {
    # other settings of this destination dashboard go here
  },

  "destination_dashboard_id_2": {
    # other settings of this destination dashboard go here
  }
}

# Add all above settings to the payload
payload = {
  settings: settings,
  permissions: permissions,
  filters: filters,
  drillthroughs: drillthroughs,
  exp: expired_time,
}

# Generate Embed Token
token = JWT.encode(payload, secret_key, 'HS256')

```

After that, you need to include the HTML iframe in your application:

```html

<iframe
  src="https://secure.holistics.io/embed/<%= embed_code %>?_token=<%= token %>"
  style="width: 100%; height: 600px;"
  frameborder="0"
  allowfullscreen
>
</iframe>
``` -->
