---
title: "User roles"
sidebar_label: "User Roles"
description: "Learn about the different user types in Holistics and how they can help you streamline your workflow"
---

import ReactTooltip from 'react-tooltip';
import StickyTable from "react-sticky-table-thead"


## Roles in Holistics
There are four user roles in Holistics:

- **Admin**: Has all privileges of other roles, plus the ability to manage users, data sources, billing,... and impersonate other users.
- **Analyst**: Can create & edit reports, dashboards, data models and datasets on the data sources shared with them. Analysts cannot manage users, or connect new data sources.
- **Explorer**: Can view and explore datasets & dashboards that are shared with them. Explorers can create and edit dashboard when granted appropriate permission or in personal workspace.
- **Viewer (Business User)**: Can only view reports and dashboards that are shared with them.

For more information on the difference between these roles, [please click here](#role-permissions-matrix).

## Role permissions matrix
All permissions of each role are listed below to help you decide which role to assign.

**CRUD**: Create, Read, Update and Delete

<!-- <iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vRQXQ1AxOl6mEMzp0T27qbmidfS8RcR9yP8T2Qx_20SsYqvXZ_IR-7WOKk3iqO6aQfWcffNVjICsMq0/pubhtml?gid=1552607133&amp;single=true&amp;widget=true&amp;headers=false"  width="100%" height="900"></iframe> -->

<h3 style ={{ textAlign: "center" }}> Holistics Permission Matrix : v4.0 </h3>

<StickyTable height={1200}> 
   <table>
      <thead>
         <tr>
            <th style={{ background: "#009F6F", color: "white" }}>Description</th>
            <th style={{ background: "#009F6F", color: "white" }}>Viewer</th>
            <th style={{ background: "#009F6F", color: "white" }}>Explorer</th>
            <th style={{ background: "#009F6F", color: "white" }}>Analyst</th>
            <th style={{ background: "#009F6F", color: "white" }}>Admin</th>
         </tr>
      </thead>
      <tbody>
         <tr>
            <td  style={{ background: "#77dd77", textAlign: "center" }} colSpan="5"><b>Data source</b></td>
         </tr>
         <tr>
            <td >CRUD and manage data sources (access, connection credentials, etc.)</td>
            <td >❌</td>
            <td >❌</td>
            <td >❌</td>
            <td >✅</td>
         </tr>
         <tr>
            <td colSpan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>SQL Editor</b></td>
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
            <td colSpan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>Data Model</b></td>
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
               <p>Integrate with Git:</p>
               <ul>
                  <li>Connect to new Git Repository</li>
                  <li>Disconnect the current External Git Repository</li>
               </ul>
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
            <td colSpan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>Dataset</b></td>
         </tr>
         <tr>
            <td >
            <ul>
               <li>View Dataset in team workspace</li>
               <li>Explore Dataset, and Widgets generated from this dataset</li>
               <li>Create Widgets and Filters from this dataset</li>
               <li>CRUD Business Calculations</li>
            </ul>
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
            <td colSpan="5" style={{ background: "#77dd77", textAlign: "center" }} ><b>Folder</b></td>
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
            <td colSpan="5"style={{ background: "#77dd77", textAlign: "center" }}><b>Dashboard</b></td>
         </tr>
         <tr>
            <td> Create dashboard</td>
            <td> ❌ </td>
            <td> ✅ in personal workspace, or folder is shared with Edit permission</td>
            <td> ✅</td>
            <td> ✅</td>
         </tr>
         <tr>
            <td>
            <ul>
               <li>View any dashboard in team workspace</li>
               <li>Interact with Dashboard (Filter, Cross-filter, Drill, be drilled to)</li>
               <li>Export</li>
            </ul>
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
            <td >✅ in personal workspace only, or shared Edit permission on dashboard & destination folder </td>
            <td >✅ between personal and team workspace</td>
            <td >✅ between personal and team workspace</td>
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
            <td >✅ in personal workspace only</td>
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
            <td colSpan="5" style={{ background: "#77dd77", textAlign: "center" }}><b>Admin Management</b></td>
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
            <td ><a href="/docs/admin/impersonation">Log in as another user (Impersonation)</a></td>
            <td >❌</td>
            <td >❌</td>
            <td >✅ <a href="/docs/admin/impersonation#impersonation-mode-as-admin-view-and-edit-as-other-users"> See usage notes for more details.</a></td>
            <td >✅ <a href="/docs/admin/impersonation#impersonation-mode-as-analyst"> See usage notes for more details.</a></td>
         </tr>
         <tr>
            <td colSpan="5" style={{ background: "#77dd77", textAlign: "center" }}><b>Holistics As-code (4.0)</b></td>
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

 <ReactTooltip id="CRUD" type="dark">
   <span>CRUD operations include: create, read, update and delete</span>
</ReactTooltip>


## Edit user role
To edit a user's role, from **User Management Dashboard**:

<img alt="" title="" src="https://cdn.holistics.io/user-access-management/03.png" width="1220" height="550" />

1. Click *Edit*. 
2. Select the new role from the dropdown box.
3. Click *Submit*. 
