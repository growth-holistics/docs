---
title: "Permission System"
description: "Holistics's Permission System allows you to easily manage permission control at Data Source and Dashboard Level. Learn how to use this feature to improve your data management"
---

import ReactTooltip from 'react-tooltip';
import StickyTable from "react-sticky-table-thead"


In Holistics, you can enforce permission control at several levels.

## Data Source-Level Permission

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/cba9e20-69c0b32-perm-share-with.png" width="956" height="280" />

**Administrators** can share data sources to specific analysts from the Manage Data Sources page.

**Data Analysts** cannot view or modify database credentials information of any data source.

Behind the scenes, the database user that they use to is the one specified in the data source itself. Therefore, the analyst can only run queries against the schemas and tables allowed for that database user.

## Dashboard-Level Permission


With **User Access**, you can share reports/dashboards/folders with **specific users or groups.**

Here we're going to share the **Ecommerce Dashboard** with a particular user or a user group. Just click on **Share > Share by Users/Groups:**

<img alt="" title="" src="https://res.cloudinary.com/holistics/image/upload/v1586849175/1_rptfa6.gif" width="1920" height="1038" />

In contrast, if you want to publish my dashboard to all users, you can add **All users** tag as follows: 

<!--<img alt="" title="" src="https://res.cloudinary.com/holistics/image/upload/v1586849344/2_ec04fi.png" width="1774" height="1122" />-->
<img alt="Publish my dashboard to all users" title="" src="https://cdn.holistics.io/docs/permission/dashboard_permission.png" width="1786" height="1131" />


## Roles and Resource Permissions Matrix

All permissions of each role are listed below to help you decide which role to assign.

**CRUD**: Create, Read, Update and Delete

<!-- <iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vRQXQ1AxOl6mEMzp0T27qbmidfS8RcR9yP8T2Qx_20SsYqvXZ_IR-7WOKk3iqO6aQfWcffNVjICsMq0/pubhtml?gid=1552607133&amp;single=true&amp;widget=true&amp;headers=false"  width="100%" height="900"></iframe> -->

<h3 style ={{ textAlign: "center" }}> Holistics Permission Matrix : v4.0 </h3>

<StickyTable height={1200}> 
   <table>
      <thead style={{ background: "#009F6F", color: "white" }}>
         <tr>
            <th >Description</th>
            <th>Viewer</th>
            <th>Explorer</th>
            <th>Analyst</th>
            <th>Admin</th>
         </tr>
      </thead>
      <tbody>
         <tr>
            <td  style={{ background: "#77dd77", textAlign: "center" }} colspan="5"><b>Data source</b></td>
         </tr>
         <tr>
            <td >CRUD and manage data sources (access, connection credentials, etc.)</td>
            <td >❌</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
         </tr>
         <tr>
            <td colspan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>SQL Editor</b></td>
         </tr>
         <tr>
            <td >Access SQL Editor and Write Adhoc Queries</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Execute adhoc queries in SQL Editor</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ if data source is shared</td>
            <td >✅</td>
         </tr>
          <tr>
            <td colspan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>Data Model</b></td>
         </tr>
         <tr>
            <td>Access Development workspace</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td data-tip data-for="CRUD" >CRUD data models</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
                  <tr>
            <td>Preview/Retrieve data from Models/Datasets/Reports in Modeling</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ on shared Data Sources only</td>
            <td >✅</td>
         </tr>
         <tr>
            <td>
               <p>
               Integrate with Git:
               <li>Connect to new Git Repository</li>
               <li>Disconnect the current External Git Repository</li>
               </p>
            </td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td>Restore to the Previous Version</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td>Deploy to Production</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td colspan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>Dataset</b></td>
         </tr>
         <tr>
            <td >
            <li>View Dataset in team workspace</li>
            <li>Explore Dataset, and Widgets generated from this dataset</li>
            <li>Create Widgets and Filters from this dataset</li>
            <li>CRUD Business Calculations</li>
            </td>
            <td  >❌</td>
            <td >✅ if dataset is shared</td>
            <td >✅ if its data source is shared, or dataset is shared</td>
            <td  >✅</td>
         </tr>
         <tr>
            <td >CRUD and manage datasets (including managing data models, relationships, user access and row-level permission rules)</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ if its data source is shared</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >View custom field's definition and generated SQL</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ if its data source is shared, or dataset is shared</td>
            <td >✅</td>
         </tr>
         <tr>
            <td colspan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>Folder</b></td>
         </tr>
         <tr>
            <td >View any folder and its child resources (folders, dashboards)</td>
            <td >✅ if the folder is shared</td>
            <td >✅ if the folder is shared</td>
            <td >✅ but can't see the widget data if its data source is not shared with them</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Create, Update, Delete folder and its child folders/reports/dashboards</td>
            <td >❌</td>
            <td >✅ if the folder is shared with Edit permission</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr/>
         <tr>
            <td colspan="5"style={{ background: "#77dd77", textAlign: "center" }}><b>Dashboard</b></td>
         </tr>
         <tr>
            <td> Create dashboard</td>
            <td> ❌ </td>
            <td> ✅ in private workspace, or folder is shared with Edit permission</td>
            <td> ✅</td>
            <td> ✅</td>
         </tr>
         <tr>
            <td>
            <li>View any dashboard in team workspace</li>
            <li>Interact with Dashboard (Filter, Cross-filter, Drill, be drilled to)</li>
            <li>Export</li>
            </td>
            <td>✅ if the dashboard is shared</td>
            <td>✅ if the dashboard is shared</td>
            <td>✅ but they can only see the widget data if its data source or dataset is shared with them </td>
            <td>✅</td>
         </tr>
         <tr>
            <td >Edit dashboard's meta data (title, description)</td>
            <td >❌</td>
            <td >✅ If the user is the dashboard owner or is granted Edit permission</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Lock dashboard</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ if user is dashboard owner</td>
            <td >✅</td>
         </tr>
         <tr>
            <td data-tip data-for="CRUD">CRUD filters</td>
            <td >❌</td>
            <td >✅ If the user is the dashboard owner or is <a href="https://community.holistics.io/t/launched-ability-for-explorers-to-edit-create-canvas-dashboard-in-reporting/2082">granted Edit permission</a></td>
            <td >✅ if its datasource / dataset is shared</td>
            <td >✅</td>
         </tr>
         <tr>
            <td data-tip data-for="CRUD" >CRUD widgets</td>
            <td >❌</td>
            <td >✅ If the user is the dashboard owner or is <a href="https://community.holistics.io/t/launched-ability-for-explorers-to-edit-create-canvas-dashboard-in-reporting/2082">granted Edit permission</a></td>
            <td >✅ if its datasource / dataset is shared</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Copy &amp; Move dashboard/widget</td>
            <td >❌</td>
            <td >✅ in private workspace only, or shared Edit permission on dashboard & destination folder </td>
            <td >✅ between private and team workspace</td>
            <td >✅ between private and team workspace</td>
         </tr>
         <tr>
            <td >Explore a widget</td>
            <td >❌</td>
            <td >✅ If its dataset is shared</td>
            <td >✅ If its data source / dataset is shared</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Share access with other users</td>
            <td >❌</td>
            <td >✅ if user is dashboard owner</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td data-tip data-for="CRUD">CRUD Data Schedules and Shareable Links</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
          <tr>
            <td data-tip data-for="CRUD">CRUD Data Alerts</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td data-tip data-for="CRUD">CRUD Embedded Analytics</td>
            <td >❌</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Edit Cache Settings</td>
            <td >❌</td>
            <td >✅ if user is dashboard owner or is granted Edit permission</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Enable / disable Drill-through / Cross-filtering</td>
            <td >❌</td>
            <td >✅ if user is dashboard owner (only 3.0 dashboard)</td>
            <td >✅</td>
            <td >✅</td>
         </tr>
         <tr>
            <td colspan="5" style={{ background: "#77dd77", textAlign: "center" }}><b>Admin Management</b></td>
         </tr>
         <tr>
            <td >Workspace settings, Billing, etc.</td>
            <td >❌</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
         </tr>
         <tr>
            <td >Invite and manage Users, User Attributes</td>
            <td >❌</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
         </tr>
         <tr>
            <td ><a href="log-in-as-another-user">Log in as another user (Impersonation)</a></td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ <a href="log-in-as-another-user#impersonation-mode-as-admin-view-and-edit-as-other-users"> See usage notes for more details.</a></td>
            <td >✅ <a href="log-in-as-another-user#impersonation-mode-as-analyst"> See usage notes for more details.</a></td>
         </tr>
         <tr>
            <td colspan="5" style={{ background: "#77dd77", textAlign: "center" }}><b>Holistics As-code (4.0)</b></td>
         </tr>
          <tr>
            <td> Access Data Modeling layer</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ All Analysts</td>
            <td >✅</td>
         </tr>
      </tbody>
   </table>
</StickyTable>

## Row-level Permission

Row-level Permission allows you to grant filtered access for your users (aka record-level permission), please refer to [Row-level Permission](access-control/row-level-permission) to learn more.


 <ReactTooltip id="CRUD" type="dark">
   <span>CRUD operations include: create, read, update and delete</span>
</ReactTooltip>

