---
title: "Holistics CLI"
description: "Use Holistics CLI to interact with Holistics services."
sidebar_label: "CLI Overview"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Introduction

The Holistics CLI tool provides a powerful tooling to interact with Holistics services. This tool allows developers and analysts to integrate Holistics capabilities directly into their analytics development pipeline.

With the Holistics CLI, you can:

- Sync local AML code with the Holistics cloud in continuous bidirectional sync
- Compile AML files into JSON objects
- Validate AML repositories for errors
- Integrate and upload dbt models

The CLI tool is a self-contained binary that does not require installing any additional dependencies.

## Installation

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/CuCvXK0ai4k?si=bOeg10R_UMjsqVYF" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

### For macOS and Linux

Run the following command to install the Holistics CLI:

```bash
curl -fsSL https://raw.githubusercontent.com/holistics/holistics-cli/refs/heads/master/install.sh | bash
```

:::info Shell Support
The installation script supports `bash`, `zsh`, and `fish`. If you are using other shells, please update `PATH` to include `~/.holistics/bin`.
:::

:::caution MacOS 12x (Monterey)
The CLI is not compatible with MacOS 12.x (Monterey), which reached end of life on September 16, 2024. There are 2 solutions:

- Upgrade to MacOS 13 (Ventura) or later
- If you have Node.js installed, you can run the CLI from source code, please refer to: https://github.com/holistics/holistics-cli#how-to-run-the-code-via-node
:::

### For Windows

At the moment, we do not have an installation script for Windows. Please manually download the [latest release](https://github.com/holistics/holistics-cli/releases/latest), then add it to your **Path** in the **Environment Variables**.

## Authentication

### OAuth (recommended)

The CLI opens your browser to complete login — no API key needed.

<p className="picker-label">App domain</p>

<Tabs groupId="holistics-region" queryString className="tabs--button">
  <TabItem value="apac" label="APAC (secure.holistics.io)">

    ```bash
    holistics auth secure
    ```

  </TabItem>
  <TabItem value="us" label="US (us.holistics.io)">

    ```bash
    holistics auth us
    ```

  </TabItem>
  <TabItem value="eu" label="EU (eu.holistics.io)">

    ```bash
    holistics auth eu
    ```

  </TabItem>
  <TabItem value="custom" label="Custom domain">

    ```bash
    holistics auth <your-domain>.holistics.io
    ```

  </TabItem>
</Tabs>

### API key

Find your API key under **Account Settings** in Holistics.

<img alt="Holistics Account Settings page showing the API key location" src="https://media.holistics.io/4a2b763e-account-settings.png" width="800" />

<Tabs groupId="holistics-region" queryString className="tabs--button">
  <TabItem value="apac" label="APAC (secure.holistics.io)">

    ```bash
    holistics auth secure <api_key>
    ```

  </TabItem>
  <TabItem value="us" label="US (us.holistics.io)">

    ```bash
    holistics auth us <api_key>
    ```

  </TabItem>
  <TabItem value="eu" label="EU (eu.holistics.io)">

    ```bash
    holistics auth eu <api_key>
    ```

  </TabItem>
  <TabItem value="custom" label="Custom domain">

    Pass the full custom domain as the address:

    ```bash
    holistics auth <your-domain>.holistics.io <api_key>
    ```

  </TabItem>
</Tabs>

A successful auth prints:

```text
Logging into https://<secure/us/eu>.holistics.io
Authentication successful. Info:
- ID: 12345
- Email: user@acme.com
- Server URL: https://<secure/us/eu>.holistics.io
```

The CLI saves your credentials in ~/.holistics.yml and reuses them for subsequent commands.

:::caution
For backwards compatibility, the CLI still allows the use of the environment variable `HOLISTICS_HOST` to specify the server location.
`HOLISTICS_HOST` will take precedence over the saved address.

**However, this is deprecated and will be removed in the future.**

Either of the following ways will still work:

```bash
HOLISTICS_HOST=eu.holistics.io holistics auth <api-key>
```

```bash
export HOLISTICS_HOST=eu.holistics.io
holistics auth <api-key>
```
:::

## Quick Start

### Upload a dbt model

To upload a dbt model, you need to have a manifest JSON file.

For example, to upload `manifest.json` to data source `demodb`, run the following command:

```bash
holistics dbt upload --file-path manifest.json --data-source demodb
```

### Compile AML files

:::info Note:
In order to compile AML files, the current working directory must be the root directory of a valid AML repository.
:::

To compile AML models, run the following command:

```bash
holistics aml compile **/*.model.aml
```

## Modules Overview

The Holistics CLI is organized into several modules, each with its own set of commands and options.

| Module | Description |
|--------|-------------|
| [`sync-code`](/docs/cli/sync-code) | Continuous bidirectional sync between local AML files and the Holistics cloud dev branch |
| [`aml`](/docs/cli/aml) | AML-related commands |
| [`dbt`](/docs/cli/dbt) | dbt-related commands |
