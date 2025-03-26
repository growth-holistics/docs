---
title: 'aml'
description: 'AML-related commands'
slug: '/docs/continuous-integration/aml'
---

:::caution Note:
In order to use AML-related commands, the current working directory must be the root directory of a valid AML repository.
:::

## `compile`

### Format

```bash
holistics aml compile <files...> [-o|--out-dir <output-dir>]
```

### Arguments

- `<files...>`: The AML files to compile.

### Options

- `-o, --out-dir <output-dir>`: The output directory for the compiled JSON objects.

### Description

Compiles the AML files listed in `<files...>` to JSON objects. By default, the compiled JSON object will be printed to `stdout`.

If the `--out-dir` option is provided, the compiled JSON objects will be saved to the specified directory.

### Examples

Given the following AML repository:

```
aml-repo/
├── models/
│   ├── a.aml
│   └── submodel/
│       └── b.aml
```

#### Compile AML files and print to `stdout`

```bash
holistics aml compile models/a.aml models/submodel/b.aml
```

The output will be printed to `stdout`, with the following content:

```json
{
  "models/a.aml": {
    "label": "Model A",
    "description": "This is model A",
    "owner": "john.doe@example.com",
    "__fqn__": "a",
    // ...
  },
  "models/submodel/b.aml": {
    "label": "Model B",
    "description": "This is model B",
    "owner": "jane.doe@example.com",
    "__fqn__": "b",
    // ...
  }
}
```

#### Compile AML files and save to a directory

```bash
holistics aml compile models/a.aml models/submodel/b.aml -o dist    
```

The compiled JSON objects will be saved to the `dist` directory. The directory structure will be the same as the AML repository.

```
aml-repo/
├── models/
│   ├── a.aml
│   └── submodel/
│       └── b.aml
├── dist/
│   ├── models/
│   │   ├── a.aml.json
│   │   └── submodel/
│   │       └── b.aml.json
```

The compiled JSON files will be saved in the following format:

```json title="models/a.aml.json"
{
  "label": "Model A",
  "description": "This is model A",
  "owner": "john.doe@example.com",
  "__fqn__": "a",
  // ...
}
```

```json title="models/submodel/b.aml.json"
{
  "label": "Model B",
  "description": "This is model B",
  "owner": "jane.doe@example.com",
  "__fqn__": "b",
  // ...
}
```

## `validate`

### Format

```bash
holistics aml validate <files...>
```

### Arguments

- `<files...>`: The AML files to validate.

### Description

Similar to the `compile` command. However, only a dry run will be performed, and no JSON objects will be generated.

The exit code will be `0` if the validation passes, and `1` if the validation fails.

### Examples

```bash
holistics aml validate **/*.model.aml
```
