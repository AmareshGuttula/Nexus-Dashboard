import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Fetch latest trending news from technology and business globally
    const response = await fetch(`https://newsapi.org/v2/top-headlines?language=en&category=technology&pageSize=5&apiKey=${process.env.NEWS_API_KEY}`, {
      next: { revalidate: 3600 } // Cache for 1 hour to avoid rate limits
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
