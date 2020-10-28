---
title: Add variable In Filter Permission
description: How to use filter permission to restrict access to certain groups/users
---

This feature allows admins or analysts to add variable `{{ $user.email }}` in filter permission.

Consider a company where 50 managers manage 100 different stores. Each manager can only see the stores' reports he/she manages. When managers switch
stores, the admins will need to update the changes in their own system and update the permissions in Holistics system. With this feature, they only need to do that on their own system.

Consider these tables:

<div class="container">
  <table style="float:left; margin-right: 50px">
    <caption class='table-name'>managers</caption>
    <tr>
      <th>ID</th>
      <th>Email</th>
    </tr>
    <tr>
      <td>1</td>
      <td>salad@abc.com</td>
    </tr>
    <tr>
      <td>2</td>
      <td>bean@abc.com</td>
    </tr>
    <tr>
      <td>3</td>
      <td>carrot@abc.com</td>
    </tr>
  </table>

  <table style="float:left; margin-right: 50px">
    <caption class='table-name'>stores</caption>
    <tr>
      <th>Store ID</th>
      <th>Name</th>
    </tr>
    <tr>
      <td>1</td>
      <td>Girls and Boys</td>
    </tr>
    <tr>
      <td>2</td>
      <td>French Macaron</td>
    </tr>
    <tr>
     <td>3</td>
     <td>Fashion Factory</td>
    </tr>
  </table>

  <table>
    <caption class='table-name'>store_user_permissions</caption>
    <tr>
      <th>Store ID</th>
      <th>User ID</th>
    </tr>
    <tr>
      <td>1</td>
      <td>1</td>
    </tr>
    <tr>
      <td>1</td>
      <td>2</td>
    </tr>
    <tr>
      <td>2</td>
      <td>1</td>
    </tr>
  </table>
</div>


They can create a filter permission as such:

```yml
permissions:
- if_group: Manager
  then_sql:
    ds_id: 25
    query: select store_id from store_user_permissions SUP join managers M ON SUP.user_id = M.id where M.email = {{ $user.email }}
```

**Notes:**

* This can only be used for [dropdown filter](https://docs.holistics.io/docs/holistics-filters/#dropdown-filter) and [text filter](https://docs.holistics.io/docs/holistics-filters/#text-filter).
* This *cannot* be used in [legacy syntax](https://docs.holistics.io/docs/permission-system#section-legacy-syntax).
* Right now, we support variable `$user.email` only..