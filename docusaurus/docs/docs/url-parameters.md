---
title: 'Passing Filter Parameters via URL Query String'
description: "How to build pre-filtered dashboard by directly manipulating the dashboard's URL"
image: "https://cdn.holistics.io/docs/url-control/url_parameter_1.png"
---

:::warning Coming Soon
This feature is currently **under development** and is expected to be released in early June 2024.
:::

## Introduction

In Holistics, you can filter a dashboard either by using the Filter pane directly on the dashboard or by adding string parameters to the dashboard URL.

Passing filter parameters via URL query strings is particularly useful in the following scenarios:

1. **Building a filtered dashboard without opening it**
2. **Dynamically populating pre-filtered dashboard links**

    Imagine you have a **Performance Overview** dashboard with a **User ID** filter and need to create specific dashboard URLs for each user, this feature can simplify the process. 

    Instead of manually filtering the dashboard to get the link, you can quickly generate them as shown below:

    <table>
    <tr>
        <th>User ID</th>
        <th>User Email</th>
        <th>Dashboard URL</th>
    </tr>
     <tr>
        <td>1</td>
        <td>john.brown@gmail.com</td>
        <td>url?user_id=1</td>
    </tr>
    <tr>
        <td>2</td>
        <td>helen.tong@gmail.com</td>
        <td>url?user_id=2</td>
    </tr>
    <tr>
        <td>3</td>
        <td>albert.einstein@gmail.com</td>
        <td>url?user_id=3</td>
    </tr>
     <tr>
        <td>...</td>
        <td>...</td>
        <td>...</td>
    </tr>
    </table>  


## How It Works

You can add URL parameters to either the widget URL or the dashboard URL to pre-fill Interactive Controls such as [Filters](/docs/filters), [Period-over-Period Comparison](/docs/dashboard-period-comparison), and [Date Drill](/docs/date-drills).

![Holistics's URL Parameters](https://cdn.holistics.io/docs/url-control/url_parameter_1.png)

URL parameters can be used for both internal dashboards and [shareable links](/docs/delivery/shareable-links).

These parameters are also applied to hidden controls (filters that are not visible on the dashboard).

## URL Syntax

The basic syntax is straightforward: start with the report URL, add a question mark, and then append your filter syntax:

```jsx
dashboard_url?<block_uname><operator><value>&<block_uname><operator><value>
```
- **Filtering multiple fields**: Use the “&” character to separate between different condition.
    
    e.g. url?country=Vietnam&status=delivered
    
- **Filtering multiple values for a single field:** Use multiple instances of the same parameter name.
    
    e.g. url?gender=male&gender=female
    

In which:

- **url**: The base URL of the dashboard or widget.
- **block_uname**: A unique identifier for the Filter, PoP Comparison, or Date Drill.
- **operator**: The operation to apply (e.g., equals, contains).
- **value**: The value passed to the interactive controls.

:::tip Note

- If you add an invalid value through URL parameters (e.g. add a string input to a Number filter), you’ll see an invalid indicator next to that interactive control.
- If you input multiple values for a single-select control, the last value will take effect.
:::

### Obtaining the Unique Identifier (block_uname)

To get the unique identifier (uname) of an interactive control:

1. Open the dashboard containing the control.
2. Click on the settings icon for the control.
3. In the settings modal, locate the “Filter Name” (or PoP Name, or Date-drill Name).

![](https://cdn.holistics.io/docs/url-control/url_parameter_2.png)

### Supported Operators

Currently, we support the following operators: 

<table>
    <tr>
        <th> </th>
        <th>Field Type</th>
        <th>Operators</th>
        <th>Syntax</th>
        <th>Example</th>
        <th>Note</th>
    </tr>
    <tr>
        <th>Filter</th>
        <td>String, Boolean</td>
        <td>is</td>
        <td>=</td>
        <td>
            <li>url?country=Vietnam</li>
            <li>url?is_male=false</li>
        </td>
        <td>String/Boolean query is case-sensitive</td>
    </tr>
    <tr>
        <th></th>
        <td>Number</td>
        <td>equal to</td>
        <td>=</td>
        <td>
            <li>url?score=8</li>
            <li>url?score=8.0</li>
        </td>
        <td></td> 
    </tr>
    <tr>
        <th></th>
        <td>Date, Datetime</td>
        <td>matches</td>
        <td>=</td>
        <td>
            <li>url?created_date=2020-01-24</li>
            <li>url?created_time=2020-01-24 03:00</li>
            <li>url?created_time=last week</li>
        </td>
        <td>Support both absolute and relative datetime</td>
    </tr>
    <tr>
        <th>Period-over-Period Comparison</th>
        <td></td>
        <td>previous period</td>
        <td>=</td>
        <td>url?pop=prev 1 year</td>
        <td></td> 
    </tr>
    <tr>
        <th></th>
        <td></td>
        <td>custom period</td>
        <td>=</td>
        <td>url?pop=2022-01-01 - 2022-02-01</td>
        <td></td> 
    </tr>
    <tr>
        <th></th>
        <td></td>
        <td>none</td>
        <td>=</td>
        <td>url?pop=2022-01-01 - 2022-02-01</td>
        <td></td> 
    </tr>
     <tr>
        <th>Date-drill</th>
        <td></td>
        <td>is</td>
        <td>=</td>
        <td>
            <li>url?date_drill=Month</li>
            <li>url?date_drill=year</li>
        </td>
        <td>Date-drill is case-INsensitive</td>
    </tr>
    </table>  

## Other: Programmatically Generating Pre-filtered Dashboard URLs

If you generate filtered dashboards URLs programmatically, you can also use our API endpoint. The resulting URL will contain a single `_fstate` value, this parameter stores information about the applied controls and filters.

For detailed information, refer to the API documentation: [Build a Dashboard URL with preset filter states](/api#tag/Dashboards/operation/Dashboards_BuildUrl)

![](https://cdn.holistics.io/docs/url-control/url_parameter_3.png)

The advantage of using API to generate filtered dashboard URLs:

- If you have a lot of filter values, it won’t run the risk of exceeding the URL length limit that browsers impose.
- Using the API ensures better accuracy of logic of the filter conditions, since the condition logic is constructed using a JSON object.
