import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city') || 'Hyderabad';
    const type = searchParams.get('type') || 'weather'; // 'weather' or 'forecast'
    
    const key = process.env.WEATHER_API_KEY;
    if (!key) {
      throw new Error('WEATHER_API_KEY is not configured on the server');
    }

    const endpoint = type === 'forecast' 
      ? `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&units=metric`
      : `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;

    const response = await fetch(endpoint, {
      next: { revalidate: 600 } // Cache for 10 minutes to reduce API calls
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch weather data');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
