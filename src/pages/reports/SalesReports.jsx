import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  CreditCard,
  Calendar,
  Download,
  RefreshCw,
  Filter,
  Eye,
  FileText,
  PieChart,
  LineChart,
  Activity,
  Target,
  Users,
  Clock,
  MapPin,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-react';

// Import reusable components
import PageHeader from '../../components/common/PageHeader';
import StatsCard from '../../components/common/StatsCard';
import FilterBar from '../../components/common/FilterBar';
import TabNavigation from '../../components/common/TabNavigation';
import DataCard from '../../components/common/DataCard';

const SalesReports = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  // Sample sales data
  const [salesData] = useState({
    overview: {
      totalRevenue: 2450000,
      totalOrders: 8750,
      avgOrderValue: 280,
      totalProducts: 1250,
      revenueGrowth: 12.5,
      orderGrowth: 8.3,
      aovGrowth: 3.8,
      productGrowth: 5.2
    },
    dailyTrends: [
      { date: '2024-06-15', revenue: 45600, orders: 163, aov: 280 },
      { date: '2024-06-16', revenue: 52300, orders: 187, aov: 280 },
      { date: '2024-06-17', revenue: 48900, orders: 175, aov: 279 },
      { date: '2024-06-18', revenue: 56700, orders: 203, aov: 279 },
      { date: '2024-06-19', revenue: 51200, orders: 184, aov: 278 },
      { date: '2024-06-20', revenue: 58400, orders: 209, aov: 279 }
    ],
    topProducts: [
      {
        id: 1,
        name: 'Paracetamol 500mg Tablets',
        category: 'OTC Medicines',
        revenue: 125000,
        units: 2500,
        growth: 15.2
      },
      {
        id: 2,
        name: 'Vitamin D3 Supplements',
        category: 'Vitamins',
        revenue: 98000,
        units: 1960,
        growth: 22.8
      },
      {
        id: 3,
        name: 'Blood Glucose Monitor',
        category: 'Medical Devices',
        revenue: 87500,
        units: 175,
        growth: -5.3
      },
      {
        id: 4,
        name: 'Hand Sanitizer 500ml',
        category: 'Personal Care',
        revenue: 76200,
        units: 1524,
        growth: 8.7
      },
      {
        id: 5,
        name: 'Omega-3 Fish Oil Capsules',
        category: 'Supplements',
        revenue: 65800,
        units: 1316,
        growth: 18.4
      }
    ],
    categoryPerformance: [
      {
        category: 'OTC Medicines',
        revenue: 850000,
        orders: 3200,
        growth: 12.5,
        percentage: 34.7
      },
      {
        category: 'Prescription Medicines',
        revenue: 620000,
        orders: 1850,
        growth: 8.2,
        percentage: 25.3
      },
      {
        category: 'Vitamins & Supplements',
        revenue: 480000,
        orders: 2100,
        growth: 18.7,
        percentage: 19.6
      },
      {
        category: 'Personal Care',
        revenue: 320000,
        orders: 1400,
        growth: 6.8,
        percentage: 13.1
      },
      {
        category: 'Medical Devices',
        revenue: 180000,
        orders: 200,
        growth: -2.1,
        percentage: 7.3
      }
    ],
    paymentMethods: [
      { method: 'UPI', revenue: 1225000, orders: 4375, percentage: 50.0 },
      { method: 'Credit Card', revenue: 735000, orders: 2625, percentage: 30.0 },
      { method: 'Debit Card', revenue: 245000, orders: 875, percentage: 10.0 },
      { method: 'Net Banking', revenue: 147000, orders: 525, percentage: 6.0 },
      { method: 'Cash on Delivery', revenue: 98000, orders: 350, percentage: 4.0 }
    ],
    deviceBreakdown: [
      { device: 'Mobile', revenue: 1470000, orders: 5250, percentage: 60.0 },
      { device: 'Desktop', revenue: 735000, orders: 2625, percentage: 30.0 },
      { device: 'Tablet', revenue: 245000, orders: 875, percentage: 10.0 }
    ],
    locationAnalysis: [
      { city: 'Mumbai', revenue: 612500, orders: 2188, percentage: 25.0 },
      { city: 'Delhi', revenue: 490000, orders: 1750, percentage: 20.0 },
      { city: 'Bangalore', revenue: 367500, orders: 1313, percentage: 15.0 },
      { city: 'Chennai', revenue: 245000, orders: 875, percentage: 10.0 },
      { city: 'Hyderabad', revenue: 220500, orders: 788, percentage: 9.0 },
      { city: 'Others', revenue: 514500, orders: 1836, percentage: 21.0 }
    ]
  });

  const periodOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '1year', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'otc', label: 'OTC Medicines' },
    { value: 'prescription', label: 'Prescription Medicines' },
    { value: 'vitamins', label: 'Vitamins & Supplements' },
    { value: 'personal_care', label: 'Personal Care' },
    { value: 'medical_devices', label: 'Medical Devices' }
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
      value: selectedCategory,
      onChange: setSelectedCategory,
      options: categoryOptions
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'trends', label: 'Trends', icon: TrendingUp },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'channels', label: 'Channels', icon: Activity }
  ];

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(salesData.overview.totalRevenue)}
          icon={DollarSign}
          color="green"
          trend={{
            direction: 'up',
            value: `+${salesData.overview.revenueGrowth}%`
          }}
        />
        <StatsCard
          title="Total Orders"
          value={salesData.overview.totalOrders.toLocaleString()}
          icon={ShoppingCart}
          color="blue"
          trend={{
            direction: 'up',
            value: `+${salesData.overview.orderGrowth}%`
          }}
        />
        <StatsCard
          title="Avg Order Value"
          value={formatCurrency(salesData.overview.avgOrderValue)}
          icon={Target}
          color="purple"
          trend={{
            direction: 'up',
            value: `+${salesData.overview.aovGrowth}%`
          }}
        />
        <StatsCard
          title="Products Sold"
          value={salesData.overview.totalProducts.toLocaleString()}
          icon={Package}
          color="orange"
          trend={{
            direction: 'up',
            value: `+${salesData.overview.productGrowth}%`
          }}
        />
      </div>

      {/* Category Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Category Performance</h3>
        <div className="space-y-4">
          {salesData.categoryPerformance.map((category, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{category.category}</h4>
                  <span className={`text-sm font-medium ${
                    category.growth > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {category.growth > 0 ? '+' : ''}{category.growth}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Revenue: {formatCurrency(category.revenue)}</span>
                  <span>Orders: {category.orders.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${category.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods & Device Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Payment Methods</h3>
          <div className="space-y-4">
            {salesData.paymentMethods.map((method, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <CreditCard className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-gray-900">{method.method}</span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{formatCurrency(method.revenue)}</p>
                  <p className="text-sm text-gray-500">{method.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Device Breakdown</h3>
          <div className="space-y-4">
            {salesData.deviceBreakdown.map((device, index) => {
              const DeviceIcon = device.device === 'Mobile' ? Smartphone : 
                               device.device === 'Desktop' ? Monitor : Tablet;
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <DeviceIcon className="w-5 h-5 text-gray-400" />
                    <span className="font-medium text-gray-900">{device.device}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{formatCurrency(device.revenue)}</p>
                    <p className="text-sm text-gray-500">{device.percentage}%</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTrendsTab = () => (
    <div className="space-y-6">
      {/* Daily Revenue Trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Daily Revenue Trend</h3>
        <div className="h-64 flex items-end justify-between space-x-2">
          {salesData.dailyTrends.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-blue-500 rounded-t-lg mb-2 relative"
                style={{ height: `${(day.revenue / 60000) * 200}px` }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700">
                  ₹{(day.revenue / 1000).toFixed(0)}K
                </div>
              </div>
              <span className="text-xs text-gray-600">
                {new Date(day.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Location Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Sales by Location</h3>
        <div className="space-y-4">
          {salesData.locationAnalysis.map((location, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span className="font-medium text-gray-900">{location.city}</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{formatCurrency(location.revenue)}</p>
                <p className="text-sm text-gray-500">{location.orders} orders • {location.percentage}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProductsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Products</h3>
        <div className="space-y-4">
          {salesData.topProducts.map((product, index) => (
            <div key={product.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{product.name}</h4>
                  <p className="text-sm text-gray-500">{product.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{formatCurrency(product.revenue)}</p>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-500">{product.units} units</span>
                  <span className={`font-medium ${
                    product.growth > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {product.growth > 0 ? '+' : ''}{product.growth}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderChannelsTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DataCard
          title="Mobile App"
          data={[
            { label: 'Revenue', value: formatCurrency(1470000), className: 'text-green-600' },
            { label: 'Orders', value: '5,250' },
            { label: 'AOV', value: formatCurrency(280) },
            { label: 'Share', value: '60%' }
          ]}
        />
        <DataCard
          title="Website"
          data={[
            { label: 'Revenue', value: formatCurrency(735000), className: 'text-green-600' },
            { label: 'Orders', value: '2,625' },
            { label: 'AOV', value: formatCurrency(280) },
            { label: 'Share', value: '30%' }
          ]}
        />
        <DataCard
          title="Tablet"
          data={[
            { label: 'Revenue', value: formatCurrency(245000), className: 'text-green-600' },
            { label: 'Orders', value: '875' },
            { label: 'AOV', value: formatCurrency(280) },
            { label: 'Share', value: '10%' }
          ]}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Reports"
        description="Comprehensive sales analytics and performance insights"
        actions={headerActions}
      />

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search sales data..."
        filters={filters}
      />

      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div>
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'trends' && renderTrendsTab()}
        {activeTab === 'products' && renderProductsTab()}
        {activeTab === 'channels' && renderChannelsTab()}
      </div>
    </div>
  );
};

export default SalesReports;