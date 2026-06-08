import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    
    console.log('Checking session - Cookie exists:', !!cookieHeader);
    
    // Try multiple methods to check authentication
    
    // Method 1: Try to fetch a single customer (requires auth)
    const testResponse = await fetch('http://65.20.73.120:8003/api/resource/Customer?limit=1', {
      method: 'GET',
      headers: {
        'Cookie': cookieHeader,
        'Accept': 'application/json',
      },
    });
    
    const isAuthenticated = testResponse.status === 200;
    
    return NextResponse.json({
      authenticated: isAuthenticated,
      status: testResponse.status,
      hasCookie: !!cookieHeader,
      message: isAuthenticated ? 'Authenticated' : 'Not authenticated',
    });
  } catch (error: any) {
    return NextResponse.json({
      authenticated: false,
      error: error.message,
    }, { status: 500 });
  }
}