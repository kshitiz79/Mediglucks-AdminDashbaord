import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  RefreshCw,
  Calendar,
  Clock,
  User,
  Activity,
  Eye,
  Edit,
  Trash2,
  Plus,
  Settings,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  LogIn,
  LogOut,
  FileText,
  Package,
  ShoppingCart,
  Users,
  Database,
  Key,
  Globe,
  Smartphone,
  Monitor,
  Info
} from 'lucide-react';

const ActivityLogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState('all');
  const [selectedAction, setSelectedAction] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('today');
  const [showFilters, setShowFilters] = useState(false);

  // Sample activity logs data
  const [activityLogs] = useState([
    {
      id: 1,
      user: 'John Smith',
      userEmail: 'john.smith@mediglucks.com',
      action: 'Login',
      category: 'Authentication',
      description: 'User logged in successfully',
      details: 'Login from Chrome browser on Desktop',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      device: 'Desktop - Chrome',
      location: 'Mumbai, India',
      timestamp: '2024-02-20T14:25:00Z',
      status: 'success',
      severity: 'info'
    },
    {
      id: 2,
      user: 'Sarah Johnson',
      userEmail: 'sarah.johnson@mediglucks.com',
      action: 'Product Updated',
      category: 'Product Management',
      description: 'Updated product "Paracetamol 500mg"',
      details: 'Changed price from ₹20 to ₹25, updated stock quantity to 150',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      device: 'Desktop - Safari',
      location: 'Mumbai, India',
      timestamp: '2024-02-20T13:45:00Z',
      status: 'success',
      severity: 'info'
    },
    {
      id: 3,
      user: 'Mike Wilson',
      userEmail: 'mike.wilson@mediglucks.com',
      action: 'Order Processed',
      category: 'Order Management',
      description: 'Processed order #MG2024001',
      details: 'Order status changed from "Pending" to "Processing", assigned to delivery partner',
      ipAddress: '192.168.1.102',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      device: 'Desktop - Chrome',
      location: 'Mumbai, India',
      timestamp: '2024-02-20T12:30:00Z',
      status: 'success',
      severity: 'info'
    },
    {
      id: 4,
      user: 'Emily Davis',
      userEmail: 'emily.davis@mediglucks.com',
      action: 'Failed Login',
      category: 'Authentication',
      description: 'Failed login attempt',
      details: 'Invalid password entered, account temporarily locked after 3 attempts',
      ipAddress: '203.0.113.1',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X)',
      device: 'Mobile - Safari',
      location: 'Delhi, India',
      timestamp: '2024-02-20T11:15:00Z',
      status: 'failed',
      severity: 'warning'
    },
    {
      id: 5,
      user: 'David Brown',
      userEmail: 'david.brown@mediglucks.com',
      action: 'Customer Created',
      category: 'Customer Management',
      description: 'Created new customer account',
      details: 'Customer: Jane Doe (jane.doe@email.com), Phone: +91 9876543210',
      ipAddress: '192.168.1.103',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      device: 'Desktop - Edge',
      location: 'Mumbai, India',
      timestamp: '2024-02-20T10:45:00Z',
      status: 'success',
      severity: 'info'
    },
    {
      id: 6,
      user: 'John Smith',
      userEmail: 'john.smith@mediglucks.com',
      action: 'Settings Changed',
      category: 'System Settings',
      description: 'Updated notification settings',
      details: 'Enabled SMS notifications for critical alerts, disabled weekend notifications',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      device: 'Desktop - Chrome',
      location: 'Mumbai, India',
      timestamp: '2024-02-20T09:30:00Z',
      status: 'success',
      severity: 'info'
    },
    {
      id: 7,
      user: 'Sarah Johnson',
      userEmail: 'sarah.johnson@mediglucks.com',
      action: 'Bulk Product Import',
      category: 'Product Management',
      description: 'Imported 150 products via CSV',
      details: 'Successfully imported 142 products, 8 failed due to validation errors',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      device: 'Desktop - Safari',
      location: 'Mumbai, India',
      timestamp: '2024-02-19T16:20:00Z',
      status: 'partial',
      severity: 'warning'
    },
    {
      id: 8,
      user: 'System',
      userEmail: 'system@mediglucks.com',
      action: 'Database Backup',
      category: 'System Maintenance',
      description: 'Automated database backup completed',
      details: 'Daily backup completed successfully, backup size: 2.3GB',
      ipAddress: '127.0.0.1',
      userAgent: 'System Process',
      device: 'Server',
      location: 'Mumbai, India',
      timestamp: '2024-02-20T02:00:00Z',
      status: 'success',
      severity: 'info'
    },
    {
      id: 9,
      user: 'Mike Wilson',
      userEmail: 'mike.wilson@mediglucks.com',
      action: 'Inventory Alert',
      category: 'Inventory Management',
      description: 'Low stock alert triggered',
      details: 'Vitamin D3 Capsules stock below threshold (5 units remaining)',
      ipAddress: '192.168.1.102',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      device: 'Desktop - Chrome',
      location: 'Mumbai, India',
      timestamp: '2024-02-19T14:15:00Z',
      status: 'success',
      severity: 'warning'
    },
    {
      id: 10,
      user: 'Emily Davis',
      userEmail: 'emily.davis@mediglucks.com',
      action: 'User Role Changed',
      category: 'User Management',
      description: 'Changed user role from Editor to Manager',
      details: 'User: David Brown, Previous role: Editor, New role: Manager',
      ipAddress: '192.168.1.104',
      userAgent: 'Mozilla/5.0 (iPad; CPU OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15',
      device: 'Tablet - Safari',
      location: 'Mumbai, India',
      timestamp: '2024-02-19T11:30:00Z',
      status: 'success',
      severity: 'info'
    }
  ]);

  const userOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'John Smith', label: 'John Smith' },
    { value: 'Sarah Johnson', label: 'Sarah Johnson' },
    { value: 'Mike Wilson', label: 'Mike Wilson' },
    { value: 'Emily Davis', label: 'Emily Davis' },
    { value: 'David Brown', label: 'David Brown' },
    { value: 'System', label: 'System' }
  ];

  const actionOptions = [
    { value: 'all', label: 'All Actions' },
    { value: 'Login', label: 'Login' },
    { value: 'Logout', label: 'Logout' },
    { value: 'Product Updated', label: 'Product Updated' },
    { value: 'Order Processed', label: 'Order Processed' },
    { value: 'Customer Created', label: 'Customer Created' },
    { value: 'Settings Changed', label: 'Settings Changed' },
    { value: 'Failed Login', label: 'Failed Login' }
  ];

  const timeRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUser = selectedUser === 'all' || log.user === selectedUser;
    const matchesAction = selectedAction === 'all' || log.action === selectedAction;
    
    return matchesSearch && matchesUser && matchesAction;
  });

  const getStatusColor = (status) => {
    const colors = {
      success: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
      partial: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      success: CheckCircle,
      failed: XCircle,
      partial: AlertTriangle,
      pending: Clock
    };
    return icons[status] || CheckCircle;
  };

  const getSeverityColor = (severity) => {
    const colors = {
      info: 'text-blue-600',
      warning: 'text-yellow-600',
      error: 'text-red-600',
      critical: 'text-red-700'
    };
    return colors[severity] || 'text-gray-600';
  };

  const getActionIcon = (action) => {
    const icons = {
      'Login': LogIn,
      'Logout': LogOut,
      'Product Updated': Package,
      'Order Processed': ShoppingCart,
      'Customer Created': Users,
      'Settings Changed': Settings,
      'Failed Login': AlertTriangle,
      'Database Backup': Database,
      'Inventory Alert': AlertTriangle,
      'User Role Changed': Shield
    };
    return icons[action] || Activity;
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

  const getActivityStats = () => {
    const total = activityLogs.length;
    const today = activityLogs.filter(log => {
      const logDate = new Date(log.timestamp);
      const today = new Date();
      return logDate.toDateString() === today.toDateString();
    }).length;
    const failed = activityLogs.filter(log => log.status === 'failed').length;
    const warnings = activityLogs.filter(log => log.severity === 'warning').length;
    
    return { total, today, failed, warnings };
  };

  const stats = getActivityStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Activity Logs</h1>
            <p className="text-gray-600 mt-1">Monitor user activities and system events</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export Logs
            </button>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Activities</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Today's Activities</p>
              <p className="text-2xl font-bold text-gray-900">{stats.today}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Failed Actions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.failed}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Warnings</p>
              <p className="text-2xl font-bold text-gray-900">{stats.warnings}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {userOptions.map(user => (
                <option key={user.value} value={user.value}>{user.label}</option>
              ))}
            </select>
            
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {actionOptions.map(action => (
                <option key={action.value} value={action.value}>{action.label}</option>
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
      )}

      {/* Activity Logs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
        </div>
        
        <div className="divide-y divide-gray-100">
          {filteredLogs.map((log) => {
            const StatusIcon = getStatusIcon(log.status);
            const ActionIcon = getActionIcon(log.action);
            
            return (
              <div key={log.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    log.status === 'success' ? 'bg-green-100' :
                    log.status === 'failed' ? 'bg-red-100' :
                    log.status === 'partial' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    <ActionIcon className={`w-5 h-5 ${
                      log.status === 'success' ? 'text-green-600' :
                      log.status === 'failed' ? 'text-red-600' :
                      log.status === 'partial' ? 'text-yellow-600' : 'text-blue-600'
                    }`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-sm font-semibold text-gray-900">{log.action}</h3>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(log.status)}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {log.status}
                        </span>
                        <span className="text-xs text-gray-500">{log.category}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-500">{formatDate(log.timestamp)}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-700 mb-2">{log.description}</p>
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{log.user}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Globe className="w-3 h-3" />
                        <span>{log.ipAddress}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {log.device.includes('Mobile') ? (
                          <Smartphone className="w-3 h-3" />
                        ) : (
                          <Monitor className="w-3 h-3" />
                        )}
                        <span>{log.device}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>{log.location}</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-start space-x-2">
                        <Info className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs font-medium text-gray-700 mb-1">Details:</p>
                          <p className="text-xs text-gray-600">{log.details}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View Details">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredLogs.length} of {activityLogs.length} activities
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
              3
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

export default ActivityLogs;