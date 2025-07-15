# Active Context: Perform AI Queries Documentation

## Background
The team has recently added AI functions capability to Holistics, documented in `/docusaurus/docs/as-code/reference/ai-functions.md`. These functions (ai_query, ai_classify, ai_summarize, ai_similarity) are available on Databricks and Snowflake platforms.

## Current State
- **AI Functions Reference Page**: Already created at `@docusaurus/docs/as-code/reference/ai-functions.md`
- **AI Documentation Section**: Located in sidebar at lines 496-504 in `@docusaurus/sidebars.js`
- **Existing AI Mode Pages**: 
  - `explore-data.md` - Using AI to generate queries through natural language
  - `search-docs.md` - AI-powered documentation search

## Task Overview
Create a new documentation page "Perform AI queries" that explains how to use AI functions to analyze and enhance data directly within queries. This is different from the "Explore Data" mode which uses AI to generate queries.

## Reference Material
- **Sigma's Approach**: https://help.sigmacomputing.com/docs/perform-ai-queries
  - Shows how to run AI functions directly on data columns
  - Demonstrates various use cases like sentiment analysis, classification
  - Platform-specific examples for different warehouses

## Key Requirements
1. Must follow the same structure as existing AI mode pages
2. Should include a comprehensive table of all AI functions
3. Focus on applying AI TO data (not using AI to write queries)
4. Include platform-specific guidance for Databricks and Snowflake
5. Provide multiple practical examples with AQL code
6. Cover best practices, limitations, and cost considerations

## Technical Context
- **Location**: New file at `/docusaurus/docs/docs/ai/modes/perform-ai-queries.md`
- **Sidebar Update**: Add entry after "search-docs" in the AI section
- **Style Guide**: Follow existing Holistics documentation patterns
  - Use VideoPlayer component for demos
  - Include warning/info boxes for important notes
  - Provide AQL code examples with syntax highlighting
  - Structure with clear headings and subsections

## Differentiation from Existing Pages
- **vs Explore Data**: That page is about using AI to generate queries; this is about using AI functions within queries
- **vs AI Functions Reference**: Reference is technical syntax; this is practical usage guide with examples
- **vs Architecture**: Architecture explains how Holistics AI works; this explains how to use AI functions

## Content Priorities
1. Clear introduction explaining the concept
2. Comprehensive AI functions table early in the document
3. Practical examples that users can adapt
4. Platform-specific guidance for implementation
5. Best practices for performance and cost optimization