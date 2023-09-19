---
title: 'Date Type'
---


## Definition
This type is commonly used to represent dates in various applications and systems. For example, it can be used to represent the date when an event occurred, the date when a document was created, or the date when a payment was made. The "Date" type does not include any time information, and is typically used to represent dates in the local time zone of the system or application where it is being used.

```jsx 
dimension user_birth_date {
  label: "User Birth Date"
  type: "date"
}
```

## Date Operator
<table>
  <thead>
    <tr>
      <th>Operator</th>
      <th>Example</th>
      <th>Meaning</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>==</code></td>
      <td> - <code>orders.created_at == @2022 </code> <br />
        - <code>orders.created_at == @(last 7 days)</code></td>
      <td>- <code>orders.created_at</code> equal to <code>2022-01-01 00:00:00</code><br />- <code>orders_created_at</code> equal to the first timestamp of the last 7 days</td>
      <td>Convert the condition input to an absolute timestamp, and include data that match this condition</td>
    </tr>
    <tr>
      <td><code>is</code><br /><code>matches</code><br /><code>match</code></td>
      <td> - <code>orders.created_at is @2022 </code> <br />
        - <code> orders.created_at match @(last 7 days)</code></td>
      <td>- <code>orders.created_at</code> is in the period of the year <code>2022</code><br />- <code>order.created_at</code> is in the period of the last 7 days</td>
      <td>Convert the condition input to a time period, and include data that match this condition</td>
    </tr>
    <tr>
      <td><code>!=</code></td>
      <td><code>orders.created_at != @2022-01</code></td>
      <td>- <code>orders.created_at</code> is not equal to <code>2022-01-01 00:00:00</code></td>
      <td>Convert the condition input to an absolute timestamp, and exclude data that match this condition</td>
    </tr>
    <tr>
      <td><code>is not</code></td>
      <td><code>orders.created_at is not @2022-01</code></td>
      <td>- <code>orders.created_at</code> is not in the period of <code>2022-01</code></td>
      <td>Convert the condition input to a time period, and exclude data that match this condition</td>
    </tr>
    <tr>
      <td><code>&gt;</code></td>
      <td><code>orders.created_at &gt; @(yesterday)</code></td>
      <td>- <code>orders.created_at</code> is after yesterday</td>
      <td>Include data that are after a specific time period</td>
    </tr>
    <tr>
      <td><code>&lt;</code></td>
      <td><code>orders.created_at &lt; @2022</code></td>
      <td>- <code>orders.created_at</code> is before the year 2022</td>
      <td>Include data that are before a specific time period</td>
    </tr>
  </tbody>
</table>

## Date Format
:::info Note
To apply **Date Format** for your dimension/measure, ensure its `type` is `date`.
:::

To format your date fields, add a **format** property with a string pattern representing your chosen format.

```jsx 
dimension order_created_at_raw {
  label: "Order Created At Raw"
  type: "date"
  format: "dd-LL-yyyy"
}

dimension order_created_at {
  label: "Order Created At"
  type: "date"
  format: "dd LLL, yyyy"
}
```

![Demostration for raw and formatted values](https://cdn.holistics.io/docs/aml-data-format/02.png)


### Day part (required)

```ruby
dd
```

- **Example:** 01, 12

### Month part (required)

```ruby
LL or LLL
```

- **Description:** You can use the numeric value, or the three-letter abbreviation for months.
- **Example:**  08, 12, Jan, Jul

### Year part (required)

```ruby
yyyy
```

- **Example:** 2012, 1990

### Separator (required)

```ruby
- or / or , or <space>
```

- **Example:** 09/01/1990

## Supported Date Format patterns

| Date Patterns | Example |
| --- | --- |
| dd/LL/yyyy or dd-LL-yyyy | 08/02/2000 or 08-02-2000 |
| LL/dd/yyyy or LL-dd-yyyy | 12/13/2022 or 12/13/2022 |
| LLL dd yyyy | Jan 01 2022 |
| LLL dd, yyyy | Jan 01, 2022 |
| dd LLL, yyyy | 12 Jan, 2002 |
