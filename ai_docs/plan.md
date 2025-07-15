# Implementation Plan: Perform AI Queries Documentation

## Step 1: Create the Documentation File
**File**: `/docusaurus/docs/docs/ai/modes/perform-ai-queries.md`

### File Structure:
```markdown
---
title: "Perform AI Queries"
sidebar_label: "Perform AI Queries"
description: "Use AI functions to analyze and enhance your data directly within queries"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

[Full content as detailed below]
```

## Step 2: Update Sidebar Navigation
**File**: `/docusaurus/sidebars.js`
**Location**: Line 503, after "docs/ai/modes/search-docs"
**Change**: Add `"docs/ai/modes/perform-ai-queries",`

## Step 3: Content Implementation

### 3.1 Introduction Section
- Explain AI functions concept (AI applied TO data, not generating queries)
- Platform availability warning (Databricks & Snowflake only)
- Add placeholder for intro video

### 3.2 How It Works Section
- Workflow diagram: Data → AI Function → Enhanced Results
- Explain processing happens in warehouse
- Platform architecture overview

### 3.3 Getting Started Section
- Prerequisites checklist
  - Supported platforms
  - Required permissions
  - Model availability
- First example: Simple sentiment analysis with ai_classify()

### 3.4 AI Functions Table
Create comprehensive table with columns:
- Function name
- Description
- Example usage
- Return type

Include all 4 functions: ai_query, ai_classify, ai_summarize, ai_similarity

### 3.5 Common Use Cases
Three main categories with sub-examples:

1. **Text Analysis & Insights**
   - Customer feedback analysis
   - Support ticket intelligence

2. **Data Enrichment**
   - Product categorization
   - Content analysis

3. **Similarity & Matching**
   - Duplicate detection
   - Recommendation systems

### 3.6 Practical Examples
Three complete examples with full AQL code:

1. **Customer Feedback Dashboard**
   - Model definition with AI dimensions
   - Dashboard with sentiment charts
   - Feature extraction example

2. **Intelligent Product Catalog**
   - Auto-categorization
   - SEO description generation
   - Similarity scoring

3. **Support Ticket Intelligence**
   - Ticket type classification
   - Urgency detection
   - Automated summaries

### 3.7 Best Practices
- Model selection guidelines (size vs accuracy vs cost)
- Performance optimization techniques
- Cost management strategies
- Creating reusable AI dimensions
- Data privacy considerations

### 3.8 Platform-Specific Notes
**Databricks Section:**
- Available models list
- Syntax examples
- Pricing link

**Snowflake Section:**
- Cortex functions overview
- Regional availability
- Syntax examples

### 3.9 Limitations & Considerations
- Technical limitations (token limits, rate limiting)
- Accuracy considerations
- When to use vs alternatives

### 3.10 Next Steps
- Links to AI Functions reference
- Community resources
- Support contact

## Step 4: Code Examples Format

All code examples should use:
```aql
// Comment explaining the example
dimension example_name {
  model: model_name
  type: "text"
  definition: @aql
    ai_function(parameters)
  ;;
}
```

## Step 5: Visual Elements

### Placeholders to add:
1. Intro video: `<VideoPlayer src="[placeholder-for-intro-video]" autoPlay={false} />`
2. Workflow diagram (consider creating simple ASCII or request design)
3. Screenshots of example dashboards (if available)

## Step 6: Cross-References

Link to:
- `/docs/as-code/reference/ai-functions` - For technical reference
- Databricks/Snowflake official docs
- Holistics Community
- Related documentation pages

## Step 7: Quality Checks

Before finalizing:
1. Ensure all AQL syntax is correct
2. Verify platform-specific information is accurate
3. Check all external links work
4. Confirm consistency with existing doc style
5. Test code examples for syntax validity

## Step 8: Future Enhancements

Consider adding later:
- Real demo videos showing AI functions in action
- More industry-specific examples
- Performance benchmarks
- Cost calculator or estimation guide
- Integration with other Holistics features

## Implementation Notes

- Keep language clear and accessible for business users
- Balance technical accuracy with practical usability
- Use plenty of examples to illustrate concepts
- Emphasize the value proposition early
- Make it easy to get started with copy-paste examples