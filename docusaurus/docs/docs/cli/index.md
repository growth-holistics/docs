---
title: "Holistics CLI"
description: "Use Holistics CLI to interact with Holistics services."
sidebar_label: "CLI Overview"
---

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

Find your API key in the **Users &gt; Settings** section within the Holistics app.

Then, run the following command to authenticate:

```bash
$ holistics auth <api_key>
```

Your API Key will be saved in `~/.holistics.yml`. Subsequent commands that require authentication with Holistics will use this API Key to authenticate.

:::info Important - Invalid Authentication Token error

By default, the CLI connects to the Asia-Pacific servers. If your account is in another server (EU or US), you can specify the server by running:

```bash
holistics auth [address] <your-api-key>
```

Where `address` can be:
- `eu` for the EU server
- `us` for the US server
- `sg` for the Asia-Pacific server
- The custom URL of the server you want to connect to

**Examples**

```bash
holistics auth <your-api-key>                      # Default: Use the Asia-Pacific server
holistics auth eu <your-api-key>                   # Use the EU server
holistics auth secure.holistics.io <your-api-key>  # Use the custom server
```
:::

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
