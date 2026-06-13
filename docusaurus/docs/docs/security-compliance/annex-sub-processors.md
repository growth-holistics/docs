---
title: 'Annex 3: List of Holistics sub-processors'
sidebar_label: "Annex 3: Sub-processors"
description: "Learn more about Holistics Sub-Processors here"
slug: /legal/annex-sub-processors
---

:::info Notes
This is a part of our [Data Processing Agreement (DPA)](/legal/dpa).
:::

**Last updated**: 12 June 2026

&quot;Sub-Processors for Customer Database&quot; refers to the service providers that are used by Holistics as described in the DPA ([https://docs.holistics.io/legal/dpa](https://docs.holistics.io/legal/dpa)).

### Customer Database Sub-processors

These sub-processors host or process data from the Customer&#39;s connected database.

**No duplicate warehouse of the Customer Database.** Holistics is not a data warehouse and does not create a separate, persistent copy of the physical data records in the Customer Database. The sub-processors below provide the hosting and compute infrastructure through which Holistics queries the Customer Database on demand to serve the Subscription Services. As an intermediary processor, Holistics retains only transient artefacts: (a) Temporary Cached Query Results, which hold the records returned by a query for the limited, Customer-configurable period described in [Annex 1](/legal/annex-subject-matter) (minimum 10 minutes) before they automatically expire; and (b) exported files (Excel/CSV), retained for up to 24 hours. Outside these transient artefacts, the physical data records residing in the Customer Database are not stored or warehoused by Holistics.

| Sub-processor | Entity Country | Location of Servers | Purpose |
| --- | --- | --- | --- |
| Amazon Web Services, Inc. | USA | USA, Germany, Singapore | Amazon S3, RDS and/or other AWS services |
| DigitalOcean, Inc. | USA | USA, Germany, Singapore | Infrastructure hosting |
| Mailgun, Inc. (Sinch) | USA | USA, EU | Transactional emails, scheduled email reports, and data alerts |

### Service-Specific Sub-processors

These sub-processors process data to provide specific features within the Services.

| Sub-processor | Entity Country | Purpose |
| --- | --- | --- |
| Cloudflare, Inc. | USA | Content delivery, network performance optimization, security, abuse prevention, and DNS |
| OpenAI, Inc. | USA | LLM provider for AI-powered features |

### Usage and Metadata Sub-processors

These sub-processors process Holistics metadata and usage data for internal analytics. They do not process the content of the Customer&#39;s connected database. This data is retained only as long as needed for these purposes, in accordance with the Holistics data retention policy ([https://docs.holistics.io/docs/security-compliance/data-retention](https://docs.holistics.io/docs/security-compliance/data-retention)) and, as stated in [Annex 1](/legal/annex-subject-matter), is removed within 180 days after the Term ends, or earlier upon the Customer&#39;s request to the Holistics support team.

| Sub-processor | Entity Country | Purpose |
| --- | --- | --- |
| Google, Inc. | USA | Google Cloud Platform (GCP), BigQuery |
| Anthropic, PBC | USA | LLM provider for data analytics |
| OpenAI, Inc. | USA | LLM provider for data analytics |
| GitHub, Inc. | USA | Source control hosting for AMQL/analytics definitions and logic |

{/*
INTERNAL NOTE — not rendered on the website and stripped from the DPA export.

1) Sub-processor vs. customer-connected integration. The deciding factor is
   WHOSE ACCOUNT / CREDENTIALS the data flows under.
     - Holistics' own account/keys -> Holistics sub-processor; Art. 28 flow-down
       applies. Mailgun stays under "Customer Database Sub-processors" because it
       sends via Holistics' OWN Mailgun account.
     - Customer connects its OWN account (Slack, Google Sheets, dbt, git, etc.)
       -> NOT a Holistics sub-processor. We deliberately DO NOT list these: they
       aren't sub-processors, any enumerated list would be incomplete, and most
       vendors don't list them. Governed by the customer's own relationship with
       the provider, not this Annex.

2) GitHub row above (AMQL/analytics source control): CONFIRMED both. AMQL is
   stored in Holistics-managed git by default (Holistics' own account -> genuine
   sub-processor, correctly listed here); customers may optionally connect their
   OWN git repo, which is customer-connected and not listed (per (1)).

3) BYOK section below: default is Holistics-managed LLM keys (providers are
   sub-processors). If a customer supplies its own key, the customer engages the
   provider directly and it is not a Holistics sub-processor for that processing.
*/}

### LLM provider keys (bring-your-own-key)

By default, Holistics uses its own keys with the LLM providers listed in this Annex (OpenAI and Anthropic), and those providers act as Holistics sub-processors for the AI-powered features. Where the Customer uses the bring-your-own-key (BYOK) option and supplies its own LLM provider API key, the Customer engages that provider directly under the Customer&#39;s own account and agreement, and that provider is not a Holistics sub-processor for the processing performed under the Customer&#39;s key.

%%SIGNATORY%%
