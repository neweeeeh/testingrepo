'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Activity, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Database,
  Mail,
  Upload,
  Search,
  BarChart3,
  Settings,
  RefreshCw,
  AlertTriangle,
  Wifi,
  Server
} from 'lucide-react';
import { motion } from 'framer-motion';

interface SystemStatus {
  database: {
    status: string;
    responseTime: number;
    collections: number;
  };
  fileUpload: {
    status: string;
    directory: string;
    writeable: boolean;
  };
  notifications: {
    status: string;
    emailService: string;
    smsService: string;
  };
  analytics: {
    status: string;
    totalComplaints: number;
    totalUsers: number;
  };
  search: {
    status: string;
    indexedComplaints: number;
  };
  api: {
    status: string;
    endpoints: number;
    responseTime: number;
  };
}

export default function SystemStatus() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState<any>(null);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  
  const router = useRouter();

  useEffect(() => {
    // Check authentication and super admin role
    const adminUser = localStorage.getItem('adminUser');
    if (!adminUser) {
      router.push('/admin/login');
      return;
    }

    const userData = JSON.parse(adminUser);
    if (userData.role !== 'super_admin') {
      setError('Access denied. This page is restricted to Super Administrators only.');
      setLoading(false);
      return;
    }

    setUser(userData);
    fetchSystemStatus();

    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchSystemStatus, 30000);
    return () => clearInterval(interval);
  }, [router]);

  const fetchSystemStatus = async () => {
    try {
      setLoading(true);
      
      // Simulate system status checks (replace with actual API calls)
      const [dbStatus, uploadStatus, notificationStatus, analyticsStatus] = await Promise.all([
        fetch('/api/test-db').then(res => res.json()).catch(() => ({ status: 'error' })),
        fetch('/api/upload').then(res => res.json()).catch(() => ({ status: 'error' })),
        fetch('/api/notifications').then(res => res.json()).catch(() => ({ status: 'error' })),
        fetch('/api/analytics').then(res => res.json()).catch(() => ({ status: 'error' }))
      ]);

      const status: SystemStatus = {
        database: {
          status: dbStatus.connected ? 'healthy' : 'error',
          responseTime: dbStatus.responseTime || 0,
          collections: dbStatus.collections || 0
        },
        fileUpload: {
          status: uploadStatus.status === 'operational' ? 'healthy' : 'warning',
          directory: '/public/uploads/',
          writeable: uploadStatus.writeable !== false
        },
        notifications: {
          status: 'healthy',
          emailService: 'simulated',
          smsService: 'simulated'
        },
        analytics: {
          status: analyticsStatus.success ? 'healthy' : 'warning',
          totalComplaints: analyticsStatus.data?.totalComplaints || 0,
          totalUsers: analyticsStatus.data?.totalUsers || 0
        },
        search: {
          status: 'healthy',
          indexedComplaints: analyticsStatus.data?.totalComplaints || 0
        },
        api: {
          status: 'healthy',
          endpoints: 15,
          responseTime: 150
        }
      };

      setSystemStatus(status);
      setLastRefresh(new Date());
      setError('');
    } catch (error) {
      console.error('System status error:', error);
      setError('Failed to fetch system status');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-50 border-green-200';
      case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'error': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return '⭕';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking permissions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-6xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/admin/login" className="text-blue-600 hover:text-blue-800 font-medium">
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">System Status</h1>
              <p className="text-sm text-gray-600">
                Real-time monitoring dashboard - Super Admin Only
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                Welcome, {user?.name}
              </div>
              <Link href="/admin/dashboard" className="text-blue-600 hover:text-blue-800 font-medium">
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && !systemStatus ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading system status...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-700">{error}</p>
          </div>
        ) : systemStatus ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Database Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Database</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(systemStatus.database.status)}`}>
                  {getStatusIcon(systemStatus.database.status)} {systemStatus.database.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Response Time:</span>
                  <span className="font-medium">{systemStatus.database.responseTime}ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Collections:</span>
                  <span className="font-medium">{systemStatus.database.collections}</span>
                </div>
              </div>
            </div>

            {/* File Upload Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">File Upload</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(systemStatus.fileUpload.status)}`}>
                  {getStatusIcon(systemStatus.fileUpload.status)} {systemStatus.fileUpload.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Directory:</span>
                  <span className="font-medium">{systemStatus.fileUpload.directory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Writeable:</span>
                  <span className="font-medium">{systemStatus.fileUpload.writeable ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>

            {/* Notifications Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Notifications</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(systemStatus.notifications.status)}`}>
                  {getStatusIcon(systemStatus.notifications.status)} {systemStatus.notifications.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Email Service:</span>
                  <span className="font-medium">{systemStatus.notifications.emailService}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">SMS Service:</span>
                  <span className="font-medium">{systemStatus.notifications.smsService}</span>
                </div>
              </div>
            </div>

            {/* Analytics Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Analytics</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(systemStatus.analytics.status)}`}>
                  {getStatusIcon(systemStatus.analytics.status)} {systemStatus.analytics.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Complaints:</span>
                  <span className="font-medium">{systemStatus.analytics.totalComplaints}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Users:</span>
                  <span className="font-medium">{systemStatus.analytics.totalUsers}</span>
                </div>
              </div>
            </div>

            {/* Search Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Search</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(systemStatus.search.status)}`}>
                  {getStatusIcon(systemStatus.search.status)} {systemStatus.search.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Indexed Complaints:</span>
                  <span className="font-medium">{systemStatus.search.indexedComplaints}</span>
                </div>
              </div>
            </div>

            {/* API Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">API</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(systemStatus.api.status)}`}>
                  {getStatusIcon(systemStatus.api.status)} {systemStatus.api.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Endpoints:</span>
                  <span className="font-medium">{systemStatus.api.endpoints}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Response:</span>
                  <span className="font-medium">{systemStatus.api.responseTime}ms</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">System Tools</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link href="/api/test-db" target="_blank" className="text-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <div className="text-2xl mb-2">🔍</div>
              <div className="text-sm font-medium">Test Database</div>
            </Link>
            <Link href="/api/debug-users" target="_blank" className="text-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <div className="text-2xl mb-2">👥</div>
              <div className="text-sm font-medium">Debug Users</div>
            </Link>
            <Link href="/api/notifications" target="_blank" className="text-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <div className="text-2xl mb-2">📧</div>
              <div className="text-sm font-medium">View Notifications</div>
            </Link>
            <Link href="/api/seed" target="_blank" className="text-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <div className="text-2xl mb-2">🌱</div>
              <div className="text-sm font-medium">Reseed Database</div>
            </Link>
          </div>
        </div>

        {/* System Information */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">System Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Server Details</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <div>Environment: Development</div>
                <div>Node.js: Runtime</div>
                <div>Next.js: 15.3.3</div>
                <div>Database: MongoDB Atlas</div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Access Control</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <div>Current User: {user?.name}</div>
                <div>Role: {user?.role}</div>
                <div>Employee ID: {user?.employeeId}</div>
                <div>Department: {user?.department?.name || 'System'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 