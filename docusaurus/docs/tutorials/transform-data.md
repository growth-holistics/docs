---
title: "Transform your data"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Data Model: Transform Model](../docs/transform-models.md)
- [Holistics Expression](../docs/holistics-expression)
:::

Sometimes your raw data is not in a format suitable for exploration and reporting. In such cases, you can do some light data preparation using Holsitics's [Transform Model](../docs/transform-models.md).

For example, in our Movies dataset, the `credits` table contains information about all credited members of the cast and crew in a movie in JSON arrays:

![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-00.png)

To make this data ready for exploration, we will need to normalized the nested arrays into separate models, and then add them to the dataset.


1. On the Data Modeling page, navigate to the folder where you already put other movies models. Click on **Create Data Model -> Transform Model**

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-01.png)

2. The **Create Transform Model** will appear. Here you will enter the SQL code to transform your data. For full syntax reference, please check [Syntax for Querying Models](../docs/modeling/query-syntax.md)

    ```js
    select
      {{#credits.movie_id}}
      , (cast_members ->> 'id')::integer as id
      , (cast_members ->> 'cast_id')::integer as cast_id
      , cast_members ->> 'name' as name
      , case (cast_members ->> 'gender')::integer 
          when 1 then 'female'
          when 2 then 'male'
          when 0 then 'unknown'
        end as gender
      , cast_members ->> 'character' as character
      , cast_members ->> 'credit_id' as credit_id
      , cast_members ->> 'profile_path' as profile_path
    from {{#movies_credits credits}}
    , jsonb_array_elements({{#credits.casts}}) as cast_members
    ```

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-02.png)

    Input `movies_cast_members` as the model name. Click **Run** to run the SQL and preview your data.

3. When you have validated that the data is in your desired form, click **Save** to finish.

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-03.png)

    The new model will appear in the folder tree with a blue dot:

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-04.png)


4. Similarly, create a `movies_crew_members` using the following SQL:

    ```js
    select
      {{#credits.movie_id}}
      , (crew_members ->> 'id')::integer as id
      , crew_members ->> 'job' as job
      , crew_members ->> 'name' as name
      , case (crew_members ->> 'gender')::integer 
          when 1 then 'female'
          when 2 then 'male'
          when 0 then 'unknown'
        end as gender
      , crew_members ->> 'credit_id' as credit_id
      , crew_members ->> 'department' as department
      , crew_members ->> 'profile_path' as profile_path
    from {{#movies_credits credits}}
    , jsonb_array_elements({{#credits.crews}}) as crew_members
    ```

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-05.png)

5. Navigate to the newly created models, and add relationships with the `movies_metadata` model

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-06.png)

6. Go the the **Movies Analysis** dataset you have created in the previous steps, and add the two new models in:

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-07.png)

    Click **Next step**, and you will see the two new relationships in the list:

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-08.png)

    Click **Save** to finish.

7. Let's test the new set with some basic questions. For example, who is the actor/actress with the highest credited movies count?

    Drag in the **Name**, **Field** and **Movie Id** field from the `movies_cast_members`   model. Change aggregation of Movie Id to **Count (Distinct)**, then click **Get Result**.

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-09.png)

    Looks like Bess Flower is the one. According to the data, she has 240 movies credited, which is way higher than the count of other more well-known movie stars. A quick Google search reveals that she is actually considered "The Queen of the Hollywood Extras."

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-10.png)

8. If you take a look at the generated query in the **Executed Query** tab, you will see that the full SQL we wrote in the `movies_cast_members` model was inserted here as a CTE:

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-11.png)

    In other words, every you explore this new model, the whole SQL will be executed. Our underlying `credits` table is relatively small so this is still OK, but in cases when the table is large, you will want to materialize (**persist**) the transformation result to a physical table to improve query performance.

    Go back to the `movies_cast_members` model, you will see the **Storage settings** section. This is where you set up the persistence. 

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-12.png)

    Click on the toggle, and the **Storage setings** modal will appear. Here you can specify details like, destination schema, destination table name, schedules, and storage mode. For the full details, please refer to the [Storage Settings](../docs/storage-settings.md) docs.

12. Click on **Save and Run**. This will run the SQL and write the result into a table in the database.

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-13.png)

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-14.png)

13. Go back to the dataset exploration screen, and click **Get Result** again. Check the Executed Query tab, and you will see that now the query is selecting from a table instead of a CTE:

    ![](https://cdn.holistics.io/docs/v3/tutorials/transform-data-15.png)


And that's it! You have gone through the basic steps to work with Transform Models in Holistics. With this new ability, you can answer even more complex analytics questions provided that you are well-versed in SQL. 