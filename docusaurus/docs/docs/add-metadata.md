---
title: "Enriching Models with Metadata"
description: "Holistics' models enhance the comprehensibility of database tables and columns by adding metadata, providing more context to tables and fields for improved understanding across an entire organization."
---

Normally database tables and columns are not end-user friendly. Their names can be incomprehensible to business users, and there is no context about what kind of information a table/column holds. With Holistics's models, you can freely add metadata to give more context to tables and fields, so everyone in your organization can better understand your data.

## Metadata for models

If you click in a model file, the metadata shows you how the model is used in the following ways:

- The model name, label, and description.
- The Derived models and  Datasets that included this model.
- The Relationships and Dependency with other models.

![Model Metadata](https://cdn.holistics.io/docs/model_metadata/model-metadata.png)

### Model name

**Model name** is the **unique identifier** of your model within a data warehouse.

- With [Table Models](/docs/table-models) created from database tables, the name is automatically generated and cannot be changed.
- With [Import Models](/docs/import-models), the name is automatically generated but you can edit it to your likings when using Data Import.
    
    Just simply click on **Model name** to rename my import model:
    

![Rename my import model](https://res.cloudinary.com/holistics/image/upload/v1586765811/Untitled_1_sxwmjp.png)

- As for [Transform Model](/docs/transform-models), you can click on the "Input Model Name" box to name a model when you first created it. Please note that Holistics has not supported renaming a transform model after you have created it. .

![Input Model Name when creating transform model](https://holistics-cdn.s3.amazonaws.com/docs/data_transform/doc-create-transform-model-edit-name.png)

### Model label

Data Analysts usually name the models their own ways and it's occasionally hard for Explorers / Business Users to understand. That's why we need **Model label.**

**Model label** is the **display name** for the model in *Reporting tab*, meaning that users who use models to build reports in *Reporting tab* will see the label rather than its real name**.**

For example, you could set the label **Categories** to **ecommerce_categories** model by clicking on the text inside the parenthesis (under the model name):

![Model Label](https://cdn.holistics.io/docs/model_metadata/model-label.png)

As a result, this model will be displayed as **Categories** when you’re exploring it in *Reporting tab*:

![Model Label displays](https://res.cloudinary.com/holistics/image/upload/v1586767163/Untitled_4_an1aeg.png)

### Model description

**Model description** is another way to provide more context for the underlying data.

Let’s add a description to your model by clicking on the **Description box**.

![Model Description](https://cdn.holistics.io/docs/model_metadata/model-description.png)

## Metadata for fields

The fields of the model are represented as rows in the metadata area. Each row shows the field name, label, and description.

### Field label

**Field label** (alternate name) allows you to choose how field names appear in the *Reporting tab*. 

By default, Holistics can automatically parse your field name and generate a user-friendly label. 

However, similar to models, you can customize field labels to aid data understanding. This label change only affects how Holistics displays the field in the Reporting tab; the change does not affect the database itself.

You could change the field label by clicking on the text in **Label** column (beside the model name)

![Field Label](https://cdn.holistics.io/docs/model_metadata/field-label.gif)

As another way, you could customize or rename the field label in *Reporting* UI conveniently by using our Custom Label:

![Custom Label](https://cdn.holistics.io/docs/model_metadata/custom-label.gif)

Nevertheless, while it is tempting to write very descriptive field labels, the display space in *Reporting* UI is quite limited. Therefore, it is better to **keep it as concise as possible** and put any additional details into the field's description.

Here's an example of an overly long field label:

![An overly long field label](https://res.cloudinary.com/holistics/image/upload/v1586768542/Untitled_6_rfo5jk.png)

### Field description

You can add a description to any field. Any human-readable summary of a column, its source, and use cases can go here as well. Descriptions are particularly useful when columns have values that are abbreviated or coded in a particular format.

You could add a description to the field by clicking on the **Description box**.

![Field Description](https://cdn.holistics.io/docs/model_metadata/field-description.png)