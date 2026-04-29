---
title: "Administration overview"
sidebar_label: "Admin Overview"
description: "Configure, secure, and operate your Holistics workspace."
slug: /docs/admin
---

This section covers everything administrators need to set up, secure, and operate Holistics. Most teams pick up these tasks in roughly the order below, but each part of the navigation stands on its own once you know which problem you're solving.

## What admins do in Holistics
1. **Configure your workspace** — workspace-level settings, [row limits](/docs/admin/row-limits), [maintenance mode](/docs/admin/maintenance-mode), and your hosting region.
2. **Manage users and permissions** — invite users, assign roles, control which data each user sees through row-level and column-level permissions. Start with the [Permission System](/docs/permission-system).
3. **Set up authentication** — password rules, 2FA, SSO via SAML, and automated user provisioning via SCIM. Start with [Authentication Methods](/docs/authentication/user-authentication).
4. **Maintain security and compliance** — restrict access by IP, review audit logs, share security posture with reviewers. Start with [Data Security](/docs/security-compliance/data-security).
5. **Operate the system** — tune performance, manage the job queue, monitor usage and health. Start with [Performance optimization](/guides/performance/optimizations).
6. **Manage billing** — subscriptions, invoices, plan changes. Start with [Billing](/docs/billing-and-subscriptions/billing).

## The Admin Settings panel

Most workspace-level configuration lives under **Settings** in the in-product menu (top-right gear icon, or **Menu → Settings**).

<img alt="Holistics Admin Settings panel" title="" src="https://cdn.holistics.io/docs/settings.png" width="1892" height="602" />

The panel groups settings into:

- **General Settings** — organization timezone, [week start day](/docs/datetimes/week-start-day), [color palettes](/docs/charts/themes-and-colors#color-palettes), [data delivery](/docs/delivery/email-schedules) sender/failure recipients, and miscellaneous UI toggles.
- **Cache** — [default cache duration](/docs/data-caching#cache-duration) for reports and dashboards.
- **Persistence** — [pre-aggregate persistence TTL](/docs/aggregate-awareness/persistence#cleanup-for-persisted-tables).
- **Job Queuing** — [unused job timeout](/docs/jobs/job-controls#automatically-cancel-unused-jobs) and [report jobs per user limit](/docs/jobs/job-controls#limit-number-of-report-jobs-run-per-user).
- **Maintenance Mode** — see [Maintenance mode](/docs/admin/maintenance-mode).
- **Security** — [login mechanism](/docs/authentication/user-authentication#configure-login-methods), [support impersonation](/docs/customer-support/support-impersonation), [enforce 2FA](/docs/authentication/two-factor-authentication#enforcement).
- **Single Sign-On** — see [SAML/SSO](/docs/authentication/sso/).
- **IP Whitelisting** — see [IP whitelisting](/docs/restrict-access-by-ip).

## Common starting points
- **Setting up SSO?** Begin with the [SAML/SSO Overview](/docs/authentication/sso/).
- **Investigating slow reports?** See [Performance optimization](/guides/performance/optimizations) and the [Troubleshooting guide](/guides/performance/troubleshooting).
- **Compliance or security review?** Pull together [Audit & Activity Logs](/docs/activity-logs), [Data Security](/docs/security-compliance/data-security), [GDPR](/docs/security-compliance/gdpr), and [SOC 2](/docs/security-compliance/soc2).
- **Need a hand?** See [Customer Support](/docs/customer-support/support-sla).
