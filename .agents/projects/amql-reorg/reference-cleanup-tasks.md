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

- [x] **Task #1: Move reusability-guide.md out of /reference/aml**
  - **Status**: Completed 2026-05-15
  - **What was done**: Moved from /reference/aml/ to /as-code/aml/. Updated sidebar, added redirect, fixed all internal links.
  - **Commit**: `docs(aml): move reusability-guide out of reference`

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

- [x] **Task #6: Standardize "Knowledge Checkpoint" boxes in reference files**
  - **Status**: Completed 2026-05-15
  - **What was done**: Standardized wording across all Knowledge Checkpoint boxes. Fixed query-model.md ("Related docs:" → standard wording) and dataset-field.md ("This documentation assumes..." → standard wording).
  - **Commit**: `docs(aml): standardize Knowledge Checkpoint box wording`

### 🔴 Pending

- [ ] **Task #1: Move reusability-guide.md out of /reference/aml**
  - ~~**Issue**: Process guide, not reference~~
  - ~~**Action**: Moved to /as-code/aml/~~
  - **COMPLETED**: See Task #1 above

- [ ] **Task #3: Trim extend.md to reference-only content**
  - ~~**Issue**: Contains "How AML Extend works" conceptual section with 3-step process, plus "Use cases for AML Extend" section with 6 guide links~~
  - ~~**Action**: Moved to reusability-overview.md~~
  - ~~**Files**: `reference/aml/extend.md` (155 lines)~~
  - **COMPLETED**: See Task #3 above

- [ ] **Task #4: Rename use-cases to "See also" in constant.md and func.md**
  - ~~**Issue**: Has "Use-cases" section with guide links~~
  - ~~**Action**: Renamed to "See also", kept helpful links~~
  - **COMPLETED**: See Task #4 above

- [x] **Task #5: Tighten func.md conceptual sections**
  - **Status**: Deleted - no changes needed
  - **Reason**: After review, the detailed parameter and scope explanations are appropriate for a function reference. The file is fine as-is.

- [ ] **Task #6: Standardize "Knowledge Checkpoint" boxes in reference files**
  - ~~**Revised approach**: Keep these boxes, standardize wording~~
  - ~~**Action**: Fixed query-model.md and dataset-field.md~~
  - **COMPLETED**: See Task #6 above

- [x] **Task #7: Review and trim other use-cases/guide links from reference files**
  - **Status**: Completed 2026-05-15 - No changes needed
  - **What was found**: Reviewed all 22 reference/aml files. All problematic use-case sections were already handled in Tasks #3 and #4. Remaining links (6-8 per file) are appropriate contextual references:
    - Knowledge Checkpoint boxes pointing to foundational concepts
    - Parameter table descriptions with "Learn more" links
    - Brief inline references to related concepts
    - No excessive tutorial-style content found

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
