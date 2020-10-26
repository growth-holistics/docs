---
title: "Amazon RDS Setup"
id: amazon-rds-setup
---
If your database is hosted on Amazon AWS, but not on a VPC, you can set up a security group and whitelist Holistics' IP addresses. See the UI below (remember to change the IP address to Holistics IP, with `/32` as the suffix). E.g:`12.12.12.12/32`

![](https://cdn.holistics.io/docs/readme/44ac68b-Untitled.png)

(see Redshift Documentation [here](https://docs.aws.amazon.com/redshift/latest/gsg/rs-gsg-authorize-cluster-access.html))
