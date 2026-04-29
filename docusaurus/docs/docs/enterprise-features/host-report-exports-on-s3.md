---
title: "Host report exports on your own Amazon S3 storage"
sidebar_label: "Host Exports on Your S3"
description: "Use your own AWS S3 bucket for report export storage instead of Holistics's."
---

When a user runs a Report Export (to Excel/CSV), Holistics generates the file and stores it on our cloud storage, then issues a secure download link to the end-user.

By default, exports live on Holistics's storage (AWS S3): files are encrypted and automatically removed after 24 hours. With this Enterprise feature, you can have those exports stored on your own S3 bucket instead — useful when your organization requires that all exported data remain inside infrastructure you control.

To enable this feature, ask your account admin to submit a support ticket in-app.
