---
title: "Use Holistics's modeling syntax"
---

While we can read both SQL syntax and our Holistics syntax, use [Holistics syntax](/docs/modeling/query-syntax).

**Querying model and fields**

Instead of querying physical tables, you can query the model using this syntax, so Holistics will only select the necessary fields to be included in the generated queries.

<table>
  <thead>
    <th>Action</th>
    <th>Syntax</th>
  </thead>
  <tbody>
    <tr>
      <td><p>Refer to a model</p></td>
      <td><p><code>&#123;&#123; #model_name }}</code></p></td>
    </tr>
    <tr>
      <td><p>Refer to a model (with alias)</p></td>
      <td><p><code>&#123;&#123; #model_name alias }}</code>
        <br/>
        (place alias inside the curly brackets)</p>
      </td>
    </tr>
    <tr>
      <td><p>Refer to a field (dimension or measure)</p>
      </td>
      <td>
      <p>
        <code>&#123;&#123; #model_name.field_name &#125;&#125;</code><br/>
                <code>&#123;&#123; #alias.field_name &#125;&#125;</code>
      </p>
      </td>
    </tr>
    <tr>
      <td><p>Get all fields</p>
      </td>
      <td><p><code>&#123;&#123; #model_name.* }}</code></p>
      </td>
    </tr>
  </tbody>
</table>

**Defining custom fields**

Always use our model field syntax preface  `{{ #THIS.field_name }}` or `{{ #THIS.measure_name }}`, or click the referred fields to make sure you don't get unnecessary performance overheads.

<img alt="" title="" src="https://cdn.holistics.io/docs/best-practices/modeling/field-syntax.png" width="1426" height="923" />