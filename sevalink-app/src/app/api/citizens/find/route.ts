import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Citizen from '@/models/Citizen';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    const phone = searchParams.get('phone');

    if (!email && !phone) {
      return NextResponse.json(
        { error: 'Email or phone parameter is required' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Build query
    const query: any = {};
    if (email && phone) {
      query.$or = [
        { email: email.toLowerCase() },
        { phone: phone }
      ];
    } else if (email) {
      query.email = email.toLowerCase();
    } else if (phone) {
      query.phone = phone;
    }

    const citizen = await Citizen.findOne(query);

    if (!citizen) {
      return NextResponse.json(
        { error: 'Citizen not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      citizen: citizen
    });

  } catch (error) {
    console.error('Find citizen error:', error);
    return NextResponse.json(
      { error: 'Failed to find citizen' },
      { status: 500 }
    );
  }
} 