---
title: "dbt Cloud Integration"
description: "Set up automatic metadata synchronization between dbt Cloud and Holistics using dbt Integration"
image: "https://cdn.holistics.io/docs/dbt-cloud-integration/dbt-cloud-high-level.png"
---

## Introduction

This document provides information on how to use **dbt integration feature** to setup automatic metadata sync between dbt Cloud and Holistics.

## Pre-requisites

- You need to have access to the **[dbt Cloud API](https://www.getdbt.com/pricing/)**.

## How it works

<img alt="" title="" src="https://cdn.holistics.io/docs/dbt-cloud-integration/dbt-cloud-high-level.png" width="1280" height="929" />

- **dbt Service Account Token**: This token enables secure authentication with the dbt Cloud API given that you grant each token a narrow, controlled set of permissions. You can learn more about it [here](https://docs.getdbt.com/docs/dbt-cloud-apis/service-tokens).
- **dbt Cloud job**: a set of dbt commands to execute against a data source. This is created in dbt Cloud.
- **dbt integration job**: an operation in Holistics to ensure that the metadata between dbt models and Holistics models are in-sync
    - By linking a dbt Cloud job with a data source in Holistics, we can get the metadata after dbt commands are run on that data source

## Step-by-step instructions

### Step 1: Generate dbt Cloud Service Token with read-only permissions

<video src="https://cdn.holistics.io/docs/dbt-cloud-integration/generate-service-token.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/dbt-cloud-integration/generate-service-token.mp4">download it</a>
  and watch it with your favorite video player!
</video>

Remember to copy the Service Token that you have generated!

### Step 2: Configure dbt integration in Holistics

- Go to Holistics Settings > Integrations > dbt Integration.

<img alt="" title="" src="https://cdn.holistics.io/product/modeling-dbt-cloud-connection-20241001-299.png" width="1280" height="810" />

- Add dbt Cloud connection.
  - Add Service Account Token that you have created in step 1.
  - Add Account ID (can be retrieved in the URL `https://cloud.getdbt.com/next/settings/accounts/{{account_id}}`.
  - Add Custom URL (or Access URL in dbt): can be found via [this guide](https://docs.getdbt.com/docs/cloud/about-cloud/access-regions-ip-addresses#api-access-urls).
- Add dbt Integration job.
    - Add the dbt Job ID that you want to sync dbt metadata with Holistics
        - There could be multiple Job IDs that run on different environments and target different data sources / schemas. So you need to choose which Job ID you want to sync with Holistics
        - You can get the dbt Cloud job by going to that Job in dbt Cloud and checking via the URL `https://cloud.getdbt.com/next/deploy/{{account_id}}/projects/{{project_id}}/jobs/{{job_id}}`
- Link that dbt Integration Job with a Data Source that you have already connected in Holistics.
- Connect and Execute.
- After the dbt Integration Job executes successfully, all the metadata (descriptions, dependencies graph) in dbt will be synced automatically with related **Holistics Table Models** via the **Data Source name** (done in step 5.2) and **Source Table Name**. This is the same with [dbt CLI integration](core).

<img alt="" title="" src="https://cdn.holistics.io/docs/dbt-cloud-integration/dbt-cloud-sync.png" width="1280" height="449" />

## Removing dbt Cloud Connection

:::info
Please note that removing the dbt Cloud connection only **discountinues the automatic sync between dbt Cloud and Holistics models**. Therefore, any previously synced metadata will continue to exist in Holistics. We do not support an option to entirely erase the synced metadata from dbt at the moment.
:::
To remove dbt Cloud connection, go to `Settings` > `Integrations` > `Update dbt Cloud connection` > `Remove dbt Cloud connection`
<img alt="" title="" src="https://cdn.holistics.io/docs/dbt-cloud-integration/remove-dbt-cloud.png" width="1908" height="497" />

### Using your own metadata
If you prefer not to use the metadata from dbt, you can easily supersede it by adding your own descriptions to the model. By inputting descriptions for models and/or dimensions, the system will automatically overwrite the existing dbt description.

