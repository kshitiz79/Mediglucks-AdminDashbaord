import React, { useState } from 'react';
import {
  Package,
  TrendingUp,
  BarChart3,
  Target,
  Activity,
  Calendar,
  Download,
  RefreshCw,
  FileText,
  DollarSign,
  ShoppingCart,
  Star,
  AlertTriangle
} from 'lucide-react';

// Import reusable components
import PageHeader from '../../components/common/PageHeader';
import StatsCard from '../../components/common/StatsCard';
import FilterBar from '../../components/common/FilterBar';
import TabNavigation from '../../components/common/TabNavigation';

const ProductInsights = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  const [productData] = useState({
    overview: {
      totalProducts: 1250,
      activeProducts: 1180,
      outOfStock: 45,
      lowStock: 125,
      totalRevenue: 2450000,
      totalUnits: 45000,
      avgPrice: 54.44,
      topCategory: 'OTC Medicines'
    }
  });

  const periodOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'otc', label: 'OTC Medicines' },
    { value: 'prescription', label: 'Prescription Medicines' }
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
    { id: 'overview', label: 'Overview', icon: Package },
    { id: 'performance', label: 'Performance', icon: TrendingUp },
    { id: 'inventory', label: 'Inventory', icon: BarChart3 },
    { id: 'categories', label: 'Categories', icon: Target }
  ];

  const renderOverviewTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard
          title="Total Products"
          value={productData.overview.totalProducts.toLocaleString()}
          icon={Package}
          color="blue"
        />
        <StatsCard
          title="Active Products"
          value={productData.overview.activeProducts.toLocaleString()}
          icon={Activity}
          color="green"
        />
        <StatsCard
          title="Out of Stock"
          value={productData.overview.outOfStock}
          icon={AlertTriangle}
          color="red"
        />
        <StatsCard
          title="Low Stock"
          value={productData.overview.lowStock}
          icon={AlertTriangle}
          color="orange"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Insights"
        description="Inventory, catalog, and product performance analytics"
        actions={headerActions}
      />

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search product insights..."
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

export default ProductInsights;