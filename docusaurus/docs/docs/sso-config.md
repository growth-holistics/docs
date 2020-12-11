---
sidebar_label: "SAML SSO Configuration"
title: "SAML SSO configuration"
slug: /docs/sso-configuration/
---

## What is SSO?

**Holistics** provides **Single Sign-On (SSO)** functionality for customers in Professional Plan to access it through a single authentication source, like [Okta](http://okta.com). This allows admin users to better manage team access and keeps information more secure. 

We use **SAML (Security Assertion Markup Language)**, a standard that permits identity managers like Okta to safely pass authorization credentials to service providers like Holistics.

:::info Note

SAML SSO is only available for companies on our Professional Plan. [Contact sales to learn more →](https://www.jotform.com/form/201282106053441)

:::

In order to authenticate your users with SSO/SAML in your organization, you need to Enable SSO. Navigate to `General Settings > Single Sign On > Enable Authenticate with SSO (SAML)`.

## Okta setup

These are instructions for setting up Holistics SAML SSO with Okta. If you use a different identity provider and need assistance with configuration, please [contact our support team](mailto:support@holistics.io).

You can always follow steps on Okta's website here:

[Overview | Okta Developer](https://developer.okta.com/docs/guides/saml-application-setup/overview/)

### Create a new application integration

![create-new-app](https://cdn.holistics.io/v3/SSO/1-create-new-app.png)

- **Platform**: select `Web` from the dropdown.
- **Sign on method**: select `SAML 2.0`.

### Create SAML integration

![general-settings](https://cdn.holistics.io/v3/SSO/2-general-settings.png)

- **App name**: `Holistics`
- **You can download Holistics logo via [this link](https://cdn.holistics.io/v3/SSO/holistics-logo.png)**

### SAML Settings

![saml-settings](https://cdn.holistics.io/v3/SSO/3-saml-settings.png)

- **Single sign on URL:** found inside `Assertion consumer service URL`.
- **Audience URI (SP Entity ID)**: found inside `Identifier`.

![saml-config](https://cdn.holistics.io/v3/SSO/4-saml-config.png)

- **Name ID format:** Identifies the SAML processing rules and constraints for the assertion's subject statement. You could use `Unspecified` since Holistics does not require any specific format.
- **Application username:** Determines the default value for a user's application username. The application username will be used for the assertion's subject statement. You can select `Okta username`.
- **Attribute statements (our recommended mapping):**
    - email → user.email
    - first_name → user.firstName
    - last_name → user.lastName

### Assign users to Holistics

In Okta's `Assignments` tab, you can now assign users to Holistics. At this moment we don't `Automatically Create Accounts on Sign-in` so you need to assign your users manually.

![assignment](https://cdn.holistics.io/v3/SSO/5-assignment.png)

### SAML Configuration for Holistics

- Navigate to `General Settings`, and select the `Single Sign On` tab. You should see this:

    ![holistics-config](https://cdn.holistics.io/v3/SSO/6-holistics-config.png)

- After that, you need to fill in the information to complete your setup. The information can be found in Setup Instruction of your Identity Provider

![setup-instruction](https://cdn.holistics.io/v3/SSO/7-setup-instruction.png)

- **Enforce SSO** (Optional): In case you want anyone with an email on the domains configured can only use SAML SSO to log in, you can enable `Enforce SSO`. However, please note that by **enforcing SSO/SAML**, your users who have currently **logged in by Email or Google** will be **forced to log out**. Make sure all of the current works have been saved and tested carefully before proceeding.