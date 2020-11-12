---
title: "Embedded Analytics"
id: embedded-analytics
---

## What is Embedded Analytics

Holistics Embedded Analytics helps you embed a Holistics dashboard inside your own web application so that your customers/users can view the data.

![Embedded Dashboard](https://i.imgur.com/ciC326l.png)

### Sample Use-cases

- Embed inside your CRM Application, set up the right dashboards for the right customers
- E-commerce/Retails: Embed dashboards into Web/Mobile App to deliver insights to each merchant
- Include your Dashboard or Report publicly on your website

### How our embedded analytics work

Note that your customers do not have to sign in inside Holistics to see the shared reports. Therefore, you are required to issue an encrypted token for your customer. The token is for us to:

- Correctly identify which of your customers is viewing the dashboard.
- Prevent your customers from faking their identity by simply changing the parameters inside the URL.
- Expire the token after a specified period of time.

We use JWT (JSON Web Token) as a mechanism to authenticate the code. This is how it works:

- When a customer visits your app that needs embedding Holistics, your backend will take the customer ID and generate a token based on the secret key above.
- You then render an iframe pointing to the embed link, with the token baked into it.
- Holistics then use this token to authenticate and figure out which Customer is logging in, and display your dashboard with only that customer's data.

### Embed your Dashboard in your Application

This section will show you the overall steps to embed your Holistics

1. Enable Embedded Analytics Embed Link Manager
    ![Enable Embed](https://i.imgur.com/RwNeDVW.png)
2. Create Embed Link for your Dashboard
    ![Go to Sandbox](https://i.imgur.com/IYlehgl.png)
3. Configure Permission Settings (optional)
4. Configure Filter Display Settings (optional)
5. Configure Other Settings (optional)
6. Generate Embed Tokens
7. Generate Embed URL
8. Integrate into your application

## Permission Settings

**Row-level Permission (RLP)** is one of the three types of permission control that Holistics supports. RLP allows you to control which record users can retrieve from the database. **Our Embedded Analytics support RLP**.

In order to take advantage of RLP in embedded analytics, it's critical to understand how our Embed Permission Setting constructs. Each permission includes **Path**, **Operators**, **Values,** and **Modifiers**. 

```jsx
permissions = {
  "row_based": [
    {
      "path": "data_set_name.data_model_name.field_name",
      "operator": "expected_operator",
      "modifier": null,
      "values": [
        "your_expected_value"
      ]
    }
  ]
}
```

**The Path** will help define the **exact field** on which the condition will be applied. Since our row-level-permission in applied on dataset level, the path needs include **dataset unique name**, **data model name** and **field name**. 

After defining the exact field, **Operator** will specify the comparison type (IS, IS NOT...) for the field.

**Values** are used to restrict the data for that particular field

**Modifier** (optional): only available for some of the operators in Date filter (for example, next, last X days/months/years.

![Permission Settings](https://i.imgur.com/eWQju3W.gif)

### Adding Row-level Permission

Our **Ecommerce sample** shows sales for all the stores worldwide. Without RLP, no matter which manager signs in and views the report, they all see the same data. CEO has determined each country manager should only see the sales for the stores they manage. Using RLP allows the CEO to restrict data based on the area they manage.

![ERD](https://i.imgur.com/rySVbCs.png)

By applying the RLP on the `country name` field of the model `country`, whenever your country managers login, we will apply the condition `country.name = 'their_country'` so they can only data from their countries.

### Apply RLP to the embed token

The RLP permission settings must be in JSON type:

```jsx
{
  "row_based": [...]
}
```

`row_based` property is an array with multiple permission rules, each Permission Rule is the combination of Operator, Values, and Modifier which construct the condition applied to restrict data of a particular field . Below is an example of the permission rule:

```jsx
{
	"path": "dataset_uname.data_model_uname.field_name",
	"operator": "is",
	"modifier": null,
	"values": [
		"your_expected_value"
	]
}
```

Please note that `dataset_uname` is the dataset unique name. At this moment `dataset_uname` is auto-generated from your dataset name. You can get the full path (dataset uname + model name + field name) from Embedded Analytics Sandbox 

![Permission Syntax](https://i.imgur.com/4D4Wj5a.png)

Below is a sample code of permission settings which will show:

- General Manager can see data from all country
- Vietnam Manager can only see data from:
    - `country_name` is Vietnam

```jsx
country = []

if (current_user().email == "general_manager@ecommerce.com") {
    country = [] // manager can see data from all countries, stores, and cities
} else if (current_user().email == "vn_manager@ecommerce.com") {
    country = ['Vietnam']
}

permissions = {
    row_based: [
    {
        path: "ecommerce.ecommerce_countries.country_name",
        operator: 'is',
        values: country
    },
  ]
}
```

- Vietnam Manager can see all stores in Vietnam
- Consultant can only see stores in Ha Noi

```jsx
country = []
cities = []

if (current_user().email == "vn_manager@ecommerce.com") {
    country = ['Vietnam']
} else if (current_user().email = "consultant@ecommerce.com") {
		country = ['Vietnam']
		cities = ['Ha Noi']
}

permissions = {
    row_based: [
    {
        path: "ecommerce.ecommerce_countries.country_name",
        operator: 'is',
        values: country
    },
		{
        path: "ecommerce.ecommerce_countries.city_name",
        operator: 'is',
        values: cities
    },
  ]
}
```

## Filter Display Settings

This Setting is used to override the default filters' value when your users view the dashboard via embed link.

<figure class='video-container'>
  <iframe src="https://cdn.holistics.io/assets/videos/Guide-embed3.0-filter.mp4" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

Holistics Filter Display Setting syntax includes: filter name, hidden, default value and modifier

```jsx
filters = {
  "filter_uname": {
    "hidden": false,
    "default_condition": {
      "operator": "expected_operator",
      "values": [
        "expected_value"
      ],
      "modifier": null
    }
  },
}
```

**Filter name** is to define which filter you want to override in the embedded dashboard. We have auto-generated the filter name in our sample code.

**Default Value** is the value you want to auto-apply in the embedded dashboard

**Hidden** has boolean type, by setting it to `true`, the filter will be hidden in the embedded dashboard (but the default value has already been applied). This option will make your dashboard nicer and cleaner. 

**Modifier** (optional): only available for some of the operators in Date filter (for example, next, last X days/months/years.

### Adding Filter Display Settings

![Filter in Dashboard](https://i.imgur.com/9XTZZgl.png)

Let's say you want your embedded dashboard by default to present data in the last 6 months, the Filter Display Setting will do the job

![Filter value](https://i.imgur.com/xtHCp1o.png)

### Apply Filter Display Settings to the embed token

The code being generated from the Filter Display Settings is shown below

You can get the `filter_name` by using our Embedded Analytics Sandbox, under `filters` section.

![Filter Syntax](https://i.imgur.com/SZrxY8e.png)

For example, you want your user can only see data in the last 6 months by default. 

Let's change the `hidden` property to `true` and you dashboard will become nicer.

```jsx
filters = {
  "order_date": {
    "hidden": true,
    "default_condition": {
      "operator": "matches",
      "values": ["last 6 months"],
      "modifier": null
    }
  },
}
```

## Other configuration

At this moment, our embedded analytics support an option to enable/disable the ability to export data in embedded dashboard.

If you don't want your users to download data, just simply set `"enable_export_data": false`. 

```jsx
settings = {
  "enable_export_data": false
}
```

## Generate Embed Tokens

After generating `permissions`, `filters`, and `settings` you need to generate a token. The payload of the token should contain the **permissions**, **filters**, **settings** (which we had already generated above), and `expired time`, which specifies a time to expire your issued token. 

Note that: permissions, filters and settings must be in JSON type.

Example:

```jsx
# Will expire after 1 day, change it to the value you want.
# Note that expired_time is of type Unix Time. E.g 1498795702
expired_time = Time.now.to_i + 24 * 60

payload = {
  settings: settings,
  permissions: permissions,
  filters: filters,
  exp: expired_time
}
```

We use JWT (JSON Web Token) as a mechanism to authenticate the code.

```jsx
token = JWT.encode(payload, secret_key, 'HS256')
```

You can get the `secret_key` of the embed link by opening Embedded Analytics Sandbox and looking for `secret_key` in the `Embed code` section

![Secret Key](https://i.imgur.com/oOV7hDF.png)

## Generate Embed URL and integrate into your application

Next, render an iframe pointing to the embed link, with the token baked into it. Holistics then use this token to authenticate and figure out which Customer is logging in, and display your dashboard with only that customer’s data.

Generate embed URL with `embed_code` and `token` (we had already generated `token` above):

```jsx
embed_url = 'https://secure.holistics.io/embed/' + embed_code + '?_token=' + token
```

You can get `embed_code` in Embed code section in Embedded Analytics Sandbox.

![Embed Code](https://i.imgur.com/jZqrDOC.png)

Finally, simply include an iframe with that URL in your application:

```jsx
<!-- Below code uses Embedded Ruby(erb) template -->
<iframe src="<%= embed_url %>" 
  frameborder="0" 
  style="width: 100%;height: 600px" 
  allowfullscreen>
</iframe>
```

## Security

For security purpose, it's recommended to use HTTPS when embedding Holistics in your side.

### Secret Key

The key we issue you in step 2 is to sign your payload with **HMAC 256** signature mechanism. This signature is for us to check the payload's integrity and prevent people from tampering and modifying your payload during the request.

### Token Expiration

You must specify a time to expire your issued JWT. The recommended expired time is 24 hours after you issue the token.
The reason behind this is to deal with the situation when someone steals the JWT of your customer (not difficult to do so) and issue it elsewhere.
The stolen token will be expired in a short time so damage is minimized.

### Sensitive Data

Note that the JWT only allows us to check the integrity of the received payload. No cryptography is involved in JWT, and your payload's information is not securely concealed from others. **Please do not include any sensitive data inside the payload**

### Reset Secret Key

In case your secret key is leaked, you can go to the embed analytics editing section and click **Reset Secret Key**.

## FAQs

### What are the differences between the Permission Settings and Filter Display Settings?

We do understand that there is confusion between Permission Settings and Filter Display Settings since you can use Filter Display Settings to hard-set certain values to your dashboard viewers and function the same as permission.

However, we want to confirm that 2 settings serve 2 totally different intentions. To generalize, while permission settings allow users to apply data access restriction at dataset level, filter display settings only help you to override the default filter value of your dashboard and your viewers can still change the filter value to see more data that they're not allowed to see.

When the Permission is set, it's also applied to the related filters. For example, your dashboard has countries. If you set the RLP for country_name to Vietnam, your country filter will only show the value Vietnam and it will return no value if you try to change the filter value to another value other than Vietnam.

![Filter vs Permission](https://i.imgur.com/rgDKrql.png)

Furthermore, please note that **hiding the filter display** (`"hidden": true`) will only make your dashboard nicer and cleaner. It should not be used to restrict data scope

### Why so complicated, all this JWT and extra code?

Our Embedded feature is designed for use cases where our clients want to embed a dashboard into their own application, where when each of their customers log in they will see different data, i.e a restaurant ordering SaaS system will use Holistics Embedded to provide analytics to their individual restaurant customers, where each restaurant only sees data related to their own restaurant.

Since cross-customer data security is important, there is a need for the extra work required to ensure encryption is properly set up.

In short, the additional coding effort is there to ensure:

- Multi-tenancy data permission: Making sure each of your customers will see data related to themselves only.
- The URL will expire at some point in the future, preventing anyone having access to the URL to pull the data.

### InvalidAuthenticityToken error

*Sometimes you'll receive this error:
`ActionController::InvalidAuthenticityToken`*

There are 2 reasons

- Make sure your site has **https**
- Enable 3rd-party cookies in your browsers

### Access defined for localStorage

*Uncaught SecurityError: Failed to read the 'localStorage' property from 'Window': Access is denied for this document*

If you have an issue showing the embed, please check browser's console log for the error:

1. Please open Chrome settings, type "third" in the search box, click
the Content Settings button and view the fourth item under Cookies.
2. Make sure that the option **Block third-party cookies and site data** is unchecked.

If this setting is checked, third-party scripts cookies are disallowed and access to localStorage may result in thrown SecurityError exceptions.
