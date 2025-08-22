import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  MessageSquare,
  Clock,
  User,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  Edit,
  MoreVertical,
  Send,
  Paperclip,
  Star,
  Flag,
  Archive,
  RefreshCw,
  Download,
  Tag,
  Users,
  TrendingUp,
  Headphones,
  MessageCircle,
  Timer,
  Activity
} from 'lucide-react';

const CustomerSupport = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Sample support tickets data
  const [tickets] = useState([
    {
      id: 'TKT-001',
      subject: 'Order not delivered - Need urgent help',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 9876543210',
        avatar: null
      },
      category: 'Order Issues',
      priority: 'high',
      status: 'open',
      assignedTo: 'Sarah Johnson',
      createdAt: '2024-02-20T09:30:00Z',
      updatedAt: '2024-02-20T14:25:00Z',
      responseTime: '2h 15m',
      messages: 5,
      tags: ['delivery', 'urgent', 'order'],
      description: 'My order #MG2024001 was supposed to be delivered yesterday but I haven\'t received it yet. This is urgent as the medicines are for my elderly mother.',
      lastMessage: 'We have contacted the delivery partner and your order will be delivered by 6 PM today.',
      satisfaction: null
    },
    {
      id: 'TKT-002',
      subject: 'Wrong medicine delivered',
      customer: {
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 9876543211',
        avatar: null
      },
      category: 'Product Issues',
      priority: 'high',
      status: 'in-progress',
      assignedTo: 'Mike Wilson',
      createdAt: '2024-02-19T16:45:00Z',
      updatedAt: '2024-02-20T11:20:00Z',
      responseTime: '45m',
      messages: 8,
      tags: ['wrong product', 'replacement'],
      description: 'I ordered Paracetamol 500mg but received Paracetamol 650mg instead. Need immediate replacement.',
      lastMessage: 'We have initiated the replacement process. You will receive the correct medicine within 24 hours.',
      satisfaction: null
    },
    {
      id: 'TKT-003',
      subject: 'Payment deducted but order not confirmed',
      customer: {
        name: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 9876543212',
        avatar: null
      },
      category: 'Payment Issues',
      priority: 'medium',
      status: 'resolved',
      assignedTo: 'Emily Davis',
      createdAt: '2024-02-18T14:20:00Z',
      updatedAt: '2024-02-19T10:15:00Z',
      responseTime: '1h 30m',
      messages: 6,
      tags: ['payment', 'refund'],
      description: 'Payment of ₹850 was deducted from my account but the order status shows as failed. Please help.',
      lastMessage: 'Your payment has been refunded and will reflect in your account within 3-5 business days.',
      satisfaction: 5
    },
    {
      id: 'TKT-004',
      subject: 'Unable to upload prescription',
      customer: {
        name: 'Sneha Reddy',
        email: 'sneha.reddy@email.com',
        phone: '+91 9876543213',
        avatar: null
      },
      category: 'Technical Issues',
      priority: 'low',
      status: 'open',
      assignedTo: 'David Brown',
      createdAt: '2024-02-20T11:45:00Z',
      updatedAt: '2024-02-20T12:30:00Z',
      responseTime: '45m',
      messages: 3,
      tags: ['prescription', 'upload', 'technical'],
      description: 'I am trying to upload my prescription for ordering medicines but the upload button is not working.',
      lastMessage: 'Please try clearing your browser cache and try again. If the issue persists, please let us know.',
      satisfaction: null
    },
    {
      id: 'TKT-005',
      subject: 'Request for medicine information',
      customer: {
        name: 'Vikram Singh',
        email: 'vikram.singh@email.com',
        phone: '+91 9876543214',
        avatar: null
      },
      category: 'General Inquiry',
      priority: 'low',
      status: 'closed',
      assignedTo: 'Sarah Johnson',
      createdAt: '2024-02-17T13:15:00Z',
      updatedAt: '2024-02-18T09:45:00Z',
      responseTime: '2h 45m',
      messages: 4,
      tags: ['information', 'medicine'],
      description: 'Can you provide information about the side effects of Metformin 500mg?',
      lastMessage: 'We have provided detailed information about Metformin. Please consult your doctor for personalized advice.',
      satisfaction: 4
    },
    {
      id: 'TKT-006',
      subject: 'Expired medicine received',
      customer: {
        name: 'Kavya Nair',
        email: 'kavya.nair@email.com',
        phone: '+91 9876543215',
        avatar: null
      },
      category: 'Product Issues',
      priority: 'high',
      status: 'escalated',
      assignedTo: 'Mike Wilson',
      createdAt: '2024-02-20T08:20:00Z',
      updatedAt: '2024-02-20T15:10:00Z',
      responseTime: '1h 15m',
      messages: 7,
      tags: ['expired', 'quality', 'replacement'],
      description: 'I received Vitamin D3 tablets that expire next month. This is unacceptable for a 3-month supply.',
      lastMessage: 'This has been escalated to our quality team. We will replace the entire order with fresh stock.',
      satisfaction: null
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'open', label: 'Open' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' },
    { value: 'escalated', label: 'Escalated' }
  ];

  const priorityOptions = [
    { value: 'all', label: 'All Priority' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'Order Issues', label: 'Order Issues' },
    { value: 'Product Issues', label: 'Product Issues' },
    { value: 'Payment Issues', label: 'Payment Issues' },
    { value: 'Technical Issues', label: 'Technical Issues' },
    { value: 'General Inquiry', label: 'General Inquiry' },
    { value: 'Account Issues', label: 'Account Issues' }
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || ticket.status === selectedStatus;
    const matchesPriority = selectedPriority === 'all' || ticket.priority === selectedPriority;
    const matchesCategory = selectedCategory === 'all' || ticket.category === selectedCategory;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const getStatusColor = (status) => {
    const colors = {
      open: 'bg-blue-100 text-blue-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      resolved: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800',
      escalated: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      open: MessageCircle,
      'in-progress': Clock,
      resolved: CheckCircle,
      closed: XCircle,
      escalated: AlertTriangle
    };
    return icons[status] || MessageCircle;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'bg-blue-100 text-blue-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      urgent: 'bg-red-100 text-red-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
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

  const handleSelectTicket = (ticketId) => {
    setSelectedTickets(prev => 
      prev.includes(ticketId) 
        ? prev.filter(id => id !== ticketId)
        : [...prev, ticketId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTickets.length === filteredTickets.length) {
      setSelectedTickets([]);
    } else {
      setSelectedTickets(filteredTickets.map(ticket => ticket.id));
    }
  };

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
    setShowTicketModal(true);
  };

  const getTicketStats = () => {
    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'open').length;
    const inProgress = tickets.filter(t => t.status === 'in-progress').length;
    const resolved = tickets.filter(t => t.status === 'resolved').length;
    const avgResponseTime = '1h 45m'; // This would be calculated from actual data
    
    return { total, open, inProgress, resolved, avgResponseTime };
  };

  const stats = getTicketStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customer Support</h1>
            <p className="text-gray-600 mt-1">Manage customer support tickets and inquiries</p>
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
              <Plus className="w-4 h-4 mr-2" />
              New Ticket
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Tickets</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Headphones className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Open</p>
              <p className="text-2xl font-bold text-gray-900">{stats.open}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">{stats.inProgress}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-2xl font-bold text-gray-900">{stats.resolved}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Response</p>
              <p className="text-2xl font-bold text-gray-900">{stats.avgResponseTime}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Timer className="w-6 h-6 text-purple-600" />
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
              placeholder="Search tickets by ID, subject, or customer..."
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
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {priorityOptions.map(priority => (
              <option key={priority.value} value={priority.value}>{priority.label}</option>
            ))}
          </select>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categoryOptions.map(category => (
              <option key={category.value} value={category.value}>{category.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedTickets.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedTickets.length} ticket{selectedTickets.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                Mark Resolved
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                Assign
              </button>
              <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                Escalate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tickets Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedTickets.length === filteredTickets.length && filteredTickets.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ticket
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status & Priority
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTickets.map((ticket) => {
                const StatusIcon = getStatusIcon(ticket.status);
                
                return (
                  <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedTickets.includes(ticket.id)}
                        onChange={() => handleSelectTicket(ticket.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-blue-600">{ticket.id}</span>
                          {ticket.priority === 'high' || ticket.priority === 'urgent' ? (
                            <Flag className="w-4 h-4 text-red-500" />
                          ) : null}
                        </div>
                        <h3 className="text-sm font-medium text-gray-900 mt-1">{ticket.subject}</h3>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{ticket.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {ticket.tags.slice(0, 2).map((tag, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              {tag}
                            </span>
                          ))}
                          {ticket.tags.length > 2 && (
                            <span className="text-xs text-gray-500">+{ticket.tags.length - 2}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{ticket.customer.name}</div>
                          <div className="text-sm text-gray-500">{ticket.customer.email}</div>
                          <div className="text-xs text-gray-400">{ticket.customer.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {ticket.status.replace('-', ' ')}
                        </span>
                        <div>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                            {ticket.priority}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">{ticket.category}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="font-medium text-gray-900">{ticket.assignedTo}</div>
                        <div className="text-xs text-gray-500">Response: {ticket.responseTime}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="flex items-center space-x-3 mb-1">
                          <div className="flex items-center space-x-1">
                            <MessageSquare className="w-3 h-3 text-gray-400" />
                            <span className="text-gray-600">{ticket.messages}</span>
                          </div>
                          {ticket.satisfaction && (
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-yellow-500" />
                              <span className="text-gray-600">{ticket.satisfaction}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Updated {formatDate(ticket.updatedAt)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleViewTicket(ticket)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors" 
                          title="View Ticket"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors" title="Reply">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setShowDropdown(showDropdown === ticket.id ? null : ticket.id)}
                            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </button>
                          {showDropdown === ticket.id && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                              <div className="py-1">
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit Ticket
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Users className="w-4 h-4 mr-2" />
                                  Assign
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Flag className="w-4 h-4 mr-2" />
                                  Escalate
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

      {/* Ticket Detail Modal */}
      {showTicketModal && selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{selectedTicket.subject}</h2>
                  <p className="text-sm text-gray-500">Ticket ID: {selectedTicket.id}</p>
                </div>
                <button
                  onClick={() => setShowTicketModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-medium text-gray-900 mb-2">Original Message</h3>
                      <p className="text-gray-700">{selectedTicket.description}</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h3 className="font-medium text-gray-900 mb-2">Latest Response</h3>
                      <p className="text-gray-700">{selectedTicket.lastMessage}</p>
                    </div>
                    
                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="font-medium text-gray-900 mb-3">Reply to Customer</h3>
                      <textarea
                        rows="4"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Type your response..."
                      />
                      <div className="flex items-center justify-between mt-3">
                        <button className="inline-flex items-center px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                          <Paperclip className="w-4 h-4 mr-2" />
                          Attach File
                        </button>
                        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          <Send className="w-4 h-4 mr-2" />
                          Send Reply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">Customer Information</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{selectedTicket.customer.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{selectedTicket.customer.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{selectedTicket.customer.phone}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">Ticket Details</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm text-gray-600">Status</label>
                          <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="open">Open</option>
                            <option value="in-progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="text-sm text-gray-600">Priority</label>
                          <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="text-sm text-gray-600">Assigned To</label>
                          <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="sarah">Sarah Johnson</option>
                            <option value="mike">Mike Wilson</option>
                            <option value="emily">Emily Davis</option>
                            <option value="david">David Brown</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">Tags</h3>
                      <div className="flex flex-wrap gap-1">
                        {selectedTicket.tags.map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">Activity</h3>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Created: {formatDate(selectedTicket.createdAt)}</p>
                        <p>Updated: {formatDate(selectedTicket.updatedAt)}</p>
                        <p>Messages: {selectedTicket.messages}</p>
                        <p>Response Time: {selectedTicket.responseTime}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredTickets.length} of {tickets.length} tickets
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

export default CustomerSupport;