---
title: 'ERROR: "Catalog must be specified when session catalog is not set"'
description: 'This documentation provides a solution for the "Catalogue must be specified" error that may occur while working with Presto in Holistics'
---

When I try to execute a query on Presto, I encountered this error message "Catalog must be specified when session catalog is not set".

Please make sure database name (for Presto means catalog) is set properly in your data source configuration. Without a catalog set, Presto will not allow you to execute queries.

