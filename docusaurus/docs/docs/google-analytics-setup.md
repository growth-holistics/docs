---
title: "[Deprecated] Import Data from Google Analytics"
id: google-analytics-setup
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


:::warning Deprecation Notice
Please note that **support for new version of importing data from Google Analytics has ended since December 2021.** Check out the announcement and suggested solutions [here](https://docs.holistics.io/faqs/el-deprecation). 

This also means that: 
- New customers **will not be able to** see/select Google Analytics as an Import option in Import Model. 
- Existing customers who are using the (legacy) Google Analystics **will still be able to** see/select Google Analytics connection, which is accompanied by a deprecation notice for unsuspecting customers.
:::

The **Google Analytics Data Model** lets you load your GA data into your relational databases via the <a href="https://developers.google.com/analytics/devguides/reporting/core/v4/" target="_blank">Google Analytics Reporting API</a>.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/2d65c6f-GA_integration.png" width="795" height="628" />


## Model your Google Analytics data


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/4993d17-release_-_3rd_party_dm_-_ga.gif" width="1364" height="768" />


:::warning Requirement
Please note that you need a SQL database to load your Google Analytics data into. If you don't have any, please check out our guide [here](https://docs.holistics.io/docs/data-warehouses#check-out-these-guides-if-you-dont-have-a-data-warehouse-yet).
:::

At this step, you must already have a modeling-support source. Select the source that you want to load your Google Analytics into.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/89eb400-choose-dw.png" width="928" height="616" />

##2. Create Data Model from Other Sources
Click on Create, choose Other Sources and select **Google Analytics**.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/6868144-step2.png" width="1468" height="696" />

##3. Connect to Google Analytics
If you have previously connected to your Google Analytics account, you can select a property from the dropdown. If not, select **+ Connect new data source**.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/2e125f4-connect-to-ga.png" width="1470" height="817" />

Holistics will first request your permission to connect to your Google Analytics account. The credentials will be saved for further use.

##4. Load your Data

First, select a [Property](https://support.google.com/analytics/answer/2649554) and an [Analytics View](https://support.google.com/analytics/answer/2649553?hl=en).


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9eaa69d-load-data.png" width="1192" height="692" />

Next, select **Metrics** (required), **Dimensions**, and **Date Range** to build a Google Analytics query. For an in-depth guide about Google Analytics dimensions and metrics, please refer to [this guide by Google](https://support.google.com/analytics/answer/1033861).
:::info Analytics API limits
Google Analytics only allows a maximum number of **7 Dimensions** and **10 Metrics**.
:::

After that, customize your query with **Filter**. Some basic syntax:

**Metric Filters**
<table>
  <thead>
    <th>Operator</th>
<th>Description</th>
<th>Examples</th>
  </thead>
  <tbody>
    <tr><td><p>==</p>
</td>
<td><p>Equals</p>
</td>
<td><p>ga:timeOnPage==10</p>
</td></tr>
<tr><td><p>!=</p>
</td>
<td><p>Does not equal</p>
</td>
<td><p>ga:timeOnPage!=10</p>
</td></tr>
<tr><td><blockquote>

</blockquote>
</td>
<td><p>Greater than</p>
</td>
<td><p>ga:timeOnPage&gt;10</p>
</td></tr>
<tr><td><p>&lt;</p>
</td>
<td><p>Less than</p>
</td>
<td><p>ga:timeOnPage&lt;10</p>
</td></tr>
<tr><td><p>&gt;=</p>
</td>
<td><p>Greater than or equal to</p>
</td>
<td><p>ga:timeOnPage&gt;=10</p>
</td></tr>
<tr><td><p>&lt;=</p>
</td>
<td><p>Less than or equal to</p>
</td>
<td><p>ga:timeOnPage&lt;=10</p>
</td></tr>
  </tbody>
</table>

**Dimension Filters**
<table>
  <thead>
    <th></th>
<th></th>
<th></th>
  </thead>
  <tbody>
    <tr><td><p>==</p>
</td>
<td><p>Exact match</p>
</td>
<td><p>ga:country==Singapore</p>
</td></tr>
<tr><td><p>!=</p>
</td>
<td><p>Does not match</p>
</td>
<td><p>ga:country!=Singapore</p>
</td></tr>
<tr><td><p>=@</p>
</td>
<td><p>Contains substring</p>
</td>
<td><p>ga:country=@si</p>
</td></tr>
<tr><td><p>!@</p>
</td>
<td><p>Does not contain substring</p>
</td>
<td><p>ga:country!@si</p>
</td></tr>
<tr><td><p>=~</p>
</td>
<td><p>Contains a match for the regular expression</p>
</td>
<td><p>ga:country=~^s.*</p>
</td></tr>
<tr><td><p>!~</p>
</td>
<td><p>Does not match regular expression</p>
</td>
<td><p>ga:country!~^s.*</p>
</td></tr>
  </tbody>
</table>

**Combining filters**
- **OR**: using a comma (`,`) to define `OR` operator. Example:
```
ga:country==Hong Kong,ga:country=Canada
```

- **AND**: using a semi-colon (`;`) to define `AND` operator. Example:
```
ga:browser==Firefox;ga:operatingSystem==Windows,ga:operatingSystem==Macintosh
```

For more details, please refer to [Google Analytics's Filter Syntax docs](https://developers.google.com/analytics/devguides/reporting/core/v4/migration#filters).

After that, click **Validate query** to Preview your data, then Execute.

##5. Advanced Settings
From [Advanced Settings](import-models.md#advanced-settings) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details.

# Other Notes

## Relative Date
Holistics allows relative date range when loading data from Google Analytics.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/acb1aff-Screenshot_2.png" width="927" height="711" />

## Data Sampling
Basing on the combination of your dimensions and metrics, a Google Analytics query may return aggregations based on **sampled data** instead of your full data. For more details, please refer to [this documentation](https://support.google.com/analytics/answer/2637192?hl=en) by Google.
When sampling is applied, Holistics will try to import the most accurate data provided.
