import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    
    if (!cookieHeader) {
      return NextResponse.json(
        { error: 'No session found. Please login.' },
        { status: 401 }
      );
    }
    
    // Try using Frappe's resource API with a different approach
    const response = await fetch('http://65.20.73.120:8003/api/resource/Customer', {
      method: 'GET',
      headers: {
        'Cookie': cookieHeader,
        'Accept': 'application/json',
      },
      // Add a timeout to avoid hanging
      signal: AbortSignal.timeout(10000),
    });
    
    if (response.status === 500) {
      // If we get a 500 error, try alternative endpoint
      return await fetchCustomersAlternative(cookieHeader);
    }
    
    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch customers: ${response.status}` },
        { status: response.status }
      );
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Customers API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch customers. Server might be temporarily unavailable.' },
      { status: 500 }
    );
  }
}

async function fetchCustomersAlternative(cookieHeader: string) {
  try {
    // Try using the list endpoint instead
    const response = await fetch('http://65.20.73.120:8003/api/method/frappe.client.get_list', {
      method: 'POST',
      headers: {
        'Cookie': cookieHeader,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        doctype: 'Customer',
        fields: ['name', 'customer_name'],
        limit: 50,
      }),
    });
    
    if (!response.ok) {
      throw new Error(`Alternative endpoint failed: ${response.status}`);
    }
    
    const data = await response.json();
    return NextResponse.json({ data: data.message });
  } catch (error) {
    throw new Error('Both primary and alternative endpoints failed');
  }
}