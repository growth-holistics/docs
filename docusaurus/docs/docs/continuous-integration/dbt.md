---
title: 'dbt'
description: 'dbt-related commands'
slug: '/docs/continuous-integration/dbt'
---

## `upload`

### Format

```bash
holistics dbt upload --file-path <file-path> --data-source <data-source-name>
```

### Options

- `--file-path`: The path to the dbt manifest file.
- `--data-source`: The data source to upload the dbt model to.

### Description

Uploads the dbt manifest JSON file at `file-path` to the data source `data-source-name`.

### Examples

```bash
holistics dbt upload --file-path manifest.json --data-source demodb
```
