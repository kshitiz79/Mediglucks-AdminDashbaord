import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  Calendar,
  Clock,
  Users,
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Download,
  Upload,
  Settings,
  Bell,
  FileText,
  Activity,
  Zap,
  Award,
  Star,
  Heart,
  ShoppingCart,
  Package,
  MapPin,
  Send,
  Share2,
  ExternalLink,
  MousePointer,
  BarChart3,
  PieChart,
  Layers,
  Database,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  ArrowUpRight,
  ArrowDownLeft,
  Repeat,
  Shield,
  Lock,
  AlertCircle,
  Info,
  User,
  Building,
  Banknote,
  Wallet,
  Receipt,
  Target
} from 'lucide-react';

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedMethod, setSelectedMethod] = useState('all');
  const [selectedDateRange, setSelectedDateRange] = useState('today');
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [activeTab, setActiveTab] = useState('transactions');

  // Sample transactions data
  const [transactions] = useState([
    {
      id: 1,
      transactionId: 'TXN-2024-001',
      orderId: 'ORD-2024-001',
      customerId: 'CUST-001',
      customerName: 'Rajesh Kumar',
      customerEmail: 'rajesh.kumar@email.com',
      customerPhone: '+91 9876543210',
      amount: 750.00,
      currency: 'INR',
      type: 'payment',
      status: 'completed',
      paymentMethod: 'upi',
      paymentProvider: 'Razorpay',
      gatewayTransactionId: 'pay_MediGlucks001',
      gatewayOrderId: 'order_MediGlucks001',
      description: 'Payment for medicines and health products',
      createdAt: '2024-06-20T14:30:00Z',
      updatedAt: '2024-06-20T14:31:15Z',
      completedAt: '2024-06-20T14:31:15Z',
      failureReason: null,
      refundAmount: 0,
      refundStatus: null,
      fees: {
        gateway: 15.00,
        platform: 5.00,
        total: 20.00
      },
      billingAddress: {
        name: 'Rajesh Kumar',
        address: '123 Health Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India'
      },
      paymentDetails: {
        upiId: 'rajesh@paytm',
        bankName: 'State Bank of India',
        last4: null,
        cardType: null
      },
      riskScore: 'low',
      fraudCheck: 'passed',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      deviceType: 'desktop',
      location: 'Mumbai, Maharashtra',
      tags: ['medicine', 'health', 'regular-customer'],
      notes: 'Regular customer, smooth transaction',
      isRecurring: false,
      subscriptionId: null,
      webhookStatus: 'delivered',
      reconciliationStatus: 'matched'
    },
    {
      id: 2,
      transactionId: 'TXN-2024-002',
      orderId: 'ORD-2024-002',
      customerId: 'CUST-002',
      customerName: 'Priya Sharma',
      customerEmail: 'priya.sharma@email.com',
      customerPhone: '+91 9876543211',
      amount: 1250.00,
      currency: 'INR',
      type: 'payment',
      status: 'failed',
      paymentMethod: 'credit_card',
      paymentProvider: 'Razorpay',
      gatewayTransactionId: 'pay_MediGlucks002',
      gatewayOrderId: 'order_MediGlucks002',
      description: 'Payment for diabetes care products',
      createdAt: '2024-06-20T12:15:00Z',
      updatedAt: '2024-06-20T12:16:30Z',
      completedAt: null,
      failureReason: 'Insufficient funds',
      refundAmount: 0,
      refundStatus: null,
      fees: {
        gateway: 0,
        platform: 0,
        total: 0
      },
      billingAddress: {
        name: 'Priya Sharma',
        address: '456 Wellness Avenue',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        country: 'India'
      },
      paymentDetails: {
        upiId: null,
        bankName: 'HDFC Bank',
        last4: '4532',
        cardType: 'Visa'
      },
      riskScore: 'medium',
      fraudCheck: 'passed',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X)',
      deviceType: 'mobile',
      location: 'Bangalore, Karnataka',
      tags: ['diabetes', 'failed-payment', 'retry-needed'],
      notes: 'Customer contacted for payment retry',
      isRecurring: false,
      subscriptionId: null,
      webhookStatus: 'delivered',
      reconciliationStatus: 'pending'
    },
    {
      id: 3,
      transactionId: 'TXN-2024-003',
      orderId: 'ORD-2024-003',
      customerId: 'CUST-003',
      customerName: 'Amit Patel',
      customerEmail: 'amit.patel@email.com',
      customerPhone: '+91 9876543212',
      amount: 2100.00,
      currency: 'INR',
      type: 'payment',
      status: 'pending',
      paymentMethod: 'net_banking',
      paymentProvider: 'PayU',
      gatewayTransactionId: 'pay_MediGlucks003',
      gatewayOrderId: 'order_MediGlucks003',
      description: 'Payment for wellness supplements and vitamins',
      createdAt: '2024-06-20T16:45:00Z',
      updatedAt: '2024-06-20T16:45:00Z',
      completedAt: null,
      failureReason: null,
      refundAmount: 0,
      refundStatus: null,
      fees: {
        gateway: 42.00,
        platform: 8.00,
        total: 50.00
      },
      billingAddress: {
        name: 'Amit Patel',
        address: '789 Fitness Road',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380001',
        country: 'India'
      },
      paymentDetails: {
        upiId: null,
        bankName: 'ICICI Bank',
        last4: null,
        cardType: null
      },
      riskScore: 'low',
      fraudCheck: 'passed',
      ipAddress: '192.168.1.102',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      deviceType: 'desktop',
      location: 'Ahmedabad, Gujarat',
      tags: ['wellness', 'supplements', 'high-value'],
      notes: 'High-value transaction, monitoring for completion',
      isRecurring: false,
      subscriptionId: null,
      webhookStatus: 'pending',
      reconciliationStatus: 'pending'
    },
    {
      id: 4,
      transactionId: 'TXN-2024-004',
      orderId: null,
      customerId: 'CUST-001',
      customerName: 'Rajesh Kumar',
      customerEmail: 'rajesh.kumar@email.com',
      customerPhone: '+91 9876543210',
      amount: -150.00,
      currency: 'INR',
      type: 'refund',
      status: 'completed',
      paymentMethod: 'upi',
      paymentProvider: 'Razorpay',
      gatewayTransactionId: 'rfnd_MediGlucks001',
      gatewayOrderId: 'order_MediGlucks001',
      description: 'Refund for damaged product',
      createdAt: '2024-06-19T10:20:00Z',
      updatedAt: '2024-06-19T10:25:30Z',
      completedAt: '2024-06-19T10:25:30Z',
      failureReason: null,
      refundAmount: 150.00,
      refundStatus: 'processed',
      fees: {
        gateway: -3.00,
        platform: -1.00,
        total: -4.00
      },
      billingAddress: {
        name: 'Rajesh Kumar',
        address: '123 Health Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India'
      },
      paymentDetails: {
        upiId: 'rajesh@paytm',
        bankName: 'State Bank of India',
        last4: null,
        cardType: null
      },
      riskScore: 'low',
      fraudCheck: 'passed',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      deviceType: 'desktop',
      location: 'Mumbai, Maharashtra',
      tags: ['refund', 'damaged-product', 'customer-service'],
      notes: 'Refund processed for damaged medicine bottle',
      isRecurring: false,
      subscriptionId: null,
      webhookStatus: 'delivered',
      reconciliationStatus: 'matched'
    },
    {
      id: 5,
      transactionId: 'TXN-2024-005',
      orderId: 'ORD-2024-005',
      customerId: 'CUST-004',
      customerName: 'Sneha Reddy',
      customerEmail: 'sneha.reddy@email.com',
      customerPhone: '+91 9876543213',
      amount: 450.00,
      currency: 'INR',
      type: 'payment',
      status: 'completed',
      paymentMethod: 'wallet',
      paymentProvider: 'Paytm',
      gatewayTransactionId: 'pay_MediGlucks005',
      gatewayOrderId: 'order_MediGlucks005',
      description: 'Payment for baby care products',
      createdAt: '2024-06-20T09:30:00Z',
      updatedAt: '2024-06-20T09:31:45Z',
      completedAt: '2024-06-20T09:31:45Z',
      failureReason: null,
      refundAmount: 0,
      refundStatus: null,
      fees: {
        gateway: 9.00,
        platform: 3.00,
        total: 12.00
      },
      billingAddress: {
        name: 'Sneha Reddy',
        address: '321 Care Lane',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500001',
        country: 'India'
      },
      paymentDetails: {
        upiId: null,
        bankName: null,
        last4: null,
        cardType: null
      },
      riskScore: 'low',
      fraudCheck: 'passed',
      ipAddress: '192.168.1.103',
      userAgent: 'Mozilla/5.0 (Android 11; Mobile; rv:68.0)',
      deviceType: 'mobile',
      location: 'Hyderabad, Telangana',
      tags: ['baby-care', 'wallet-payment', 'mobile'],
      notes: 'Quick wallet payment, instant confirmation',
      isRecurring: false,
      subscriptionId: null,
      webhookStatus: 'delivered',
      reconciliationStatus: 'matched'
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'completed', label: 'Completed' },
    { value: 'pending', label: 'Pending' },
    { value: 'failed', label: 'Failed' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'refunded', label: 'Refunded' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'payment', label: 'Payment' },
    { value: 'refund', label: 'Refund' },
    { value: 'chargeback', label: 'Chargeback' },
    { value: 'adjustment', label: 'Adjustment' }
  ];

  const methodOptions = [
    { value: 'all', label: 'All Methods' },
    { value: 'upi', label: 'UPI' },
    { value: 'credit_card', label: 'Credit Card' },
    { value: 'debit_card', label: 'Debit Card' },
    { value: 'net_banking', label: 'Net Banking' },
    { value: 'wallet', label: 'Wallet' },
    { value: 'cod', label: 'Cash on Delivery' }
  ];

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'thismonth', label: 'This Month' },
    { value: 'lastmonth', label: 'Last Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (transaction.orderId && transaction.orderId.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = selectedStatus === 'all' || transaction.status === selectedStatus;
    const matchesType = selectedType === 'all' || transaction.type === selectedType;
    const matchesMethod = selectedMethod === 'all' || transaction.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesType && matchesMethod;
  });

  const getStatusColor = (status) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
      cancelled: 'bg-gray-100 text-gray-800',
      refunded: 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      completed: CheckCircle,
      pending: Clock,
      failed: XCircle,
      cancelled: AlertTriangle,
      refunded: ArrowDownLeft
    };
    return icons[status] || Clock;
  };

  const getTypeIcon = (type) => {
    const icons = {
      payment: ArrowUpRight,
      refund: ArrowDownLeft,
      chargeback: AlertTriangle,
      adjustment: Repeat
    };
    return icons[type] || CreditCard;
  };

  const getMethodIcon = (method) => {
    const icons = {
      upi: Smartphone,
      credit_card: CreditCard,
      debit_card: CreditCard,
      net_banking: Building,
      wallet: Wallet,
      cod: Banknote
    };
    return icons[method] || CreditCard;
  };

  const getRiskColor = (risk) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800'
    };
    return colors[risk] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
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
      maximumFractionDigits: 2
    }).format(Math.abs(amount));
  };

  const getTransactionStats = () => {
    const total = transactions.length;
    const completed = transactions.filter(t => t.status === 'completed').length;
    const pending = transactions.filter(t => t.status === 'pending').length;
    const failed = transactions.filter(t => t.status === 'failed').length;
    const totalAmount = transactions.filter(t => t.type === 'payment' && t.status === 'completed').reduce((sum, t) => sum + t.amount, 0);
    const totalRefunds = transactions.filter(t => t.type === 'refund' && t.status === 'completed').reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const totalFees = transactions.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.fees.total, 0);
    const successRate = total > 0 ? (completed / total) * 100 : 0;
    
    return { total, completed, pending, failed, totalAmount, totalRefunds, totalFees, successRate };
  };

  const stats = getTransactionStats();

  const renderTransactionsTab = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by transaction ID, customer name, email, or order ID..."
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
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {typeOptions.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          
          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {methodOptions.map(method => (
              <option key={method.value} value={method.value}>{method.label}</option>
            ))}
          </select>
          
          <select
            value={selectedDateRange}
            onChange={(e) => setSelectedDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {dateRangeOptions.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        {filteredTransactions.map((transaction) => {
          const StatusIcon = getStatusIcon(transaction.status);
          const TypeIcon = getTypeIcon(transaction.type);
          const MethodIcon = getMethodIcon(transaction.paymentMethod);
          
          return (
            <div key={transaction.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getStatusColor(transaction.status).split(' ')[0]}`}>
                    <StatusIcon className={`w-6 h-6 ${getStatusColor(transaction.status).split(' ')[1]}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900 font-mono">{transaction.transactionId}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <TypeIcon className="w-3 h-3 mr-1" />
                        {transaction.type}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        <MethodIcon className="w-3 h-3 mr-1" />
                        {transaction.paymentMethod.replace('_', ' ')}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className={`text-2xl font-bold ${transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {transaction.amount >= 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                        </span>
                        <span className="text-sm text-gray-500">{transaction.currency}</span>
                      </div>
                      {transaction.fees.total > 0 && (
                        <div className="text-sm text-gray-500">
                          Fees: {formatCurrency(transaction.fees.total)}
                        </div>
                      )}
                    </div>
                    
                    <p className="text-gray-600 mb-4">{transaction.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Customer Details</p>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <User className="w-3 h-3 text-gray-400" />
                            <span className="text-sm font-medium">{transaction.customerName}</span>
                          </div>
                          <p className="text-xs text-gray-500">{transaction.customerEmail}</p>
                          <p className="text-xs text-gray-500">{transaction.customerPhone}</p>
                          <p className="text-xs text-gray-500">ID: {transaction.customerId}</p>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Payment Details</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Provider:</span>
                            <span className="font-medium">{transaction.paymentProvider}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Gateway ID:</span>
                            <span className="font-medium font-mono text-xs">{transaction.gatewayTransactionId}</span>
                          </div>
                          {transaction.paymentDetails.last4 && (
                            <div className="flex justify-between text-xs">
                              <span>Card:</span>
                              <span className="font-medium">****{transaction.paymentDetails.last4}</span>
                            </div>
                          )}
                          {transaction.paymentDetails.upiId && (
                            <div className="flex justify-between text-xs">
                              <span>UPI:</span>
                              <span className="font-medium">{transaction.paymentDetails.upiId}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Security & Risk</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Risk Score:</span>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(transaction.riskScore)}`}>
                              {transaction.riskScore}
                            </span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Fraud Check:</span>
                            <span className="font-medium text-green-600">{transaction.fraudCheck}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Device:</span>
                            <span className="font-medium">{transaction.deviceType}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Location:</span>
                            <span className="font-medium">{transaction.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Timeline</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Created:</span>
                            <span className="font-medium">{formatDate(transaction.createdAt)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Updated:</span>
                            <span className="font-medium">{formatDate(transaction.updatedAt)}</span>
                          </div>
                          {transaction.completedAt && (
                            <div className="flex justify-between text-xs">
                              <span>Completed:</span>
                              <span className="font-medium">{formatDate(transaction.completedAt)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-xs">
                            <span>Webhook:</span>
                            <span className={`font-medium ${transaction.webhookStatus === 'delivered' ? 'text-green-600' : 'text-yellow-600'}`}>
                              {transaction.webhookStatus}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {transaction.failureReason && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                        <div className="flex items-center space-x-2">
                          <AlertCircle className="w-4 h-4 text-red-600" />
                          <span className="text-sm font-medium text-red-800">Failure Reason</span>
                        </div>
                        <p className="text-sm text-red-700 mt-1">{transaction.failureReason}</p>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {transaction.tags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            {tag}
                          </span>
                        ))}
                        {transaction.tags.length > 3 && (
                          <span className="text-xs text-gray-500">+{transaction.tags.length - 3} more</span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        {transaction.orderId && (
                          <div className="flex items-center space-x-1">
                            <Package className="w-3 h-3" />
                            <span>{transaction.orderId}</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-1">
                          <Shield className="w-3 h-3" />
                          <span>{transaction.reconciliationStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => {
                      setSelectedTransaction(transaction);
                      setShowTransactionModal(true);
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  {transaction.status === 'failed' && (
                    <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Retry Payment">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  )}
                  {transaction.status === 'completed' && transaction.type === 'payment' && (
                    <button className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors" title="Initiate Refund">
                      <ArrowDownLeft className="w-4 h-4" />
                    </button>
                  )}
                  <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Download Receipt">
                    <Receipt className="w-4 h-4" />
                  </button>
                  <div className="relative">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const tabs = [
    { id: 'transactions', label: 'Transactions', icon: CreditCard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reconciliation', label: 'Reconciliation', icon: Shield },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payment Transactions</h1>
            <p className="text-gray-600 mt-1">Monitor and manage all payment transactions</p>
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
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-4 h-4 mr-2" />
              Reconcile
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-8 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Failed</p>
              <p className="text-2xl font-bold text-red-600">{stats.failed}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalAmount)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Refunds</p>
              <p className="text-2xl font-bold text-orange-600">{formatCurrency(stats.totalRefunds)}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <ArrowDownLeft className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Fees</p>
              <p className="text-2xl font-bold text-purple-600">{formatCurrency(stats.totalFees)}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-blue-600">{stats.successRate.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'transactions' && renderTransactionsTab()}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Transaction analytics dashboard coming soon...</p>
          </div>
        )}
        {activeTab === 'reconciliation' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Payment reconciliation tools coming soon...</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Payment settings panel coming soon...</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredTransactions.length} of {transactions.length} transactions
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

export default Transactions;