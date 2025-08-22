import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  Heart,
  Target,
  Activity,
  Calendar,
  Download,
  RefreshCw,
  FileText,
  BarChart3,
  PieChart,
  MapPin,
  Smartphone,
  Clock,
  Star,
  Award,
  ShoppingCart,
  DollarSign
} from 'lucide-react';

// Import reusable components
import PageHeader from '../../components/common/PageHeader';
import StatsCard from '../../components/common/StatsCard';
import FilterBar from '../../components/common/FilterBar';
import TabNavigation from '../../components/common/TabNavigation';

const CustomerInsights = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  // Sample customer data
  const [customerData] = useState({
    overview: {
      totalCustomers: 15420,
      activeCustomers: 12850,
      newCustomers: 1240,
      churnedCustomers: 380,
      customerGrowth: 15.2,
      retentionRate: 78.5,
      avgLifetimeValue: 8450,
      avgOrderFrequency: 2.3
    },
    segments: [
      { name: 'VIP Customers', count: 540, percentage: 3.5, revenue: 2100000, avgSpend: 3889 },
      { name: 'Regular Customers', count: 4620, percentage: 30.0, revenue: 3200000, avgSpend: 693 },
      { name: 'New Customers', count: 2310, percentage: 15.0, revenue: 850000, avgSpend: 368 },
      { name: 'Inactive Customers', count: 2570, percentage: 16.7, revenue: 0, avgSpend: 0 }
    ],
    demographics: {
      ageGroups: [
        { range: '18-25', count: 2310, percentage: 15.0 },
        { range: '26-35', count: 4620, percentage: 30.0 },
        { range: '36-45', count: 4005, percentage: 26.0 },
        { range: '46-55', count: 2770, percentage: 18.0 },
        { range: '56+', count: 1715, percentage: 11.0 }
      ],
      locations: [
        { city: 'Mumbai', count: 3850, percentage: 25.0 },
        { city: 'Delhi', count: 2770, percentage: 18.0 },
        { city: 'Bangalore', count: 2310, percentage: 15.0 },
        { city: 'Chennai', count: 1540, percentage: 10.0 },
        { city: 'Others', count: 4950, percentage: 32.0 }
      ]
    },
    behavior: {
      purchaseFrequency: [
        { frequency: 'Weekly', count: 1850, percentage: 12.0 },
        { frequency: 'Monthly', count: 6160, percentage: 40.0 },
        { frequency: 'Quarterly', count: 3080, percentage: 20.0 },
        { frequency: 'Rarely', count: 4330, percentage: 28.0 }
      ],
      preferredCategories: [
        { category: 'OTC Medicines', customers: 12850, percentage: 83.3 },
        { category: 'Personal Care', customers: 9240, percentage: 59.9 },
        { category: 'Vitamins', customers: 7700, percentage: 49.9 },
        { category: 'Medical Devices', customers: 4620, percentage: 29.9 }
      ]
    }
  });

  const periodOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '1year', label: 'Last Year' }
  ];

  const segmentOptions = [
    { value: 'all', label: 'All Segments' },
    { value: 'vip', label: 'VIP Customers' },
    { value: 'regular', label: 'Regular Customers' },
    { value: 'new', label: 'New Customers' },
    { value: 'inactive', label: 'Inactive Customers' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const headerActions = [
    { icon: RefreshCw, label: 'Refresh', onClick: () => {} },
    { icon: Calendar, label: 'Date Range', onClick: () => {} },
    { icon: Download, label: 'Export', onClick: () => {} },
    { icon: FileText, label: 'Generate Report', onClick: () => {}, variant: 'primary' }
  ];

  const filters = [
    {
      value: selectedPeriod,
      onChange: setSelectedPeriod,
      options: periodOptions
    },
    {
      value: selectedSegment,
      onChange: setSelectedSegment,
      options: segmentOptions
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Users },
    { id: 'segments', label: 'Segments', icon: Target },
    { id: 'demographics', label: 'Demographics', icon: BarChart3 },
    { id: 'behavior', label: 'Behavior', icon: Activity }
  ];

  const renderOverviewTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard
          title="Total Customers"
          value={customerData.overview.totalCustomers.toLocaleString()}
          icon={Users}
          color="blue"
          trend={{
            direction: 'up',
            value: `+${customerData.overview.customerGrowth}%`
          }}
        />
        <StatsCard
          title="Active Customers"
          value={customerData.overview.activeCustomers.toLocaleString()}
          icon={Activity}
          color="green"
          subtitle={`${((customerData.overview.activeCustomers / customerData.overview.totalCustomers) * 100).toFixed(1)}% of total`}
        />
        <StatsCard
          title="Retention Rate"
          value={`${customerData.overview.retentionRate}%`}
          icon={Heart}
          color="purple"
        />
        <StatsCard
          title="Avg Lifetime Value"
          value={formatCurrency(customerData.overview.avgLifetimeValue)}
          icon={DollarSign}
          color="green"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Insights"
        description="Customer behavior, segmentation, and lifecycle analytics"
        actions={headerActions}
      />

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search customer insights..."
        filters={filters}
      />

      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div>
        {activeTab === 'overview' && renderOverviewTab()}
        {/* Other tabs would be implemented similarly */}
      </div>
    </div>
  );
};

export default CustomerInsights;