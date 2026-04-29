---
title: "SAML/SSO authentication"
sidebar_label: "SAML/SSO Authentication"
description: "Holistics's SSO Configuration feature, including SAML support, offers simple and secure way to manage user authentication"
slug: /docs/authentication/sso/
---

## What is SSO?

**Holistics** provides **Single Sign-On (SSO)** functionality (available in our Custom Plan) to access it through a single authentication source, like [Okta](https://okta.com). This allows admin users to better manage team access and keeps information more secure. 

We use **SAML (Security Assertion Markup Language)**, a standard that permits identity managers like Okta to safely pass authorization credentials to service providers like Holistics.

:::info Note

SAML/SSO Authentication is only available for companies on our Custom Plans. [Contact sales to learn more →](https://www.jotform.com/form/222891687756070)

:::


## Enable SSO in Holistics

In order to authenticate your users with SSO/SAML in your organization, you need to **Enable SSO**. Navigate to **General Settings > Single Sign On > Enable Authenticate with SSO (SAML)** and toggle **Enabled** to on.

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/single-sign-on-in-holistics.png" width="5480" height="2160" />

### Enforce SSO (Optional)
In case you want anyone with an email on the domains configured can only use SAML SSO to log in, you can enable `Enforce SSO`. However, please note that by **enforcing SSO/SAML**, your users who have currently **logged in by Email or Google** will be **forced to log out**. Make sure all of the current works have been saved and tested carefully before proceeding.
<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/enforce_sso.png" width="1045" height="97" />

## Configure SSO Integrations with Third-party Identity Provider

- [Setup SSO Integration with Okta](/docs/authentication/sso/okta)
- [Setup SSO Integration with Azure Active Directory](/docs/authentication/sso/azure-active-directory)

## Automate User Provisioning with SCIM

Once SSO is configured, you can enable SCIM to automatically sync users and groups from your identity provider to Holistics.

- [SCIM Integration](/docs/authentication/sso/scim)
