import React, { useState } from 'react';
import {
  Target,
  TrendingUp,
  BarChart3,
  Activity,
  Calendar,
  Download,
  RefreshCw,
  FileText,
  DollarSign,
  Users,
  MousePointer,
  Eye,
  Mail,
  MessageSquare,
  Smartphone
} from 'lucide-react';

// Import reusable components
import PageHeader from '../../components/common/PageHeader';
import StatsCard from '../../components/common/StatsCard';
import FilterBar from '../../components/common/FilterBar';
import TabNavigation from '../../components/common/TabNavigation';

const MarketingPerformance = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  const [marketingData] = useState({
    overview: {
      totalCampaigns: 25,
      activeCampaigns: 8,
      totalSpend: 125000,
      totalRevenue: 450000,
      avgROAS: 3.6,
      totalImpressions: 2500000,
      totalClicks: 125000,
      avgCTR: 5.0
    }
  });

  const periodOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' }
  ];

  const channelOptions = [
    { value: 'all', label: 'All Channels' },
    { value: 'email', label: 'Email' },
    { value: 'social', label: 'Social Media' },
    { value: 'search', label: 'Search' }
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
      value: selectedChannel,
      onChange: setSelectedChannel,
      options: channelOptions
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Target },
    { id: 'campaigns', label: 'Campaigns', icon: Activity },
    { id: 'channels', label: 'Channels', icon: BarChart3 },
    { id: 'roi', label: 'ROI Analysis', icon: TrendingUp }
  ];

  const renderOverviewTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard
          title="Total Campaigns"
          value={marketingData.overview.totalCampaigns}
          icon={Target}
          color="blue"
        />
        <StatsCard
          title="Active Campaigns"
          value={marketingData.overview.activeCampaigns}
          icon={Activity}
          color="green"
        />
        <StatsCard
          title="Total Spend"
          value={formatCurrency(marketingData.overview.totalSpend)}
          icon={DollarSign}
          color="red"
        />
        <StatsCard
          title="ROAS"
          value={`${marketingData.overview.avgROAS}x`}
          icon={TrendingUp}
          color="green"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Performance"
        description="Campaign effectiveness, ROI, and marketing analytics"
        actions={headerActions}
      />

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search marketing performance..."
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

export default MarketingPerformance;