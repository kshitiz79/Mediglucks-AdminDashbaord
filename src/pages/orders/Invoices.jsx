import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Eye,
  Send,
  Printer,
  FileText,
  Calendar,
  DollarSign,
  User,
  Package,
  CheckCircle,
  Clock,
  AlertTriangle,
  X,
  Mail,
  Phone,
  MapPin,
  MoreVertical,
  RefreshCw,
  Plus,
  Edit,
  Copy,
  Share
} from 'lucide-react';

const Invoices = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  // Sample invoices data
  const [invoices] = useState([
    {
      id: 'INV-001',
      invoiceNumber: 'MG-INV-2024-001',
      orderNumber: '#MG2024001',
      customer: {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+91 9876543210',
        address: '123 Main Street, Mumbai, Maharashtra 400001',
        gstin: '27AAAAA0000A1Z5'
      },
      items: [
        { name: 'Paracetamol 500mg', quantity: 2, price: 25, total: 50, hsn: '30049099', gst: 5 },
        { name: 'Vitamin D3 Capsules', quantity: 1, price: 299, total: 299, hsn: '21069090', gst: 12 }
      ],
      subtotal: 349,
      cgst: 17.45,
      sgst: 17.45,
      igst: 0,
      totalTax: 34.90,
      discount: 20,
      shipping: 50,
      total: 413.90,
      status: 'paid',
      paymentMethod: 'Credit Card',
      invoiceDate: '2024-02-20T10:30:00Z',
      dueDate: '2024-03-20T10:30:00Z',
      paidDate: '2024-02-20T11:15:00Z',
      notes: 'Thank you for your business!',
      terms: 'Payment due within 30 days'
    },
    {
      id: 'INV-002',
      invoiceNumber: 'MG-INV-2024-002',
      orderNumber: '#MG2024002',
      customer: {
        name: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+91 9876543211',
        address: '456 Park Avenue, Delhi, Delhi 110001',
        gstin: '07BBBBB1111B2Z6'
      },
      items: [
        { name: 'Cough Syrup', quantity: 1, price: 85, total: 85, hsn: '30049099', gst: 5 },
        { name: 'Face Moisturizer', quantity: 1, price: 450, total: 450, hsn: '33049900', gst: 18 }
      ],
      subtotal: 535,
      cgst: 42.75,
      sgst: 42.75,
      igst: 0,
      totalTax: 85.50,
      discount: 50,
      shipping: 0,
      total: 570.50,
      status: 'pending',
      paymentMethod: 'UPI',
      invoiceDate: '2024-02-19T14:15:00Z',
      dueDate: '2024-03-19T14:15:00Z',
      paidDate: null,
      notes: 'Please pay within due date',
      terms: 'Payment due within 30 days'
    },
    {
      id: 'INV-003',
      invoiceNumber: 'MG-INV-2024-003',
      orderNumber: '#MG2024003',
      customer: {
        name: 'Mike Johnson',
        email: 'mike.johnson@email.com',
        phone: '+91 9876543212',
        address: '789 Oak Street, Bangalore, Karnataka 560001',
        gstin: '29CCCCC2222C3Z7'
      },
      items: [
        { name: 'Protein Powder', quantity: 1, price: 2500, total: 2500, hsn: '21069090', gst: 12 }
      ],
      subtotal: 2500,
      cgst: 150,
      sgst: 150,
      igst: 0,
      totalTax: 300,
      discount: 200,
      shipping: 100,
      total: 2700,
      status: 'overdue',
      paymentMethod: 'Net Banking',
      invoiceDate: '2024-02-18T09:45:00Z',
      dueDate: '2024-02-25T09:45:00Z',
      paidDate: null,
      notes: 'Bulk order discount applied',
      terms: 'Payment due within 7 days for bulk orders'
    },
    {
      id: 'INV-004',
      invoiceNumber: 'MG-INV-2024-004',
      orderNumber: '#MG2024004',
      customer: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@email.com',
        phone: '+91 9876543213',
        address: '321 Pine Street, Chennai, Tamil Nadu 600001',
        gstin: '33DDDDD3333D4Z8'
      },
      items: [
        { name: 'Blood Pressure Monitor', quantity: 1, price: 1200, total: 1200, hsn: '90189099', gst: 12 }
      ],
      subtotal: 1200,
      cgst: 72,
      sgst: 72,
      igst: 0,
      totalTax: 144,
      discount: 0,
      shipping: 75,
      total: 1419,
      status: 'paid',
      paymentMethod: 'Credit Card',
      invoiceDate: '2024-02-17T16:20:00Z',
      dueDate: '2024-03-17T16:20:00Z',
      paidDate: '2024-02-17T17:05:00Z',
      notes: 'Medical device with warranty',
      terms: 'Payment due within 30 days'
    },
    {
      id: 'INV-005',
      invoiceNumber: 'MG-INV-2024-005',
      orderNumber: '#MG2024005',
      customer: {
        name: 'David Brown',
        email: 'david.brown@email.com',
        phone: '+91 9876543214',
        address: '654 Elm Street, Pune, Maharashtra 411001',
        gstin: '27EEEEE4444E5Z9'
      },
      items: [
        { name: 'Vitamin C Tablets', quantity: 3, price: 150, total: 450, hsn: '21069090', gst: 12 }
      ],
      subtotal: 450,
      cgst: 27,
      sgst: 27,
      igst: 0,
      totalTax: 54,
      discount: 0,
      shipping: 50,
      total: 554,
      status: 'cancelled',
      paymentMethod: 'Debit Card',
      invoiceDate: '2024-02-16T11:10:00Z',
      dueDate: '2024-03-16T11:10:00Z',
      paidDate: null,
      notes: 'Order cancelled by customer',
      terms: 'Payment due within 30 days'
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'paid', label: 'Paid' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const timeRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' }
  ];

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || invoice.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      paid: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      overdue: 'bg-red-100 text-red-800',
      cancelled: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      paid: CheckCircle,
      pending: Clock,
      overdue: AlertTriangle,
      cancelled: X
    };
    return icons[status] || Clock;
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
      minimumFractionDigits: 2
    }).format(amount);
  };

  const handleSelectInvoice = (invoiceId) => {
    setSelectedInvoices(prev => 
      prev.includes(invoiceId) 
        ? prev.filter(id => id !== invoiceId)
        : [...prev, invoiceId]
    );
  };

  const handleSelectAll = () => {
    if (selectedInvoices.length === filteredInvoices.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(filteredInvoices.map(invoice => invoice.id));
    }
  };

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setShowInvoiceModal(true);
    setShowDropdown(null);
  };

  const getInvoiceStats = () => {
    const total = invoices.length;
    const paid = invoices.filter(i => i.status === 'paid').length;
    const pending = invoices.filter(i => i.status === 'pending').length;
    const overdue = invoices.filter(i => i.status === 'overdue').length;
    const totalAmount = invoices.filter(i => i.status !== 'cancelled').reduce((sum, i) => sum + i.total, 0);
    const paidAmount = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.total, 0);
    
    return { total, paid, pending, overdue, totalAmount, paidAmount };
  };

  const stats = getInvoiceStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Invoice Management</h1>
            <p className="text-gray-600 mt-1">Create, manage, and track all your invoices</p>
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
              Create Invoice
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Invoices</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Paid</p>
              <p className="text-2xl font-bold text-gray-900">{stats.paid}</p>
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
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-gray-900">{stats.overdue}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalAmount)}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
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
              placeholder="Search invoices by number, order, or customer..."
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
      {selectedInvoices.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedInvoices.length} invoice{selectedInvoices.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                Send Reminders
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                Download PDFs
              </button>
              <button className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
                Mark as Paid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoices Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedInvoices.length === filteredInvoices.length && filteredInvoices.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Invoice Details
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dates
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredInvoices.map((invoice) => {
                const StatusIcon = getStatusIcon(invoice.status);
                
                return (
                  <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedInvoices.includes(invoice.id)}
                        onChange={() => handleSelectInvoice(invoice.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{invoice.invoiceNumber}</div>
                        <div className="text-sm text-gray-500">Order: {invoice.orderNumber}</div>
                        <div className="text-xs text-gray-400">{invoice.items.length} item{invoice.items.length > 1 ? 's' : ''}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{invoice.customer.name}</div>
                          <div className="text-sm text-gray-500">{invoice.customer.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{formatCurrency(invoice.total)}</div>
                      <div className="text-xs text-gray-500">Tax: {formatCurrency(invoice.totalTax)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">Created: {formatDate(invoice.invoiceDate)}</div>
                      <div className="text-sm text-gray-500">Due: {formatDate(invoice.dueDate)}</div>
                      {invoice.paidDate && (
                        <div className="text-sm text-green-600">Paid: {formatDate(invoice.paidDate)}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewInvoice(invoice)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="View Invoice"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                          title="Download PDF"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1 text-purple-600 hover:bg-purple-50 rounded transition-colors"
                          title="Send Email"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setShowDropdown(showDropdown === invoice.id ? null : invoice.id)}
                            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </button>
                          {showDropdown === invoice.id && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                              <div className="py-1">
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit Invoice
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Copy className="w-4 h-4 mr-2" />
                                  Duplicate
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Printer className="w-4 h-4 mr-2" />
                                  Print
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Share className="w-4 h-4 mr-2" />
                                  Share Link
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

      {/* Invoice Details Modal */}
      {showInvoiceModal && selectedInvoice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">Invoice Details</h2>
                <button
                  onClick={() => setShowInvoiceModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Invoice Header */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>
                    <p className="text-lg text-gray-600 mt-1">{selectedInvoice.invoiceNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Invoice Date</div>
                    <div className="font-semibold">{formatDate(selectedInvoice.invoiceDate)}</div>
                    <div className="text-sm text-gray-600 mt-2">Due Date</div>
                    <div className="font-semibold">{formatDate(selectedInvoice.dueDate)}</div>
                  </div>
                </div>
              </div>

              {/* Bill To & From */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Bill To:</h3>
                  <div className="space-y-1">
                    <p className="font-medium text-gray-900">{selectedInvoice.customer.name}</p>
                    <p className="text-gray-600">{selectedInvoice.customer.email}</p>
                    <p className="text-gray-600">{selectedInvoice.customer.phone}</p>
                    <p className="text-gray-600">{selectedInvoice.customer.address}</p>
                    {selectedInvoice.customer.gstin && (
                      <p className="text-gray-600">GSTIN: {selectedInvoice.customer.gstin}</p>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">From:</h3>
                  <div className="space-y-1">
                    <p className="font-medium text-gray-900">Medi Glucks</p>
                    <p className="text-gray-600">admin@mediglucks.com</p>
                    <p className="text-gray-600">+91 9876543210</p>
                    <p className="text-gray-600">123 Medical Street, Healthcare District</p>
                    <p className="text-gray-600">Mumbai, Maharashtra 400001</p>
                    <p className="text-gray-600">GSTIN: 27AAAAA0000A1Z5</p>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Items</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase border-r">Description</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase border-r">HSN</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase border-r">Qty</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase border-r">Rate</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase border-r">GST%</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {selectedInvoice.items.map((item, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 text-sm text-gray-900 border-r">{item.name}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 border-r">{item.hsn}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 text-center border-r">{item.quantity}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 text-right border-r">{formatCurrency(item.price)}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 text-center border-r">{item.gst}%</td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">{formatCurrency(item.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Totals */}
              <div className="flex justify-end mb-6">
                <div className="w-80">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-semibold">{formatCurrency(selectedInvoice.subtotal)}</span>
                    </div>
                    {selectedInvoice.discount > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Discount:</span>
                        <span className="font-semibold text-green-600">-{formatCurrency(selectedInvoice.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">CGST:</span>
                      <span className="font-semibold">{formatCurrency(selectedInvoice.cgst)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">SGST:</span>
                      <span className="font-semibold">{formatCurrency(selectedInvoice.sgst)}</span>
                    </div>
                    {selectedInvoice.shipping > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipping:</span>
                        <span className="font-semibold">{formatCurrency(selectedInvoice.shipping)}</span>
                      </div>
                    )}
                    <div className="border-t pt-2">
                      <div className="flex justify-between">
                        <span className="text-lg font-semibold text-gray-900">Total:</span>
                        <span className="text-lg font-bold text-gray-900">{formatCurrency(selectedInvoice.total)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes & Terms */}
              {(selectedInvoice.notes || selectedInvoice.terms) && (
                <div className="mb-6 space-y-4">
                  {selectedInvoice.notes && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Notes:</h4>
                      <p className="text-gray-600">{selectedInvoice.notes}</p>
                    </div>
                  )}
                  {selectedInvoice.terms && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Terms & Conditions:</h4>
                      <p className="text-gray-600">{selectedInvoice.terms}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-6 border-t">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4 mr-2 inline" />
                  Download PDF
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Send className="w-4 h-4 mr-2 inline" />
                  Send Email
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Printer className="w-4 h-4 mr-2 inline" />
                  Print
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
            Showing {filteredInvoices.length} of {invoices.length} invoices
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

export default Invoices;