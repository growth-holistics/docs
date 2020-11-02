---
title: "Embedded Analytics"
id: embedded-analytics
---

# What is Embedded Analytics

Holistics Embedded Analytics helps you embed a Holistics dashboard inside your own web application so that your customers/users can view the data.

![Embedded Dashboard](https://i.imgur.com/ciC326l.png)

## Sample Use-cases

- Embed inside your CRM Application, set up the right dashboards for the right customers
- E-commerce/Retails: Embed dashboards into Web/Mobile App to deliver insights to each merchant
- Include your Dashboard or Report publicly on your website

## How our embedded analytics work

Note that your customers do not have to sign in inside Holistics to see the shared reports. Therefore, you are required to issue an encrypted token for your customer. The token is for us to:

- Correctly identify which of your customers is viewing the dashboard.
- Prevent your customers from faking their identity by simply changing the parameters inside the URL.
- Expire the token after a specified period of time.

We use JWT (JSON Web Token) as a mechanism to authenticate the code. This is how it works:

- When a customer visits your app that needs embedding Holistics, your backend will take the customer ID and generate a token based on the secret key above.
- You then render an iframe pointing to the embed link, with the token baked into it.
- Holistics then use this token to authenticate and figure out which Customer is logging in, and display your dashboard with only that customer's data.

## Embed your Dashboard in your Application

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

# Permission Settings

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

## Adding Row-level Permission

Our **Ecommerce sample** shows sales for all the stores worldwide. Without RLP, no matter which manager signs in and views the report, they all see the same data. CEO has determined each country manager should only see the sales for the stores they manage. Using RLP allows the CEO to restrict data based on the area they manage.

![ERD](https://i.imgur.com/rySVbCs.png)

By applying the RLP on the `country name` field of the model `country`, whenever your country managers login, we will apply the condition `country.name = 'their_country'` so they can only data from their countries.

## Apply RLP to the embed token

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
        operator: 'is_not',
        values: cities
    },
  ]
}
```

# Filter Display Settings

This Setting is used to override the default filters' value when your users view the dashboard via embed link.