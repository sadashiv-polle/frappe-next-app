import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    console.log('Login attempt for:', body.usr);
    
    const response = await fetch('http://65.20.73.120:8003/api/method/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    const data = await response.json();
    console.log('Login response status:', response.status);
    console.log('Login response data:', data);
    
    // Get the set-cookie header
    const setCookieHeader = response.headers.get('set-cookie');
    console.log('Raw set-cookie header:', setCookieHeader);
    
    // Create response
    const nextResponse = NextResponse.json(data, {
      status: response.status,
    });
    
    if (setCookieHeader) {
      // Parse and set the cookie manually
      const cookies = setCookieHeader.split(',').map(c => c.trim());
      
      cookies.forEach(cookie => {
        const [cookiePart, ...attributes] = cookie.split(';');
        const [name, value] = cookiePart.split('=');
        
        if (name === 'sid') {
          console.log('Setting sid cookie:', value);
          
          // Set cookie with proper attributes for Next.js
          nextResponse.cookies.set({
            name: 'sid',
            value: value,
            path: '/',
            httpOnly: true,
            secure: false, // Set to true in production with HTTPS
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 7 days
          });
        }
      });
    }
    
    return nextResponse;
  } catch (error) {
    console.error('Login proxy error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}