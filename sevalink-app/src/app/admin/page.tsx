'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface AdminComplaint {
  _id: string;
  complaintId: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  citizen: {
    name: string;
    email: string;
    phone: string;
  };
  department: {
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState<AdminComplaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<AdminComplaint | null>(null);
  const [updateData, setUpdateData] = useState({
    status: '',
    note: ''
  });
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    resolutionRate: 0
  });

  const router = useRouter();

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'new', label: 'New' },
    { value: 'under_review', label: 'Under Review' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'electricity', label: 'Electricity' },
    { value: 'water', label: 'Water Supply' },
    { value: 'railways', label: 'Railways' },
    { value: 'roads', label: 'Roads' },
    { value: 'municipal', label: 'Municipal' },
    { value: 'police', label: 'Police' },
    { value: 'health', label: 'Health' },
    { value: 'education', label: 'Education' }
  ];

  const statusColors = {
    new: 'bg-blue-50 text-blue-900 border border-blue-200',
    under_review: 'bg-yellow-50 text-yellow-900 border border-yellow-200',
    in_progress: 'bg-orange-50 text-orange-900 border border-orange-200',
    resolved: 'bg-green-50 text-green-900 border border-green-200',
    closed: 'bg-gray-50 text-gray-900 border border-gray-200'
  };

  const priorityColors = {
    low: 'text-green-700 font-medium',
    medium: 'text-amber-700 font-medium', 
    high: 'text-red-700 font-semibold',
    urgent: 'text-red-800 font-bold'
  };

  useEffect(() => {
    // Check if user is authenticated
    const adminUser = localStorage.getItem('adminUser');
    if (!adminUser) {
      router.push('/admin/login');
      return;
    }

    fetchComplaints();
  }, [selectedStatus, selectedCategory]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      
      // Build query parameters
      const params = new URLSearchParams();
      if (selectedStatus !== 'all') params.append('status', selectedStatus);
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      params.append('limit', '50');
      
      const response = await fetch(`/api/complaints?${params.toString()}`);
      const data = await response.json();
      
      if (data.complaints) {
        setComplaints(data.complaints);
        
        // Calculate real stats
        const total = data.complaints.length;
        const pending = data.complaints.filter((c: AdminComplaint) => 
          ['new', 'under_review', 'in_progress'].includes(c.status)
        ).length;
        const resolved = data.complaints.filter((c: AdminComplaint) => 
          c.status === 'resolved'
        ).length;
        const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;
        
        setStats({ total, pending, resolved, resolutionRate });
      } else {
        setComplaints([]);
        setStats({ total: 0, pending: 0, resolved: 0, resolutionRate: 0 });
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching complaints:', error);
      setComplaints([]);
      setStats({ total: 0, pending: 0, resolved: 0, resolutionRate: 0 });
      setLoading(false);
    }
  };

  const handleUpdateStatus = async () => {
    if (!selectedComplaint || !updateData.status || !updateData.note) {
      alert('Please fill all required fields');
      return;
    }

    try {
      const response = await fetch(`/api/complaints/${selectedComplaint.complaintId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: updateData.status,
          note: updateData.note,
          updatedBy: 'Admin User'
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Refresh the complaints list
        fetchComplaints();
        setShowUpdateModal(false);
        setSelectedComplaint(null);
        setUpdateData({ status: '', note: '' });
        alert('Complaint updated successfully! Notifications sent to citizen.');
      } else {
        alert('Failed to update complaint: ' + data.error);
      }
    } catch (error) {
      console.error('Error updating complaint:', error);
      alert('Failed to update complaint. Please try again.');
    }
  };

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.complaintId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.citizen.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading complaints...</p>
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
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Government Complaint Management System</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-blue-700 hover:text-blue-900 font-medium transition-colors duration-200">
                Public Site
              </Link>
              <Link href="/admin/login" className="bg-red-700 text-white px-4 py-2 rounded-md hover:bg-red-800 transition-colors duration-200 font-medium">
                Logout
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Total Complaints</p>
              <p className="text-3xl font-bold text-blue-700">{stats.total}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-amber-600">{stats.pending}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Resolution Rate</p>
              <p className="text-3xl font-bold text-green-600">{stats.resolutionRate}%</p>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search complaints..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Search complaints"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Filter by status"
                title="Filter complaints by status"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Filter by category"
                title="Filter complaints by category"
              >
                {categoryOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Complaints Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Complaints ({filteredComplaints.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Citizen</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredComplaints.map((complaint) => (
                  <tr key={complaint._id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-900">{complaint.complaintId}</td>
                    <td className="px-6 py-4">
                      <div className="max-w-xs truncate text-sm text-gray-900">{complaint.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">{complaint.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm ${priorityColors[complaint.priority as keyof typeof priorityColors]}`}>
                        {complaint.priority.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[complaint.status as keyof typeof statusColors]}`}>
                        {complaint.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{complaint.citizen.name}</div>
                        <div className="text-sm text-gray-500">{complaint.citizen.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedComplaint(complaint);
                          setUpdateData({ status: complaint.status, note: '' });
                          setShowUpdateModal(true);
                        }}
                        className="text-blue-700 hover:text-blue-900 mr-3 transition-colors duration-200"
                      >
                        Update
                      </button>
                      <Link
                        href={`/complaints/track?id=${complaint.complaintId}`}
                        className="text-green-700 hover:text-green-900 transition-colors duration-200"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredComplaints.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No complaints found</p>
                <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Update Modal */}
      {showUpdateModal && selectedComplaint && (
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
                  value={updateData.status}
                  onChange={(e) => setUpdateData({...updateData, status: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Select complaint status"
                  title="Choose the new status for this complaint"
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
                  value={updateData.note}
                  onChange={(e) => setUpdateData({...updateData, note: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Enter update details for the citizen..."
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowUpdateModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateStatus}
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