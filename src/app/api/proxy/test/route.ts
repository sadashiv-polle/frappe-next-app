import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const endpoints = [
    'http://65.20.73.120:8003/api/method/ping',
    'http://65.20.73.120:8003/api/method/version',
    'http://65.20.73.120:8003/api/method/frappe.ping',
    'http://65.20.73.120:8003/api/method/health',
  ];
  
  const results = [];
  
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(5000), // 5 second timeout
      });
      
      const text = await response.text();
      results.push({
        endpoint,
        status: response.status,
        preview: text.substring(0, 100),
      });
    } catch (error: any) {
      results.push({
        endpoint,
        error: error.message,
      });
    }
  }
  
  return NextResponse.json({ results });
}