import { NextRequest, NextResponse } from 'next/server';
import { getNotificationHistory, clearNotificationLog } from '@/lib/notifications';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const complaintId = searchParams.get('complaintId');
    
    const notifications = getNotificationHistory(complaintId || undefined);
    
    return NextResponse.json({
      success: true,
      data: notifications,
      count: notifications.length,
      message: complaintId 
        ? `Notifications for complaint ${complaintId}` 
        : 'All notifications'
    });

  } catch (error) {
    console.error('Error fetching notifications:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fetch notifications',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const result = clearNotificationLog();
    
    return NextResponse.json({
      success: true,
      message: 'Notification log cleared successfully'
    });

  } catch (error) {
    console.error('Error clearing notification log:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to clear notification log'
      },
      { status: 500 }
    );
  }
} 