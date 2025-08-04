// Simple notification system for testing (no external APIs required)
interface NotificationData {
  complaintId: string;
  status: string;
  note: string;
  citizenName: string;
  departmentName: string;
}

interface NotificationResult {
  success: boolean;
  method: string;
  message: string;
  timestamp: Date;
}

// Store notifications in memory for testing (in production, this would be a database)
export const notificationLog: Array<{
  id: string;
  complaintId: string;
  email: string;
  phone: string;
  method: string;
  status: string;
  message: string;
  timestamp: Date;
}> = [];

// Combined notification service
export async function sendNotifications(
  email: string,
  phone: string,
  data: NotificationData
): Promise<{
  email: NotificationResult;
  sms: NotificationResult;
}> {
  
  const emailMessage = `
Dear ${data.citizenName},

Your complaint #${data.complaintId} has been updated.

Status: ${data.status.toUpperCase()}
Department: ${data.departmentName}
Update: ${data.note}

Thank you for using SevaLink.

Best regards,
SevaLink Team
  `.trim();

  const smsMessage = `SevaLink: Complaint #${data.complaintId} status updated to ${data.status.toUpperCase()}. ${data.note}`;

  // Simulate email notification
  const emailResult: NotificationResult = {
    success: true,
    method: 'email',
    message: 'Email notification logged successfully',
    timestamp: new Date()
  };

  // Simulate SMS notification
  const smsResult: NotificationResult = {
    success: true,
    method: 'sms',
    message: 'SMS notification logged successfully',
    timestamp: new Date()
  };

  // Log notifications for testing
  const notificationId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  notificationLog.push({
    id: notificationId,
    complaintId: data.complaintId,
    email,
    phone,
    method: 'email',
    status: 'sent',
    message: emailMessage,
    timestamp: new Date()
  });

  notificationLog.push({
    id: notificationId + '-sms',
    complaintId: data.complaintId,
    email,
    phone,
    method: 'sms',
    status: 'sent',
    message: smsMessage,
    timestamp: new Date()
  });

  // Console log for debugging
  console.log('📧 Email notification (simulated):', {
    to: email,
    subject: `Complaint #${data.complaintId} Status Update`,
    message: emailMessage
  });

  console.log('📱 SMS notification (simulated):', {
    to: phone,
    message: smsMessage
  });

  return {
    email: emailResult,
    sms: smsResult
  };
}

// Function to get notification history for testing
export function getNotificationHistory(complaintId?: string) {
  if (complaintId) {
    return notificationLog.filter(log => log.complaintId === complaintId);
  }
  return notificationLog;
}

// Function to clear notification log (for testing)
export function clearNotificationLog() {
  notificationLog.length = 0;
  return { message: 'Notification log cleared' };
} 