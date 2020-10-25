---
title: "AWS Athena Setup"
id: amazon-aws-athena-setup
---
The following steps will help you setup connection to your Athena Instance. Please ensure that you have an Amazon IAM account, and an S3 bucket.

You can follow this video for a walkthrough of the steps, or skip ahead to follow the instructions below.
[block:embed]
{
  "html": "<iframe class=\"embedly-embed\" src=\"//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2F_-uJn8JJzlg%3Ffeature%3Doembed&url=http%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D_-uJn8JJzlg&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2F_-uJn8JJzlg%2Fhqdefault.jpg&key=f2aa6fc3595946d0afc3d76cbbd25dc3&type=text%2Fhtml&schema=youtube\" width=\"854\" height=\"480\" scrolling=\"no\" frameborder=\"0\" allow=\"autoplay; fullscreen\" allowfullscreen=\"true\"></iframe>",
  "url": "https://www.youtube.com/watch?v=_-uJn8JJzlg",
  "title": "Connecting AWS Athena to Query CSV Data in S3, With SQL And Holistics",
  "favicon": "https://s.ytimg.com/yts/img/favicon-vfl8qSV2F.ico",
  "image": "https://i.ytimg.com/vi/_-uJn8JJzlg/hqdefault.jpg"
}
[/block]
# Step 1: Create an Holistics User in Amazon IAM Console

Add a user with 'Programmatic Access' in Amazon IAM Console.
![](https://cdn.holistics.io/docs/readme/ea963a2-add_user.png)
Allow this user full access to Athena API: **AmazonAthenaFullAccess**.
![](https://cdn.holistics.io/docs/readme/411ae79-permission.png)

Or a custom policy with full access to Athena, and **List**, **Read**, **Write** to the source S3 bucket.
![](https://cdn.holistics.io/docs/readme/b8be8aa-policy.png)

# Step 2: Add AWS Athena Data Source

Create an Athena database using [AWS Athena Console](https://console.aws.amazon.com/athena/home).
![](https://cdn.holistics.io/docs/readme/0f84b5e-create_db.png)
Visit <a target="_blank" href="https://secure.holistics.io/data_sources">Data Source page</a> and add a new data source. Select AWS Athena data source type, then fill in the form:

- **Region**: AWS region hosting Athena database, source file S3 buckets, and query result S3 bucket. 
- **Database Name**: Specify the default database. Other databases can still be accessed, but Holistics treats this database as the default database.
- **Access Key ID** and **Secret Access Key** are from the Amazon account you created in Step 1. 
- **Database Name**: the Athena database you've just set up. All queries are sent to this database.
- **Result Bucket**: all Athena query results are stored in this bucket. The current Amazon account should be able to access this bucket. Please see [AWS Athena docs](https://docs.aws.amazon.com/athena/latest/ug/querying.html) for more details.
- **Storage Bucket URL**: This is the bucket to store your imported data and files.
![](https://cdn.holistics.io/docs/readme/22c23d4-athena.png)
# Step 3: Setup your Athena Instance for Querying

First, you need to create Athena table to be used as schema-on-read during query execution (Please refer to [AWS Athena docs](https://docs.aws.amazon.com/athena/latest/ug/what-is.html#understanding-tables-databases-and-the-data-catalog) for more details). Remember to enable Non-select Queries.
![](https://cdn.holistics.io/docs/readme/a3ff2d1-new_table_athena.png)
Then you can build report, view results, and make charts.
