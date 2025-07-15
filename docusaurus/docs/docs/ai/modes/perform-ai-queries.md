---
title: "Perform AI Queries"
sidebar_label: "Perform AI Queries"
description: "Use AI functions to analyze and enhance your data directly within queries"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

## Introduction

With **Perform AI Queries**, you can leverage the power of large language models directly within your data analysis workflow. Unlike conversational AI that helps you write queries, AI functions apply artificial intelligence directly to your data columns—enabling advanced text analysis, classification, and content generation at scale.

Whether you're analyzing customer sentiment, categorizing support tickets, or extracting insights from unstructured text, AI functions transform raw data into actionable intelligence without leaving your analytics platform.

:::warning Platform Availability
AI functions are **only available on Databricks and Snowflake** data platforms. These functions leverage the native AI capabilities provided by these platforms and are not supported on other database systems.
:::

## How it works

### The AI function workflow

AI functions operate directly within your data warehouse, processing your data where it lives:

1. **Select your data**: Choose columns containing text or data you want to analyze
2. **Apply AI functions**: Use functions like `ai_classify()`, `ai_summarize()`, or `ai_query()`
3. **Process at scale**: The AI model runs on your warehouse, analyzing thousands of rows efficiently
4. **Get enriched results**: Receive structured outputs like categories, sentiment scores, or summaries

### Platform architecture

```
Your Data → AI Function (in AQL) → Warehouse AI Service → Enhanced Results
                                         ↓
                              (Databricks AI / Snowflake Cortex)
```

The AI processing happens entirely within your secure data warehouse environment, ensuring data privacy and compliance.

## Getting started

### Prerequisites

Before using AI functions, ensure you have:

1. **Supported data platform**
   - Databricks with AI Functions enabled
   - Snowflake with Cortex functions available
   
2. **Required permissions**
   - Database user must have permissions to execute AI functions
   - Holistics connection must have "Can use AI functions" enabled
   - Your workspace admin must enable AI features

3. **Model availability**
   - Check which models are available in your region
   - Verify pricing for your chosen models
   - Understand token limits and processing constraints

### Your first AI query

Let's start with a simple sentiment analysis on customer reviews:

```aql
// Analyze sentiment of customer feedback
dimension feedback_sentiment {
  model: reviews
  type: "text"
  definition: @aql
    ai_classify(reviews.comment, 'positive', 'negative', 'neutral')
  ;;
}
```

This will classify each review as positive, negative, or neutral using AI.

## Available AI functions

Here's a comprehensive overview of all AI functions available in Holistics:

| Function | Description | Example Usage | Return Type |
|----------|-------------|---------------|-------------|
| **ai_query()** | Query an AI model with custom prompts | `ai_query('gpt-4', 'Summarize this review: ' \|\| comment)` | Text |
| **ai_classify()** | Classify text into predefined categories | `ai_classify(ticket_text, 'bug', 'feature', 'question')` | Text (category) |
| **ai_summarize()** | Generate concise summaries of long text | `ai_summarize(article_content)` | Text |
| **ai_similarity()** | Calculate semantic similarity between texts | `ai_similarity(product_desc1, product_desc2)` | Number (0-1) |

### Function details

#### ai_query(model, prompt)
- **Purpose**: Send custom prompts to AI models for flexible text generation
- **Models**: Platform-specific (e.g., 'gpt-4', 'llama-3', 'claude')
- **Best for**: Complex analysis, custom extraction, creative generation

#### ai_classify(text, ...categories)
- **Purpose**: Categorize text into predefined buckets
- **Categories**: 2-10 categories recommended for best accuracy
- **Best for**: Sentiment analysis, topic classification, priority assignment

#### ai_summarize(content)
- **Purpose**: Condense long text into key points
- **Length**: Typically reduces to 20-30% of original
- **Best for**: Report summaries, ticket overview, article abstracts

#### ai_similarity(text1, text2)
- **Purpose**: Measure semantic similarity between texts
- **Scale**: 0 (completely different) to 1 (identical meaning)
- **Best for**: Duplicate detection, content matching, recommendation systems

## Common use cases

### Text Analysis & Insights

**Customer Feedback Analysis**
- Automatically categorize thousands of reviews by sentiment
- Extract common themes and pain points
- Track sentiment trends over time
- Generate executive summaries of feedback clusters

```aql
// Create a comprehensive feedback analysis
dimension sentiment_category {
  model: feedback
  type: "text"
  definition: @aql 
    ai_classify(feedback.comment, 'very positive', 'positive', 'neutral', 'negative', 'very negative')
  ;;
}

dimension feedback_summary {
  model: feedback
  type: "text"
  definition: @aql
    ai_summarize(feedback.comment)
  ;;
}
```

**Support Ticket Intelligence**
- Classify tickets by type (bug, feature request, question)
- Extract priority indicators from ticket text
- Summarize long conversation threads
- Identify similar or duplicate issues

### Data Enrichment

**Product Categorization**
- Auto-categorize products based on descriptions
- Generate SEO-friendly product summaries
- Identify product attributes from unstructured text
- Create dynamic product tags

```aql
// Enrich product data with AI
dimension product_category {
  model: products
  type: "text"
  definition: @aql
    ai_classify(
      products.description, 
      'Electronics', 'Clothing', 'Home & Garden', 
      'Sports', 'Books', 'Other'
    )
  ;;
}

dimension key_features {
  model: products
  type: "text"
  definition: @aql
    ai_query(
      'gpt-4',
      'Extract 3 key features from this product description as a comma-separated list: ' || products.description
    )
  ;;
}
```

**Content Analysis**
- Summarize articles or documents
- Extract key entities (people, places, organizations)
- Identify content topics and themes
- Generate content tags automatically

### Similarity & Matching

**Duplicate Detection**
- Find similar support tickets to reduce redundancy
- Identify potential duplicate customer accounts
- Match products across different catalogs
- Detect plagiarism or content reuse

```aql
// Find similar items
dimension similarity_score {
  model: products
  type: "number"
  definition: @aql
    ai_similarity(products.description, products.competitor_description)
  ;;
}
```

**Recommendation Systems**
- Find products similar to customer preferences
- Match job seekers with relevant positions
- Suggest related articles or content
- Group similar customer feedback

## Practical examples

### Example 1: Comprehensive Customer Feedback Dashboard

**Scenario**: Analyze customer reviews to understand sentiment and extract actionable insights.

```aql
// 1. Define the review model with AI enhancements
Model enhanced_reviews {
  type: 'table'
  table_name: 'customer_reviews'
  
  dimension review_text {
    type: 'text'
    definition: 'review_text'
  }
  
  dimension sentiment {
    type: 'text'
    definition: @aql
      ai_classify(review_text, 'positive', 'negative', 'neutral')
    ;;
  }
  
  dimension sentiment_score {
    type: 'number'
    definition: @aql
      case(
        when: sentiment == 'positive', then: 1,
        when: sentiment == 'neutral', then: 0,
        when: sentiment == 'negative', then: -1
      )
    ;;
  }
  
  dimension review_summary {
    type: 'text'
    definition: @aql
      ai_summarize(review_text)
    ;;
  }
  
  dimension mentioned_features {
    type: 'text'
    definition: @aql
      ai_query(
        'gpt-4',
        'List product features mentioned in this review (comma-separated): ' || review_text
      )
    ;;
  }
  
  metric avg_sentiment_score {
    type: 'average'
    definition: @aql avg(sentiment_score) ;;
  }
  
  metric review_count {
    type: 'count'
    definition: @aql count(review_id) ;;
  }
}

// 2. Create a dashboard to visualize insights
Dashboard customer_sentiment_analysis {
  title: 'Customer Sentiment Analysis'
  
  // Overall sentiment distribution
  chart sentiment_breakdown {
    type: 'pie'
    query: @aql
      enhanced_reviews
      | select(sentiment, review_count)
      | group(sentiment)
    ;;
  }
  
  // Sentiment trend over time
  chart sentiment_trend {
    type: 'line'
    query: @aql
      enhanced_reviews
      | select(review_date.month, avg_sentiment_score)
      | group(review_date.month)
    ;;
  }
  
  // Top mentioned features
  chart feature_mentions {
    type: 'bar'
    query: @aql
      enhanced_reviews
      | select(mentioned_features, review_count)
      | group(mentioned_features)
      | order(review_count desc)
      | limit(10)
    ;;
  }
}
```

### Example 2: Intelligent Product Catalog

**Scenario**: Enhance product data with AI-generated categories and attributes.

```aql
Model smart_products {
  type: 'table'
  table_name: 'products'
  
  dimension name {
    type: 'text'
    definition: 'product_name'
  }
  
  dimension description {
    type: 'text'
    definition: 'product_description'
  }
  
  // Auto-categorize products
  dimension ai_category {
    type: 'text'
    definition: @aql
      ai_classify(
        description,
        'Electronics & Tech',
        'Fashion & Apparel',
        'Home & Living',
        'Sports & Outdoors',
        'Beauty & Health',
        'Books & Media',
        'Toys & Games',
        'Food & Beverages'
      )
    ;;
  }
  
  // Generate SEO description
  dimension seo_description {
    type: 'text'
    definition: @aql
      ai_query(
        'gpt-4',
        'Write a 50-word SEO-optimized description for: ' || name || '. ' || description
      )
    ;;
  }
  
  // Extract key attributes
  dimension product_attributes {
    type: 'text'
    definition: @aql
      ai_query(
        'gpt-4',
        'Extract key attributes (size, color, material, etc.) as JSON from: ' || description
      )
    ;;
  }
  
  // Find similar products (self-join example)
  dimension similarity_to_featured {
    type: 'number'
    definition: @aql
      ai_similarity(description, '${featured_product_description}')
    ;;
  }
}
```

### Example 3: Support Ticket Intelligence System

**Scenario**: Automatically triage and analyze support tickets.

```aql
Model intelligent_tickets {
  type: 'table'
  table_name: 'support_tickets'
  
  dimension ticket_content {
    type: 'text'
    definition: 'ticket_description'
  }
  
  // Classify ticket type
  dimension ticket_type {
    type: 'text'
    definition: @aql
      ai_classify(
        ticket_content,
        'bug',
        'feature_request',
        'how_to_question',
        'account_issue',
        'performance_problem'
      )
    ;;
  }
  
  // Determine urgency
  dimension urgency_level {
    type: 'text'
    definition: @aql
      ai_classify(
        ticket_content,
        'critical - system down',
        'high - major issue',
        'medium - workflow blocked',
        'low - minor inconvenience'
      )
    ;;
  }
  
  // Generate summary for agents
  dimension ticket_summary {
    type: 'text'
    definition: @aql
      ai_summarize(ticket_content)
    ;;
  }
  
  // Extract affected features
  dimension affected_features {
    type: 'text'
    definition: @aql
      ai_query(
        'gpt-4',
        'List the product features or components mentioned in this ticket: ' || ticket_content
      )
    ;;
  }
  
  // Suggest resolution
  dimension suggested_resolution {
    type: 'text'
    definition: @aql
      ai_query(
        'gpt-4',
        'Based on this issue, suggest a brief resolution approach: ' || ticket_summary
      )
    ;;
  }
}
```

## Best practices

### Model selection guidelines

**Choosing the right model**
- **For classification**: Use smaller, faster models (Llama 7B, GPT-3.5)
- **For complex analysis**: Use larger models (GPT-4, Llama 70B, Claude)
- **For summaries**: Medium models often suffice (Llama 13B, GPT-3.5)
- **For similarity**: Use embedding models when available

**Model performance considerations**
- Smaller models: Faster, cheaper, good for simple tasks
- Larger models: More accurate, better reasoning, higher cost
- Test with sample data before processing large datasets

### Performance optimization

**Query efficiency**
- Process data in batches during off-peak hours
- Cache AI results in derived tables for frequently accessed data
- Use filters to limit rows processed by AI functions
- Consider sampling for initial analysis

```aql
// Example: Process only recent data
dimension sentiment_recent {
  model: reviews
  type: "text"
  definition: @aql
    case(
      when: reviews.created_date > current_date - 7,
      then: ai_classify(reviews.comment, 'positive', 'negative'),
      else: 'not_analyzed'
    )
  ;;
}
```

**Cost management**
- Monitor token usage in your warehouse billing
- Set up alerts for unexpected AI processing costs
- Use sampling for exploratory analysis
- Implement result caching strategies

### Creating reusable AI-powered dimensions

**Design patterns**
1. **Standardized categories**: Define consistent classification schemes
2. **Composable logic**: Build complex analysis from simple AI functions
3. **Fallback handling**: Provide defaults when AI processing fails
4. **Metadata enrichment**: Add AI insights as new dimensions

```aql
// Reusable customer insight dimension
dimension customer_insight {
  model: customers
  type: "text"
  label: "AI Customer Insight"
  description: "AI-generated insight based on customer behavior"
  
  definition: @aql
    case(
      when: total_purchases > 1000,
      then: ai_query('gpt-4', 'Describe a high-value customer who ' || recent_behavior),
      when: total_purchases > 100,
      then: ai_query('gpt-4', 'Describe a regular customer who ' || recent_behavior),
      else: 'New customer'
    )
  ;;
}
```

### Data privacy considerations

**Security best practices**
- AI functions process data within your warehouse
- No data leaves your secure environment
- Follow your organization's data classification policies
- Avoid processing PII unless necessary and permitted

**Compliance notes**
- Check warehouse AI service compliance certifications
- Understand data residency for AI processing
- Document AI usage for audit trails
- Implement access controls on AI-enhanced fields

## Platform-specific notes

### Databricks

**Available models**
- Meta Llama family (7B, 13B, 70B)
- DBRX models
- Custom fine-tuned models
- See [Databricks AI Functions documentation](https://docs.databricks.com/en/sql/language-manual/functions/ai_query.html)

**Syntax example**
```aql
dimension databricks_analysis {
  model: data
  type: "text"
  definition: @aql
    ai_query('databricks-meta-llama-3-70b-instruct', prompt_text)
  ;;
}
```

**Cost considerations**
- Pricing based on tokens processed
- Varies by model size and complexity
- Check [Databricks pricing page](https://docs.databricks.com/en/sql/language-manual/functions/ai_query#usage-and-pricing)

### Snowflake

**Cortex functions**
- Complete (various models including GPT, Claude, Llama, Mistral)
- Summarize (built-in summarization)
- Classify (built-in classification)
- Sentiment (built-in sentiment analysis)
- See [Snowflake Cortex documentation](https://docs.snowflake.com/en/user-guide/ml-functions)

**Syntax example**
```aql
dimension snowflake_analysis {
  model: data
  type: "text"
  definition: @aql
    ai_query('snowflake.cortex.complete', json_object(
      'model': 'gpt-4',
      'prompt': prompt_text
    ))
  ;;
}
```

**Regional availability**
- Check Cortex availability in your Snowflake region
- Some models may have limited regional support
- Consult your Snowflake account team for access

## Limitations & considerations

### Technical limitations

**Processing constraints**
- Token limits per request (typically 4K-32K depending on model)
- Rate limiting may apply for high-volume processing
- Timeout limits for long-running AI operations
- Batch size restrictions for bulk processing

**Accuracy considerations**
- AI models may produce inconsistent results
- Classification accuracy varies by use case
- Summaries may miss nuanced information
- Always validate AI outputs for critical decisions

### When to use AI functions vs. other approaches

**Use AI functions when you need to:**
- Analyze unstructured text at scale
- Add intelligence to existing data
- Automate content classification
- Generate insights from textual data

**Consider alternatives when:**
- Dealing with structured, numerical data
- Requiring 100% deterministic results
- Processing extremely large datasets (millions of rows)
- Working with sensitive data requiring strict compliance

## Next steps

- Explore the [AI Functions Reference](/docs/as-code/reference/ai-functions) for detailed syntax
- Try the example notebooks in your workspace
- Join the [Holistics Community](https://community.holistics.io) to share use cases
- Contact support for help with specific implementations