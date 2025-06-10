---
title: "Miscellaneous Functions"
description: "This page provides a list of miscellaneous functions that are not categorized into other groups."
---

### cast

```jsx
cast(value, type)
```

```jsx title="Examples"
cast('2021-01-01', 'date') // -> 2021-01-01
cast('2000.4', 'number') // -> 2000.4
cast('2000', 'int') // -> 2000
```
**Input**
- `value`: The value to be casted
- `type`: Specifies the data type to cast to. Supported types include:
  - `date`
  - `datetime`
  - `number`
  - `text`
  - `truefalse`
  - `int` or `integer` (special cases of the `number` type)

  **Note:** The `int` and `integer` types are treated as `number` but will be cast to the integer type of the underlying database. Use `int` or `integer` when you need to ensure the value is an integer, especially for functions that require integer input (e.g., [mod](/as-code/reference/math-functions#mod)).

**Output**

The value casted to the specified type.

### concat

```jsx
concat(value1, value2, ...)
```

```jsx title="Examples"
concat('Hello', ' ', 'World') // -> Hello World
concat('Hello', ' ', 'World', '!') // -> Hello World!
```

**Description**

This function concatenates multiple strings into a single string.

**Return type**

Text

### is_at_level

```jsx
is_at_level(dimension)
```

```jsx title="Examples"
explore {
  dimensions {
    users.email
  }

  measures {
    _email_active: is_at_level(users.email), // -> true
    _name_active: is_at_level(users.name), // -> false
    _nested_agg: unique(users.name) | select(
      case(
        when: is_at_level(users.name) // -> true
        , then: count(users.id)
        , else: 0
      )
    ) | avg()
  }
}
```

**Description**

This function returns `true` if the specified dimension is active in the Level of Detail (LoD) context, otherwise it returns `false`.

**Return type**

Truefalse

**Sample Usages**

The `is_at_level` function is used to conditionally modify the behavior of a measure based on the active dimensions in the Level of Detail (LoD) context. This function is typically paired with the `case` function to address scenarios such as calculating the *Percent of Parent (Subtotal)*.

**Example: Calculating Percentage Contributions in a Pivot Table**

Imagine you have a Pivot Table with three hierarchical levels: `Continent`, `Country`, and `City`. You want to calculate the percentage of sales contribution at each level:

- **City to Country**
- **Country to Continent**
- **Continent to Grand Total**

To achieve this, the `is_at_level` function can identify the active dimension in the LoD context, allowing you to compute the correct percentage.

Here's how you can implement this logic:

```jsx
case(
  when: is_at_level(cities.name)
  , then: sum(sales.amount) / (sum(sales.amount) | of_all(cities.name))

  , when: is_at_level(countries.name)
  , then: sum(sales.amount) / (sum(sales.amount) | of_all(countries.name))

  , when: is_at_level(countries.continent)
  , then: sum(sales.amount) / (sum(sales.amount) | of_all(countries.continent))

  , else: 1
)
```

**Explanation**:

- **`is_at_level(cities.name)`**: Checks if the current dimension level is `City`. If true, the calculation returns the percentage of sales for each city relative to the total sales of all cities. Since `of_all` is only applied to `cities.name`, this will be all cities within the same country.

- **`is_at_level(countries.name)`**: Checks if the current dimension level is `Country`. If true, the calculation returns the percentage of sales for each country relative to the total sales of all countries within the same continent. Note that we don't need to include `cities.name` in the `of_all` function because if it's active, it would've been caught by the first condition.

- **`is_at_level(countries.continent)`**: Checks if the current dimension level is `Continent`. If true, the calculation returns the percentage of sales for each continent relative to the total sales of all continents.

- **`else`**: If none of the conditions are met, it simply returns 1. This is useful for the Grand Total row, where we don't need to calculate the percentage.

This approach allows you to dynamically adjust the measure based on the active dimension, ensuring accurate percentage calculations across different hierarchical levels.

<img src="https://cdn.holistics.io/docs/as-code/miscellaneous/is_at_level-v4.png" width="931" height="785" />

---

### find

```jsx
find(text, substring)
```

**Description**

Returns the 1-based index of the first occurrence of a substring within a text string. Returns 0 if the substring is not found.

**Aliases**

`find_index`

**Return type**

Number

**Examples**

```jsx title="Find the position of 'World' in 'Hello World'"
find('Hello World', 'World')  // Returns 7
```

```jsx title="Find the position of 'o' in 'Hello World'"
find('Hello World', 'o')  // Returns 5
```

```jsx title="Find the position of 'Universe' in 'Hello World'"
find('Hello World', 'Universe')  // Returns 0
```

---

### left

```jsx
left(text, length)
```

**Description**

Returns the leftmost characters of a text string, up to the specified length.

**Return type**

Text

**Examples**

```jsx title="Get the first 5 characters of 'Hello World'"
left('Hello World', 5)  // Returns 'Hello'
```

```jsx title="Get the first 10 characters of 'Hello'"
left('Hello', 10)  // Returns 'Hello'
```

---

### right

```jsx
right(text, length)
```

**Description**

Returns the rightmost characters of a text string, up to the specified length.

**Return type**

Text

**Examples**

```jsx title="Get the last 5 characters of 'Hello World'"
right('Hello World', 5)  // Returns 'World'
```

```jsx title="Get the last 10 characters of 'Hello'"
right('Hello', 10)  // Returns 'Hello'
```

---

### mid

```jsx
mid(text, start, length)
```

**Description**

Extracts a substring of a specified length from a text string, starting at a given position (1-based).

**Return type**

Text

**Examples**

```jsx title="Extract 'World' from 'Hello World'"
mid('Hello World', 7, 5)  // Returns 'World'
```

```jsx title="Extract 'llo' from 'Hello World' starting from position 3"
mid('Hello World', 3, 3)  // Returns 'llo'
```

---

### len

```jsx
len(text)
```

**Description**

Returns the length of a text string (number of characters).

**Return type**

Number

**Examples**

```jsx title="Get the length of 'Hello World'"
len('Hello World')  // Returns 11
```

```jsx title="Get the length of an empty string"
len('')  // Returns 0
```

---

### lpad

```jsx
lpad(text, length, pad_string)
```

**Description**

Pads the left side of a text string with a specified pad string until it reaches the specified length. If the text is already longer than the length it will be truncated.

**Return type**

Text

**Examples**

```jsx title="Pad 'Hello' to length 10 with ' '"
lpad('Hello', 10, ' ')  // Returns '     Hello'
```

```jsx title="Pad 'Hello' to length 10 with 'abc'"
lpad('Hello', 10, 'abc')  // Returns 'abcabHello'
```

```jsx title="Pad 'Hello World' to length 10 with '0'"
lpad('Hello World', 10, '0')  // Returns 'Hello Worl'
```

---

### rpad

```jsx
rpad(text, length, pad_string)
```

**Description**

Pads the right side of a text string with a specified pad string until it reaches the specified length. If the text is already longer than the length it will be truncated.

**Return type**

Text

**Examples**

```jsx title="Pad 'Hello' to length 10 with ' '"
rpad('Hello', 10, ' ')  // Returns 'Hello     '
```

```jsx title="Pad 'Hello' to length 10 with 'abc'"
rpad('Hello', 10, 'abc')  // Returns 'Helloabcab'
```

```jsx title="Pad 'Hello World' to length 10 with '0'"
rpad('Hello World', 10, '0')  // Returns 'Hello Worl'
```

---

### lower

```jsx
lower(text)
```

**Description**

Converts a text string to lowercase.

**Return type**

Text

**Examples**

```jsx title="Convert 'Hello World' to lowercase"
lower('Hello World')  // Returns 'hello world'
```

```jsx title="Convert 'HELLO' to lowercase"
lower('HELLO')  // Returns 'hello'
```

---

### upper

```jsx
upper(text)
```

**Description**

Converts a text string to uppercase.

**Return type**

Text

**Examples**

```jsx title="Convert 'Hello World' to uppercase"
upper('Hello World')  // Returns 'HELLO WORLD'
```

```jsx title="Convert 'hello' to uppercase"
upper('hello')  // Returns 'HELLO'
```

---

### trim

```jsx
trim(text)
```

**Description**

Removes leading and trailing whitespace from a text string.

**Return type**

Text

**Examples**

```jsx title="Trim whitespace from '  Hello World  '"
trim('  Hello World  ')  // Returns 'Hello World'
```

```jsx title="Trim whitespace from ' Hello '"
trim(' Hello ')  // Returns 'Hello'
```

---

### ltrim

```jsx
ltrim(text)
```

**Description**

Removes leading whitespace from a text string.

**Return type**

Text

**Examples**

```jsx title="Trim leading whitespace from '  Hello World'"
ltrim('  Hello World')  // Returns 'Hello World'
```

```jsx title="Trim leading whitespace from ' Hello '"
ltrim(' Hello ')  // Returns 'Hello '
```

---

### rtrim

```jsx
rtrim(text)
```

**Description**

Removes trailing whitespace from a text string.

**Return type**

Text

**Examples**

```jsx title="Trim trailing whitespace from 'Hello World  '"
rtrim('Hello World  ')  // Returns 'Hello World'
```

```jsx title="Trim trailing whitespace from ' Hello '"
rtrim(' Hello ')  // Returns ' Hello'
```

---

### regexp_extract

```jsx
regexp_extract(text, regex, [occurrence], [group: _group], [flags: _flags])
```

**Description**

Extracts a substring from a text string that matches a regular expression pattern.

**Return type**

Text

**Examples**

```jsx title="Extract a number from a string"
regexp_extract('Product123', '[0-9]+')  // Returns '123'
```

```jsx title="Extract the second word from a string"
regexp_extract('Hello World Example', '\\w+', 2) // Returns 'World'
```

```jsx title="Extract text with case-insensitive match"
regexp_extract('Hello World', 'hello', flags: 'i') // Returns 'Hello'
```

```jsx title="Extract a substring with a capture group"
regexp_extract('Product123.3', '(\\d+)\\.\\d+', group: 1) // Returns '123'
```

**Parameters**

- `text`: The text string to search within
- `regex`: The regular expression pattern to match (exact regex syntax depends on the database)
- `occurrence` (optional): The occurrence of the matching pattern to extract (1-based index)
- `group` (optional): The capture group to extract from the matched occurrence (BigQuery does not support this)
- `flags` (optional): Flags to modify the behavior of the regular expression matching (supported flags depend on the database)

**Notes**

This function is not supported in the following databases:

- SQL Server

For BigQuery, the `group` parameter is not supported. BigQuery will automatically extract the *first* capture group if one exists in the regex. BigQuery will throw an error if the regex has multiple capture groups. To use grouping without extracting a specific group, utilize [non-capture groups](https://www.regular-expressions.info/brackets.html).

---

### regexp_match

```jsx
regexp_match(text, regex, [flags: _flags])
```

**Description**

Checks if a text string matches a regular expression pattern.

**Return type**

Truefalse

**Examples**

```jsx title="Check if a string contains a number"
regexp_match('Product123', '[0-9]+')  // Returns true
```

```jsx title="Check if a string starts with 'hello' (case insensitive)"
regexp_match('Hello World', '^hello', flags: 'i')  // Returns true
```

**Parameters**

- `text`: The text string to search within
- `regex`: The regular expression pattern to match (exact regex syntax depends on the database)
- `flags` (optional): Flags to modify the behavior of the regular expression matching (supported flags depend on the database)

**Notes**

This function is not supported in the following databases:

- SQL Server

---

### regexp_replace

```jsx
regexp_replace(text, regex, substitute, [flags: _flags])
```

**Description**

Replaces substrings in a text that match a regular expression pattern with a specified replacement text.

**Return type**

Text

**Examples**

```jsx title="Replace all numbers in a text with 'X'"
regexp_replace('Product123', '[0-9]+', 'X')  // Returns 'ProductX'
```

```jsx title="Remove redundant whitespace from a text"
regexp_replace('Hello   World', '\\s+', ' ')  // Returns 'Hello World'
```

```jsx title="Swap the first and last name"
regexp_replace('John Doe', '(\\w+) (\\w+)', '\\2, \\1')  // Returns 'Doe, John'
```

**Parameters**

- `text`: The text string to perform the replacement in
- `regex`: The regular expression pattern to match (exact regex syntax depends on the database)
- `substitute`: The replacement string. You can use backreferences like `\\1` or `$1` (depending on the specific database) to refer to captured groups in the regex
- `flags` (optional): Flags to modify the behavior of the regular expression matching (supported flags depend on the database)

**Notes**

This function is not supported in the following databases:

- SQL Server

---

### replace

```jsx
replace(text, old_substring, new_substring)
```

**Description**

Replaces all occurrences of a substring within a text string with a new substring.

**Return type**

Text

**Examples**

```jsx title="Replace 'World' with 'Universe' in 'Hello World'"
replace('Hello World', 'World', 'Universe')  // Returns 'Hello Universe'
```

```jsx title="Replace all 'o' with '0' in 'Hello World'"
replace('Hello World', 'o', '0')  // Returns 'Hell0 W0rld'
```

---

### split_part

```jsx
split_part(text, delimiter, part_number)
```

**Description**

Splits a text string into parts based on a delimiter and returns the specified part (1-based).

**Return type**

Text

**Examples**

```jsx title="Get the second part of 'apple,banana,cherry' split by ','"
split_part('apple,banana,cherry', ',', 2)  // Returns 'banana'
```

```jsx title="Get the first part of 'Hello World' split by ' '"
split_part('Hello World', ' ', 1)  // Returns 'Hello'
```

**Notes**

This function is not supported in the following databases:

- SQL Server
