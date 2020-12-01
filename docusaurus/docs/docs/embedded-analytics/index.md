---
title: "Embedded Analytics"
slug: /docs/embedded-analytics/
---

## What is Embedded Analytics

Holistics Embedded Analytics helps you embed a Holistics dashboard inside your own web application so that your customers/users can view the data.

![Embedded Dashboard](https://i.imgur.com/ciC326l.png)

**Sample Use-cases**

- Embed inside your CRM Application, set up the right dashboards for the right customers
- E-commerce/Retails: Embed dashboards into Web/Mobile App to deliver insights to each merchant
- Include your Dashboard or Report publicly on your website

**Benefits of Holistics Embedded Analytics**

- Your Engineers don't have to waste time building the dashboard for your application from scratch. 
- Your Viewers/Users don't need to login inside Holistics to view your Dashboard.
- Prevent data leakage: your viewers can only see data that you allow them to see.
- White-labeling: Remove Holistics’ logo so you can keep your brand consistent in your applications.

## How Embedded Analytics works

You are required to issue an encrypted token for your customer. The token is for us to:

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
3. [Configure Permission Settings](/docs/embedded-analytics/permission-settings.md) (optional)
4. [Configure Filter Display Settings](/docs/embedded-analytics/filter-display-settings.md) (optional)
5. [Configure Other Settings](/docs/embedded-analytics/other-configurations.md) (optional)
6. [Generate Embed Tokens](/docs/embedded-analytics/integrate-into-application.md#generate-embed-tokens)
7. [Generate Embed URL and Integrate into your application](/docs/embedded-analytics/integrate-into-application.md#generate-embed-url-and-integrate-into-your-application)

## Security
For security purpose, it's recommended to use HTTPS when embedding Holistics in your side. Please refer to our doc here about [Security in Embedded Analytics](/docs/embedded-analytics/security) for more information

## FAQs
For all the common questions about Holistics Embedded Analytics, please refer to our [Document](/docs/embedded-analytics/faqs) here for more information.