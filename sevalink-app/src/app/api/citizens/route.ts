import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Citizen from '@/models/Citizen';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data.name || !data.email || !data.phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Check if citizen already exists
    const existingCitizen = await Citizen.findOne({
      $or: [
        { email: data.email.toLowerCase() },
        { phone: data.phone }
      ]
    });

    if (existingCitizen) {
      return NextResponse.json(
        { 
          success: true,
          message: 'Citizen already exists',
          citizen: existingCitizen
        }
      );
    }

    // Create new citizen
    const citizen = new Citizen({
      name: data.name.trim(),
      email: data.email.toLowerCase().trim(),
      phone: data.phone.trim(),
      address: data.address?.trim(),
      city: data.city?.trim() || 'Patna',
      state: data.state?.trim() || 'Bihar',
      pincode: data.pincode?.trim(),
      aadhaarNumber: data.aadhaarNumber?.trim()
    });

    const savedCitizen = await citizen.save();

    return NextResponse.json({
      success: true,
      message: 'Citizen registered successfully',
      citizen: savedCitizen
    });

  } catch (error) {
    console.error('Citizen registration error:', error);
    
    if (error instanceof Error && error.message.includes('duplicate key')) {
      return NextResponse.json(
        { error: 'Citizen with this email or phone already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to register citizen' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectToDatabase();
    
    const citizens = await Citizen.find({}, 'name email phone city state complaintsCount createdAt')
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({
      success: true,
      citizens: citizens,
      count: citizens.length
    });

  } catch (error) {
    console.error('Get citizens error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch citizens' },
      { status: 500 }
    );
  }
} 