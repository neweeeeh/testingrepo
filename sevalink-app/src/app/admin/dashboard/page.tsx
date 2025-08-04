'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department?: {
    name: string;
    shortName: string;
  };
  employeeId?: string;
  designation?: string;
  permissions: string[];
}

interface Complaint {
  _id: string;
  complaintId: string;
  title: string;
  description: string;
  category: string;
  status: string;
  priority: string;
  citizen: {
    name: string;
    email: string;
    phone: string;
  };
  department: {
    name: string;
  };
  createdAt: string;
  timeline: Array<{
    status: string;
    timestamp: string;
    note: string;
    updatedBy?: string;
  }>;
}

interface DashboardStats {
  total: number;
  new: number;
  inProgress: number;
  resolved: number;
  closed: number;
}

export default function AdminDashboard() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    new: 0,
    inProgress: 0,
    resolved: 0,
    closed: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [updateModal, setUpdateModal] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    status: '',
    note: ''
  });
  const [filter, setFilter] = useState('all');
  
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const adminUser = localStorage.getItem('adminUser');
    if (!adminUser) {
      router.push('/admin/login');
      return;
    }

    const userData = JSON.parse(adminUser);
    setUser(userData);
    
    // Verify token with server
    verifyAuth();
    
    // Load dashboard data
    loadDashboardData();
  }, []);

  const verifyAuth = async () => {
    try {
      const response = await fetch('/api/auth/verify');
      if (!response.ok) {
        localStorage.removeItem('adminUser');
        router.push('/admin/login');
      }
    } catch (error) {
      console.error('Auth verification failed:', error);
      router.push('/admin/login');
    }
  };

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load complaints
      const complaintsResponse = await fetch('/api/complaints?limit=50');
      const complaintsData = await complaintsResponse.json();
      
      if (complaintsData.complaints) {
        setComplaints(complaintsData.complaints);
        
        // Calculate stats
        const stats = complaintsData.complaints.reduce((acc: DashboardStats, complaint: Complaint) => {
          acc.total++;
          switch (complaint.status) {
            case 'new':
              acc.new++;
              break;
            case 'in_progress':
            case 'under_review':
              acc.inProgress++;
              break;
            case 'resolved':
              acc.resolved++;
              break;
            case 'closed':
              acc.closed++;
              break;
          }
          return acc;
        }, { total: 0, new: 0, inProgress: 0, resolved: 0, closed: 0 });
        
        setStats(stats);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      localStorage.removeItem('adminUser');
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem('adminUser');
      router.push('/admin/login');
    }
  };

  const handleUpdateComplaint = async () => {
    if (!selectedComplaint || !updateForm.status || !updateForm.note) {
      alert('Please fill all fields');
      return;
    }

    try {
      const response = await fetch(`/api/complaints/${selectedComplaint.complaintId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: updateForm.status,
          note: updateForm.note,
          updatedBy: user?.name || 'Admin'
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Refresh complaints list
        loadDashboardData();
        setUpdateModal(false);
        setSelectedComplaint(null);
        setUpdateForm({ status: '', note: '' });
        alert('Complaint updated successfully! Notifications sent to citizen.');
      } else {
        alert('Failed to update complaint: ' + data.error);
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update complaint');
    }
  };

  const openUpdateModal = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setUpdateForm({
      status: complaint.status,
      note: ''
    });
    setUpdateModal(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-50 text-blue-900 border border-blue-200';
      case 'under_review': return 'bg-yellow-50 text-yellow-900 border border-yellow-200';
      case 'in_progress': return 'bg-orange-50 text-orange-900 border border-orange-200';
      case 'resolved': return 'bg-green-50 text-green-900 border border-green-200';
      case 'closed': return 'bg-gray-50 text-gray-900 border border-gray-200';
      default: return 'bg-gray-50 text-gray-900 border border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-700 font-semibold';
      case 'medium': return 'text-amber-700 font-medium';
      case 'low': return 'text-green-700 font-medium';
      default: return 'text-gray-700 font-medium';
    }
  };

  const filteredComplaints = complaints.filter(complaint => {
    if (filter === 'all') return true;
    return complaint.status === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">
                Welcome, {user?.name} ({user?.role}) 
                {user?.department && ` - ${user.department.name}`}
              </p>
            </div>
            <div className="flex items-center space-x-4">
                          <Link href="/" className="text-blue-700 hover:text-blue-900 font-medium transition-colors duration-200">
              Public Site
            </Link>
              <button
                onClick={handleLogout}
                className="bg-red-700 text-white px-4 py-2 rounded-md hover:bg-red-800 transition-colors duration-200 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Total</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">New</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.new}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">In Progress</h3>
            <p className="text-3xl font-bold text-orange-600">{stats.inProgress}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Resolved</h3>
            <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Closed</h3>
            <p className="text-3xl font-bold text-gray-600">{stats.closed}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-md transition-colors duration-200 ${filter === 'all' ? 'bg-blue-700 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => setFilter('new')}
              className={`px-4 py-2 rounded-md transition-colors duration-200 ${filter === 'new' ? 'bg-blue-700 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
            >
              New ({stats.new})
            </button>
            <button
              onClick={() => setFilter('in_progress')}
              className={`px-4 py-2 rounded-md transition-colors duration-200 ${filter === 'in_progress' ? 'bg-blue-700 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
            >
              In Progress ({stats.inProgress})
            </button>
            <button
              onClick={() => setFilter('resolved')}
              className={`px-4 py-2 rounded-md transition-colors duration-200 ${filter === 'resolved' ? 'bg-blue-700 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
            >
              Resolved ({stats.resolved})
            </button>
          </div>
        </div>

        {/* Complaints List */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">
              Complaints ({filteredComplaints.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Complaint
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Citizen
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredComplaints.map((complaint) => (
                  <tr key={complaint._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {complaint.complaintId}
                        </div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {complaint.title}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{complaint.citizen.name}</div>
                      <div className="text-sm text-gray-500">{complaint.citizen.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 capitalize">{complaint.category}</div>
                      <div className="text-sm text-gray-500">{complaint.department.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(complaint.status)}`}>
                        {complaint.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${getPriorityColor(complaint.priority)}`}>
                        {complaint.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => openUpdateModal(complaint)}
                        className="text-blue-700 hover:text-blue-900 mr-3 font-medium transition-colors duration-200"
                      >
                        Update
                      </button>
                      <Link
                        href={`/complaints/track?id=${complaint.complaintId}`}
                        className="text-green-700 hover:text-green-900 font-medium transition-colors duration-200"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Update Modal */}
      {updateModal && selectedComplaint && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Update Complaint: {selectedComplaint.complaintId}
              </h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={updateForm.status}
                  onChange={(e) => setUpdateForm({...updateForm, status: e.target.value})}
                  aria-label="Select complaint status"
                  title="Choose the new status for this complaint"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="new">New</option>
                  <option value="under_review">Under Review</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Update Note
                </label>
                <textarea
                  value={updateForm.note}
                  onChange={(e) => setUpdateForm({...updateForm, note: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Enter update details for the citizen..."
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setUpdateModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateComplaint}
                  className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition-colors duration-200 font-medium"
                >
                  Update & Notify
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 