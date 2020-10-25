---
title: "Product Versions"
id: product-versions
---
This document aims to give an overview of all active product versions in Holistics. 

Our latest version is Holistics 3.0 which evolves around the Data Modeling Layer, emphasizing on maintainability, reusability, and scalability of an analytics tool. It not only gives data teams more control on their analytics stack but also enables self-service exploration for non-technical teams. 

## Why did Holistics decide to make a move to version 3.0?  
Since we realized that creating reports directly from SQL can cause report sprawl scenario. Although they are seemingly quick and easy to generate, SQL-based reports are non-reusable and hard to manage, especially when your team has to deal with a huge amount of data. That's why we came up with version 3.0.

As we mentioned above, the core value of our latest version is [Data Modeling Layer](https://docs.holistics.io/docs/data-modeling): 
- If you are a Data Analyst, our semantic layer can help you match your organization’s physical data with business logic, build reusable Data Models for future complex analyses and reports, or share them with the business teams to explore. 
- If you are a non-technical person with keen eyes for numbers, you might want to explore data yourself without relying too much on data analysts, but are still intimidated by SQL. In that case, our [Datasets](https://docs.holistics.io/docs/datasets) and [Explore Data feature](https://docs.holistics.io/docs/explore-data) will be most useful for you.

## How many versions are there in Holistics?  
In brief, there are four different versions with different :
- **Version 2.0:** This version requires you strong technical knowledge since all reports are built directly from scratch by using SQL.
- **Version 2.5:** A combination of 2.0 and 3.0 where you can both keep the old way to create reports from SQL and experience our Data Modeling Layer.
- **Version 2.7:** A more stable and upgraded version than Holistics 2.5, where 2.0 and 3.0 features are used and managed separately. Hence, it provides 2.0 customers a clearer migration path to 3.0 version.
- **Version 3.0**

To differentiate these four versions in details, please take a glance at the following table:
[block:parameters]
{
  "data": {
    "h-0": "Item",
    "h-1": "Description",
    "h-2": "Version 2.0",
    "h-3": "Version 2.5",
    "h-4": "Version 2.7",
    "h-5": "Version 3.0",
    "0-0": "**Data Modeling Layer** ",
    "0-1": "A real-time [semantic layer](https://docs.holistics.io/docs/data-modeling) above the database that centralizes all data components and logics of an organization",
    "0-2": "Not supported",
    "0-3": "Supported",
    "0-4": "Supported",
    "0-5": "Supported",
    "1-2": "Managed via [Data Manager](https://docs.holistics.io/v2.0/docs/data-manager)",
    "1-0": "**Data Import / Transform** ",
    "1-3": "Managed via Data Manager and Data Modeling",
    "1-4": "- Managed via Data Manager and Data Modeling\n- Able to convert a import/transform to a data model",
    "1-5": "Managed via [Data Modeling](https://docs.holistics.io/docs/data-model)",
    "2-2": "Not supported",
    "2-3": "Supported",
    "2-0": "**Data Exploration** ",
    "2-4": "Supported",
    "2-5": "Supported",
    "3-1": "• **[Metric Sheet 2.0](https://docs.holistics.io/v2.0/docs/holistics-metric-sheets)**\n\n• **Metric Sheet 3.0 (coming soon)**: Supports filtering, email schedule,...",
    "3-0": "**Metric Sheet** ",
    "3-3": "- Metric Sheet 2.0",
    "3-2": "- Metric Sheet 2.0",
    "3-4": "- Metric Sheet 2.0\n- Metric Sheet 3.0",
    "3-5": "- Metric Sheet 3.0",
    "4-1": "• **[SQL Report (Report 2.0)](https://docs.holistics.io/v2.0/docs/reports)**: Reports created from pure SQL\n• **[Dataset Report (Report 3.0)](https://docs.holistics.io/docs/reporting)**: Created by exploring dataset, easily performed by non-tech users.",
    "4-0": "**Report** ",
    "4-3": "- SQL Report\n- Dataset Report",
    "4-2": "SQL Report",
    "4-4": "- SQL Report\n- Dataset Report",
    "4-5": "Dataset Report",
    "5-1": "• **Dashboard 2.0**: Compatible with SQL Reports. \n• **Dashboard 3.0**: Compatible with Dataset Reports.",
    "5-0": "**Dashboard** ",
    "5-3": "Dashboard 2.0\n\n**Note:** If a dashboard 2.0 stores a report 3.0, this report cannot be applied filter due to the version conflict",
    "5-2": "Dashboard 2.0",
    "5-4": "- Dashboard 2.0\n- Dashboard 3.0",
    "5-5": "Dashboard 3.0",
    "6-1": "• **[Filter 2.0](https://docs.holistics.io/v2.0/docs/filters)**: Created from SQL, used in dashboard 2.0\n• **[Filter 3.0](https://docs.holistics.io/docs/filters)**: Created from datasets, used in dashboard 3.0",
    "6-2": "Filter 2.0",
    "6-3": "Filter 2.0",
    "6-4": "- Filter 2.0\n- Filter 3.0",
    "6-5": "Filter 3.0",
    "6-0": "**Filter** ",
    "7-0": "**Standalone Report** ",
    "7-1": "Users can save their query or exploration result as an independent report",
    "7-2": "Supported",
    "7-3": "Supported",
    "7-5": "All reports have to be stored in a dashboard",
    "7-4": "- Only supported for SQL Reports\n- Dataset Reports have to be stored in a dashboard",
    "8-4": "- Admin\n- Analyst\n- Explorer\n- Viewer",
    "8-5": "- Admin\n- Analyst\n- Explorer\n- Viewer",
    "8-3": "- Admin\n- Analyst\n- Explorer (Optional)\n- Viewer",
    "8-2": "- Admin\n- Analyst\n- Viewer / Business User",
    "8-1": "[Learn more about User Roles in Holistics](https://docs.holistics.io/docs/manage-users#user-roles)",
    "8-0": "**User Role** "
  },
  "cols": 6,
  "rows": 9
}
[/block]
## How do I check my product version? 
If you signed up after 18 February 2020, you mostly are on our latest version 3.0. However, to check it again, please click on **Help button** at the top right corner and you'll find your product version at the last row. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/d8fd890-Screen_Shot_2020-09-16_at_11.21.25_AM.png",
        "Screen Shot 2020-09-16 at 11.21.25 AM.png",
        2548,
        1200,
        "#ebebec"
      ],
      "caption": "Holistics Product Version"
    }
  ]
}
[/block]
## My company is using Holistics version 2.0 / 2.5 / 2.7, how can we upgrade to Holistics 3.0?
If your team is using our old versions and would like to experience our latest product version, please contact us via email support@holistics.io.
