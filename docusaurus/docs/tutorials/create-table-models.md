---
title: "Create Table Models"
---
:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Data Model concept](../docs/data-model)
- [Table Model](../docs/table-models)
- [Import Model](../docs/import-models)
- [Transform Model](../docs/transform-models) 
:::

In the Holistics's demo account, you will have access to the `demo_database` Data Source. This Data Source is a PostgreSQL database that contains several demo datasets in different schemas, and the data we will use for this tutorial is in the `movies` schema.

In Holistics, the first step to access the tables in your database is to create [Table Models](../docs/table-models). Table Models are like views created on top that allow you to add more functionality to your physical tables without actually modifying them.

<!-- [Table Models](../docs/table-models) is one of the three types of Data Models in Holistics, along with [Transform Models](../docs/transform-models) and [Import Models](../docs/import-models). To learn more about data modeling concept in Holistics, be sure to check out [What is a Data Model ?](../docs/data-model) -->

Now, let's create your first Table Model !

1. Navigate to the Data Modeling page 

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-00.png)

2. Select the Data Source you have just created. The left panel will display a tree of existing folders and models in the data source. 

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-01.png)
    

3. Navigate to a folder where you want to place your new models in, and click **Create Data Model → Data Table:**

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-02.png)

    You can also click on the (+) button next to a folder name to open the menu

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-03.png)

4. Check the box next to the `movies` schema to select all tables available in this schema, and click **Create.**

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-04.png)

    Table Models representing the tables in your database will be created. At the moment, Holistics will concatenate schema and table name to create Table Model's name:

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-05.png)

5. Add descriptions for the model and the fields

    To help your end-users understand the context of data, it is good practice to add descriptions to important fields, or change the default field label to make it clear.
    You will be navigated to our Data Modeling Layer Page by clicking on each data model and start editing the description.

    For example, I have changed the default label of `budget` to `estimate budget`. 

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-06.png)

    And add description for the `budget` field to better explain what this field is about. Descriptions are also added for `revenue` and `imdb_id` fields.

    ![](https://cdn.holistics.io/docs/v3/tutorials/create-table-models-07.png)