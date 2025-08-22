import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  X,
  Clock,
  AlertTriangle,
  Package,
  RefreshCw,
  MoreVertical,
  User,
  Calendar,
  DollarSign,
  FileText,
  Truck,
  RotateCcw,
  MessageSquare,
  Camera,
  Star,
  ThumbsUp,
  ThumbsDown,
  Edit,
  Send,
  Archive
} from 'lucide-react';

const Returns = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedReason, setSelectedReason] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedReturns, setSelectedReturns] = useState([]);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState(null);

  // Sample returns data
  const [returns] = useState([
    {
      id: 'RET-001',
      returnNumber: 'MG-RET-2024-001',
      orderNumber: '#MG2024001',
      invoiceNumber: 'MG-INV-2024-001',
      customer: {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+91 9876543210',
        address: '123 Main Street, Mumbai, Maharashtra 400001'
      },
      items: [
        { 
          name: 'Paracetamol 500mg', 
          quantity: 1, 
          returnQuantity: 1,
          price: 25, 
          reason: 'Damaged product',
          condition: 'damaged',
          images: ['image1.jpg', 'image2.jpg']
        }
      ],
      totalAmount: 25,
      refundAmount: 25,
      status: 'pending_approval',
      reason: 'damaged_product',
      requestDate: '2024-02-20T14:30:00Z',
      approvedDate: null,
      processedDate: null,
      refundedDate: null,
      customerNotes: 'Product arrived damaged, packaging was torn',
      adminNotes: '',
      images: ['return1.jpg', 'return2.jpg'],
      refundMethod: 'original_payment',
      priority: 'high',
      returnType: 'refund'
    },
    {
      id: 'RET-002',
      returnNumber: 'MG-RET-2024-002',
      orderNumber: '#MG2024002',
      invoiceNumber: 'MG-INV-2024-002',
      customer: {
        name: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+91 9876543211',
        address: '456 Park Avenue, Delhi, Delhi 110001'
      },
      items: [
        { 
          name: 'Face Moisturizer', 
          quantity: 1, 
          returnQuantity: 1,
          price: 450, 
          reason: 'Wrong product received',
          condition: 'unopened',
          images: ['image3.jpg']
        }
      ],
      totalAmount: 450,
      refundAmount: 450,
      status: 'approved',
      reason: 'wrong_product',
      requestDate: '2024-02-19T16:20:00Z',
      approvedDate: '2024-02-19T18:30:00Z',
      processedDate: null,
      refundedDate: null,
      customerNotes: 'Ordered moisturizer but received face wash',
      adminNotes: 'Verified - wrong product shipped. Approved for return.',
      images: ['return3.jpg'],
      refundMethod: 'original_payment',
      priority: 'medium',
      returnType: 'exchange'
    },
    {
      id: 'RET-003',
      returnNumber: 'MG-RET-2024-003',
      orderNumber: '#MG2024003',
      invoiceNumber: 'MG-INV-2024-003',
      customer: {
        name: 'Mike Johnson',
        email: 'mike.johnson@email.com',
        phone: '+91 9876543212',
        address: '789 Oak Street, Bangalore, Karnataka 560001'
      },
      items: [
        { 
          name: 'Protein Powder', 
          quantity: 1, 
          returnQuantity: 1,
          price: 2500, 
          reason: 'Product not as described',
          condition: 'opened',
          images: ['image4.jpg', 'image5.jpg']
        }
      ],
      totalAmount: 2500,
      refundAmount: 2375, // 5% restocking fee
      status: 'processing',
      reason: 'not_as_described',
      requestDate: '2024-02-18T12:15:00Z',
      approvedDate: '2024-02-18T15:45:00Z',
      processedDate: '2024-02-19T10:30:00Z',
      refundedDate: null,
      customerNotes: 'Flavor is different from what was advertised',
      adminNotes: 'Product received back. 5% restocking fee applied as product was opened.',
      images: ['return4.jpg'],
      refundMethod: 'original_payment',
      priority: 'low',
      returnType: 'refund'
    },
    {
      id: 'RET-004',
      returnNumber: 'MG-RET-2024-004',
      orderNumber: '#MG2024004',
      invoiceNumber: 'MG-INV-2024-004',
      customer: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@email.com',
        phone: '+91 9876543213',
        address: '321 Pine Street, Chennai, Tamil Nadu 600001'
      },
      items: [
        { 
          name: 'Blood Pressure Monitor', 
          quantity: 1, 
          returnQuantity: 1,
          price: 1200, 
          reason: 'Defective product',
          condition: 'defective',
          images: ['image6.jpg']
        }
      ],
      totalAmount: 1200,
      refundAmount: 1200,
      status: 'completed',
      reason: 'defective',
      requestDate: '2024-02-17T09:30:00Z',
      approvedDate: '2024-02-17T11:00:00Z',
      processedDate: '2024-02-17T14:20:00Z',
      refundedDate: '2024-02-18T10:15:00Z',
      customerNotes: 'Device not working properly, shows incorrect readings',
      adminNotes: 'Defective unit confirmed. Full refund processed.',
      images: ['return5.jpg'],
      refundMethod: 'original_payment',
      priority: 'high',
      returnType: 'refund'
    },
    {
      id: 'RET-005',
      returnNumber: 'MG-RET-2024-005',
      orderNumber: '#MG2024005',
      invoiceNumber: 'MG-INV-2024-005',
      customer: {
        name: 'David Brown',
        email: 'david.brown@email.com',
        phone: '+91 9876543214',
        address: '654 Elm Street, Pune, Maharashtra 411001'
      },
      items: [
        { 
          name: 'Vitamin C Tablets', 
          quantity: 2, 
          returnQuantity: 2,
          price: 150, 
          reason: 'Changed mind',
          condition: 'unopened',
          images: []
        }
      ],
      totalAmount: 300,
      refundAmount: 0,
      status: 'rejected',
      reason: 'changed_mind',
      requestDate: '2024-02-16T18:45:00Z',
      approvedDate: null,
      processedDate: null,
      refundedDate: null,
      customerNotes: 'No longer need these vitamins',
      adminNotes: 'Return rejected - vitamins cannot be returned after 24 hours as per policy.',
      images: [],
      refundMethod: 'original_payment',
      priority: 'low',
      returnType: 'refund'
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending_approval', label: 'Pending Approval' },
    { value: 'approved', label: 'Approved' },
    { value: 'processing', label: 'Processing' },
    { value: 'completed', label: 'Completed' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const reasonOptions = [
    { value: 'all', label: 'All Reasons' },
    { value: 'damaged_product', label: 'Damaged Product' },
    { value: 'wrong_product', label: 'Wrong Product' },
    { value: 'defective', label: 'Defective' },
    { value: 'not_as_described', label: 'Not as Described' },
    { value: 'changed_mind', label: 'Changed Mind' },
    { value: 'expired', label: 'Expired Product' }
  ];

  const filteredReturns = returns.filter(returnItem => {
    const matchesSearch = returnItem.returnNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         returnItem.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         returnItem.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || returnItem.status === selectedStatus;
    const matchesReason = selectedReason === 'all' || returnItem.reason === selectedReason;
    
    return matchesSearch && matchesStatus && matchesReason;
  });

  const getStatusColor = (status) => {
    const colors = {
      pending_approval: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-blue-100 text-blue-800',
      processing: 'bg-purple-100 text-purple-800',
      completed: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending_approval: Clock,
      approved: CheckCircle,
      processing: Package,
      completed: CheckCircle,
      rejected: X
    };
    return icons[status] || Clock;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const handleSelectReturn = (returnId) => {
    setSelectedReturns(prev => 
      prev.includes(returnId) 
        ? prev.filter(id => id !== returnId)
        : [...prev, returnId]
    );
  };

  const handleSelectAll = () => {
    if (selectedReturns.length === filteredReturns.length) {
      setSelectedReturns([]);
    } else {
      setSelectedReturns(filteredReturns.map(returnItem => returnItem.id));
    }
  };

  const handleViewReturn = (returnItem) => {
    setSelectedReturn(returnItem);
    setShowReturnModal(true);
    setShowDropdown(null);
  };

  const getReturnStats = () => {
    const total = returns.length;
    const pending = returns.filter(r => r.status === 'pending_approval').length;
    const approved = returns.filter(r => r.status === 'approved').length;
    const processing = returns.filter(r => r.status === 'processing').length;
    const completed = returns.filter(r => r.status === 'completed').length;
    const totalRefunded = returns.filter(r => r.status === 'completed').reduce((sum, r) => sum + r.refundAmount, 0);
    
    return { total, pending, approved, processing, completed, totalRefunded };
  };

  const stats = getReturnStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Returns Management</h1>
            <p className="text-gray-600 mt-1">Handle product returns and refund requests</p>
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
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Returns</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <RotateCcw className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-gray-900">{stats.approved}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Processing</p>
              <p className="text-2xl font-bold text-gray-900">{stats.processing}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Refunded</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalRefunded)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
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
              placeholder="Search returns by number, order, or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {statusOptions.map(status => (
              <option key={status.value} value={status.value}>{status.label}</option>
            ))}
          </select>
          
          <select
            value={selectedReason}
            onChange={(e) => setSelectedReason(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {reasonOptions.map(reason => (
              <option key={reason.value} value={reason.value}>{reason.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedReturns.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedReturns.length} return{selectedReturns.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                Approve Selected
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                Process Selected
              </button>
              <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                Reject Selected
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Returns Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedReturns.length === filteredReturns.length && filteredReturns.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Return Details
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reason
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredReturns.map((returnItem) => {
                const StatusIcon = getStatusIcon(returnItem.status);
                
                return (
                  <tr key={returnItem.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedReturns.includes(returnItem.id)}
                        onChange={() => handleSelectReturn(returnItem.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{returnItem.returnNumber}</div>
                        <div className="text-sm text-gray-500">Order: {returnItem.orderNumber}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(returnItem.priority)}`}>
                            {returnItem.priority}
                          </span>
                          <span className="text-xs text-gray-400">{returnItem.returnType}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{returnItem.customer.name}</div>
                          <div className="text-sm text-gray-500">{returnItem.customer.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        {returnItem.items.map((item, index) => (
                          <div key={index} className="text-sm text-gray-900">
                            {item.name} (x{item.returnQuantity})
                          </div>
                        ))}
                        <div className="text-xs text-gray-500 mt-1">
                          {returnItem.items.length} item{returnItem.items.length > 1 ? 's' : ''}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{formatCurrency(returnItem.totalAmount)}</div>
                      <div className="text-sm text-green-600">Refund: {formatCurrency(returnItem.refundAmount)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(returnItem.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {returnItem.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{returnItem.reason.replace('_', ' ')}</div>
                      {returnItem.items[0]?.condition && (
                        <div className="text-xs text-gray-500 mt-1">
                          Condition: {returnItem.items[0].condition}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{formatDate(returnItem.requestDate)}</div>
                      {returnItem.approvedDate && (
                        <div className="text-xs text-green-600">Approved: {formatDate(returnItem.approvedDate)}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewReturn(returnItem)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {returnItem.status === 'pending_approval' && (
                          <>
                            <button
                              className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                              title="Approve"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                              title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <div className="relative">
                          <button
                            onClick={() => setShowDropdown(showDropdown === returnItem.id ? null : returnItem.id)}
                            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </button>
                          {showDropdown === returnItem.id && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                              <div className="py-1">
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit Return
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Send className="w-4 h-4 mr-2" />
                                  Contact Customer
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <FileText className="w-4 h-4 mr-2" />
                                  Generate Report
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Archive className="w-4 h-4 mr-2" />
                                  Archive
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

      {/* Return Details Modal */}
      {showReturnModal && selectedReturn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">Return Details</h2>
                  <p className="text-gray-600">{selectedReturn.returnNumber}</p>
                </div>
                <button
                  onClick={() => setShowReturnModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Return Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Return Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Return Number:</span>
                      <span className="text-gray-900 font-medium">{selectedReturn.returnNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order Number:</span>
                      <span className="text-gray-900 font-medium">{selectedReturn.orderNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Return Type:</span>
                      <span className="text-gray-900 font-medium capitalize">{selectedReturn.returnType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Priority:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(selectedReturn.priority)}`}>
                        {selectedReturn.priority}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedReturn.status)}`}>
                        {selectedReturn.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Customer Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-900">{selectedReturn.customer.name}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MessageSquare className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-900">{selectedReturn.customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MessageSquare className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-900">{selectedReturn.customer.phone}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Return Items */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Return Items</h3>
                <div className="bg-gray-50 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Condition</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {selectedReturn.items.map((item, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 text-sm text-gray-900">{item.name}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{item.returnQuantity}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{item.reason}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 capitalize">{item.condition}</td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900">{formatCurrency(item.price * item.returnQuantity)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Timeline */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Return Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Return Requested</p>
                      <p className="text-sm text-gray-500">{formatDate(selectedReturn.requestDate)}</p>
                    </div>
                  </div>
                  {selectedReturn.approvedDate && (
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Return Approved</p>
                        <p className="text-sm text-gray-500">{formatDate(selectedReturn.approvedDate)}</p>
                      </div>
                    </div>
                  )}
                  {selectedReturn.processedDate && (
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Package className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Return Processed</p>
                        <p className="text-sm text-gray-500">{formatDate(selectedReturn.processedDate)}</p>
                      </div>
                    </div>
                  )}
                  {selectedReturn.refundedDate && (
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <DollarSign className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Refund Completed</p>
                        <p className="text-sm text-gray-500">{formatDate(selectedReturn.refundedDate)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Customer Notes</h4>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{selectedReturn.customerNotes || 'No notes provided'}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Admin Notes</h4>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{selectedReturn.adminNotes || 'No admin notes'}</p>
                  </div>
                </div>
              </div>

              {/* Refund Summary */}
              <div className="mt-6 bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Refund Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Original Amount:</span>
                    <span className="font-semibold">{formatCurrency(selectedReturn.totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Refund Amount:</span>
                    <span className="font-semibold text-green-600">{formatCurrency(selectedReturn.refundAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Refund Method:</span>
                    <span className="font-semibold">{selectedReturn.refundMethod.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                {selectedReturn.status === 'pending_approval' && (
                  <>
                    <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      Approve Return
                    </button>
                    <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                      Reject Return
                    </button>
                  </>
                )}
                {selectedReturn.status === 'approved' && (
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Process Return
                  </button>
                )}
                <button className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Contact Customer
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredReturns.length} of {returns.length} returns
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

export default Returns;