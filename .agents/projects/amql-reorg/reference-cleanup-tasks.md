# AML Reference Manual Cleanup Tasks

Working document tracking the cleanup of `/reference/aml` files to follow proper reference manual conventions.

## Context

After moving AML reference files to `/reference/aml`, a review identified that many files don't follow reference manual conventions. They contain too much conceptual content, step-by-step guides, and use-case sections that belong in `/docs` or `/guides`.

**Reference docs should:**
- Be concise and factual
- Focus on syntax, parameters, return values
- Provide brief examples showing usage
- Avoid lengthy explanations of "why" or "when to use"
- Serve as lookup documentation

## Task List

### ✅ Completed

- [x] **Task #2: Expand model.md with proper reference content**
  - **Status**: Completed 2026-05-15
  - **What was done**: Expanded from 18-line intro to proper reference page with common parameters table, basic syntax example, and See Also section
  - **Commit**: `docs(aml): expand model.md into proper reference page`

- [x] **Task #3: Trim extend.md to reference-only content**
  - **Status**: Completed 2026-05-15
  - **What was done**: Moved "How AML Extend works" section to reusability-overview.md as "Understanding AML Extend". Removed "Use cases" section. Added Syntax section and See Also links.
  - **Commit**: `docs(aml): trim extend.md to reference-only content`

- [x] **Task #4: Rename use-cases to "See also" in constant.md and func.md**
  - **Status**: Completed 2026-05-15
  - **What was done**: Renamed "Use-cases" sections to "See also" in both files. Removed generic bullets, kept guide links. In func.md, separated inline example into "Combining with other features" section.
  - **Commit**: `docs(aml): rename use-cases to "See also" in reference pages`

### 🔴 Pending

- [ ] **Task #1: Move reusability-guide.md out of /reference/aml**
  - **Issue**: This is a process guide with step-by-step workflows (Step 1, Step 2, Step 3), not reference
  - **Action**: Move to `/docs/as-code/aml/` or remove if duplicate of existing `reusability-overview`
  - **Files**: `reference/aml/reusability-guide.md` (225 lines)
  - **Follow-up**: Update sidebar, add redirect to `redirects.yml`

- [ ] **Task #3: Trim extend.md to reference-only content**
  - ~~**Issue**: Contains "How AML Extend works" conceptual section with 3-step process, plus "Use cases for AML Extend" section with 6 guide links~~
  - ~~**Action**: Moved to reusability-overview.md~~
  - ~~**Files**: `reference/aml/extend.md` (155 lines)~~
  - **COMPLETED**: See Task #3 above

- [ ] **Task #4: Rename use-cases to "See also" in constant.md and func.md**
  - ~~**Issue**: Has "Use-cases" section with guide links~~
  - ~~**Action**: Renamed to "See also", kept helpful links~~
  - **COMPLETED**: See Task #4 above

- [ ] **Task #5: Tighten func.md conceptual sections**
  - **Issue**: 231 lines with extensive scope/parameter explanations. Mostly good but could be more concise
  - **Action**: Condense conceptual sections while keeping parameter tables
  - **Files**: `reference/aml/func.md` (231 lines)
  - **Note**: This file is actually pretty good, just verbose in places

- [ ] **Task #6: Standardize "Knowledge Checkpoint" boxes in reference files**
  - **Revised approach**: Keep these boxes - they help users understand prerequisites and are common in good reference docs
  - **Action**: Standardize wording across files (query-model.md says "Related docs:" while others say "A grasp of these concepts..."). Verify all links point to foundational concepts.
  - **Files affected**:
    - `reference/aml/field.md`
    - `reference/aml/dataset.md`
    - `reference/aml/dataset-field.md`
    - `reference/aml/dashboard.md`
    - `reference/aml/table-model.md`
    - `reference/aml/query-model.md` (needs wording update)
    - `reference/aml/relationship.mdx`

- [ ] **Task #7: Review and trim other use-cases/guide links from reference files**
  - **Issue**: Several files have "Use cases" or similar sections that link to guides/tutorials
  - **Action**: Audit all `reference/aml/*.md` files for use-case sections and guide links. Remove or move to appropriate locations.
  - **Files to check**: All files in `reference/aml/`

## Files Reviewed

### ✅ Good reference manual style
- `persistence.md` - Clean parameter tables, syntax format, minimal explanation
- `string-interpolation.md` (46 lines) - Concise, syntax-focused
- `if-else.md` (190 lines) - Brief control flow reference
- `types.md` (107 lines) - Type definitions with examples
- `partial.md` (126 lines) - Concise with good examples
- `module.md` (138 lines) - Reasonably concise
- `examples.md` (242 lines) - Quick lookup examples (appropriate for reference)

### ⚠️ Mixed or problematic
- `reusability-guide.md` (225 lines) - **Doesn't belong in reference**
- `model.md` (18 lines → expanded) - **Fixed in Task #2**
- `extend.md` (155 lines) - Too much conceptual content
- `constant.md` (153 lines) - Use-cases section at end
- `func.md` (231 lines) - Good but verbose
- `field.md` (208 lines) - Has Knowledge Checkpoint boxes
- `dataset.md` (218 lines) - Has Knowledge Checkpoint boxes
- `dashboard.md` (143 lines) - Has Knowledge Checkpoint boxes
- `table-model.md` (99 lines) - Has Knowledge Checkpoint boxes

## Reference Manual Conventions

### Should have:
- **Syntax** section with brief definition
- **Parameters** table with names and descriptions
- **Examples** with 2-3 focused code snippets
- Brief introduction (1-2 sentences)
- Links to related reference pages

### Should NOT have:
- Multi-paragraph explanations of "how it works"
- Step-by-step workflows or processes
- "Use cases" sections with guide links
- "Knowledge Checkpoint" dependency boxes
- Extensive conceptual explanations of "why" and "when"

### Good structure template:
```markdown
## Syntax
[Brief syntax definition]

## Parameters
[Table with parameter names and descriptions]

## Examples
[2-3 focused code examples]

## See also
[Links to related reference pages]
```

## Related Work

This cleanup is part of the larger AML/AQL IA reorganization tracked in `README.md`. The main reorganization separated conceptual content from reference material. This task list addresses the remaining conceptual content still embedded in the reference files.

## Next Steps

1. Review and approve task list
2. Execute tasks in order
3. Test build after each change
4. Commit changes with descriptive messages
5. Update this document as tasks complete
