---
title: "Reporting Validation"
sidebar_label: Reporting Validation
---

:::info
Currently, we only support "[dataset mapping](reporting-validation#dataset-mapping)" functionality. Other functions of reporting validation including fix model and field's error will be supported in the future.
:::

## Introduction

Reporting validation is the process of searching and validating your reporting items (dashboard, widgets, datasets) that are currently referring to the AML models and Datasets in Data Modeling.

This is necessary for you to validate your AML reference thus fixing errors or updating the name of your AML reference across your project

## Use cases and benefits

### Fix errors after a deployment

You can use Reporting validation to find and fix errors caused by changes in your modeling layer. 

For example, you change the model name from `turnover` to `revenue`, all the reports, filters in Reporting that included fields of `turnover` model will be no longer functional.

Reporting validation will help you to find these errors and fix them before or right after deploying.

### Find and replace names of fields, models, or datasets

You can also use Reporting Validation to search and replace names for models, datasets, and fields. 

## How to use Reporting Validation

To verify the integrity of your Reporting Layer, and identify any elements that may be broken or potentially compromised, please navigate to the **Reporting Validation** tab located in the bottom panel.

<figure class='video-container'>
    <video src="https://cdn.holistics.io/docs/v4/reporting-validation/demo_reporting_validation.mp4" width="100%" controls autoplay loop> Your browser doesn’t support embedded videos. <a href="https://cdn.holistics.io/docs/v4/reporting-validation/demo_reporting_validation.mp4">Download the video</a> sample here. </video>
</figure>

Upon selecting the **Validate Reporting Items** button, a list will be displayed, outlining Reports, Dashboard Filters, Data Alerts, and more that may be impacted by modifications in the Modeling layer.

There are three types of Validation Results shown when users use Reporting Validation: Error, Warning, and Fixed:

- **Error**: This indicates that issues exist in the references, even before any changes are made within the Modeling Layer.
- **Warning**: A warning signifies that dependencies might break when modifications are made and deployed to the Reporting Layer. It serves as an early alert for possible issues.
- **Fixed**: Any prior errors made will be corrected when you deploy your changes to Production

### Dataset mapping

If any widget (report and filter) in reporting references deleted/renamed datasets, the error will be raised and you will need to fix the error before continuing with the deployment.

Changes that might cause this error:

- Alter the dataset name in Data Modeling
<!--:::caution This error below is only applicable to AML 1.0
AML 2.0 deprecates the use of `index.aml`. For more information, refer to [index.aml file](development/index-aml-file).
:::-->
- (AML 1.0) Remove one of the existing datasets in the `index.aml` file. 
- (AML 2.0) Remove one of the existing datasets in the Modeling 4.0.

For example, I change my dataset name from `ecommerce` to `ecommerce_khai` in my dataset file and index.aml file.

After clicking `Deploy to production`, the Error will be raised because there are reports created from that dataset in Reporting.

![dataset-mapping](https://cdn.holistics.io/docs/v4/reporting-validation/map-ds.png)

You will need to either Fix the error or Cancel the Deployment to continue.

By clicking on Update, you will be able to update your widgets and point them to another dataset listed in the file `index.aml`.

![replace-dataset](https://cdn.holistics.io/docs/v4/reporting-validation/replace-ds.png)

### Run Reporting Validation

Currently, **this option is not supported yet** but in the future, we will allow you to fix errors at the field and model level.
