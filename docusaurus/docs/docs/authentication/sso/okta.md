---
title: "SSO integration with Okta"
sidebar_label: "SSO Integration with Okta"
description: "Learn how to integrate Okta with Holistics to simplify user authentication and management"
---

These are instructions for setting up Holistics SAML SSO with Okta. If you use a different identity provider and need assistance with configuration, please [contact our support team](mailto:support@holistics.io).

You can always follow steps on Okta's website here:

[Overview | Okta Developer](https://developer.okta.com/docs/guides/saml-application-setup/overview/)

## Create a new application integration

<img alt="create-new-app" title="" src="https://cdn.holistics.io/v3/SSO/1-create-new-app.png" width="1294" height="838" />

- **Platform**: select `Web` from the dropdown.
- **Sign on method**: select `SAML 2.0`.

## Create SAML integration

<img alt="general-settings" title="" src="https://cdn.holistics.io/v3/SSO/2-general-settings.png" width="738" height="633" />

- **App name**: `Holistics`
- **You can download Holistics logo via [this link](https://cdn.holistics.io/v3/SSO/holistics-logo.png)**

## SAML Settings

<img alt="saml-settings" title="" src="https://cdn.holistics.io/v3/SSO/3-saml-settings.png" width="745" height="996" />

- **Single sign on URL:** found inside `Assertion consumer service URL`.
- **Audience URI (SP Entity ID)**: found inside `Identifier`.

<img alt="saml-config" title="" src="https://cdn.holistics.io/v3/SSO/4-saml-config.png" width="891" height="711" />

- **Name ID format:** Identifies the SAML processing rules and constraints for the assertion's subject statement. You could use `Unspecified` since Holistics does not require any specific format.
- **Application username:** Determines the default value for a user's application username. The application username will be used for the assertion's subject statement. You can select `Okta username`.
- **Attribute statements (our recommended mapping):**
    - email → user.email
    - first_name → user.firstName
    - last_name → user.lastName

## Assign users to Holistics

In Okta's `Assignments` tab, you can now assign users to Holistics. At this moment we don't `Automatically Create Accounts on Sign-in` so you need to assign your users manually.

<img alt="assignment" title="" src="https://cdn.holistics.io/v3/SSO/5-assignment.png" width="931" height="675" />

## SAML Configuration for Holistics

- Navigate to `General Settings`, and select the `Single Sign On` tab. You should see this:

    <img alt="holistics-config" title="" src="https://cdn.holistics.io/v3/SSO/6-holistics-config.png" width="898" height="717" />

- After that, you need to fill in the information to complete your setup. The information can be found in Setup Instruction of your Identity Provider

<img alt="setup-instruction" title="" src="https://cdn.holistics.io/v3/SSO/7-setup-instruction.png" width="837" height="901" />


