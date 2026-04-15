---
title: "Documentation Review Guide for LLMs"
description: "A comprehensive guide for LLMs to review and maintain Holistics documentation quality"
sidebar_label: "Documentation Review Guide"
---

# Documentation Review Guide for LLMs

This guide provides comprehensive standards and best practices for LLMs to review and maintain Holistics documentation quality. It covers writing style, structure, technical accuracy, and user experience considerations.

## Table of Contents

1. [Documentation Philosophy](#documentation-philosophy)
2. [Writing Style & Tone](#writing-style--tone)
3. [Document Structure & Organization](#document-structure--organization)
4. [Technical Content Standards](#technical-content-standards)
5. [Code Examples & Syntax](#code-examples--syntax)
6. [Visual Elements & Media](#visual-elements--media)
7. [Metadata & Frontmatter](#metadata--frontmatter)
8. [Review Checklist](#review-checklist)
9. [Common Issues to Avoid](#common-issues-to-avoid)
10. [Quality Assurance Process](#quality-assurance-process)

## Documentation Philosophy

### Core Principles

Holistics documentation follows these foundational principles:

1. **Self-Service Focus**: Enable users to get business data without bothering technical teams
2. **Analytics as Code**: Promote declarative, version-controlled analytics development
3. **Centralized Definition, Decentralized Access**: Centralize business logic while enabling self-service exploration
4. **Short Feedback Loops**: Provide immediate validation and error detection
5. **Reliability Through Codification**: Ensure reproducible, trackable data processes

### Target Audience

- **Primary**: Data analysts, analytics engineers, and data teams
- **Secondary**: Business users performing self-service analytics
- **Tertiary**: Developers integrating with Holistics APIs

## Writing Style & Tone

### Tone Guidelines

- **Professional yet approachable**: Technical but not intimidating
- **Solution-oriented**: Focus on solving user problems
- **Clear and concise**: Avoid unnecessary jargon
- **Encouraging**: Support user experimentation and learning

### Language Standards

#### Do's
- Use active voice ("Create a model" not "A model is created")
- Write in present tense for current features
- Use second person ("you") to address readers directly
- Include practical examples and use cases
- Explain the "why" behind recommendations

#### Don'ts
- Avoid passive voice constructions
- Don't use future tense for existing features
- Avoid overly technical jargon without explanation
- Don't assume prior knowledge of specific tools

### Voice Examples

**Good:**
> "Create a custom dimension to categorize your budget data into meaningful ranges. This helps business users understand spending patterns without needing to interpret raw numbers."

**Avoid:**
> "Custom dimensions are created to categorize budget data. The categorization helps with pattern recognition."

## Document Structure & Organization

### Standard Document Flow

1. **Introduction** (1-2 paragraphs)
   - What the feature/concept is
   - Why it's useful
   - Brief overview of what the document covers

2. **Prerequisites/Knowledge Checkpoint** (if applicable)
   - Required background knowledge
   - Related concepts to understand first

3. **Main Content** (organized by logical flow)
   - Step-by-step instructions
   - Examples and use cases
   - Configuration options

4. **Examples** (practical implementations)
   - Real-world scenarios
   - Code samples
   - Screenshots or videos

5. **Best Practices** (recommendations)
   - Performance considerations
   - Security implications
   - Maintenance tips

6. **Troubleshooting** (common issues)
   - Error messages and solutions
   - Debugging steps
   - Support resources

### Heading Hierarchy

- **H1**: Document title (in frontmatter)
- **H2**: Major sections (Introduction, Examples, etc.)
- **H3**: Subsections within major topics
- **H4**: Specific details or steps
- **H5+**: Avoid unless absolutely necessary

### Content Organization Patterns

#### Tutorial Documents
- Clear step-by-step progression
- Prerequisites clearly stated
- Expected outcomes defined
- Troubleshooting section included

#### Reference Documents
- Comprehensive parameter listings
- Syntax examples
- Configuration options
- Related concepts linked

#### Guide Documents
- Problem-solution format
- Multiple approaches when applicable
- Real-world use cases
- Performance considerations

## Technical Content Standards

### Accuracy Requirements

1. **Feature Status**: Always verify if features are available in current versions
2. **API Compatibility**: Check API version compatibility
3. **Syntax Validation**: Ensure code examples are syntactically correct
4. **Screenshot Currency**: Verify UI elements match current version

### Technical Writing Standards

#### Code References
- Use consistent formatting for code elements
- Reference specific versions when applicable
- Include error handling in examples
- Provide complete, runnable examples

#### Terminology Consistency
- Use official Holistics terminology
- Define acronyms on first use
- Maintain consistent naming conventions
- Cross-reference related concepts

#### Version Information
- Clearly indicate version-specific features
- Mark deprecated functionality
- Provide migration guidance
- Include version compatibility notes

### Example Quality Standards

#### Good Example
```sql
-- Calculate monthly recurring revenue with proper date handling
SELECT 
  DATE_TRUNC('month', {{ #orders.created_at }}) as month,
  SUM({{ #orders.amount }}) as mrr
FROM {{ #orders }}
WHERE {{ #orders.status }} = 'active'
GROUP BY 1
ORDER BY 1
```

#### Poor Example
```sql
SELECT month, sum(amount) as mrr FROM orders
```

## Code Examples & Syntax

### Code Block Standards

#### AML Code Examples
```aml
Model user_metrics {
  label: "User Metrics"
  description: "Key user engagement metrics"
  
  dimension user_id {
    label: "User ID"
    type: "number"
    definition: @sql {{ #users.id }};;
  }
  
  measure total_users {
    label: "Total Users"
    type: "number"
    definition: @sql COUNT({{ #users.id }}) ;;
  }
}
```

#### SQL Code Examples
```sql
-- Always include comments explaining complex logic
SELECT 
  {{ #users.id }},
  {{ #users.email }},
  COUNT({{ #orders.id }}) as order_count
FROM {{ #users }}
LEFT JOIN {{ #orders }} ON {{ #users.id }} = {{ #orders.user_id }}
GROUP BY 1, 2
```

### Code Quality Checklist

- [ ] Syntax is correct for the specified language
- [ ] Examples are complete and runnable
- [ ] Comments explain complex logic
- [ ] Variable names are descriptive
- [ ] Error handling is included where appropriate
- [ ] Performance considerations are noted

## Visual Elements & Media

### Screenshot Standards

#### Quality Requirements
- High resolution (minimum 1200px width)
- Clear, readable text
- Relevant UI elements highlighted
- Consistent styling across documentation

#### Annotation Guidelines
- Use arrows or boxes to highlight important elements
- Include step numbers for multi-step processes
- Add descriptive captions
- Ensure accessibility with alt text

### Video Content

#### Video Standards
- Clear audio quality
- Appropriate length (2-5 minutes for tutorials)
- Include captions or transcripts
- Show complete workflows

#### Video Integration
```markdown
<VideoPlayer src="https://cdn.holistics.io/docs/tutorials/example.mp4" />
```

### Image Integration

#### Standard Format
```markdown
<img alt="Descriptive alt text" title="Optional title" src="https://cdn.holistics.io/docs/path/to/image.png" width="800" height="600" />
```

#### Alt Text Guidelines
- Describe what the image shows
- Include context about the action being performed
- Mention any important UI elements
- Keep under 125 characters when possible

## Metadata & Frontmatter

### Required Frontmatter Fields

```yaml
---
title: "Descriptive Title"
description: "Brief description for search and preview"
sidebar_label: "Navigation Label"
slug: "/docs/section/page"
---
```

### Optional Frontmatter Fields

```yaml
---
image: "https://cdn.holistics.io/docs/feature-thumbnail.png"
toc_max_heading_level: 3
hide_table_of_contents: true
pagination_next: "next-page"
pagination_prev: "previous-page"
---
```

### Frontmatter Standards

#### Title Guidelines
- Use sentence casing for titles inside the document (h1, h2, h3)
- Use title casing for the sidebar title
- Be specific and descriptive
- Include key functionality
- Keep under 60 characters

#### Description Guidelines
- Summarize the main benefit or purpose
- Include primary use case
- Use action-oriented language
- Keep under 160 characters

#### Slug Guidelines
- Use lowercase with hyphens
- Follow logical hierarchy
- Be consistent with existing patterns
- Avoid special characters

**Exception — Release notes:** Slugs in `/docusaurus/release-notes/` use the feature name only (e.g., `slug: feature-name`), without the date prefix. The older pattern `yyyy-mm-feature-name` is deprecated — do not flag existing files using it, but new release notes should follow the `feature-name` convention.

## Review Checklist

### Content Review

- [ ] **Accuracy**: All technical information is correct and current
- [ ] **Completeness**: All necessary information is included
- [ ] **Clarity**: Instructions are clear and unambiguous
- [ ] **Consistency**: Terminology and formatting are consistent
- [ ] **Relevance**: Content addresses user needs and use cases

### Structure Review

- [ ] **Organization**: Information flows logically
- [ ] **Navigation**: Clear headings and subheadings
- [ ] **Linking**: Related content is properly linked
- [ ] **Metadata**: Frontmatter is complete and accurate
- [ ] **Accessibility**: Alt text and descriptions are included

### Technical Review

- [ ] **Code Examples**: Syntax is correct and complete
- [ ] **Screenshots**: UI elements match current version
- [ ] **Links**: All internal and external links work
- [ ] **Version Info**: Version-specific information is accurate
- [ ] **API References**: API examples are current and functional

### User Experience Review

- [ ] **Readability**: Content is easy to understand
- [ ] **Actionable**: Users can follow instructions successfully
- [ ] **Comprehensive**: All edge cases and alternatives covered
- [ ] **Troubleshooting**: Common issues and solutions included
- [ ] **Progressive**: Information builds logically from basic to advanced

## Common Issues to Avoid

### Content Issues

1. **Outdated Information**
   - Feature descriptions that don't match current UI
   - API examples using deprecated endpoints
   - Screenshots from older versions

2. **Incomplete Examples**
   - Code snippets that won't run as-is
   - Missing configuration steps
   - Incomplete error handling

3. **Assumed Knowledge**
   - Skipping prerequisite steps
   - Using undefined acronyms
   - Referencing concepts without explanation

### Structural Issues

1. **Poor Organization**
   - Information scattered across sections
   - Unclear progression from basic to advanced
   - Missing logical flow

2. **Inconsistent Formatting**
   - Inconsistent heading styles
   - Mixed code block formatting
   - Inconsistent terminology

3. **Navigation Problems**
   - Broken internal links
   - Missing cross-references
   - Unclear document relationships

### Technical Issues

1. **Code Quality**
   - Syntax errors in examples
   - Incomplete parameter lists
   - Missing error handling

2. **Version Conflicts**
   - Features not available in current version
   - Deprecated functionality without migration path
   - Incompatible API versions

3. **Performance Issues**
   - Examples that don't scale
   - Missing optimization guidance
   - Resource-intensive operations without warnings

## Quality Assurance Process

### Pre-Review Preparation

1. **Understand Context**
   - Review related documentation
   - Understand target audience
   - Identify key use cases

2. **Verify Technical Accuracy**
   - Test code examples
   - Verify feature availability
   - Check API compatibility

3. **Assess User Impact**
   - Consider user workflows
   - Identify potential confusion points
   - Plan for edge cases

### Review Process

1. **Content Review** (30%)
   - Technical accuracy
   - Completeness
   - Clarity and readability

2. **Structure Review** (25%)
   - Organization and flow
   - Navigation and linking
   - Consistency

3. **Technical Review** (25%)
   - Code examples
   - Screenshots and media
   - API references

4. **User Experience Review** (20%)
   - Actionability
   - Troubleshooting
   - Progressive disclosure

### Post-Review Actions

1. **Document Issues**
   - Create detailed feedback
   - Suggest specific improvements
   - Prioritize by impact

2. **Follow Up**
   - Verify fixes are implemented
   - Test updated content
   - Ensure consistency across related docs

3. **Continuous Improvement**
   - Update review guidelines based on findings
   - Share best practices with team
   - Maintain quality standards

---

## Conclusion

This guide provides a comprehensive framework for LLMs to review Holistics documentation effectively. By following these standards and processes, we ensure that our documentation remains accurate, helpful, and user-friendly while supporting Holistics' mission of enabling self-service analytics across organizations.

Remember: Good documentation is not just about being technically correct—it's about helping users succeed with their analytics goals efficiently and confidently. 
