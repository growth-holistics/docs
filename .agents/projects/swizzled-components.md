# Swizzled Docusaurus Components

This document tracks customized (swizzled) Docusaurus theme components in this project. These components override the default behavior from their respective packages and require attention during upgrades.

## docusaurus-theme-openapi-docs

### Schema Component

**Location:** `docusaurus/src/theme/Schema/index.js`

**Source Package:** `docusaurus-theme-openapi-docs`

**Reason for Swizzling:** The original component crashes when rendering OpenAPI schemas containing circular discriminator references. The Holistics API spec (`static/api/v2.yml`) has `DataModelingCondition` schemas with self-referential discriminators that produce values like `"circular(DataModelingCondition)"` and `"discriminator": "circular()"` in the generated JSON.

**Changes Made:**
1. Added `isCircularRef()` helper to detect circular reference strings (e.g., `"circular(DataModelingCondition)"`)
2. Added `isValidDiscriminator()` helper to validate discriminator objects have required `propertyName`
3. `DiscriminatorNode`: Falls back to normal rendering if discriminator is invalid/circular
4. `PropertyDiscriminator`: Filters out circular refs from `discriminator.mapping` before rendering tabs
5. `AnyOneOf`: Filters out non-object/circular schemas from oneOf/anyOf arrays
6. Added guards throughout when iterating allOf/oneOf/anyOf to skip string entries

**Affected Pages:**
- `/api/v2/reference/shareable-links-list`
- Any other API endpoint using `DataModelingCondition` with discriminators

**Upgrade Notes:**
When upgrading `docusaurus-plugin-openapi-docs` or `docusaurus-theme-openapi-docs`:
1. Check if the upstream fix for circular discriminator handling has been merged
2. If not, re-apply the circular reference guards to the new version
3. Test the affected API pages after upgrade

**Related Issues:**
- This is a limitation in docusaurus-theme-openapi-docs when handling circular $ref in discriminator mappings
- The root cause is in the OpenAPI spec generator producing circular references for recursive schemas
