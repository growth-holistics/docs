---
title: "Perform Semi-additive Calculation"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Cross-Model Reference](/as-code/amql/cross-model-reference)
- [aggregator-functions](/as-code/reference/aggregator-functions)
- [where](/as-code/reference/where)
- [of_all](/as-code/reference/exclude)
- [unique](/as-code/reference/unique)
- [select](/as-code/reference/select)

:::

## Introduction

Any calculations can be either Additive, Semi-additive, or Non-additive. 

- **Additive Measures**: are measures that can be aggregated (or summed) across all the Dimensions that are use with it. For example, the Total Order Items of a Year is the SUM of Total Order Items of each individual Months in that Year.
- **Non-additive Measures**: are measures that cannot be aggregated (or summed) across any of the dimensions. For example, the Distinct Count of Products over a year is not the Sum of the Distinct Count Products of Each Month in that Year.
- **Semi-additive Measures**: are measures can be aggregated across some dimensions, but not all dimensions. A typical example that can be referred in the Example below

## Example: Bank Balance

For our example, think of a model that tracks bank balances. If you add up everyone's balance, that's the total amount for all users.

But when considering time, it's not as straightforward. Say we're looking at a quarter: the balance isn't just adding up each month's amount. Instead, we go by the last recorded balance for that quarter.

So, adding up balances depends on what we focus on: time or other factors. This is why we call it 'semi-additive': it can be both additive and non-additive, depending on the situation.

As you can see, a simple SUM to aggregate balances returns the wrong result both at the quarter and at the year levels:

<img alt="Semi-Additive-Wrong" title="" src="https://cdn.holistics.io/docs/v4/amql/semi-additive/balance-wrong-result.png" width="1190" height="739" />

The total at the quarter level cannot be computed by summing the individual months. Instead, the formula must only consider the last value.

## Possible approaches

One of the solution is to search for the Last Date of the Balance Date and compare it with the Date used in the Dimension

```tsx
metric sum_bank_balance {
    label: 'Sum Bank Balance'
    type: 'number'
    definition: @aql sum(balances.bank_balance) 
      | where(dim_dates.date == max(balances.record_date)) ;;
	}
```

You will get the below result, the Total Balance of Quarter is the Total Balance of the last Month in that Quarter, instead of summing all the Months in that Quarter

<img alt="Untitled" title="" src="https://cdn.holistics.io/docs/v4/amql/semi-additive/bank-balance.png" width="1276" height="740" />

However, you might notice that the Total Balance of all Customers looks wrong. It doesn’t taking the sum balance of all Customers.

<img alt="Untitled" title="" src="https://cdn.holistics.io/docs/v4/amql/semi-additive/bank-balance-check.png" width="1121" height="738" />

To investigate this, you might want to use the actual balance date of each customer. 

<img alt="Bank Balance Investigate" title="" src="https://cdn.holistics.io/docs/v4/amql/semi-additive/bank-balance-investigate.png" width="1083" height="1030" />

The last balance dates for Hehr Elliott, Molleur Florance, and Francis Kub are January 26th, January 20th, and January 28th. When AQL looks at the latest date for the final two customers, it shows January 26th and January 20th. For Francis Kub, the latest date is January 28th.

If no specific customer is selected, the latest date becomes the last date for all customers, which is January 28th. But there's no data for Hehr Elliott and Molleur Florance on this day.

So, based on what your company needs, you might want the last balance day for each customer or the last balance day for all of them.

### Calculate the Last Balance Day for All Customers

If you want to calculate the Last day for the All Customers, you may want to use the `of_all()` function in your calculation.

```tsx
metric sum_bank_balance_any_customers {
    label: 'Sum Bank Balance Any Customers'
    type: 'number'
    definition: @aql 
      sum(balances.bank_balance) | where(dim_dates.date == (
          max(balances.record_date) | of_all(balances.user_name)  
      )) ;;
	}
```

You will get the result like below

<img alt="Bank Balance All Customers" title="" src="https://cdn.holistics.io/docs/v4/amql/semi-additive/bank-balance-all-customers.png" width="1459" height="973" />

### Calculate Last Balance Day for each Customer.

The other Solution is to calculate the Last Balance Day for each individual customer, and then sum the number together.

You can leverage the function `unique()` to calculate the **Last Balance day** by each Customer 

```tsx
metric sum_bank_balance_each_customers {
    label: 'Sum Bank Balance Each Customers'
    type: 'number'
    definition: @aql 
      unique(balances.user_name)
        | select(
            user_name: balances.user_name, 
            sum_balance: (sum(balances.bank_balance) | where(dim_dates.date == max(balances.record_date)))  
            )
        | sum(sum_balance)
     ;;
  }
```

You will get the result like below

<img alt="Bank Balance Individual Customers" title="" src="https://cdn.holistics.io/docs/v4/amql/semi-additive/bank-balance-individual-customers.png" width="1313" height="1030" />