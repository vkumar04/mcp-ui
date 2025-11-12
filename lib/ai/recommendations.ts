import OpenAI from 'openai';
import { Product, allProducts, tires } from '@/lib/data/products';
import {
  getVehicleFitment,
  recommendTireSize
} from '@/lib/data/vehicle-fitment';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface RecommendationRequest {
  query: string;
  userDetails?: {
    vehicle?: string;
    preferences?: string;
  };
}

export interface RecommendationResponse {
  recommendations: Product[];
  reasoning: string;
  vehicleFitment?: string;
}

export async function getProductRecommendations(
  request: RecommendationRequest
): Promise<RecommendationResponse> {
  const { query, userDetails } = request;

  // Determine product category from query
  const category = detectCategory(query);
  let productsToConsider = category === 'tires' ? tires : allProducts;

  // If this is a tire query and we have vehicle info, filter by fitment
  let vehicleFitmentInfo = '';
  let recommendedWheelSize = null;

  if (category === 'tires' && userDetails?.vehicle) {
    const { make, model, fitmentStyle } = parseVehicleInfo(userDetails.vehicle, query);

    if (make && model) {
      const fitment = getVehicleFitment(make, model);

      if (fitment) {
        recommendedWheelSize = recommendTireSize(make, model, fitmentStyle);

        if (recommendedWheelSize) {
          // Filter products to match the recommended wheel size
          const matchingProducts = tires.filter(p =>
            p.wheelSize && p.wheelSize.includes(recommendedWheelSize!)
          );

          if (matchingProducts.length > 0) {
            productsToConsider = matchingProducts;
            vehicleFitmentInfo = `Recommended wheel size for ${make} ${model}: ${recommendedWheelSize}`;
          }
        }
      }
    }
  }

  // Create a prompt for OpenAI
  const systemPrompt = `You are a helpful product recommendation assistant specializing in automotive products. Based on the user's query and needs, recommend the most suitable products from the available catalog. Consider factors like:
- User's specific requirements (vehicle type, budget, usage patterns)
- Product specifications and features
- Correct wheel and tire fitment for the vehicle
- Value for money
- User ratings and reviews
- Seasonal considerations (for tires)
- Fitment style preferences (mild drop, aggressive, bagged)

${vehicleFitmentInfo ? `IMPORTANT: ${vehicleFitmentInfo}. Only recommend products that match this fitment.` : ''}

Return your response as JSON with this structure:
{
  "recommendedProductIds": ["id1", "id2", "id3"],
  "reasoning": "Brief explanation of why these products were recommended, including fitment details if applicable"
}

Recommend 3-4 products maximum.`;

  const userPrompt = `User Query: ${query}

${userDetails?.vehicle ? `Vehicle: ${userDetails.vehicle}` : ''}
${userDetails?.preferences ? `Additional Preferences: ${userDetails.preferences}` : ''}

Available Products:
${JSON.stringify(productsToConsider, null, 2)}

Please recommend the best products for this user.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const responseContent = completion.choices[0].message.content;
    if (!responseContent) {
      throw new Error('No response from OpenAI');
    }

    const aiResponse = JSON.parse(responseContent);
    const recommendedIds = aiResponse.recommendedProductIds || [];

    // Get the actual product objects
    const recommendations = productsToConsider.filter(p =>
      recommendedIds.includes(p.id)
    );

    return {
      recommendations,
      reasoning: aiResponse.reasoning || 'AI-powered recommendations based on your needs.',
      vehicleFitment: vehicleFitmentInfo || undefined,
    };
  } catch (error) {
    console.error('Error getting recommendations:', error);

    // Fallback to simple keyword matching
    return getFallbackRecommendations(query, productsToConsider, vehicleFitmentInfo);
  }
}

function parseVehicleInfo(vehicle: string, query: string): {
  make: string | null;
  model: string | null;
  fitmentStyle: 'mild' | 'aggressive' | 'bagged'
} {
  // Extract make and model from vehicle string
  const vehicleLower = vehicle.toLowerCase();
  const queryLower = query.toLowerCase();

  // Determine fitment style from query
  let fitmentStyle: 'mild' | 'aggressive' | 'bagged' = 'mild';
  if (queryLower.includes('aggressive') || queryLower.includes('low') || queryLower.includes('stance')) {
    fitmentStyle = 'aggressive';
  } else if (queryLower.includes('bagged') || queryLower.includes('air') || queryLower.includes('slammed')) {
    fitmentStyle = 'bagged';
  }

  // Common make patterns
  const makes = ['BMW', 'MAZDA', 'NISSAN', 'SUBARU', 'TOYOTA', 'SCION', 'HONDA', 'ACURA',
                 'MITSUBISHI', 'CHEVROLET', 'FORD', 'HYUNDAI', 'PONTIAC', 'VW', 'VOLKSWAGEN'];

  let make: string | null = null;
  let model: string | null = null;

  for (const m of makes) {
    if (vehicleLower.includes(m.toLowerCase())) {
      make = m;
      // Try to extract model after make
      const parts = vehicleLower.split(m.toLowerCase());
      if (parts[1]) {
        model = parts[1].trim().split(' ')[0].toUpperCase();
      }
      break;
    }
  }

  return { make, model, fitmentStyle };
}

function detectCategory(query: string): string {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('tire') || lowerQuery.includes('wheel')) {
    return 'tires';
  }

  if (lowerQuery.includes('headphone') || lowerQuery.includes('laptop') || lowerQuery.includes('electronic')) {
    return 'electronics';
  }

  return 'all';
}

function getFallbackRecommendations(
  query: string,
  products: Product[],
  vehicleFitmentInfo: string
): RecommendationResponse {
  const lowerQuery = query.toLowerCase();

  // Simple keyword matching
  const scored = products.map(product => {
    let score = 0;

    if (product.name.toLowerCase().includes(lowerQuery)) score += 3;
    if (product.brand.toLowerCase().includes(lowerQuery)) score += 2;
    if (product.description.toLowerCase().includes(lowerQuery)) score += 1;
    if (product.category.toLowerCase().includes(lowerQuery)) score += 2;

    // Boost by rating
    score += product.rating;

    return { product, score };
  });

  const topProducts = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(item => item.product);

  return {
    recommendations: topProducts.length > 0 ? topProducts : products.slice(0, 3),
    reasoning: vehicleFitmentInfo
      ? `${vehicleFitmentInfo}. Recommended products based on your search query.`
      : 'Recommended products based on your search query.',
    vehicleFitment: vehicleFitmentInfo || undefined,
  };
}
