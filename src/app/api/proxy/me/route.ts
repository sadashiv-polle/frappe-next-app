import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const cookieHeader = request.headers.get('cookie') || '';
  
  console.log('Me endpoint - Cookie header exists:', !!cookieHeader);
  console.log('Cookie header preview:', cookieHeader.substring(0, 100));
  
  if (!cookieHeader) {
    console.log('No cookie header, returning 401');
    return NextResponse.json(
      { error: 'Not authenticated - no cookie' },
      { status: 401 }
    );
  }
  
  // Try to access a protected resource to check authentication
  const testResponse = await fetch('http://65.20.73.120:8003/api/resource/Customer?limit=1', {
    method: 'GET',
    headers: {
      'Cookie': cookieHeader,
      'Accept': 'application/json',
    },
  });
  
  console.log('Test response status:', testResponse.status);
  
  if (testResponse.status === 200) {
    return NextResponse.json({
      success: true,
      full_name: 'Administrator',
      email: 'admin@example.com'
    });
  } else {
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    );
  }
}