import React, { useState } from 'react';
import {
  Plus,
  Edit,
  Eye,
  MoreVertical,
  Users,
  Target,
  TrendingUp,
  TrendingDown,
  Play,
  Pause,
  RefreshCw,
  Download,
  Upload,
  Copy,
  BarChart3,
  DollarSign,
  Gift,
  Tag,
  Package
} from 'lucide-react';

// Import reusable components
import {
  PageLayout,
  CardList,
  StatusBadge
} from '../../components/common';

const CampaignsOptimized = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedChannel, setSelectedChannel] = useState('all');

  // Sample campaigns data (shortened for demo)
  const [campaigns] = useState([
    {
      id: 1,
      name: 'Summer Health Essentials',
      description: 'Promote essential health products for summer season with special discounts',
      type: 'promotional',
      channel: 'multi-channel',
      status: 'active',
      budget: 50000,
      spent: 32500,
      impressions: 245000,
      clicks: 12250,
      conversions: 980,
      revenue: 156000,
      ctr: 5.0,
      conversionRate: 8.0,
      roas: 4.8,
      tags: ['summer', 'health', 'discount', 'seasonal'],
      priority: 'high',
      segments: ['New Customers', 'Regular Customers'],
      products: ['Sunscreen', 'Vitamins', 'Hydration Supplements']
    },
    {
      id: 2,
      name: 'Diabetes Care Awareness',
      description: 'Educational campaign about diabetes management with product recommendations',
      type: 'educational',
      channel: 'email',
      status: 'scheduled',
      budget: 25000,
      spent: 0,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      revenue: 0,
      ctr: 0,
      conversionRate: 0,
      roas: 0,
      tags: ['diabetes', 'education', 'health', 'awareness'],
      priority: 'medium',
      segments: ['Diabetic Customers', 'Health Conscious'],
      products: ['Blood Glucose Monitors', 'Diabetic Supplements', 'Test Strips']
    }
  ]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getCampaignStats = () => {
    const total = campaigns.length;
    const active = campaigns.filter(c => c.status === 'active').length;
    const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
    const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
    const totalRevenue = campaigns.reduce((sum, c) => sum + c.revenue, 0);
    const avgROAS = totalSpent > 0 ? totalRevenue / totalSpent : 0;
    
    return { total, active, totalBudget, totalSpent, totalRevenue, avgROAS };
  };

  const stats = getCampaignStats();

  // Prepare data for reusable components
  const headerActions = [
    { icon: RefreshCw, label: 'Refresh', onClick: () => {} },
    { icon: Download, label: 'Export', onClick: () => {} },
    { icon: Upload, label: 'Import', onClick: () => {} },
    { icon: Plus, label: 'New Campaign', onClick: () => {}, variant: 'primary' }
  ];

  const metrics = [
    {
      key: 'total',
      title: 'Total Campaigns',
      value: stats.total,
      icon: Target,
      color: 'blue'
    },
    {
      key: 'active',
      title: 'Active Campaigns',
      value: stats.active,
      icon: Play,
      color: 'green'
    },
    {
      key: 'budget',
      title: 'Total Budget',
      value: formatCurrency(stats.totalBudget),
      icon: DollarSign,
      color: 'purple'
    },
    {
      key: 'spent',
      title: 'Total Spent',
      value: formatCurrency(stats.totalSpent),
      icon: TrendingDown,
      color: 'orange'
    },
    {
      key: 'revenue',
      title: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: TrendingUp,
      color: 'green'
    },
    {
      key: 'roas',
      title: 'Avg ROAS',
      value: `${stats.avgROAS.toFixed(1)}x`,
      icon: BarChart3,
      color: 'blue'
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'paused', label: 'Paused' },
    { value: 'completed', label: 'Completed' },
    { value: 'draft', label: 'Draft' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'promotional', label: 'Promotional' },
    { value: 'educational', label: 'Educational' },
    { value: 'welcome', label: 'Welcome Series' },
    { value: 'seasonal', label: 'Seasonal' },
    { value: 'flash-sale', label: 'Flash Sale' }
  ];

  const channelOptions = [
    { value: 'all', label: 'All Channels' },
    { value: 'email', label: 'Email' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Push Notifications' },
    { value: 'social', label: 'Social Media' },
    { value: 'multi-channel', label: 'Multi-Channel' }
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
      value: selectedChannel,
      onChange: setSelectedChannel,
      options: channelOptions
    }
  ];

  const campaignActions = [
    {
      icon: Eye,
      onClick: (campaign) => console.log('View', campaign),
      title: 'View Details',
      variant: 'primary'
    },
    {
      icon: Edit,
      onClick: (campaign) => console.log('Edit', campaign),
      title: 'Edit Campaign',
      variant: 'success'
    },
    {
      icon: Copy,
      onClick: (campaign) => console.log('Copy', campaign),
      title: 'Duplicate',
      variant: 'info'
    },
    {
      icon: MoreVertical,
      onClick: (campaign) => console.log('More', campaign),
      title: 'More Actions'
    }
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || campaign.status === selectedStatus;
    const matchesType = selectedType === 'all' || campaign.type === selectedType;
    const matchesChannel = selectedChannel === 'all' || campaign.channel === selectedChannel;
    
    return matchesSearch && matchesStatus && matchesType && matchesChannel;
  });

  const renderCampaignCard = (campaign, index) => {
    return (
      <div className="flex items-start space-x-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          campaign.status === 'active' ? 'bg-green-100' : 
          campaign.status === 'scheduled' ? 'bg-blue-100' : 'bg-gray-100'
        }`}>
          <Target className={`w-6 h-6 ${
            campaign.status === 'active' ? 'text-green-600' : 
            campaign.status === 'scheduled' ? 'text-blue-600' : 'text-gray-600'
          }`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{campaign.name}</h3>
            <StatusBadge status={campaign.status} />
            <StatusBadge status={campaign.priority} variant="priority" />
          </div>
          
          <p className="text-gray-600 mb-4">{campaign.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Budget & Spend</p>
              <p className="font-bold text-gray-900">{formatCurrency(campaign.spent)} / {formatCurrency(campaign.budget)}</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${Math.min((campaign.spent / campaign.budget) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Performance</p>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>CTR:</span>
                  <span className="font-medium">{campaign.ctr}%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Conv Rate:</span>
                  <span className="font-medium">{campaign.conversionRate}%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>ROAS:</span>
                  <span className="font-medium">{campaign.roas}x</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Reach</p>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Impressions:</span>
                  <span className="font-medium">{campaign.impressions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Clicks:</span>
                  <span className="font-medium">{campaign.clicks.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Conversions:</span>
                  <span className="font-medium">{campaign.conversions.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              {campaign.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </span>
              ))}
              {campaign.tags.length > 3 && (
                <span className="text-xs text-gray-500">+{campaign.tags.length - 3} more</span>
              )}
            </div>
            
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <Users className="w-3 h-3" />
              <span>{campaign.segments.length} segments</span>
              <Package className="w-3 h-3 ml-2" />
              <span>{campaign.products.length} products</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <PageLayout
      title="Marketing Campaigns (Optimized)"
      description="Create, manage, and track your marketing campaigns using reusable components"
      headerActions={headerActions}
      metrics={metrics}
      metricsColumns={6}
      showMetrics={true}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      searchPlaceholder="Search campaigns by name or description..."
      filters={filters}
      showFilters={true}
      showPagination={true}
      currentPage={1}
      totalPages={Math.ceil(filteredCampaigns.length / 10)}
      totalItems={filteredCampaigns.length}
      paginationText="Showing"
    >
      <CardList
        data={filteredCampaigns}
        renderCard={renderCampaignCard}
        actions={campaignActions}
        emptyMessage="No campaigns found"
      />
    </PageLayout>
  );
};

export default CampaignsOptimized;