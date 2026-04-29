---
title: "Support impersonation"
sidebar_label: "Support Access"
description: This documentation describes the Support Impersonation mode in Holistics.
---

## Introduction
Support Impersonation mode allows Holistics agents to interact with your resources on your behalf. 

For more information on Impersonation feature, please refer to [Log In As Another User](/docs/admin/impersonation).

## Why support impersonation is necessary
What a user can see/ access is dependent upon their roles, configurations, etc. In some cases, it is difficult for Holistics agents to replicate complex support scenarios on our side. Granting us to the permission to impersonate your account is a way to troubleshoot your issues faster. 


## How to enable support impersonation
<!-- :::info Important: Whitelist Holistics IP Address 

If you have enabled [Restrict Access via IPs](restrict-access-by-ip) mode, please remember to whitelist Holistics Office IP Address (**154.73.214.220**) so that Holistics Agents can access your resources during Impersonation sessions. 
::: -->

Go to  <span style= {{ verticalAlign: "middle" }} class="material-icons">
settings </span> Settings **>** [Security section](https://secure.holistics.io/manage/settings#form-security)  **>** Allow Support Impersonation.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/customer-support/support-impersonation.png" width="1268" height="568" />


During the impersonation process, Holistics's Support Engineers might need to access your reports/dashboards in order to investigate your issues.

As per protocol, we will also ask for your permission in the support ticket.

## FAQs
### Can i monitor Holistics' support agents' activities during impersonation process?
Yes. With admin privilege, you can access [**Activity Logs dashboard**](/docs/monitoring/activity-logs), which lists out all activities on your resources. In the case of impersonation, the dashboard would also have information about the impersonator, which includes their name, user ID and IP address. 

<img alt="" title="" src="https://cdn.holistics.io/docs/impersonate.png" width="2292" height="646" />
