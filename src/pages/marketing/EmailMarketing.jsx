import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  Mail,
  Send,
  Calendar,
  Clock,
  Users,
  Target,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Play,
  Pause,
  Square,
  RefreshCw,
  Download,
  Upload,
  Copy,
  Settings,
  Bell,
  FileText,
  Image as ImageIcon,
  Video,
  Layers,
  Activity,
  Zap,
  Gift,
  Tag,
  MapPin,
  DollarSign,
  Percent,
  Heart,
  Award,
  Star,
  MousePointer,
  ExternalLink,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-react';

const EmailMarketing = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState('all');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [activeTab, setActiveTab] = useState('campaigns');

  // Sample email campaigns data
  const [emailCampaigns] = useState([
    {
      id: 1,
      name: 'Summer Health Newsletter',
      subject: '🌞 Stay Healthy This Summer - Essential Tips & Products',
      type: 'newsletter',
      status: 'sent',
      template: 'newsletter-template',
      sentDate: '2024-06-15T10:00:00Z',
      scheduledDate: null,
      recipients: 15420,
      delivered: 15180,
      opened: 4554,
      clicked: 683,
      bounced: 240,
      unsubscribed: 12,
      openRate: 30.0,
      clickRate: 4.5,
      bounceRate: 1.6,
      unsubscribeRate: 0.08,
      revenue: 45600,
      conversionRate: 2.8,
      createdBy: 'Sarah Johnson',
      createdAt: '2024-06-10T14:30:00Z',
      lastModified: '2024-06-14T16:45:00Z',
      tags: ['newsletter', 'summer', 'health', 'tips'],
      segments: ['All Subscribers', 'Health Enthusiasts'],
      previewText: 'Discover essential summer health tips and exclusive offers on wellness products...',
      content: {
        html: '<html>...</html>',
        text: 'Summer health tips and offers...'
      },
      images: ['summer-banner.jpg', 'product-showcase.jpg'],
      links: [
        { url: 'https://mediglucks.com/summer-products', clicks: 425 },
        { url: 'https://mediglucks.com/health-tips', clicks: 258 }
      ],
      deviceStats: {
        desktop: 45,
        mobile: 48,
        tablet: 7
      },
      topLocations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad']
    },
    {
      id: 2,
      name: 'Diabetes Care Awareness',
      subject: '💙 World Diabetes Day - Special Care Package Inside',
      type: 'promotional',
      status: 'scheduled',
      template: 'promotional-template',
      sentDate: null,
      scheduledDate: '2024-11-14T09:00:00Z',
      recipients: 3250,
      delivered: 0,
      opened: 0,
      clicked: 0,
      bounced: 0,
      unsubscribed: 0,
      openRate: 0,
      clickRate: 0,
      bounceRate: 0,
      unsubscribeRate: 0,
      revenue: 0,
      conversionRate: 0,
      createdBy: 'Mike Wilson',
      createdAt: '2024-06-20T11:15:00Z',
      lastModified: '2024-06-22T09:30:00Z',
      tags: ['diabetes', 'awareness', 'promotional', 'health'],
      segments: ['Diabetic Customers', 'Health Conscious'],
      previewText: 'Special diabetes care package with 25% off on all diabetic supplies...',
      content: {
        html: '<html>...</html>',
        text: 'Diabetes care package with special offers...'
      },
      images: ['diabetes-banner.jpg', 'care-package.jpg'],
      links: [
        { url: 'https://mediglucks.com/diabetes-care', clicks: 0 },
        { url: 'https://mediglucks.com/blood-glucose-monitors', clicks: 0 }
      ],
      deviceStats: {
        desktop: 0,
        mobile: 0,
        tablet: 0
      },
      topLocations: []
    },
    {
      id: 3,
      name: 'Welcome Series - Day 1',
      subject: '👋 Welcome to Medi Glucks - Your Health Journey Starts Here',
      type: 'welcome',
      status: 'active',
      template: 'welcome-template',
      sentDate: '2024-06-01T00:00:00Z',
      scheduledDate: null,
      recipients: 2840,
      delivered: 2798,
      opened: 1679,
      clicked: 420,
      bounced: 42,
      unsubscribed: 8,
      openRate: 60.0,
      clickRate: 15.0,
      bounceRate: 1.5,
      unsubscribeRate: 0.3,
      revenue: 28400,
      conversionRate: 12.5,
      createdBy: 'Emily Davis',
      createdAt: '2024-05-25T16:20:00Z',
      lastModified: '2024-05-30T14:10:00Z',
      tags: ['welcome', 'onboarding', 'new customer', 'automation'],
      segments: ['New Customers'],
      previewText: 'Welcome to your trusted health partner. Get 15% off your first order...',
      content: {
        html: '<html>...</html>',
        text: 'Welcome to Medi Glucks. Get started with 15% off...'
      },
      images: ['welcome-banner.jpg', 'first-order-offer.jpg'],
      links: [
        { url: 'https://mediglucks.com/welcome-offer', clicks: 320 },
        { url: 'https://mediglucks.com/health-categories', clicks: 100 }
      ],
      deviceStats: {
        desktop: 35,
        mobile: 55,
        tablet: 10
      },
      topLocations: ['Mumbai', 'Bangalore', 'Delhi', 'Pune', 'Chennai']
    },
    {
      id: 4,
      name: 'Abandoned Cart Recovery',
      subject: '🛒 You left something behind - Complete your order now!',
      type: 'automation',
      status: 'active',
      template: 'cart-recovery-template',
      sentDate: '2024-06-01T00:00:00Z',
      scheduledDate: null,
      recipients: 5680,
      delivered: 5598,
      opened: 1959,
      clicked: 784,
      bounced: 82,
      unsubscribed: 15,
      openRate: 35.0,
      clickRate: 14.0,
      bounceRate: 1.4,
      unsubscribeRate: 0.3,
      revenue: 89600,
      conversionRate: 8.5,
      createdBy: 'David Brown',
      createdAt: '2024-05-20T13:45:00Z',
      lastModified: '2024-06-10T11:25:00Z',
      tags: ['cart recovery', 'automation', 'conversion', 'reminder'],
      segments: ['Cart Abandoners'],
      previewText: 'Your health essentials are waiting. Complete your purchase with free delivery...',
      content: {
        html: '<html>...</html>',
        text: 'Complete your purchase with free delivery...'
      },
      images: ['cart-items.jpg', 'free-delivery.jpg'],
      links: [
        { url: 'https://mediglucks.com/cart', clicks: 650 },
        { url: 'https://mediglucks.com/checkout', clicks: 134 }
      ],
      deviceStats: {
        desktop: 40,
        mobile: 52,
        tablet: 8
      },
      topLocations: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata']
    },
    {
      id: 5,
      name: 'Flash Sale - Weekend Special',
      subject: '⚡ 48 Hours Only - Up to 40% OFF on Health Essentials',
      type: 'promotional',
      status: 'draft',
      template: 'flash-sale-template',
      sentDate: null,
      scheduledDate: '2024-06-29T08:00:00Z',
      recipients: 12500,
      delivered: 0,
      opened: 0,
      clicked: 0,
      bounced: 0,
      unsubscribed: 0,
      openRate: 0,
      clickRate: 0,
      bounceRate: 0,
      unsubscribeRate: 0,
      revenue: 0,
      conversionRate: 0,
      createdBy: 'Sarah Johnson',
      createdAt: '2024-06-25T10:30:00Z',
      lastModified: '2024-06-26T15:20:00Z',
      tags: ['flash sale', 'weekend', 'discount', 'urgent'],
      segments: ['Deal Seekers', 'Active Customers'],
      previewText: 'Limited time flash sale with massive discounts on your favorite health products...',
      content: {
        html: '<html>...</html>',
        text: 'Flash sale with up to 40% off on health essentials...'
      },
      images: ['flash-sale-banner.jpg', 'discount-products.jpg'],
      links: [
        { url: 'https://mediglucks.com/flash-sale', clicks: 0 },
        { url: 'https://mediglucks.com/deals', clicks: 0 }
      ],
      deviceStats: {
        desktop: 0,
        mobile: 0,
        tablet: 0
      },
      topLocations: []
    }
  ]);

  // Sample templates data
  const [templates] = useState([
    {
      id: 1,
      name: 'Newsletter Template',
      type: 'newsletter',
      thumbnail: '/images/newsletter-template.jpg',
      description: 'Clean and professional newsletter template for health content',
      usageCount: 15,
      lastUsed: '2024-06-15T10:00:00Z',
      tags: ['newsletter', 'health', 'clean']
    },
    {
      id: 2,
      name: 'Promotional Template',
      type: 'promotional',
      thumbnail: '/images/promotional-template.jpg',
      description: 'Eye-catching template for promotional campaigns and offers',
      usageCount: 8,
      lastUsed: '2024-06-20T11:15:00Z',
      tags: ['promotional', 'offers', 'colorful']
    },
    {
      id: 3,
      name: 'Welcome Template',
      type: 'welcome',
      thumbnail: '/images/welcome-template.jpg',
      description: 'Warm welcome template for new customer onboarding',
      usageCount: 12,
      lastUsed: '2024-06-01T00:00:00Z',
      tags: ['welcome', 'onboarding', 'friendly']
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'draft', label: 'Draft' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'sending', label: 'Sending' },
    { value: 'sent', label: 'Sent' },
    { value: 'active', label: 'Active' },
    { value: 'paused', label: 'Paused' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'newsletter', label: 'Newsletter' },
    { value: 'promotional', label: 'Promotional' },
    { value: 'welcome', label: 'Welcome Series' },
    { value: 'automation', label: 'Automation' },
    { value: 'transactional', label: 'Transactional' }
  ];

  const templateOptions = [
    { value: 'all', label: 'All Templates' },
    { value: 'newsletter-template', label: 'Newsletter Template' },
    { value: 'promotional-template', label: 'Promotional Template' },
    { value: 'welcome-template', label: 'Welcome Template' },
    { value: 'cart-recovery-template', label: 'Cart Recovery Template' }
  ];

  const filteredCampaigns = emailCampaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || campaign.status === selectedStatus;
    const matchesType = selectedType === 'all' || campaign.type === selectedType;
    const matchesTemplate = selectedTemplate === 'all' || campaign.template === selectedTemplate;
    
    return matchesSearch && matchesStatus && matchesType && matchesTemplate;
  });

  const getStatusColor = (status) => {
    const colors = {
      draft: 'bg-gray-100 text-gray-800',
      scheduled: 'bg-blue-100 text-blue-800',
      sending: 'bg-yellow-100 text-yellow-800',
      sent: 'bg-green-100 text-green-800',
      active: 'bg-green-100 text-green-800',
      paused: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      draft: FileText,
      scheduled: Clock,
      sending: Send,
      sent: CheckCircle,
      active: Play,
      paused: Pause
    };
    return icons[status] || FileText;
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
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getEmailStats = () => {
    const totalSent = emailCampaigns.reduce((sum, c) => sum + c.recipients, 0);
    const totalDelivered = emailCampaigns.reduce((sum, c) => sum + c.delivered, 0);
    const totalOpened = emailCampaigns.reduce((sum, c) => sum + c.opened, 0);
    const totalClicked = emailCampaigns.reduce((sum, c) => sum + c.clicked, 0);
    const totalRevenue = emailCampaigns.reduce((sum, c) => sum + c.revenue, 0);
    const avgOpenRate = totalDelivered > 0 ? (totalOpened / totalDelivered) * 100 : 0;
    const avgClickRate = totalOpened > 0 ? (totalClicked / totalOpened) * 100 : 0;
    
    return { totalSent, totalDelivered, totalOpened, totalClicked, totalRevenue, avgOpenRate, avgClickRate };
  };

  const stats = getEmailStats();

  const renderCampaignsTab = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search email campaigns..."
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
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {templateOptions.map(template => (
              <option key={template.value} value={template.value}>{template.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Email Campaigns List */}
      <div className="space-y-4">
        {filteredCampaigns.map((campaign) => {
          const StatusIcon = getStatusIcon(campaign.status);
          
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
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {campaign.type}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-2 font-medium">{campaign.subject}</p>
                    <p className="text-gray-500 text-sm mb-4">{campaign.previewText}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Recipients & Delivery</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Recipients:</span>
                            <span className="font-medium">{campaign.recipients.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Delivered:</span>
                            <span className="font-medium">{campaign.delivered.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Bounced:</span>
                            <span className="font-medium text-red-600">{campaign.bounced.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Engagement</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Open Rate:</span>
                            <span className="font-medium text-green-600">{campaign.openRate}%</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Click Rate:</span>
                            <span className="font-medium text-blue-600">{campaign.clickRate}%</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Unsubscribed:</span>
                            <span className="font-medium text-red-600">{campaign.unsubscribed}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Performance</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Revenue:</span>
                            <span className="font-medium text-green-600">{formatCurrency(campaign.revenue)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Conversion:</span>
                            <span className="font-medium">{campaign.conversionRate}%</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Clicks:</span>
                            <span className="font-medium">{campaign.clicked.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Timeline</p>
                        <div className="space-y-1">
                          {campaign.sentDate && (
                            <div className="flex justify-between text-xs">
                              <span>Sent:</span>
                              <span className="font-medium">{formatDate(campaign.sentDate)}</span>
                            </div>
                          )}
                          {campaign.scheduledDate && (
                            <div className="flex justify-between text-xs">
                              <span>Scheduled:</span>
                              <span className="font-medium">{formatDate(campaign.scheduledDate)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-xs">
                            <span>Created:</span>
                            <span className="font-medium">{formatDate(campaign.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {campaign.deviceStats.desktop > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-gray-600 mb-2">Device Breakdown</p>
                        <div className="flex items-center space-x-4 text-xs">
                          <div className="flex items-center space-x-1">
                            <Monitor className="w-3 h-3 text-gray-400" />
                            <span>Desktop: {campaign.deviceStats.desktop}%</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Smartphone className="w-3 h-3 text-gray-400" />
                            <span>Mobile: {campaign.deviceStats.mobile}%</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Tablet className="w-3 h-3 text-gray-400" />
                            <span>Tablet: {campaign.deviceStats.tablet}%</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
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
                        <ImageIcon className="w-3 h-3 ml-2" />
                        <span>{campaign.images.length} images</span>
                        <ExternalLink className="w-3 h-3 ml-2" />
                        <span>{campaign.links.length} links</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit Campaign">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Duplicate">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors" title="Send Test">
                    <Send className="w-4 h-4" />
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

  const renderTemplatesTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div key={template.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <ImageIcon className="w-12 h-12 text-gray-400" />
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {template.type}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{template.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>Used {template.usageCount} times</span>
                <span>Last used: {formatDate(template.lastUsed)}</span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {template.tags.map((tag, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  Use Template
                </button>
                <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const tabs = [
    { id: 'campaigns', label: 'Email Campaigns', icon: Mail },
    { id: 'templates', label: 'Templates', icon: Layers },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Email Marketing</h1>
            <p className="text-gray-600 mt-1">Create, send, and track email campaigns</p>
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
            <button 
              onClick={() => setShowEmailModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sent</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalSent.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Send className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Delivered</p>
              <p className="text-2xl font-bold text-green-600">{stats.totalDelivered.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Opened</p>
              <p className="text-2xl font-bold text-purple-600">{stats.totalOpened.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Clicked</p>
              <p className="text-2xl font-bold text-orange-600">{stats.totalClicked.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <MousePointer className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Open Rate</p>
              <p className="text-2xl font-bold text-blue-600">{stats.avgOpenRate.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Click Rate</p>
              <p className="text-2xl font-bold text-green-600">{stats.avgClickRate.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Revenue</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalRevenue)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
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
        {activeTab === 'campaigns' && renderCampaignsTab()}
        {activeTab === 'templates' && renderTemplatesTab()}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Email analytics dashboard coming soon...</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Email settings panel coming soon...</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredCampaigns.length} of {emailCampaigns.length} campaigns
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

export default EmailMarketing;