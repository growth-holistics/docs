---
title: "Troubleshooting"
---
# Data Modeling
## Field not found/not exist/not recognized
In general, it means that the field you does not exist in the table/CTE you are referring to. This error can happen in the following cases:

### Normal SQL syntax is mixed with Holistics's syntax.
In a query, when you used `{{ #alias.field_name }}` syntax to refer to some fields, only those fields are selected in the source CTE and can be referred with `alias.field_name`. If you happen to use `alias.field_name` to refer to a field outside of the available, a "column not found/not exist" error will be raised.
In the example below, when querying model `ecommerce_orders` and refer to ID field with `{{#o.id}}`, only the ID field is available in the base CTE, and field `created_at` is not available.

![](https://cdn.holistics.io/docs/readme/4b5c17b-Selection_242.png)

### Custom fields/measures in the upstream CTE are not named
Calculated fields and measures are actually SQL statements that will be inserted into the final query. You need to name the column resulted from the statement, or the column name will revert to the database's default.

![](https://cdn.holistics.io/docs/readme/9d447fb-Selection_243.png)

In the example above, because we did not name the calculated field `age_group`, the resulted column name falls back to PostgreSQL's default and of course the name `age_group` does not correspond to any column.

### A field is missing in an upstream model

If you have two models like this:
```sql
    {
    	model_name: 'model_1'
    	query: '''select 1 as field_1, 2 as field_2'''
    }
    
    -- Not using Holistics's syntax
    {
    	model_name: 'model_2'
    	query: '''select m.field_1, m.field_2 from {{#model_1 m}}'''	
    }
    
    -- Using Holistics's syntax
    {
    	model_name: 'model_22'
    	query: ''' select {{#m.field_1}}, {{#m.field_2}} from {{#model_1 m}}'''	
    }
```

`model_2` depends on `model_1` and refers to both `field_1` and `field_2`. If for some reason one of the referred field in `model_1` is removed:
```
    {
    	model_name: 'model_1'
    	query: '''
    		select 
    			1 as field_1
    			-- 2 as field_2 -- Removed field_2
    	'''
    }
```

All subsequent models referring to the removed field will be broken:

![](https://cdn.holistics.io/docs/readme/091e1d4-Selection_239.png)

If the downstream model uses Holistics's syntax, you will receive a more descriptive error message that makes it easier to trace the bug:

![](https://cdn.holistics.io/docs/readme/dd0ede9-Selection_240.png)

## Error line number does not match
When you use Holistics's query syntax, what you write will be parsed into a full query in your database's SQL flavor. This means that the **actual query run against your database** will be **longer than what you write** in the SQL editor, especially when your custom fields and measures are complicated:

![](https://cdn.holistics.io/docs/readme/825ac03-Selection_244.png)

In this example, the error happens at line 16 in the executed query but the cause of it lies in line 4 in the query editor, where we missed a comma. 

Therefore, when debugging the query, it is best to check the Executed Query panel for the final SQL error, then trace it back to what you write in the query editor.

## Illegal model/field naming
When naming your models and fields, it is best to avoid SQL/database keywords like `user`, `order`, `limit`, `select`... as it may raise **Unexpected keyword** error.

![](https://cdn.holistics.io/docs/readme/b2153ce-Selection_999018.png)

# Data Reporting
## Result data is different from your expectation
There can be some cases where you find the result data different from what you expected:
* The result has less or more data than you expected
* The result data seems wrong to you

In these cases, we would recommend going through the following steps to troubleshoot:
### 1. Check the cache status right on the right side of the Dashboard title.
The result might have been cached and you are seeing an old result. Read more about Holistics Caching Mechanism [here](/docs/data-caching).
### 2. Check if the Executed Query matches your expectation.
You can find the Executed Query in the bottom section of an expanded widget, or in your Job Logs.  
If the Executed Query does not match your expectation, you should
1. Review the Filter settings on the Dashboards (if any) and check whether they have been correctly mapped to your Report. Read more [here](/docs/filters#adding-a-dashboard-filter).
2. Review the Visualization settings in the Report, check whether you have the correct fields selected.
3. Review the Data Models and Relationships definitions/configs in the Dataset of your Report. Common problems:
	* The Link Type of the Relationships (many-to-one/one-to-many/one-to-one) was incorrectly set. Read more about Relationships [here](/docs/relationships).
	* The Relationship setup in your Dataset has wrong join paths. Read more about Relationships in Dataset [here](/docs/datasets#relationships-in-dataset).
### 3. Check the data in your Data Warehouse
For example, you check try running the Executed Query directly on the database console.

Also, it is possible that the data loading process (either via Holistics or other tools) has some problems. Because of them, wrong data was loaded, or the data loading has not even been completed yet, etc.
### 4. Contact Holistics Support
If you have gone through all the steps but are still not sure why the result data is different, please contact support@holistics.io for further assistance.
In order for us to troubleshoot better, please also let us know:
* The relevant findings from the steps above
* Your expected result, and how/where you got that result
