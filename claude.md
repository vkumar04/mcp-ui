# Claude AI Integration Documentation

This document describes how AI powers the product recommendation engine in this application.

## Overview

This app uses OpenAI's GPT-4 to provide intelligent, context-aware product recommendations. The AI considers multiple factors including vehicle fitment, user preferences, product specifications, and usage patterns to recommend the most suitable products.

## Architecture

### AI Flow

```
User Input → Vehicle Detection → Fitment Lookup → AI Analysis → Product Recommendations
```

1. **User Input Collection**
   - Natural language query (e.g., "I need performance tires")
   - Vehicle information (e.g., "BMW E46 M3")
   - Additional preferences (e.g., "Budget-friendly")

2. **Pre-Processing**
   - Extract vehicle make and model
   - Detect fitment style keywords (mild, aggressive, bagged)
   - Look up correct wheel fitment from database
   - Filter product catalog to matching sizes

3. **AI Recommendation Engine**
   - Send query + context to OpenAI GPT-4
   - AI evaluates products based on:
     - Vehicle compatibility
     - Fitment specifications
     - User requirements
     - Product ratings and reviews
     - Seasonal considerations
     - Value for money

4. **Response Processing**
   - Parse AI recommendations
   - Retrieve full product details
   - Generate reasoning explanation
   - Display results to user

## Key Files

### `/lib/ai/recommendations.ts`

Main AI integration logic:

```typescript
export async function getProductRecommendations(
  request: RecommendationRequest
): Promise<RecommendationResponse>
```

**Features:**
- Vehicle fitment detection and filtering
- Fitment style detection (mild/aggressive/bagged)
- OpenAI API integration
- Fallback logic for API failures
- JSON response parsing

### `/app/api/recommendations/route.ts`

API endpoint that:
- Accepts POST requests with query and user details
- Calls the AI recommendation function
- Returns recommendations with reasoning

### `/lib/data/vehicle-fitment.ts`

Vehicle fitment database with:
- 80+ vehicle configurations
- Make/model mappings
- Fitment options (mild drop, aggressive, bagged)
- Helper functions for fitment lookup

## AI Prompt Engineering

### System Prompt

The system prompt establishes the AI's role and considerations:

```
You are a helpful product recommendation assistant specializing in automotive products.
Consider:
- User's specific requirements (vehicle type, budget, usage patterns)
- Product specifications and features
- Correct wheel and tire fitment for the vehicle
- Value for money
- User ratings and reviews
- Seasonal considerations
- Fitment style preferences
```

When a vehicle is provided, the prompt is enhanced with:
```
IMPORTANT: Recommended wheel size for [Make] [Model]: [Size]
Only recommend products that match this fitment.
```

### Response Format

The AI returns structured JSON:

```json
{
  "recommendedProductIds": ["tire-18x9.5-1", "tire-18x9.5-2", "tire-18x9.5-3"],
  "reasoning": "Based on your BMW E46 M3, these performance tires in 18x9.5 +22 fitment provide the perfect balance of grip and comfort for your aggressive setup..."
}
```

## Fitment Style Detection

The system intelligently detects fitment preferences from natural language:

| Keywords | Detected Style | Wheel Fitment |
|----------|---------------|---------------|
| "mild", "daily", "comfort" | Mild Drop | 18x8.5 +35 |
| "aggressive", "low", "stance" | Aggressive | 18x9.5 +22 |
| "bagged", "slammed", "air" | Bagged/Extreme | 18x10.5 +12 |

## Customization Guide

### Adding New Product Categories

1. **Update `detectCategory()` function:**
```typescript
function detectCategory(query: string): string {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('tire') || lowerQuery.includes('wheel')) {
    return 'tires';
  }

  // Add your new category
  if (lowerQuery.includes('brake') || lowerQuery.includes('rotor')) {
    return 'brakes';
  }

  return 'all';
}
```

2. **Update system prompt** to include new considerations

3. **Add products** with relevant specifications

### Customizing AI Behavior

Edit the system prompt in `/lib/ai/recommendations.ts`:

```typescript
const systemPrompt = `You are a helpful product recommendation assistant...

Consider factors like:
- Your custom factor 1
- Your custom factor 2
- etc.

${vehicleFitmentInfo ? `IMPORTANT: ${vehicleFitmentInfo}` : ''}

Return your response as JSON...`;
```

### Adding Vehicle Fitment Data

Add entries to `/lib/data/vehicle-fitment.ts`:

```typescript
export const vehicleFitmentData: VehicleFitment[] = [
  // ... existing data
  {
    make: "MAZDA",
    model: "RX8",
    fitmentOptions: {
      mildDrop: "18x8.5 +35",
      aggressive: "18x9.5 +22",
      bagged: "18x10.5 +12"
    }
  },
];
```

### Adjusting AI Temperature

Control response creativity in the OpenAI call:

```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4o',
  temperature: 0.7, // 0.0 = deterministic, 1.0 = creative
  // ...
});
```

- **Lower (0.0-0.3)**: More consistent, factual recommendations
- **Medium (0.4-0.7)**: Balanced creativity and consistency
- **Higher (0.8-1.0)**: More varied, creative responses

## Fallback Logic

If the OpenAI API fails, the system uses keyword-based fallback:

1. Score products based on query matches:
   - Name match: +3 points
   - Brand match: +2 points
   - Category match: +2 points
   - Description match: +1 point
   - Rating boost: +rating value

2. Sort by score and return top 3 products

3. Include vehicle fitment info in reasoning if available

## Performance Considerations

### Caching Strategies

Consider implementing caching for:
- **Common queries**: Cache AI responses for frequent searches
- **Vehicle fitments**: Already efficient with in-memory lookup
- **Product catalog**: Pre-load at build time

Example Redis caching:

```typescript
const cacheKey = `rec:${query}:${vehicle}`;
const cached = await redis.get(cacheKey);

if (cached) {
  return JSON.parse(cached);
}

const recommendations = await getProductRecommendations(request);
await redis.setex(cacheKey, 3600, JSON.stringify(recommendations));
return recommendations;
```

### Rate Limiting

For production, implement rate limiting:

```typescript
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, "10 s"),
});
```

## Cost Optimization

### Token Usage

Current implementation sends full product catalog to AI. To reduce costs:

1. **Pre-filter more aggressively** before AI call
2. **Summarize products** instead of full details
3. **Use smaller model** for simple queries (gpt-3.5-turbo)
4. **Implement caching** for repeated queries

### Model Selection

```typescript
// For simple queries
model: 'gpt-3.5-turbo', // Cheaper, faster

// For complex recommendations
model: 'gpt-4o', // More capable, accurate

// For maximum performance
model: 'gpt-4-turbo', // Latest features
```

## Testing

### Testing AI Responses

```typescript
import { getProductRecommendations } from '@/lib/ai/recommendations';

describe('AI Recommendations', () => {
  it('should recommend correct fitment for BMW E46 M3', async () => {
    const result = await getProductRecommendations({
      query: 'I need performance tires',
      userDetails: { vehicle: 'BMW E46 M3' }
    });

    expect(result.vehicleFitment).toContain('18x9.5 +22');
    expect(result.recommendations).toHaveLength(3);
  });
});
```

### Testing Fitment Detection

```typescript
import { getVehicleFitment, recommendTireSize } from '@/lib/data/vehicle-fitment';

describe('Vehicle Fitment', () => {
  it('should detect BMW E46 M3 fitment', () => {
    const fitment = getVehicleFitment('BMW', 'E46 M3');
    expect(fitment).toBeDefined();

    const size = recommendTireSize('BMW', 'E46 M3', 'aggressive');
    expect(size).toBe('18x9.5 +22');
  });
});
```

## Security Considerations

### API Key Protection

- Never commit `.env.local` with real API keys
- Use environment variables in production
- Rotate keys regularly
- Monitor API usage

### Input Validation

Current validation:
```typescript
if (!query || typeof query !== 'string') {
  return NextResponse.json(
    { error: 'Query is required and must be a string' },
    { status: 400 }
  );
}
```

Consider adding:
- Maximum query length
- Profanity filtering
- SQL injection prevention (if using database)
- Rate limiting per user/IP

## Monitoring & Analytics

### Recommended Tracking

1. **API Call Success Rate**
   - Track OpenAI API failures
   - Monitor fallback usage

2. **User Engagement**
   - Query types and patterns
   - Vehicle models searched
   - Products clicked/added to cart

3. **AI Performance**
   - Response time
   - Token usage
   - Cost per recommendation

### Example Logging

```typescript
console.log({
  timestamp: new Date().toISOString(),
  query: query,
  vehicle: userDetails?.vehicle,
  recommendationCount: recommendations.length,
  hadVehicleFitment: !!vehicleFitmentInfo,
  responseTime: Date.now() - startTime,
});
```

## Future Enhancements

### Potential AI Features

1. **Conversational Follow-ups**
   - "What if I want a softer ride?"
   - "Show me cheaper alternatives"

2. **Image Recognition**
   - Upload photo of current tires
   - AI identifies size and wear

3. **Personalization**
   - Learn from user's previous searches
   - Recommend based on purchase history

4. **Multi-language Support**
   - Detect query language
   - Respond in user's language

5. **Comparison Mode**
   - "Compare these three tires"
   - Generate detailed comparison table

6. **Installation Guidance**
   - "How to install these tires?"
   - AI-generated step-by-step guide

## Support & Troubleshooting

### Common Issues

**1. "No recommendations returned"**
- Check OpenAI API key is valid
- Verify API quota not exceeded
- Check fallback logic is working

**2. "Wrong fitment recommended"**
- Verify vehicle in fitment database
- Check vehicle parsing logic
- Ensure products have correct wheelSize

**3. "AI response too slow"**
- Consider using gpt-3.5-turbo
- Reduce product catalog size in prompt
- Implement caching

### Debug Mode

Enable detailed logging:

```typescript
const DEBUG = process.env.DEBUG === 'true';

if (DEBUG) {
  console.log('Query:', query);
  console.log('Detected vehicle:', { make, model, fitmentStyle });
  console.log('Recommended wheel size:', recommendedWheelSize);
  console.log('Products to consider:', productsToConsider.length);
}
```

## Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [GPT-4 Best Practices](https://platform.openai.com/docs/guides/gpt-best-practices)
- [Prompt Engineering Guide](https://www.promptingguide.ai/)
- [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)

## Contributing

When contributing AI improvements:

1. Test with diverse queries
2. Validate vehicle fitment accuracy
3. Monitor token usage and costs
4. Document prompt changes
5. Add test cases

## License

This AI integration is part of the main project license (MIT).
