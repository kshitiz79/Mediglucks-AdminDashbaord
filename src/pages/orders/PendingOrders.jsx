import React, { useState } from 'react';
import {
  Search,
  Filter,
  Clock,
  AlertTriangle,
  CheckCircle,
  X,
  Eye,
  Edit,
  Phone,
  Mail,
  MapPin,
  Package,
  DollarSign,
  Calendar,
  User,
  MoreVertical,
  RefreshCw,
  Download,
  Play,
  Pause
} from 'lucide-react';

const PendingOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedOrders, setSelectedOrders] = useState([]);

  // Sample pending orders data
  const [pendingOrders] = useState([
    {
      id: 'ORD-001',
      orderNumber: '#MG2024001',
      customer: {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+91 9876543210',
        address: '123 Main Street, Mumbai, Maharashtra 400001'
      },
      items: [
        { name: 'Paracetamol 500mg', quantity: 2, price: 25 },
        { name: 'Vitamin D3 Capsules', quantity: 1, price: 299 }
      ],
      total: 414,
      orderDate: '2024-02-20T10:30:00Z',
      priority: 'high',
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card',
      estimatedProcessingTime: '2 hours',
      notes: 'Customer requested express delivery',
      waitingTime: '4 hours 30 minutes',
      status: 'payment_verified'
    },
    {
      id: 'ORD-002',
      orderNumber: '#MG2024002',
      customer: {
        name: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+91 9876543211',
        address: '456 Park Avenue, Delhi, Delhi 110001'
      },
      items: [
        { name: 'Cough Syrup', quantity: 1, price: 85 },
        { name: 'Face Moisturizer', quantity: 1, price: 450 }
      ],
      total: 539,
      orderDate: '2024-02-20T08:15:00Z',
      priority: 'medium',
      paymentStatus: 'paid',
      paymentMethod: 'UPI',
      estimatedProcessingTime: '3 hours',
      notes: '',
      waitingTime: '6 hours 45 minutes',
      status: 'inventory_check'
    },
    {
      id: 'ORD-003',
      orderNumber: '#MG2024003',
      customer: {
        name: 'Mike Johnson',
        email: 'mike.johnson@email.com',
        phone: '+91 9876543212',
        address: '789 Oak Street, Bangalore, Karnataka 560001'
      },
      items: [
        { name: 'Protein Powder', quantity: 1, price: 2500 }
      ],
      total: 2600,
      orderDate: '2024-02-20T06:45:00Z',
      priority: 'high',
      paymentStatus: 'pending',
      paymentMethod: 'Net Banking',
      estimatedProcessingTime: '1 hour',
      notes: 'Bulk order - verify stock availability',
      waitingTime: '8 hours 15 minutes',
      status: 'payment_pending'
    },
    {
      id: 'ORD-004',
      orderNumber: '#MG2024004',
      customer: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@email.com',
        phone: '+91 9876543213',
        address: '321 Pine Street, Chennai, Tamil Nadu 600001'
      },
      items: [
        { name: 'Blood Pressure Monitor', quantity: 1, price: 1200 }
      ],
      total: 1275,
      orderDate: '2024-02-19T22:30:00Z',
      priority: 'medium',
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card',
      estimatedProcessingTime: '4 hours',
      notes: 'Medical device - requires careful packaging',
      waitingTime: '12 hours 30 minutes',
      status: 'awaiting_approval'
    },
    {
      id: 'ORD-005',
      orderNumber: '#MG2024005',
      customer: {
        name: 'David Brown',
        email: 'david.brown@email.com',
        phone: '+91 9876543214',
        address: '654 Elm Street, Pune, Maharashtra 411001'
      },
      items: [
        { name: 'Vitamin C Tablets', quantity: 3, price: 150 }
      ],
      total: 500,
      orderDate: '2024-02-19T20:15:00Z',
      priority: 'low',
      paymentStatus: 'failed',
      paymentMethod: 'Debit Card',
      estimatedProcessingTime: '6 hours',
      notes: 'Payment failed - customer contacted',
      waitingTime: '14 hours 45 minutes',
      status: 'payment_failed'
    }
  ]);

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const timeRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: '1h', label: 'Last 1 Hour' },
    { value: '6h', label: 'Last 6 Hours' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' }
  ];

  const filteredOrders = pendingOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = selectedPriority === 'all' || order.priority === selectedPriority;
    
    return matchesSearch && matchesPriority;
  });

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      payment_verified: 'bg-green-100 text-green-800',
      inventory_check: 'bg-blue-100 text-blue-800',
      payment_pending: 'bg-yellow-100 text-yellow-800',
      awaiting_approval: 'bg-purple-100 text-purple-800',
      payment_failed: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      payment_verified: CheckCircle,
      inventory_check: Package,
      payment_pending: Clock,
      awaiting_approval: AlertTriangle,
      payment_failed: X
    };
    return icons[status] || Clock;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSelectOrder = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map(order => order.id));
    }
  };

  const getPendingStats = () => {
    const total = pendingOrders.length;
    const highPriority = pendingOrders.filter(o => o.priority === 'high').length;
    const paymentPending = pendingOrders.filter(o => o.paymentStatus === 'pending' || o.paymentStatus === 'failed').length;
    const overdue = pendingOrders.filter(o => {
      const orderTime = new Date(o.orderDate);
      const now = new Date();
      const hoursWaiting = (now - orderTime) / (1000 * 60 * 60);
      return hoursWaiting > 24;
    }).length;
    
    return { total, highPriority, paymentPending, overdue };
  };

  const stats = getPendingStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pending Orders</h1>
            <p className="text-gray-600 mt-1">Manage orders awaiting processing and approval</p>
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
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Play className="w-4 h-4 mr-2" />
              Process Selected
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Pending</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Priority</p>
              <p className="text-2xl font-bold text-gray-900">{stats.highPriority}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Payment Issues</p>
              <p className="text-2xl font-bold text-gray-900">{stats.paymentPending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-gray-900">{stats.overdue}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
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
              placeholder="Search orders by order number, customer name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {priorityOptions.map(priority => (
              <option key={priority.value} value={priority.value}>{priority.label}</option>
            ))}
          </select>
          
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {timeRangeOptions.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedOrders.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedOrders.length} order{selectedOrders.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                Approve & Process
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                Hold
              </button>
              <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const StatusIcon = getStatusIcon(order.status);
          
          return (
            <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <input
                    type="checkbox"
                    checked={selectedOrders.includes(order.id)}
                    onChange={() => handleSelectOrder(order.id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{order.orderNumber}</h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(order.priority)}`}>
                        {order.priority} priority
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {order.status.replace('_', ' ')}
                      </span>
                      <span className="text-sm text-gray-500">Waiting: {order.waitingTime}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-gray-900">₹{order.total}</span>
                  <div className="relative">
                    <button
                      onClick={() => setShowDropdown(showDropdown === order.id ? null : order.id)}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                    {showDropdown === order.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                        <div className="py-1">
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-green-600 hover:bg-green-50">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve & Process
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-yellow-600 hover:bg-yellow-50">
                            <Pause className="w-4 h-4 mr-2" />
                            Hold Order
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                            <X className="w-4 h-4 mr-2" />
                            Cancel Order
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Customer Info */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Customer Information</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{order.customer.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{order.customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{order.customer.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Order Details */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Order Details</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{formatDate(order.orderDate)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Package className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{order.paymentMethod} - {order.paymentStatus}</span>
                    </div>
                  </div>
                </div>

                {/* Processing Info */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Processing Information</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">Est. Time: {order.estimatedProcessingTime}</span>
                    </div>
                    {order.notes && (
                      <div className="text-sm text-gray-600 bg-yellow-50 p-2 rounded">
                        <strong>Note:</strong> {order.notes}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Items Preview */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <h4 className="font-medium text-gray-900 mb-2">Items</h4>
                <div className="flex flex-wrap gap-2">
                  {order.items.map((item, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 bg-gray-100 rounded text-sm text-gray-700">
                      {item.name} (x{item.quantity})
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-gray-100">
                <button className="px-3 py-1 border border-gray-200 text-gray-700 rounded hover:bg-gray-50 transition-colors text-sm">
                  Contact Customer
                </button>
                <button className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors text-sm">
                  Hold
                </button>
                <button className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors text-sm">
                  Approve & Process
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredOrders.length} of {pendingOrders.length} pending orders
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

export default PendingOrders;