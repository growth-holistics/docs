---
title: "Embed a Single Dashboard"
sidebar_label: "Embed Single Dashboard"
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"
slug: "/docs/embedded-analytics/single-dashboard/"
description: "Embed a single Holistics dashboard into your own web application."
---

## Introduction

<img alt="Embedded Dashboard" title="" src="https://cdn.holistics.io/product/embedded-og-image-20240916-284.png" />

**Single Dashboard embedding** helps you integrate a Holistics dashboard into your own web application as if the dashboard is a part of your application itself. This is a popular use case for B2B companies where you need to deliver analytics to your customers.

- Your engineers do not need to build a custom analytics dashboard from scratch.
- Your viewers/users can have access to their app statistics from your app without logging into Holistics.
- Prevent data leakage: your viewers can only see data that you allow them to see.
- White-labeling: Remove Holistics' logo so you can keep your brand consistent in your applications.


## How it works

<img alt="" title="" src="https://cdn.holistics.io/product/embedded-doc-how-it-works-20241007-305.png" width="3510" height="1740" />

On the front-end side, the Holistics dashboard is embedded into your application using **iframe**. The iframe's URL contains an identification code (`embed_code`), and a time-sensitive `token` which defines how viewers see the dashboard.

On the backend side, you need to generate the `token` based on the settings of your dashboards, the permissions that you want to grant to your logged-in user, the filters that you want them to use... With our Embedded Sandbox, you can interactively produce the backend code to generate the token.

For more advanced use cases, such as embedding multiple dashboards or enabling self-service analytics for your users, please refer to our [Embed Portal (Beta) documentation](/docs/embedded-analytics/embed-portal/).


## High-level mechanism

The high-level workflow to embed a Holistics dashboard is as follows:

1. **Create Embed Link for the dashboard:** This step will generate an `embed_code` to identify your dashboard and a `secret_key` which will be used to generate a `token`
2. **Generate token in backend**:  Using Embedded Analytics Sandbox, you can interactively generate backend code to produce a `token`. The token contains information about your dashboard, like dashboard settings, the filter's default values, and user permissions... This information is encoded with JSON Web Token (JWT).
3. **Embed dashboard in frontend**: With `embed_code` and `token`, you can construct the dashboard's embed URL, and embed it to your frontend via an iframe. Code for the iframe is also provided in the Embedded Analytics Sandbox.


## Step-by-step Guide

:::info Notes:
We will use **Ruby** in this guide, but the basic concepts will be the same no matter what language you use for your websites/applications.
:::


### 0. Enable Embedded Analytics

By default, the Embedded Analytics feature is not enabled in your account. To enable it, click on **Tools** -> **Embedded Analytics** -> Turn on the Embedded Analytics feature.

Once enabled, you can also set the amount of [embed workers](/docs/embedded-analytics/embed-workers) that you want to employ.

<VideoPlayer src="https://cdn.holistics.io/product/embedded-enable-embedded-20240916-281.mp4" />

### 1. Create Embedded Link

To embed the dashboard, you will need an Embed Link which looks something like this:

```
https://secure.holistics.io/embed/<%= embed_code %>?_token=<%= token %>
```

This link will be included in the final HTML iframe snippet to be added to your websites/applications. Explanation for the variables in the link:
- `embed_code`: the unique identification code for the dashboard you want to embed.
- `token`: the embed token controls what users can see, and what permissions they have. 

To obtain the `embed_code` value, from your Dashboard select **Settings** -> **Dashboard Preferences** -> **Embedded Analytics**, and click on **Generate Embed Link**. You will be presented with the **Embed Code** and **Secret Key**:

<img alt="" title="Preview Embed" src="https://cdn.holistics.io/docs/embedded/embedded-dashboard-get-link.png" width="1806" height="1158" />

The **Secret Key** will be used to generate the embed token later.

Next, we can start generating the embed script with the **Embedded Analytics Sandbox**


### 2a. Build Payload Code (Backend)

The **Embedded Analytics Sandbox** is where you can interactively generate the basic embed script.

<img alt="" title="" src="https://cdn.holistics.io/docs/embedded/ea-sandbox.png" width="1197" height="957"/>

In the Embed Settings section, you can toggle and add various configurations to the embedded dashboard. Please refer to the dedicated documentation for details on these settings:

- [Permission Settings](/docs/embedded-analytics/single-dashboard/permission-settings): to set row-based permission for your data
- [Control Setting](/docs/embedded-analytics/single-dashboard/basic-settings#control-settings): to override default behaviors of filters

Your configuration here will be reflected in the script in the **Embed code** section. 

<VideoPlayer src="https://cdn.holistics.io/docs/embedded/general-setings-20241003.mp4" />


<!-- The following videos demonstrate the process:

<details>
  <summary><b>Permission Settings</b></summary>

<VideoPlayer src="https://cdn.holistics.io/assets/videos/Guide-Embed3.0-rlp.mp4" />

For example, if you added a permission rule that only show data from Vietnam:

<img alt="" title="Country Permission" src="https://cdn.holistics.io/docs/embedded/embedded-permission-settings.png" width="547" height="121" />

The following code snippet will be generated:

```ruby
permissions = {
  row_based: [
    {
      path: {
        dataset: "ecommerce",
        model: "countries",
        field: "name"
      },
      operator: "is",
      modifier: nil,
      values: [
        "Vietnam"
      ]
    }
  ]
}
```
</details>

<details>
  <summary><b>Control Settings</b></summary>

<VideoPlayer src="https://cdn.holistics.io/assets/videos/Guide-embed3.0-filter.mp4" />

For example, for the **Created At** filter, if you set the default value to **matches last 6 months**:

<img alt="" title="Control Settings" src="https://cdn.holistics.io/docs/embedded/embedded-controls-settings.png" width="557" height="390"/>

The following code snippet will be generated:

```ruby
filters = {
  created_at: {
    hidden: false,
    default_condition: {
      operator: "matches",
      values: [
        "last 6 months"
      ],
      modifier: nil
    }
  },
  ...
  # Other control settings
}

```

Your settings in this section will take precedence over the filter's default values in the original dashboard.

</details> -->


:::caution The generated script is not production-ready 
You will need to **customize it to suit your business needs** before adding it to your websites/applications.
:::


### 2b. Generate Token (Backend)

After configuring all settings, you need to generate a token to be included in the final embed link. You can do so by adding the following snippet to the embed script:

```ruby title=backend.rb
secret_key = '382fXXXXXXXX'

# Will expire after 1 day, change it to the value you want.
# Note that expired_time is of type Unix Time. E.g 1498795702
expired_time = Time.now.to_i + 24 * 60 * 60

payload = {
  settings: settings,
  permissions: permissions,
  filters: filters,
  exp: expired_time
}

token = JWT.encode(payload, secret_key, 'HS256')
```

Variables used in this snippet: 
- `expired_time`: The time you set the token to be expired
- `secret_key`: Obtained from earlier of the dashboard
- `settings`, `permissions`, `filters`: Defined in the previous section

<!-- <img alt="Secret Key" title="" src="https://cdn.holistics.io/docs/embedded/embedded-secret-key.png" width="495" height="370" /> -->

### 3. Integrate iFrame to App (Frontend)

Finally, we have a full script that can be added to your websites / applications.

<details>
  <summary><b>Full Ruby script (Example)</b></summary>

```ruby
# Example code below uses JWT for encoding
# Execute 'gem install jwt' (or add gem 'jwt' to your GemFile) to install it first

# These two values are obtained from dashboard's embed settings
embed_code = '275XXXXXXXXX'
secret_key = '382fXXXXXXXX' 

# Will expire after 1 day, change it to the value you want.
expired_time = Time.now.to_i + 24 * 60 * 60
settings = {
  "enable_export_data": false,
  "default_timezone": nil,
  "allow_to_change_timezone": false,
  "hide_header_panel": false,
  "hide_control_panel": false
}

permissions = {
  "row_based": []
}

filters = {
  city_name: {
    hidden: false,
    default_condition: {
      operator: "is",
      values: [],
      modifier: null
    }
  },
  country: {
    hidden: false,
    default_condition: {
      operator: "is",
      values: [],
      modifier: null
    }
  },
}

payload = {
  settings: settings,
  permissions: permissions,
  filters: filters,
  exp: expired_time,
}
token = JWT.encode(payload, secret_key, 'HS256')

```
</details>

The HTML iframe to be included in your HTML file will look something like this:

```html title="embedded_frontend.html.erb - Your frontend code"
<iframe src="https://secure.holistics.io/embed/<%= embed_code %>?_token=<%= token %>"
  style="width: 100%; height: 600px;"
  frameborder="0"
  allowfullscreen>
</iframe>
```


## Configure User-level Permission (Advanced)

If you want to show the user only the data they should have access to, you can make use of the `current_user` variable to write your permission rules. For example, in an E-commerce company, we want:

- **General Manager** can see data of all stores
- **Vietnam Manager** can see data of stores in Vietnam only

We will need to make sure that each user (logged in with a unique email) is associated with a different set of values for `country` and `store`:

<details>
  <summary><b>Ruby script</b></summary>

```ruby
country = []
store = []

# current_user is to get the current user logged in

if current_user.email == "general_manager@ecommerce.com"
  country = []
  store = []
elsif current_user.email == "vn_manager@ecommerce.com"
  country = ['Vietnam']
  store = ['6', '7', '8']
end

permissions = {
  row_based: [
    {
      path: "ecommerce.ecommerce_countries.name",
      operator: 'is',
      values: country
    },
    {
      path: "ecommerce.ecommerce_cities.name",
      operator: 'is',
      values: city
    },
    {
      path: "ecommerce.ecommerce_merchants.id",
      operator: 'is',
      values: store
    }
  ]
}

```
</details>

## Next Steps

Now that you have your dashboard embedded, you can enhance it with additional features:

- **[→ Basic Settings](/docs/embedded-analytics/single-dashboard/basic-settings)** - Configure dashboard behavior, appearance, and user controls
- **[→ Permission Settings](/docs/embedded-analytics/single-dashboard/permission-settings)** - Set up advanced row-level data access and security
- **[→ Drill-Through](/docs/embedded-analytics/single-dashboard/drill-through-embed)** - Enable interactive data exploration and drill-down capabilities

---

**Need help?** Check our [FAQs](/docs/embedded-analytics/faqs) or contact support for assistance with your implementation.