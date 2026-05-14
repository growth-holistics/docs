---
title: "Reuse models but dynamically modify dimensions"
description: "This document describes how to use AML Extend to reuse a data model but modify its fields"
sidebar_label: "Reuse models but dynamically modify dimensions"
---

You can use [AML Extend](/reference/aml/extend) to reuse the same model but modify its dimensions.

Let's say that you have a product model that contains a description dimension, and you want to truncate this to the first 50 characters. You can use SQL to re-define the dimension definition in AML Extend like this:

```tsx
Model product {
    // Details of this dimension are omitted for brevity
	dimension product_description {
		// Other propreties are omitted for brevity
		defnition: @sql {{ #SOURCE.product_description }};;
	}
}

// highlight-next-line
Model productWithShortDescription = product.extend({
	dimension product_description {
    	definition: @sql left({{#SOURCE.product_description}}, 50);;
  }
})

```
