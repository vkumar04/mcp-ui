import { NextRequest, NextResponse } from 'next/server';
import { getProductRecommendations } from '@/lib/ai/recommendations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, userDetails } = body;

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      );
    }

    const recommendations = await getProductRecommendations({
      query,
      userDetails,
    });

    return NextResponse.json(recommendations);
  } catch (error) {
    console.error('Error in recommendations API:', error);
    return NextResponse.json(
      { error: 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}
