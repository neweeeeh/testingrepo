import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';

export async function GET() {
  try {
    await connectToDatabase();
    
    const users = await User.find({}, 'name email employeeId role isActive').lean();
    
    return NextResponse.json({
      success: true,
      message: 'Debug: Users in database',
      count: users.length,
      users: users,
      note: 'This endpoint is for debugging only - remove in production'
    });
    
  } catch (error) {
    console.error('Debug users error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch users',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
} 