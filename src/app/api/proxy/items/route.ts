import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    
    if (!cookieHeader) {
      return NextResponse.json(
        { error: 'No session found', data: [] },
        { status: 401 }
      );
    }
    
    const response = await fetch('http://65.20.73.120:8003/api/resource/Item', {
      method: 'GET',
      headers: {
        'Cookie': cookieHeader,
        'Accept': 'application/json',
      },
    });
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Items API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch items', data: [] },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    const body = await request.json();
    
    console.log('Creating item:', body);
    
    if (!cookieHeader) {
      return NextResponse.json(
        { error: 'No session found' },
        { status: 401 }
      );
    }
    
    // Prepare data for Frappe
    const itemData = {
      item_code: body.item_code,
      item_name: body.item_name,
      item_group: body.item_group,
      standard_rate: parseFloat(body.standard_rate) || 0,
      stock_uom: body.stock_uom,
      description: body.description || '',
      is_stock_item: 1,
      include_item_in_manufacturing: 0,
    };
    
    const response = await fetch('http://65.20.73.120:8003/api/resource/Item', {
      method: 'POST',
      headers: {
        'Cookie': cookieHeader,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(itemData),
    });
    
    const responseText = await response.text();
    console.log('Create item response:', response.status, responseText);
    
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (e) {
      data = { error: responseText };
    }
    
    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || data.exception || 'Failed to create item' },
        { status: response.status }
      );
    }
    
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Create item error:', error);
    return NextResponse.json(
      { error: 'Failed to create item' },
      { status: 500 }
    );
  }
}