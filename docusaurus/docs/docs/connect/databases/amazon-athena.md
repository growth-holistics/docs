---
title: "Connect to Amazon Athena"
description: "Connect Holistics to Amazon Athena by setting up an IAM user with the right S3 and Athena permissions, then entering your credentials and result bucket."
---
The following steps will help you set up the connection to your Athena Instance. Please ensure that you have an Amazon IAM account and an S3 bucket.

You can follow the video below for a walkthrough of the steps, or skip ahead to follow the instructions below.

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/_-uJn8JJzlg"
    frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

## Step-by-step Instructions

### Step 1: Create a Holistics User in the Amazon IAM Console

Add a user with 'Programmatic Access' in the Amazon IAM Console.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ea963a2-add_user.png" width="1465" height="620" />

Allow this user full access to Athena API: **AmazonAthenaFullAccess**.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/411ae79-permission.png" width="2470" height="1042" />


Or a custom policy with full access to Athena, and **List**, **Read**, **Write** to the source S3 bucket.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b8be8aa-policy.png" width="1313" height="1023" />

Holistics requires the below actions to be allowed for all operations to work properly:

- `athena:StartQueryExecution`
- `athena:GetQueryResults`
- `athena:StopQueryExecution`
- `athena:GetQueryExecution`
- `athena:ListDatabases`
- `s3:GetBucketLocation`
- `s3:PutObject`
- `s3:GetObject`
- `s3:DeleteObject`
- `s3:AbortMultipartUpload`
- `s3:ListBucket`
- `s3:ListBucketMultipartUploads`
- `s3:ListMultipartUploadParts`
- `glue:GetDatabase`
- `glue:GetDatabases`
- `glue:GetTable`
- `glue:GetTables`
- `glue:CreateTable`
- `glue:DeleteTable`

Example policy JSON:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "Athena",
      "Effect": "Allow",
      "Action": [
        "athena:StartQueryExecution",
        "athena:ListDatabases",
        "athena:StopQueryExecution",
        "athena:GetQueryExecution",
        "athena:GetQueryResults"
      ],
      "Resource": [
        "arn:aws:athena:ap-southeast-1:*:workgroup/primary",
        "arn:aws:athena:ap-southeast-1:*:datacatalog/AwsDataCatalog"
      ]
    },
    {
      "Sid": "ListSourceS3Buckets",
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::aws-athena-source-data-bucket"
    },
    {
      "Sid": "ReadSourceS3BucketData",
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::aws-athena-source-data-bucket/data/*"
    },
    {
      "Sid": "WriteResultS3Bucket",
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:ListBucketMultipartUploads",
        "s3:AbortMultipartUpload",
        "s3:ListBucket",
        "s3:DeleteObject",
        "s3:GetBucketLocation",
        "s3:ListMultipartUploadParts"
      ],
      "Resource": [
        "arn:aws:s3:::aws-athena-query-results-bucket",
        "arn:aws:s3:::aws-athena-query-results-bucket/*"
      ]
    },
    {
      "Sid": "Glue",
      "Effect": "Allow",
      "Action": [
        "glue:GetDatabase",
        "glue:GetDatabases",
        "glue:CreateTable",
        "glue:DeleteTable",
        "glue:GetTables",
        "glue:GetTable"
      ],
      "Resource": "*"
    }
  ]
}
```
Notes:
* `aws-athena-source-data-bucket` is the S3 bucket where Athena **queries data from**
* `aws-athena-query-results-bucket` is the S3 bucket that will be used to **store Holistics query results**

:::caution Warning
This is only an example policy.  
While all the Actions in the example are required,
please refer to AWS (Athena) documentation to
securely allow those Actions on the **appropriate Resources only**.
:::

### Step 2: Add AWS Athena Data Source

Create an Athena database using [AWS Athena Console](https://console.aws.amazon.com/athena/home).

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/0f84b5e-create_db.png" width="1793" height="483" />

Visit (https://secure.holistics.io/data_sources) and add a new data source. Select the AWS Athena data source type, then fill in the form:

- **Region**: AWS region hosting Athena database, source file S3 buckets, and query result S3 bucket.
- **Access Key ID** and **Secret Access Key** are from the Amazon account you created in Step 1.
- **Result Bucket**: all Athena query results are stored in this bucket. The current Amazon account should be able to access this bucket. Please see [AWS Athena docs](https://docs.aws.amazon.com/athena/latest/ug/querying.html) for more details.
- **Storage Bucket URL**: This is the bucket to store your imported data and files.

<img alt="" title="" src="https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/data-source/athena.png" width="590" height="790" />

### Step 3: Setup your Athena Instance for Querying

First, you need to create an Athena table to be used as schema-on-read during query execution (Please refer to [AWS Athena docs](https://docs.aws.amazon.com/athena/latest/ug/understanding-tables-databases-and-the-data-catalog.html) for more details). Remember to enable Non-select Queries.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/a3ff2d1-new_table_athena.png" width="1232" height="439" />

Then you can build reports, view results, and make charts.

**Note**: In AWS Athena Schema and Data source are the same thing (https://docs.aws.amazon.com/athena/latest/ug/create-database.html). If you don't specify the schema in your query, the query will be executed on the default schema.

## FAQ
### Does Holistics support connecting to AWS Athena using temporary credentials?
No. Holistics does not support the ability to connect to AWS Athena using temporary credentials

### ATHENA_NAME_ERROR

*Sometimes you'll receive this error with a pattern like this:
`ATHENA_NAME_ERROR: HIVE_METASTORE_ERROR: com.facebook.presto.spi.PrestoException: Error: name expected at the position ... of ... but 'special character' is found.`*

There is a reason for that:

- Special characters other than underscore (_) are not supported for Table, Database, and column names.
- Although you may succeed in creating table, view, database, or column names that contain special characters other than underscore by enclosing them in backtick (`) characters, subsequent DDL or DML queries that reference them can fail.
- For more details please refer to the official docs of AWS Athena [here](https://docs.aws.amazon.com/athena/latest/ug/tables-databases-columns-names.html)
