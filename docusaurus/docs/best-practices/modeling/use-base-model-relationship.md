---
title: "Use base models and relationships to facilitate data exploration"
---

Holistics is designed for a modeling-first approach so you should focus on reusable data components*.*

Create your base models, add custom dimensions and measures (that rely on fields within the same table/model), and add relationships. This should enable reports to be built for 60-80% of your use cases.

## Define commonly-used fields as `custom fields` in your model

Both **[custom dimensions or custom measures](/docs/model-fields)** created can be reused easily across all reports with central definitions.

- **Custom dimensions** can be added to any dashboard filter. And also serves as the basis for drill-throughs.
- Only use **custom measures** when basic aggregations in the Data Exploration UI won’t suffice, like `conditional SUM`
- Instead of building a pre-aggregated table in the modeling layer (with hardcode), you could use **custom measures** to automatically apply `GROUP BY` clauses based on the reports you build.
- Build **recursive dimensions** on existing custom dimensions.
    
    For example, we figure out someone's age by subtracting the birth date from the current date. Then, we enter a series of CASE... WHEN... to group people into different groups:
    
    ```
    dimension 1: age= NOW() - {{self.birth_date}};
    dimension 2: age_group = CASE WHEN {{age}}  .... END;
    ```
    

## Build relationships across data models where possible

- If you need more than one model, you need to specify **how they should be joined together** by setting up **[Relationships](/docs/relationships)** between models, then create Datasets out of those related models.
- Relationships are a key component of the dataset. Each relationship will help you create flexible permutations of any models into datasets.
- You get a native database ERD diagram that can be built and maintained easily.

## Document your data fields

- Add [metadata](/docs/add-metadata) (table description, field description, etc...) to important models as you need.
- This provides the basis for your data context (eg when someone asks a question about the context of a data field) and reduces communication overheads.