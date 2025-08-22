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
  MetricsGrid,
  CardList,
  StatusBadge,
  ActionButton
} from '../../components/common';

const Campaigns = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Sample campaigns data
  const [campaigns] = useState([
    {
      id: 1,
      name: 'Summer Health Essentials',
      description: 'Promote essential health products for summer season with special discounts',
      type: 'promotional',
      channel: 'multi-channel',
      status: 'active',
      startDate: '2024-06-01T00:00:00Z',
      endDate: '2024-08-31T23:59:59Z',
      budget: 50000,
      spent: 32500,
      impressions: 245000,
      clicks: 12250,
      conversions: 980,
      revenue: 156000,
      ctr: 5.0,
      conversionRate: 8.0,
      roas: 4.8,
      targetAudience: {
        ageRange: '25-45',
        gender: 'All',
        location: 'India',
        interests: ['Health', 'Wellness', 'Fitness']
      },
      createdBy: 'Sarah Johnson',
      createdAt: '2024-05-15T10:00:00Z',
      lastModified: '2024-06-15T14:30:00Z',
      tags: ['summer', 'health', 'discount', 'seasonal'],
      priority: 'high',
      approvalStatus: 'approved',
      channels: ['email', 'sms', 'push', 'social'],
      segments: ['New Customers', 'Regular Customers'],
      products: ['Sunscreen', 'Vitamins', 'Hydration Supplements'],
      discount: {
        type: 'percentage',
        value: 20,
        minOrder: 500
      }
    },
    {
      id: 2,
      name: 'Diabetes Care Awareness',
      description: 'Educational campaign about diabetes management with product recommendations',
      type: 'educational',
      channel: 'email',
      status: 'scheduled',
      startDate: '2024-07-01T00:00:00Z',
      endDate: '2024-07-31T23:59:59Z',
      budget: 25000,
      spent: 0,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      revenue: 0,
      ctr: 0,
      conversionRate: 0,
      roas: 0,
      targetAudience: {
        ageRange: '35-65',
        gender: 'All',
        location: 'India',
        interests: ['Diabetes', 'Health Management', 'Medical Care']
      },
      createdBy: 'Mike Wilson',
      createdAt: '2024-06-10T11:30:00Z',
      lastModified: '2024-06-20T09:15:00Z',
      tags: ['diabetes', 'education', 'health', 'awareness'],
      priority: 'medium',
      approvalStatus: 'pending',
      channels: ['email'],
      segments: ['Diabetic Customers', 'Health Conscious'],
      products: ['Blood Glucose Monitors', 'Diabetic Supplements', 'Test Strips'],
      discount: null
    },
    {
      id: 3,
      name: 'New Customer Welcome Series',
      description: 'Welcome new customers with onboarding emails and first purchase incentives',
      type: 'welcome',
      channel: 'email',
      status: 'active',
      startDate: '2024-01-01T00:00:00Z',
      endDate: '2024-12-31T23:59:59Z',
      budget: 15000,
      spent: 8750,
      impressions: 45000,
      clicks: 4500,
      conversions: 675,
      revenue: 67500,
      ctr: 10.0,
      conversionRate: 15.0,
      roas: 7.7,
      targetAudience: {
        ageRange: '18-65',
        gender: 'All',
        location: 'India',
        interests: ['New to Platform']
      },
      createdBy: 'Emily Davis',
      createdAt: '2023-12-15T16:45:00Z',
      lastModified: '2024-06-01T12:20:00Z',
      tags: ['welcome', 'onboarding', 'new customer', 'automation'],
      priority: 'high',
      approvalStatus: 'approved',
      channels: ['email', 'push'],
      segments: ['New Customers'],
      products: ['Welcome Kit', 'First Aid Essentials'],
      discount: {
        type: 'percentage',
        value: 15,
        minOrder: 300
      }
    },
    {
      id: 4,
      name: 'Monsoon Health Protection',
      description: 'Promote immunity boosters and monsoon health products',
      type: 'seasonal',
      channel: 'multi-channel',
      status: 'completed',
      startDate: '2024-06-15T00:00:00Z',
      endDate: '2024-09-15T23:59:59Z',
      budget: 40000,
      spent: 38500,
      impressions: 180000,
      clicks: 9000,
      conversions: 720,
      revenue: 108000,
      ctr: 5.0,
      conversionRate: 8.0,
      roas: 2.8,
      targetAudience: {
        ageRange: '25-55',
        gender: 'All',
        location: 'Mumbai, Delhi, Bangalore',
        interests: ['Immunity', 'Health', 'Monsoon Care']
      },
      createdBy: 'David Brown',
      createdAt: '2024-05-01T14:20:00Z',
      lastModified: '2024-09-16T10:00:00Z',
      tags: ['monsoon', 'immunity', 'seasonal', 'health'],
      priority: 'medium',
      approvalStatus: 'approved',
      channels: ['email', 'sms', 'social'],
      segments: ['Health Conscious', 'Regular Customers'],
      products: ['Immunity Boosters', 'Vitamin C', 'Zinc Supplements'],
      discount: {
        type: 'fixed',
        value: 100,
        minOrder: 800
      }
    },
    {
      id: 5,
      name: 'Flash Sale - Weekend Special',
      description: '48-hour flash sale on selected medicines and health products',
      type: 'flash-sale',
      channel: 'push',
      status: 'paused',
      startDate: '2024-06-22T00:00:00Z',
      endDate: '2024-06-23T23:59:59Z',
      budget: 10000,
      spent: 4500,
      impressions: 85000,
      clicks: 8500,
      conversions: 425,
      revenue: 42500,
      ctr: 10.0,
      conversionRate: 5.0,
      roas: 9.4,
      targetAudience: {
        ageRange: '20-50',
        gender: 'All',
        location: 'India',
        interests: ['Deals', 'Shopping', 'Health Products']
      },
      createdBy: 'Sarah Johnson',
      createdAt: '2024-06-20T09:00:00Z',
      lastModified: '2024-06-22T15:30:00Z',
      tags: ['flash sale', 'weekend', 'urgent', 'discount'],
      priority: 'urgent',
      approvalStatus: 'approved',
      channels: ['push', 'sms'],
      segments: ['Deal Seekers', 'Active Customers'],
      products: ['Pain Relief', 'Cold & Cough', 'First Aid'],
      discount: {
        type: 'percentage',
        value: 30,
        minOrder: 200
      }
    }
  ]);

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

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || campaign.status === selectedStatus;
    const matchesType = selectedType === 'all' || campaign.type === selectedType;
    const matchesChannel = selectedChannel === 'all' || campaign.channel === selectedChannel;
    
    return matchesSearch && matchesStatus && matchesType && matchesChannel;
  });

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      scheduled: 'bg-blue-100 text-blue-800',
      paused: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-gray-100 text-gray-800',
      draft: 'bg-purple-100 text-purple-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: Play,
      scheduled: Clock,
      paused: Pause,
      completed: CheckCircle,
      draft: FileText
    };
    return icons[status] || Clock;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      urgent: 'bg-red-100 text-red-800',
      high: 'bg-orange-100 text-orange-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-blue-100 text-blue-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const getChannelIcon = (channel) => {
    const icons = {
      email: Mail,
      sms: MessageSquare,
      push: Smartphone,
      social: Globe,
      'multi-channel': Layers
    };
    return icons[channel] || Mail;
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

  const handleCampaignAction = (campaign, action) => {
    console.log(`${action} campaign:`, campaign.name);
    // Implement campaign actions (play, pause, stop, etc.)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Marketing Campaigns</h1>
            <p className="text-gray-600 mt-1">Create, manage, and track your marketing campaigns</p>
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
              Import
            </button>
            <button 
              onClick={() => setShowCampaignModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Campaigns</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalBudget)}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-orange-600">{formatCurrency(stats.totalSpent)}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalRevenue)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg ROAS</p>
              <p className="text-2xl font-bold text-blue-600">{stats.avgROAS.toFixed(1)}x</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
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
              placeholder="Search campaigns by name or description..."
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
            value={selectedChannel}
            onChange={(e) => setSelectedChannel(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {channelOptions.map(channel => (
              <option key={channel.value} value={channel.value}>{channel.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="space-y-4">
        {filteredCampaigns.map((campaign) => {
          const StatusIcon = getStatusIcon(campaign.status);
          const ChannelIcon = getChannelIcon(campaign.channel);
          
          return (
            <div key={campaign.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getStatusColor(campaign.status).split(' ')[0]}`}>
                    <StatusIcon className={`w-6 h-6 ${getStatusColor(campaign.status).split(' ')[1]}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{campaign.name}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                        {campaign.status}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(campaign.priority)}`}>
                        {campaign.priority}
                      </span>
                      <div className="flex items-center space-x-1">
                        <ChannelIcon className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500 capitalize">{campaign.channel.replace('-', ' ')}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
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
                        <p className="text-xs text-gray-600 mb-1">Reach & Engagement</p>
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
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Timeline</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Start:</span>
                            <span className="font-medium">{formatDate(campaign.startDate)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>End:</span>
                            <span className="font-medium">{formatDate(campaign.endDate)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Created:</span>
                            <span className="font-medium">{formatDate(campaign.createdAt)}</span>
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
                
                <div className="flex items-center space-x-2">
                  {campaign.status === 'active' && (
                    <button 
                      onClick={() => handleCampaignAction(campaign, 'pause')}
                      className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors" 
                      title="Pause Campaign"
                    >
                      <Pause className="w-4 h-4" />
                    </button>
                  )}
                  {campaign.status === 'paused' && (
                    <button 
                      onClick={() => handleCampaignAction(campaign, 'resume')}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                      title="Resume Campaign"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit Campaign">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Duplicate">
                    <Copy className="w-4 h-4" />
                  </button>
                  <div className="relative">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
              
              {campaign.discount && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-4">
                  <div className="flex items-center space-x-2">
                    <Gift className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      {campaign.discount.type === 'percentage' ? `${campaign.discount.value}% OFF` : `₹${campaign.discount.value} OFF`}
                      {campaign.discount.minOrder && ` on orders above ₹${campaign.discount.minOrder}`}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredCampaigns.length} of {campaigns.length} campaigns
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

export default Campaigns;