import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Download,
  Upload,
  RefreshCw,
  UserPlus,
  Star,
  ShoppingCart,
  CreditCard,
  Gift,
  MessageSquare,
  Ban,
  UserCheck,
  TrendingUp,
  Users as UsersIcon,
  Heart,
  Package
} from 'lucide-react';

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // table or cards

  // Sample customers data
  const [customers] = useState([
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 9876543210',
      address: 'Andheri West, Mumbai, Maharashtra',
      dateJoined: '2023-01-15T10:00:00Z',
      lastOrder: '2024-02-18T14:25:00Z',
      totalOrders: 24,
      totalSpent: 15420,
      averageOrderValue: 642,
      status: 'active',
      segment: 'vip',
      loyaltyPoints: 1540,
      prescriptionUploads: 8,
      favoriteCategories: ['Medicines', 'Wellness'],
      paymentMethods: ['UPI', 'Credit Card'],
      isVerified: true,
      hasSubscription: true,
      lastActive: '2024-02-20T09:30:00Z'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 9876543211',
      address: 'Koramangala, Bangalore, Karnataka',
      dateJoined: '2023-03-20T14:30:00Z',
      lastOrder: '2024-02-19T16:45:00Z',
      totalOrders: 18,
      totalSpent: 8750,
      averageOrderValue: 486,
      status: 'active',
      segment: 'regular',
      loyaltyPoints: 875,
      prescriptionUploads: 12,
      favoriteCategories: ['Personal Care', 'Baby Care'],
      paymentMethods: ['UPI', 'Wallet'],
      isVerified: true,
      hasSubscription: false,
      lastActive: '2024-02-19T18:20:00Z'
    },
    {
      id: 3,
      name: 'Amit Patel',
      email: 'amit.patel@email.com',
      phone: '+91 9876543212',
      address: 'Satellite, Ahmedabad, Gujarat',
      dateJoined: '2023-06-10T11:15:00Z',
      lastOrder: '2024-02-15T12:30:00Z',
      totalOrders: 32,
      totalSpent: 22340,
      averageOrderValue: 698,
      status: 'active',
      segment: 'vip',
      loyaltyPoints: 2234,
      prescriptionUploads: 15,
      favoriteCategories: ['Medicines', 'Medical Devices'],
      paymentMethods: ['Credit Card', 'Net Banking'],
      isVerified: true,
      hasSubscription: true,
      lastActive: '2024-02-20T11:45:00Z'
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      email: 'sneha.reddy@email.com',
      phone: '+91 9876543213',
      address: 'Banjara Hills, Hyderabad, Telangana',
      dateJoined: '2023-08-05T13:20:00Z',
      lastOrder: '2024-01-28T10:15:00Z',
      totalOrders: 6,
      totalSpent: 2180,
      averageOrderValue: 363,
      status: 'inactive',
      segment: 'new',
      loyaltyPoints: 218,
      prescriptionUploads: 2,
      favoriteCategories: ['Wellness', 'Fitness'],
      paymentMethods: ['UPI'],
      isVerified: false,
      hasSubscription: false,
      lastActive: '2024-01-28T10:15:00Z'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      email: 'vikram.singh@email.com',
      phone: '+91 9876543214',
      address: 'Connaught Place, New Delhi',
      dateJoined: '2023-11-12T15:45:00Z',
      lastOrder: '2024-02-20T08:30:00Z',
      totalOrders: 12,
      totalSpent: 5640,
      averageOrderValue: 470,
      status: 'active',
      segment: 'regular',
      loyaltyPoints: 564,
      prescriptionUploads: 6,
      favoriteCategories: ['Medicines', 'Personal Care'],
      paymentMethods: ['UPI', 'COD'],
      isVerified: true,
      hasSubscription: false,
      lastActive: '2024-02-20T08:30:00Z'
    },
    {
      id: 6,
      name: 'Kavya Nair',
      email: 'kavya.nair@email.com',
      phone: '+91 9876543215',
      address: 'Marine Drive, Kochi, Kerala',
      dateJoined: '2024-01-08T09:30:00Z',
      lastOrder: '2024-02-17T14:20:00Z',
      totalOrders: 4,
      totalSpent: 1250,
      averageOrderValue: 312,
      status: 'active',
      segment: 'new',
      loyaltyPoints: 125,
      prescriptionUploads: 1,
      favoriteCategories: ['Wellness', 'Ayurvedic'],
      paymentMethods: ['UPI'],
      isVerified: true,
      hasSubscription: false,
      lastActive: '2024-02-17T14:20:00Z'
    }
  ]);

  const segmentOptions = [
    { value: 'all', label: 'All Segments' },
    { value: 'vip', label: 'VIP Customers' },
    { value: 'regular', label: 'Regular Customers' },
    { value: 'new', label: 'New Customers' },
    { value: 'inactive', label: 'Inactive Customers' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    const matchesSegment = selectedSegment === 'all' || customer.segment === selectedSegment;
    const matchesStatus = selectedStatus === 'all' || customer.status === selectedStatus;
    
    return matchesSearch && matchesSegment && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      suspended: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: CheckCircle,
      inactive: XCircle,
      suspended: AlertTriangle
    };
    return icons[status] || XCircle;
  };

  const getSegmentColor = (segment) => {
    const colors = {
      vip: 'bg-purple-100 text-purple-800',
      regular: 'bg-blue-100 text-blue-800',
      new: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800'
    };
    return colors[segment] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleSelectUser = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === filteredCustomers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredCustomers.map(customer => customer.id));
    }
  };

  const getCustomerStats = () => {
    const total = customers.length;
    const active = customers.filter(c => c.status === 'active').length;
    const vip = customers.filter(c => c.segment === 'vip').length;
    const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalSpent, 0);
    
    return { total, active, vip, totalRevenue };
  };

  const stats = getCustomerStats();

  const renderTableView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === filteredCustomers.length && filteredCustomers.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Segment & Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Orders & Spending
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Last Activity
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loyalty
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredCustomers.map((customer) => {
              const StatusIcon = getStatusIcon(customer.status);
              
              return (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(customer.id)}
                      onChange={() => handleSelectUser(customer.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <div className="text-sm font-semibold text-gray-900">{customer.name}</div>
                          {customer.isVerified && (
                            <CheckCircle className="w-4 h-4 text-green-500" title="Verified" />
                          )}
                          {customer.hasSubscription && (
                            <Star className="w-4 h-4 text-yellow-500" title="Subscription Active" />
                          )}
                        </div>
                        <div className="text-sm text-gray-500">{customer.email}</div>
                        <div className="text-xs text-gray-400">{customer.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSegmentColor(customer.segment)}`}>
                        {customer.segment.toUpperCase()}
                      </span>
                      <div>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {customer.status}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-semibold text-gray-900">{customer.totalOrders} orders</div>
                      <div className="text-gray-600">{formatCurrency(customer.totalSpent)} total</div>
                      <div className="text-xs text-gray-500">Avg: {formatCurrency(customer.averageOrderValue)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="text-gray-900">{formatDate(customer.lastOrder)}</div>
                      <div className="text-xs text-gray-500">Last order</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Gift className="w-4 h-4 text-purple-500" />
                      <span className="text-sm font-medium text-gray-900">{customer.loyaltyPoints}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View Profile">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors" title="Edit Customer">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-purple-600 hover:bg-purple-50 rounded transition-colors" title="Send Message">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setShowDropdown(showDropdown === customer.id ? null : customer.id)}
                          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                        {showDropdown === customer.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                            <div className="py-1">
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <ShoppingCart className="w-4 h-4 mr-2" />
                                View Orders
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <CreditCard className="w-4 h-4 mr-2" />
                                Payment History
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <Gift className="w-4 h-4 mr-2" />
                                Loyalty Points
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                <Ban className="w-4 h-4 mr-2" />
                                Suspend Account
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredCustomers.map((customer) => {
        const StatusIcon = getStatusIcon(customer.status);
        
        return (
          <div key={customer.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
                    {customer.isVerified && (
                      <CheckCircle className="w-4 h-4 text-green-500" title="Verified" />
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{customer.email}</p>
                </div>
              </div>
              
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(showDropdown === customer.id ? null : customer.id)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSegmentColor(customer.segment)}`}>
                  {customer.segment.toUpperCase()}
                </span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                  <StatusIcon className="w-3 h-3 mr-1" />
                  {customer.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Total Orders</p>
                  <p className="font-semibold text-gray-900">{customer.totalOrders}</p>
                </div>
                <div>
                  <p className="text-gray-600">Total Spent</p>
                  <p className="font-semibold text-gray-900">{formatCurrency(customer.totalSpent)}</p>
                </div>
                <div>
                  <p className="text-gray-600">Loyalty Points</p>
                  <p className="font-semibold text-purple-600">{customer.loyaltyPoints}</p>
                </div>
                <div>
                  <p className="text-gray-600">Prescriptions</p>
                  <p className="font-semibold text-gray-900">{customer.prescriptionUploads}</p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span>Joined: {formatDate(customer.dateJoined)}</span>
                <span>Last order: {formatDate(customer.lastOrder)}</span>
              </div>
              
              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  <Eye className="w-4 h-4 mr-1 inline" />
                  View Profile
                </button>
                <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
            <p className="text-gray-600 mt-1">Manage your customer base and relationships</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Customer
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">VIP Customers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.vip}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedSegment}
            onChange={(e) => setSelectedSegment(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {segmentOptions.map(segment => (
              <option key={segment.value} value={segment.value}>{segment.label}</option>
            ))}
          </select>
          
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {statusOptions.map(status => (
              <option key={status.value} value={status.value}>{status.label}</option>
            ))}
          </select>

          <div className="flex border border-gray-200 rounded-lg">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                viewMode === 'cards' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Cards
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedUsers.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedUsers.length} customer{selectedUsers.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                Send Message
              </button>
              <button className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
                Add to Segment
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                Export Selected
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer List */}
      {viewMode === 'table' ? renderTableView() : renderCardView()}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredCustomers.length} of {customers.length} customers
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              1
            </button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              2
            </button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;