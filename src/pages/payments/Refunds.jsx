import React, { useState } from 'react';
import {
  RefreshCw,
  Download,
  Upload,
  Plus,
  Eye,
  Edit,
  MoreVertical,
  ArrowDownLeft,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  CreditCard,
  User,
  Package,
  DollarSign,
  Calendar,
  TrendingUp,
  TrendingDown,
  Target,
  Activity,
  BarChart3,
  Settings,
  Filter,
  Receipt,
  FileText,
  Send,
  Shield
} from 'lucide-react';

// Import reusable components
import PageHeader from '../../components/common/PageHeader';
import StatsCard from '../../components/common/StatsCard';
import FilterBar from '../../components/common/FilterBar';
import StatusBadge from '../../components/common/StatusBadge';
import DataCard from '../../components/common/DataCard';
import ActionButton from '../../components/common/ActionButton';
import TabNavigation from '../../components/common/TabNavigation';
import Pagination from '../../components/common/Pagination';

const Refunds = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedReason, setSelectedReason] = useState('all');
  const [activeTab, setActiveTab] = useState('refunds');
  const [currentPage, setCurrentPage] = useState(1);

  // Sample refunds data
  const [refunds] = useState([
    {
      id: 1,
      refundId: 'RFD-2024-001',
      transactionId: 'TXN-2024-001',
      orderId: 'ORD-2024-001',
      customerId: 'CUST-001',
      customerName: 'Rajesh Kumar',
      customerEmail: 'rajesh.kumar@email.com',
      originalAmount: 750.00,
      refundAmount: 150.00,
      currency: 'INR',
      status: 'completed',
      type: 'partial',
      reason: 'damaged_product',
      reasonDescription: 'Medicine bottle was damaged during delivery',
      paymentMethod: 'upi',
      paymentProvider: 'Razorpay',
      gatewayRefundId: 'rfnd_MediGlucks001',
      initiatedBy: 'Customer Service',
      initiatedAt: '2024-06-19T10:20:00Z',
      processedAt: '2024-06-19T10:25:30Z',
      completedAt: '2024-06-19T10:25:30Z',
      estimatedDays: 3,
      actualDays: 1,
      fees: {
        gateway: -3.00,
        platform: -1.00,
        total: -4.00
      },
      approvalRequired: false,
      approvedBy: null,
      approvedAt: null,
      notes: 'Customer reported damaged medicine bottle with photo evidence',
      attachments: ['damage_photo.jpg'],
      customerNotified: true,
      webhookStatus: 'delivered',
      reconciliationStatus: 'matched'
    },
    {
      id: 2,
      refundId: 'RFD-2024-002',
      transactionId: 'TXN-2024-002',
      orderId: 'ORD-2024-002',
      customerId: 'CUST-002',
      customerName: 'Priya Sharma',
      customerEmail: 'priya.sharma@email.com',
      originalAmount: 1250.00,
      refundAmount: 1250.00,
      currency: 'INR',
      status: 'pending',
      type: 'full',
      reason: 'order_cancelled',
      reasonDescription: 'Customer cancelled order before shipment',
      paymentMethod: 'credit_card',
      paymentProvider: 'Razorpay',
      gatewayRefundId: 'rfnd_MediGlucks002',
      initiatedBy: 'System',
      initiatedAt: '2024-06-20T14:30:00Z',
      processedAt: null,
      completedAt: null,
      estimatedDays: 5,
      actualDays: null,
      fees: {
        gateway: -25.00,
        platform: -8.00,
        total: -33.00
      },
      approvalRequired: true,
      approvedBy: 'Sarah Johnson',
      approvedAt: '2024-06-20T15:00:00Z',
      notes: 'Auto-refund for cancelled order, awaiting gateway processing',
      attachments: [],
      customerNotified: true,
      webhookStatus: 'pending',
      reconciliationStatus: 'pending'
    },
    {
      id: 3,
      refundId: 'RFD-2024-003',
      transactionId: 'TXN-2024-003',
      orderId: 'ORD-2024-003',
      customerId: 'CUST-003',
      customerName: 'Amit Patel',
      customerEmail: 'amit.patel@email.com',
      originalAmount: 850.00,
      refundAmount: 425.00,
      currency: 'INR',
      status: 'failed',
      type: 'partial',
      reason: 'wrong_product',
      reasonDescription: 'Wrong medicine delivered, partial refund for inconvenience',
      paymentMethod: 'net_banking',
      paymentProvider: 'PayU',
      gatewayRefundId: 'rfnd_MediGlucks003',
      initiatedBy: 'Customer Service',
      initiatedAt: '2024-06-18T16:45:00Z',
      processedAt: '2024-06-18T17:00:00Z',
      completedAt: null,
      estimatedDays: 7,
      actualDays: null,
      fees: {
        gateway: 0,
        platform: 0,
        total: 0
      },
      approvalRequired: true,
      approvedBy: 'Mike Wilson',
      approvedAt: '2024-06-18T16:50:00Z',
      notes: 'Gateway declined refund, investigating with payment provider',
      attachments: ['wrong_product_evidence.jpg'],
      customerNotified: true,
      webhookStatus: 'failed',
      reconciliationStatus: 'disputed'
    },
    {
      id: 4,
      refundId: 'RFD-2024-004',
      transactionId: 'TXN-2024-004',
      orderId: 'ORD-2024-004',
      customerId: 'CUST-004',
      customerName: 'Sneha Reddy',
      customerEmail: 'sneha.reddy@email.com',
      originalAmount: 320.00,
      refundAmount: 320.00,
      currency: 'INR',
      status: 'processing',
      type: 'full',
      reason: 'quality_issue',
      reasonDescription: 'Product quality did not meet expectations',
      paymentMethod: 'wallet',
      paymentProvider: 'Paytm',
      gatewayRefundId: 'rfnd_MediGlucks004',
      initiatedBy: 'Customer',
      initiatedAt: '2024-06-20T11:15:00Z',
      processedAt: '2024-06-20T11:30:00Z',
      completedAt: null,
      estimatedDays: 2,
      actualDays: null,
      fees: {
        gateway: -6.40,
        platform: -2.00,
        total: -8.40
      },
      approvalRequired: false,
      approvedBy: null,
      approvedAt: null,
      notes: 'Customer initiated refund through self-service portal',
      attachments: ['quality_complaint.pdf'],
      customerNotified: true,
      webhookStatus: 'delivered',
      reconciliationStatus: 'pending'
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'completed', label: 'Completed' },
    { value: 'failed', label: 'Failed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'full', label: 'Full Refund' },
    { value: 'partial', label: 'Partial Refund' }
  ];

  const reasonOptions = [
    { value: 'all', label: 'All Reasons' },
    { value: 'damaged_product', label: 'Damaged Product' },
    { value: 'wrong_product', label: 'Wrong Product' },
    { value: 'quality_issue', label: 'Quality Issue' },
    { value: 'order_cancelled', label: 'Order Cancelled' },
    { value: 'duplicate_payment', label: 'Duplicate Payment' },
    { value: 'other', label: 'Other' }
  ];

  const filteredRefunds = refunds.filter(refund => {
    const matchesSearch = refund.refundId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         refund.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         refund.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         refund.orderId?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || refund.status === selectedStatus;
    const matchesType = selectedType === 'all' || refund.type === selectedType;
    const matchesReason = selectedReason === 'all' || refund.reason === selectedReason;
    
    return matchesSearch && matchesStatus && matchesType && matchesReason;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(Math.abs(amount));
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

  const getRefundStats = () => {
    const total = refunds.length;
    const completed = refunds.filter(r => r.status === 'completed').length;
    const pending = refunds.filter(r => r.status === 'pending').length;
    const processing = refunds.filter(r => r.status === 'processing').length;
    const failed = refunds.filter(r => r.status === 'failed').length;
    const totalAmount = refunds.filter(r => r.status === 'completed').reduce((sum, r) => sum + r.refundAmount, 0);
    const avgProcessingTime = refunds.filter(r => r.actualDays).reduce((sum, r) => sum + r.actualDays, 0) / refunds.filter(r => r.actualDays).length || 0;
    const successRate = total > 0 ? (completed / total) * 100 : 0;
    
    return { total, completed, pending, processing, failed, totalAmount, avgProcessingTime, successRate };
  };

  const stats = getRefundStats();

  const headerActions = [
    { icon: RefreshCw, label: 'Refresh', onClick: () => {} },
    { icon: Download, label: 'Export', onClick: () => {} },
    { icon: Upload, label: 'Bulk Process', onClick: () => {} },
    { icon: Plus, label: 'New Refund', onClick: () => {}, variant: 'primary' }
  ];

  const filters = [
    {
      value: selectedStatus,
      onChange: setSelectedStatus,
      options: statusOptions
    },
    {
      value: selectedType,
      onChange: setSelectedType,
      options: typeOptions
    },
    {
      value: selectedReason,
      onChange: setSelectedReason,
      options: reasonOptions
    }
  ];

  const tabs = [
    { id: 'refunds', label: 'Refunds', icon: ArrowDownLeft, count: refunds.length },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderRefundsTab = () => (
    <div className="space-y-6">
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search by refund ID, customer name, email, or order ID..."
        filters={filters}
      />

      <div className="space-y-4">
        {filteredRefunds.map((refund) => (
          <div key={refund.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  refund.status === 'completed' ? 'bg-green-100' :
                  refund.status === 'processing' ? 'bg-blue-100' :
                  refund.status === 'pending' ? 'bg-yellow-100' :
                  refund.status === 'failed' ? 'bg-red-100' : 'bg-gray-100'
                }`}>
                  <ArrowDownLeft className={`w-6 h-6 ${
                    refund.status === 'completed' ? 'text-green-600' :
                    refund.status === 'processing' ? 'text-blue-600' :
                    refund.status === 'pending' ? 'text-yellow-600' :
                    refund.status === 'failed' ? 'text-red-600' : 'text-gray-600'
                  }`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900 font-mono">{refund.refundId}</h3>
                    <StatusBadge status={refund.status} />
                    <StatusBadge status={refund.type} variant="priority" />
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {refund.reason.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-red-600">
                        -{formatCurrency(refund.refundAmount)}
                      </span>
                      <span className="text-sm text-gray-500">
                        of {formatCurrency(refund.originalAmount)}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{refund.reasonDescription}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <DataCard
                      title="Customer Details"
                      data={[
                        { label: 'Name', value: refund.customerName },
                        { label: 'Email', value: refund.customerEmail },
                        { label: 'Customer ID', value: refund.customerId },
                        { label: 'Payment Method', value: refund.paymentMethod.replace('_', ' ') }
                      ]}
                    />
                    
                    <DataCard
                      title="Refund Details"
                      data={[
                        { label: 'Transaction ID', value: refund.transactionId },
                        { label: 'Order ID', value: refund.orderId || 'N/A' },
                        { label: 'Gateway ID', value: refund.gatewayRefundId },
                        { label: 'Provider', value: refund.paymentProvider }
                      ]}
                    />
                    
                    <DataCard
                      title="Processing Info"
                      data={[
                        { label: 'Initiated By', value: refund.initiatedBy },
                        { label: 'Initiated', value: formatDate(refund.initiatedAt) },
                        { label: 'Processed', value: refund.processedAt ? formatDate(refund.processedAt) : 'Pending' },
                        { label: 'Estimated Days', value: refund.estimatedDays }
                      ]}
                    />
                    
                    <DataCard
                      title="Status & Tracking"
                      data={[
                        { label: 'Approval Required', value: refund.approvalRequired ? 'Yes' : 'No' },
                        { label: 'Customer Notified', value: refund.customerNotified ? 'Yes' : 'No' },
                        { label: 'Webhook Status', value: refund.webhookStatus },
                        { label: 'Reconciliation', value: refund.reconciliationStatus }
                      ]}
                    />
                  </div>
                  
                  {refund.notes && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <div className="flex items-center space-x-2 mb-1">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">Notes</span>
                      </div>
                      <p className="text-sm text-blue-700">{refund.notes}</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      {refund.attachments.length > 0 && (
                        <div className="flex items-center space-x-1">
                          <Package className="w-3 h-3" />
                          <span>{refund.attachments.length} attachments</span>
                        </div>
                      )}
                      {refund.fees.total !== 0 && (
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-3 h-3" />
                          <span>Fees: {formatCurrency(Math.abs(refund.fees.total))}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <ActionButton icon={Eye} onClick={() => {}} title="View Details" variant="primary" />
                {refund.status === 'pending' && (
                  <ActionButton icon={CheckCircle} onClick={() => {}} title="Approve" variant="success" />
                )}
                {refund.status === 'failed' && (
                  <ActionButton icon={RefreshCw} onClick={() => {}} title="Retry" variant="warning" />
                )}
                <ActionButton icon={Receipt} onClick={() => {}} title="Download Receipt" variant="info" />
                <ActionButton icon={MoreVertical} onClick={() => {}} title="More Actions" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Refunds & Returns"
        description="Manage payment refunds and return requests"
        actions={headerActions}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard title="Total Refunds" value={stats.total} icon={ArrowDownLeft} color="blue" />
        <StatsCard title="Completed" value={stats.completed} icon={CheckCircle} color="green" />
        <StatsCard title="Pending" value={stats.pending} icon={Clock} color="yellow" />
        <StatsCard title="Processing" value={stats.processing} icon={Activity} color="blue" />
        <StatsCard title="Failed" value={stats.failed} icon={XCircle} color="red" />
        <StatsCard title="Total Amount" value={formatCurrency(stats.totalAmount)} icon={DollarSign} color="green" />
        <StatsCard title="Avg Processing" value={`${stats.avgProcessingTime.toFixed(1)} days`} icon={Clock} color="purple" />
        <StatsCard title="Success Rate" value={`${stats.successRate.toFixed(1)}%`} icon={Target} color="blue" />
      </div>

      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div>
        {activeTab === 'refunds' && renderRefundsTab()}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Refund analytics dashboard coming soon...</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Refund settings panel coming soon...</p>
          </div>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(filteredRefunds.length / 10)}
        totalItems={filteredRefunds.length}
        onPageChange={setCurrentPage}
        showingText="Showing"
      />
    </div>
  );
};

export default Refunds;