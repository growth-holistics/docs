---
title: "Embedded Analytics"
slug: /docs/embedded-analytics/
description: "Learn how to use Embedded Analytics to create Holistics dashboards in your web application for customized data visualization and access control"
---

## Definition

In Holistics, Embedded Analytics helps you embed a Holistics dashboard inside your own web application so that your customers/users can view the data.

**Use Cases**

- Embed inside your CRM Application, set up the right dashboards for the right customers
- E-commerce/Retails: Embed dashboards into Web/Mobile App to deliver insights to each merchant
- Include your Dashboard or Report publicly on your website

**Benefits**

- Your Engineers don't have to waste time building the dashboard for your application from scratch.
- Your Viewers/Users don't need to login inside Holistics to view your Dashboard.
- Prevent data leakage: your viewers can only see data that you allow them to see.
- White-labeling: Remove Holistics’ logo so you can keep your brand consistent in your applications.

![Embedded Dashboard](https://i.imgur.com/ciC326l.png)

## Video Guide

Watch the below video to understand how we set up embedded dashboards step-by-step.

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/GOQBLQXzeo8" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

## Setting Up Embedded

This section will show you the overall steps to embed your Holistics dashboard into your application

1. Enable Embedded Analytics Embed Link Manager
2. Create Embed Link for your Dashboard
3. [Configure Permission Settings](/docs/embedded-analytics/permission-settings.md) (optional)
4. [Configure Filter Display Settings](/docs/embedded-analytics/filter-display-settings.md) (optional)
5. [Configure Other Settings](/docs/embedded-analytics/other-configurations.md) (optional)
6. [Configure Embed Drill Through](/docs/embedded-analytics/drill-through-embed.md) (optional)
7. [Generate Embed Tokens](/docs/embedded-analytics/integrate-into-application.md#generate-embed-tokens)
8. [Generate Embed URL and Integrate into your application](/docs/embedded-analytics/integrate-into-application.md#generate-embed-url-and-integrate-into-your-application)

## Mechanism

We use JWT (JSON Web Token) as a mechanism to authenticate the code. This is how it works:

- When a customer visits your app that needs embedding Holistics, your backend will take the customer ID and generate a token based on the secret key above.
- You then render an iframe pointing to the embed link, with the token baked into it.
- Holistics then use this token to authenticate and figure out which Customer is logging in, and display your dashboard with only that customer's data.

You are required to issue an encrypted token for your customer. The token is for us to:

- Correctly identify which of your customers is viewing the dashboard.
- Prevent your customers from faking their identity by simply changing the parameters inside the URL.
- Expire the token after a specified period of time.

## Security

For security purpose, it's recommended to use HTTPS when embedding Holistics in your side. Please refer to our doc here about [Security in Embedded Analytics](/docs/embedded-analytics/security) for more information

## FAQs

For all the common questions about Holistics Embedded Analytics, please refer to our [Document](/docs/embedded-analytics/faqs) here for more information.

## Sample Code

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

# Filter Display Settings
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
<!-- Embedded Ruby(erb) template -->
<iframe
  src="https://secure.holistics.io/embed/<%= embed_code %>?_token=<%= token %>"
  style="width: 100%; height: 600px;"
  frameborder="0"
  allowfullscreen
>
</iframe>
```

## Embedded Analytics - Embed Workers

Holistics' Embedded Analytics feature uses a specific worker type called an Embed Worker. These workers solely usage is to support your embedding of Holistics's Dashboards into your webpage or app.

As you scale your business, you will have increasing simultaneous dashboard viewers. This inevitably slows down the querying process as multiple SQL queries are sent to your database at the same time. Embed Workers come in to ensure that the process of querying these visualizations becomes a smooth process for all your customers. The more Embed Workers you have, the faster your customers get the results they need.

Embed Workers can be toggled and increased from the Embedded Analytics Manager ([link](https://secure.holistics.io/tools/embed)) The minimum number Embed Workers required for our Embedded Analytics featured is 3 with a (current) maximum of 9.

:::info Info

- The Embed worker functions differently from other internal workers, as it only impacts external embedded analytics.
- Unlike internal workers, which cannot be manually increased by users, embed workers in embedded analytics can be activated and increased by the user.

:::

### How does caching work in different scenarios with our workers?

Holistics enables caching of query results, reducing the workload on workers when an embedded viewer accesses a previously viewed dashboard.

Let's consider a company 'A' with 2000 viewers (A1, A2,...A2000). The default dashboard filter is uniform for all users within the company, and each user loads 5 widgets.

**Option 1**: Embedding a company-level dashboard (default filter at the company level) without custom viewer filters:

- User A1 facilitates loading dashboards for all based on default filters (triggering cache, where workers' impact is minimal unless viewers apply different filters).
- This serves the 2000 viewers without affecting initial load time, retrieving data directly from the cache.

**Option 2**: Embedding a user-level dashboard (applying filters at the viewer level):

- Holistics dashboard filters apply a "WHERE" clause to each widget's SQL syntax, sending unique queries to the database if not found in the cache.
- Assuming all users view the dashboard simultaneously with different filters, this generates 10000 unique SQL queries (5 reports x 2000 users) for processing.
- Dashboard load time depends on concurrent workers and query runtime.

**Diving into Option 2**, with 5 widgets taking 2 seconds each and 5 concurrent workers:

- Each user loads 5 widgets (5 queries), each taking 2 seconds.
- With 5 workers and 5 widgets, it takes 2 seconds for each user to load a dashboard.
- When all 2000 users view the dashboard simultaneously, it takes roughly 66.6 minutes to load, considering query runtime and concurrent workers.

The decision on load times rests on query runtime and concurrent workers, letting you balance cost vs viewer experience and decide whether to invest in more workers.
