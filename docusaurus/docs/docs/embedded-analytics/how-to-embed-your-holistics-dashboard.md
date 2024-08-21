---
title: "Guide: Embed your Holistics Dashboard"
description: "This page will guide you through embedding your Holistics dashboard into your own application or website"
---

## Introduction

<iframe width="700" height="400" src="https://www.youtube.com/embed/GOQBLQXzeo8" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


<!-- Embedded Analytics is the integration of analytical capabilities within your business platform to serve multiple purposes: build dashboards for your clients, your investors, or your managers, to deliver analytics right from within your own applications. For example:

- Embed inside your CRM Application, set up the right dashboards for the right customers
- E-commerce/Retails: Embed dashboards into Web/Mobile App to deliver insights to each merchant
- Include your Dashboard or Report publicly on your website -->

In this document, we will walk you through the steps to embed your Holistics dashboard into your application.

:::info Notes:
- The target audience for this guide is Developers.
- We will use **Ruby** for this entire demo. The basic concepts will be the same no matter what language you use for your websites / applications.
:::


## Working example

For ease of demonstration, we will work with a simple business use-case.

An eCommerce company operates in 3 countries (Vietnam, China, Singapore). The company's Data Analyst need to builds an embedded dashboard so that the clients and branch managers can view their reports inside their web app/mobile app.

While all the transactional data of 3 countries are consolidated in one single Data Warehouse, each branch is only allowed to see data from their branch. 

<img alt="Ecommerce Dashboard" title="" src="https://cdn.holistics.io/docs/embedded/embedded-dashboard.png" width="1835" height="929" />

We have a model setup as follow:

<img alt="Ecommerce Models" title="Ecommerce Models" src="https://cdn.holistics.io/docs/embedded/embedded-dataset-diagram.png" width="1088" height="712" />

<details><summary><b>Model setting</b></summary>

```jsx
// Models and dataset definitions in AML
Model orders {...}
Model order_items {...}
Model products {...}
Model categories {...}
Model users {...}
Model countries {...}
Model cities {...}
Model merchants {...}

Dataset ecommerce {
  label: 'Ecommerce Dataset'
  description: ''
  data_source_name: 'demodb'
  models: [
    orders,
    order_items,
    products,
    categories,
    users,
    countries,
    cities,
    merchants
  ]
  relationships: [
    relationship(order_items.order_id > orders.id, true),
    relationship(order_items.product_id > products.id, true),
    relationship(orders.user_id > users.id, true),
    relationship(products.category_id > categories.id, true),
    relationship(products.merchant_id > merchants.id, true),
    relationship(cities.country_code > countries.code, true),
    relationship(users.city_id > ecommerce_cities.id, true)
  ]
  owner: 'analytics@ecommerce.com'
}
```

</details>

## Step-by-step guide

On the high level, these are the steps in the setting up process:

1. Enable Embedded Analytics feature in your account
2. Create Embed Link for the dashboard
3. Generate embed script with Embedded Analytics Sandbox
4. Add more fine-grained permissions
5. Add code to generate token
6. Add the embed script to your websites / applications

### 1. Enable Embedded Analytics

By default, Embedded Analytics feature is not enabled in your account. To enable it, click on **Tools** (the wrench icon) -> **Embedded Analytics** to open the Embedded Analytics manager:

<img alt="" title="Enable Embed 01" src="https://cdn.holistics.io/docs/embedded/embedded-enable-ea-01.png" width="965" height="253" />

From here you can toggle Embedded Analytics feature on or off, or set the amount of Embed Workers that you want to employ. 

:::tip Embed Workers
Please refer to the [Embed Workers](/docs/embedded-analytics/embed-workers) document for more information on this topic.
:::

<!-- <img alt="" title="Enable Embed 02" src="https://cdn.holistics.io/docs/embedded/embedded-enable-ea-02.png" width="993" height="172" /> -->


### 2. Prepare dashboard for embedding

To embed the dashboard, you will need an Embed Link which looks something like this:

```
https://demo.holistics.io/embed/<%= embed_code %>?_token=<%= token %>
```

This link will be included in the final HTML iframe snippet to be added to your websites / applications. Explanation for the variables in the link:
- `embed_code`: the unique identification code for the dashboard you want to embed.
- `token`: the embed token controls what users can see, and what permissions they have. 

To obtain the `embed_code` value, from your Dashboard select **Settings** -> **Dashboard Preferences** -> **Embedded Analytics**, and click on **Generate Embed Link**. You will be presented with the **Embed Code** and **Secret Key**:

<img alt="" title="Preview Embed" src="https://cdn.holistics.io/docs/embedded/enable-embedded.png" width="1982" height="1268" />

The **Secret Key** will be used to [generate the embed token](#5-add-code-to-generate-token) later.

Next, we can start generating the embed script with the **Embedded Analytics Sandbox**


### 3. Generate embed script with Embedded Analytics Sandbox

The **Embedded Analytics Sandbox** is where you can interactively generate the basic embed script.

:::caution The generated script is not production-ready 
You will need to **customize it to suit your business needs** before adding it to your websites / applications.
:::

<img alt="" title="" src="https://cdn.holistics.io/docs/embedded/ea-sandbox.png" width="1197" height="957"/>

In the Embed Settings section, you can toggle and add various configurations to the embedded dashboard. Please refer to the dedicated documentations for details on these settings:

- [Permission Settings](/docs/embedded-analytics/permission-settings): to set row-based permission for your data
- [Control Setting](/docs/embedded-analytics/controls-settings): to override default behaviors of filters

Your configuration here will be reflected to the script in the **Embed code** section:

<details><summary><b>Permission Settings</b></summary>

<video controls="true" allowfullscreen="true" width="700" height="400">
  <source src="https://cdn.holistics.io/assets/videos/Guide-Embed3.0-rlp.mp4" type="video/mp4" />
</video>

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

<details><summary><b>Controls Settings</b></summary>

<video controls="true" allowfullscreen="true" width="700" height="400">
    <source src="https://cdn.holistics.io/assets/videos/Guide-embed3.0-filter.mp4" type="video/mp4" />

</video>

For example, for the **Created At** filter, if you set the default value to **matches last 6 months**:

<img alt="" title="Controls Settings" src="https://cdn.holistics.io/docs/embedded/embedded-controls-settings.png" width="557" height="390"/>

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
  # Other controls settings
}

```

Your settings in this section will take precedence over the filter's default values in the original dashboard.

</details>


### 4. Add more fine-grained permissions

As mentioned earlier, you will need to modify the basic script generated from the Embedded Analytics Sandbox  to fit your business needs.

For example, when users log in the admin page and view the dashboard, you expect the following behaviors:

- **General Manager:** can see revenue of all stores
- **Vietnam Manager:** can see revenue of all stores in Vietnam
- **HCMC Manager:** can see revenue of stores in HCMC
- **External consultant:** can have access to Vietnam stores and a store in Singapore

To achieve this, we have to modify the embed script so that each user (logged in with a unique email) is associated with a different set of values for `country`, `city` and `store`:

<details><summary><b>Ruby script</b></summary>

```ruby
country = []
city = []
store = []

# current_user is to get the current user logged in

if current_user.email == "general_manager@ecommerce.com"
  country = []
  city = []
  store = []
elsif current_user.email == "vn_manager@ecommerce.com"
  country = ['Vietnam']
  city = ['Hanoi', 'HCMC']
  store = ['6', '7', '8']
elsif current_user.email == "hcm_manager@ecommerce.com"
  country = ['Vietnam']
  city = ['HCMC']
  store = ['7', '8']
elsif current_user.email == "consultant_admin@ecommerce.com"
  country = ['Vietnam', 'Singapore']
  city = ['Hanoi', 'HCMC', 'Singapore']
  store = ['6', '7', '8', '31']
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


### 5. Add code to generate token

After configuring all settings, you need to generate a token to be included in the final embed link. You can do so by adding the following snippet to the embed script:

```ruby
# Will expire after 1 day, change it to the value you want.
# Note that expired_time is of type Unix Time. E.g 1498795702

expired_time = Time.now.to_i + 24 - 60
secret_key = '43fec4fXXXXXXX'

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
- `secret_key`: Obtained from [**Embedded Analytics setting**](#2-create-embed-link-for-the-dashboard) of the dashboard
- `settings`, `permissions`, `filters`: Defined in the previous section

<!-- <img alt="Secret Key" title="" src="https://cdn.holistics.io/docs/embedded/embedded-secret-key.png" width="495" height="370" /> -->

### 6. Add the embed script to your websites / applications

Finally, we have a full script that can be added to your websites / applications.

<details><summary><b>Full Ruby script (Example)</b></summary>

```ruby
country = []
city = []
store = []

# current_user is to get the current user logged in

if current_user.email == "general_manager@ecommerce.com"
  country = []
  city = []
  store = []
elsif current_user.email == "vn_manager@ecommerce.com"
  country = ['Vietnam']
  city = ['Hanoi', 'HCMC']
  store = ['6', '7', '8']
elsif current_user.email == "hcm_manager@ecommerce.com"
  country = ['Vietnam']
  city = ['HCMC']
  store = ['7', '8']
elsif current_user.email == "consultant_admin@ecommerce.com"
  country = ['Vietnam', 'Singapore']
  city = ['Hanoi', 'HCMC', 'Singapore']
  store = ['6', '7', '8', '31']
end

# Define permissions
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

# Configure filters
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
  merchant_id: {
    hidden: false,
    default_condition: {
      operator: "is",
      values: [],
      modifier: null
    }
  },
  order_date: {
    hidden: false,
    default_condition: {
      operator: "matches",
      values: [
        "last 6 months"
      ],
      modifier: null
    }
  },
  order_status: {
    hidden: true,
    default_condition: {
      operator: "is",
      values: [
        "delivered"
      ],
      modifier: null
    }
  }
}


# Generate token
expired_time = Time.now.to_i + 24 - 60
secret_key = '43fec4fXXXXXXX'  # Obtained from dashboard's embed settings

payload = {
  permissions: permissions,
  filters: filters,
  exp: expired_time
}

token = JWT.encode(payload, secret_key, 'HS256')
```
</details>

The HTML iframe to be included in your HTML file will look something like this:

```html
<!-- Embedded Ruby(erb) template -->
<iframe src="https://secure.holistics.io/embed/<%= embed_code %>?_token=<%= token %>"
  style="width: 100%; height: 600px;"
  frameborder="0"
  allowfullscreen>
</iframe>
```

<!-- <img alt="Embed Code" title="" src="https://cdn.holistics.io/docs/embedded/embedded-embed-code.png" width="497" height="371" /> -->


