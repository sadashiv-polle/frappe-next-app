import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const response = await fetch('http://65.20.73.120:8003/api/method/logout', {
      method: 'POST',
      headers: {
        Cookie: request.headers.get('cookie') || '',
      },
    });
    
    const nextResponse = NextResponse.json({ success: true });
    
    // Clear cookies on logout
    nextResponse.headers.set('set-cookie', 'sid=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT');
    
    return nextResponse;
  } catch (error) {
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 });
  }
}