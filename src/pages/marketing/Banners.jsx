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
  Target,
  TrendingUp,
  TrendingDown,
  Image as ImageIcon,
  Video,
  Monitor,
  Smartphone,
  Tablet,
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
  Maximize,
  Move,
  Crop,
  Palette,
  Type,
  Layout
} from 'lucide-react';

const Banners = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedPosition, setSelectedPosition] = useState('all');
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [activeTab, setActiveTab] = useState('banners');

  // Sample banners data
  const [banners] = useState([
    {
      id: 1,
      name: 'Summer Health Sale Hero Banner',
      title: 'Summer Health Essentials',
      subtitle: 'Up to 30% OFF on Wellness Products',
      description: 'Beat the heat with our premium health and wellness collection',
      type: 'hero',
      position: 'homepage-hero',
      status: 'active',
      priority: 1,
      startDate: '2024-06-01T00:00:00Z',
      endDate: '2024-08-31T23:59:59Z',
      imageUrl: '/images/summer-health-banner.jpg',
      mobileImageUrl: '/images/summer-health-banner-mobile.jpg',
      tabletImageUrl: '/images/summer-health-banner-tablet.jpg',
      videoUrl: null,
      ctaText: 'Shop Now',
      ctaUrl: 'https://mediglucks.com/summer-sale',
      backgroundColor: '#FF6B35',
      textColor: '#FFFFFF',
      overlayOpacity: 0.3,
      animationType: 'fade-in',
      autoPlay: false,
      duration: 5000,
      impressions: 125000,
      clicks: 6250,
      ctr: 5.0,
      conversions: 875,
      conversionRate: 14.0,
      revenue: 87500,
      createdBy: 'Sarah Johnson',
      createdAt: '2024-05-20T10:00:00Z',
      lastModified: '2024-06-10T14:30:00Z',
      tags: ['summer', 'sale', 'wellness', 'hero'],
      targetAudience: ['All Users'],
      deviceTargeting: ['desktop', 'mobile', 'tablet'],
      locationTargeting: ['all'],
      timeTargeting: 'all-day',
      isResponsive: true,
      hasAnimation: true,
      isClickable: true,
      trackingEnabled: true,
      abTestEnabled: false,
      dimensions: {
        desktop: { width: 1920, height: 600 },
        mobile: { width: 375, height: 300 },
        tablet: { width: 768, height: 400 }
      }
    },
    {
      id: 2,
      name: 'Diabetes Care Awareness Strip',
      title: 'World Diabetes Day Special',
      subtitle: 'Free Health Consultation + 25% OFF',
      description: 'Comprehensive diabetes care solutions and expert guidance',
      type: 'strip',
      position: 'top-strip',
      status: 'scheduled',
      priority: 2,
      startDate: '2024-11-14T00:00:00Z',
      endDate: '2024-11-21T23:59:59Z',
      imageUrl: '/images/diabetes-care-strip.jpg',
      mobileImageUrl: '/images/diabetes-care-strip-mobile.jpg',
      tabletImageUrl: null,
      videoUrl: null,
      ctaText: 'Learn More',
      ctaUrl: 'https://mediglucks.com/diabetes-care',
      backgroundColor: '#2563EB',
      textColor: '#FFFFFF',
      overlayOpacity: 0,
      animationType: 'slide-in',
      autoPlay: false,
      duration: 0,
      impressions: 0,
      clicks: 0,
      ctr: 0,
      conversions: 0,
      conversionRate: 0,
      revenue: 0,
      createdBy: 'Mike Wilson',
      createdAt: '2024-06-15T11:30:00Z',
      lastModified: '2024-06-20T09:15:00Z',
      tags: ['diabetes', 'awareness', 'health', 'consultation'],
      targetAudience: ['Health Conscious', 'Diabetic Customers'],
      deviceTargeting: ['desktop', 'mobile'],
      locationTargeting: ['all'],
      timeTargeting: 'all-day',
      isResponsive: true,
      hasAnimation: true,
      isClickable: true,
      trackingEnabled: true,
      abTestEnabled: false,
      dimensions: {
        desktop: { width: 1920, height: 80 },
        mobile: { width: 375, height: 60 },
        tablet: { width: 768, height: 70 }
      }
    },
    {
      id: 3,
      name: 'New Customer Welcome Popup',
      title: 'Welcome to Medi Glucks!',
      subtitle: 'Get 15% OFF on your first order',
      description: 'Join thousands of satisfied customers and start your health journey',
      type: 'popup',
      position: 'center-popup',
      status: 'active',
      priority: 3,
      startDate: '2024-01-01T00:00:00Z',
      endDate: '2024-12-31T23:59:59Z',
      imageUrl: '/images/welcome-popup.jpg',
      mobileImageUrl: '/images/welcome-popup-mobile.jpg',
      tabletImageUrl: '/images/welcome-popup-tablet.jpg',
      videoUrl: null,
      ctaText: 'Claim Offer',
      ctaUrl: 'https://mediglucks.com/welcome-offer',
      backgroundColor: '#10B981',
      textColor: '#FFFFFF',
      overlayOpacity: 0.8,
      animationType: 'zoom-in',
      autoPlay: false,
      duration: 0,
      impressions: 45000,
      clicks: 6750,
      ctr: 15.0,
      conversions: 1012,
      conversionRate: 15.0,
      revenue: 50600,
      createdBy: 'Emily Davis',
      createdAt: '2023-12-20T16:45:00Z',
      lastModified: '2024-01-05T12:20:00Z',
      tags: ['welcome', 'new customer', 'popup', 'discount'],
      targetAudience: ['New Visitors'],
      deviceTargeting: ['desktop', 'mobile', 'tablet'],
      locationTargeting: ['all'],
      timeTargeting: 'all-day',
      isResponsive: true,
      hasAnimation: true,
      isClickable: true,
      trackingEnabled: true,
      abTestEnabled: true,
      dimensions: {
        desktop: { width: 600, height: 400 },
        mobile: { width: 320, height: 280 },
        tablet: { width: 500, height: 350 }
      }
    },
    {
      id: 4,
      name: 'Flash Sale Countdown Banner',
      title: '⚡ Flash Sale - 48 Hours Only!',
      subtitle: 'Up to 40% OFF on Health Essentials',
      description: 'Limited time offer on your favorite health and wellness products',
      type: 'promotional',
      position: 'category-top',
      status: 'paused',
      priority: 1,
      startDate: '2024-06-22T00:00:00Z',
      endDate: '2024-06-23T23:59:59Z',
      imageUrl: '/images/flash-sale-banner.jpg',
      mobileImageUrl: '/images/flash-sale-banner-mobile.jpg',
      tabletImageUrl: '/images/flash-sale-banner-tablet.jpg',
      videoUrl: '/videos/flash-sale-countdown.mp4',
      ctaText: 'Shop Flash Sale',
      ctaUrl: 'https://mediglucks.com/flash-sale',
      backgroundColor: '#DC2626',
      textColor: '#FFFFFF',
      overlayOpacity: 0.2,
      animationType: 'pulse',
      autoPlay: true,
      duration: 3000,
      impressions: 85000,
      clicks: 12750,
      ctr: 15.0,
      conversions: 1912,
      conversionRate: 15.0,
      revenue: 191200,
      createdBy: 'David Brown',
      createdAt: '2024-06-20T09:00:00Z',
      lastModified: '2024-06-22T15:30:00Z',
      tags: ['flash sale', 'countdown', 'urgent', 'limited time'],
      targetAudience: ['Deal Seekers', 'Active Customers'],
      deviceTargeting: ['mobile', 'desktop'],
      locationTargeting: ['all'],
      timeTargeting: 'peak-hours',
      isResponsive: true,
      hasAnimation: true,
      isClickable: true,
      trackingEnabled: true,
      abTestEnabled: false,
      dimensions: {
        desktop: { width: 1200, height: 300 },
        mobile: { width: 375, height: 200 },
        tablet: { width: 768, height: 250 }
      }
    },
    {
      id: 5,
      name: 'Loyalty Program Sidebar',
      title: 'Join Our Loyalty Program',
      subtitle: 'Earn points on every purchase',
      description: 'Get exclusive discounts, early access, and special rewards',
      type: 'sidebar',
      position: 'right-sidebar',
      status: 'active',
      priority: 4,
      startDate: '2024-03-01T00:00:00Z',
      endDate: '2024-12-31T23:59:59Z',
      imageUrl: '/images/loyalty-sidebar.jpg',
      mobileImageUrl: null,
      tabletImageUrl: '/images/loyalty-sidebar-tablet.jpg',
      videoUrl: null,
      ctaText: 'Join Now',
      ctaUrl: 'https://mediglucks.com/loyalty',
      backgroundColor: '#7C3AED',
      textColor: '#FFFFFF',
      overlayOpacity: 0.1,
      animationType: 'slide-left',
      autoPlay: false,
      duration: 0,
      impressions: 32000,
      clicks: 1280,
      ctr: 4.0,
      conversions: 192,
      conversionRate: 15.0,
      revenue: 9600,
      createdBy: 'Sarah Johnson',
      createdAt: '2024-02-25T14:15:00Z',
      lastModified: '2024-03-05T10:30:00Z',
      tags: ['loyalty', 'sidebar', 'rewards', 'membership'],
      targetAudience: ['Regular Customers', 'High Value Customers'],
      deviceTargeting: ['desktop', 'tablet'],
      locationTargeting: ['all'],
      timeTargeting: 'all-day',
      isResponsive: true,
      hasAnimation: true,
      isClickable: true,
      trackingEnabled: true,
      abTestEnabled: false,
      dimensions: {
        desktop: { width: 300, height: 600 },
        mobile: { width: 0, height: 0 },
        tablet: { width: 250, height: 500 }
      }
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'paused', label: 'Paused' },
    { value: 'expired', label: 'Expired' },
    { value: 'draft', label: 'Draft' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'hero', label: 'Hero Banner' },
    { value: 'strip', label: 'Strip Banner' },
    { value: 'popup', label: 'Popup' },
    { value: 'promotional', label: 'Promotional' },
    { value: 'sidebar', label: 'Sidebar' }
  ];

  const positionOptions = [
    { value: 'all', label: 'All Positions' },
    { value: 'homepage-hero', label: 'Homepage Hero' },
    { value: 'top-strip', label: 'Top Strip' },
    { value: 'center-popup', label: 'Center Popup' },
    { value: 'category-top', label: 'Category Top' },
    { value: 'right-sidebar', label: 'Right Sidebar' }
  ];

  const filteredBanners = banners.filter(banner => {
    const matchesSearch = banner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         banner.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         banner.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || banner.status === selectedStatus;
    const matchesType = selectedType === 'all' || banner.type === selectedType;
    const matchesPosition = selectedPosition === 'all' || banner.position === selectedPosition;
    
    return matchesSearch && matchesStatus && matchesType && matchesPosition;
  });

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      scheduled: 'bg-blue-100 text-blue-800',
      paused: 'bg-yellow-100 text-yellow-800',
      expired: 'bg-red-100 text-red-800',
      draft: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: Play,
      scheduled: Clock,
      paused: Pause,
      expired: XCircle,
      draft: FileText
    };
    return icons[status] || FileText;
  };

  const getTypeIcon = (type) => {
    const icons = {
      hero: Monitor,
      strip: Layout,
      popup: Maximize,
      promotional: Star,
      sidebar: Move
    };
    return icons[type] || ImageIcon;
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

  const getBannerStats = () => {
    const total = banners.length;
    const active = banners.filter(b => b.status === 'active').length;
    const totalImpressions = banners.reduce((sum, b) => sum + b.impressions, 0);
    const totalClicks = banners.reduce((sum, b) => sum + b.clicks, 0);
    const totalRevenue = banners.reduce((sum, b) => sum + b.revenue, 0);
    const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
    
    return { total, active, totalImpressions, totalClicks, totalRevenue, avgCTR };
  };

  const stats = getBannerStats();

  const renderBannersTab = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search banners by name, title, or description..."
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
            value={selectedPosition}
            onChange={(e) => setSelectedPosition(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {positionOptions.map(position => (
              <option key={position.value} value={position.value}>{position.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Banners List */}
      <div className="space-y-4">
        {filteredBanners.map((banner) => {
          const StatusIcon = getStatusIcon(banner.status);
          const TypeIcon = getTypeIcon(banner.type);
          
          return (
            <div key={banner.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{banner.name}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(banner.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {banner.status}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <TypeIcon className="w-3 h-3 mr-1" />
                        {banner.type}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        Priority {banner.priority}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{banner.title}</h4>
                    <p className="text-gray-600 font-medium mb-2">{banner.subtitle}</p>
                    <p className="text-gray-500 text-sm mb-4">{banner.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Performance</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Impressions:</span>
                            <span className="font-medium">{banner.impressions.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Clicks:</span>
                            <span className="font-medium">{banner.clicks.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>CTR:</span>
                            <span className="font-medium text-blue-600">{banner.ctr}%</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Revenue:</span>
                            <span className="font-medium text-green-600">{formatCurrency(banner.revenue)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Targeting</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Position:</span>
                            <span className="font-medium">{banner.position.replace('-', ' ')}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Devices:</span>
                            <span className="font-medium">{banner.deviceTargeting.length}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Audience:</span>
                            <span className="font-medium">{banner.targetAudience.length}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Responsive:</span>
                            <span className="font-medium">{banner.isResponsive ? 'Yes' : 'No'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Design</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Animation:</span>
                            <span className="font-medium">{banner.animationType}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>CTA:</span>
                            <span className="font-medium">{banner.ctaText}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Video:</span>
                            <span className="font-medium">{banner.videoUrl ? 'Yes' : 'No'}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>A/B Test:</span>
                            <span className="font-medium">{banner.abTestEnabled ? 'Yes' : 'No'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Schedule</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Start:</span>
                            <span className="font-medium">{formatDate(banner.startDate)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>End:</span>
                            <span className="font-medium">{formatDate(banner.endDate)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Created:</span>
                            <span className="font-medium">{formatDate(banner.createdAt)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Modified:</span>
                            <span className="font-medium">{formatDate(banner.lastModified)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Monitor className="w-3 h-3" />
                          <span>{banner.dimensions.desktop.width}x{banner.dimensions.desktop.height}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Smartphone className="w-3 h-3" />
                          <span>{banner.dimensions.mobile.width}x{banner.dimensions.mobile.height}</span>
                        </div>
                        {banner.dimensions.tablet.width > 0 && (
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <Tablet className="w-3 h-3" />
                            <span>{banner.dimensions.tablet.width}x{banner.dimensions.tablet.height}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {banner.tags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            {tag}
                          </span>
                        ))}
                        {banner.tags.length > 3 && (
                          <span className="text-xs text-gray-500">+{banner.tags.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {banner.status === 'active' && (
                    <button className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors" title="Pause Banner">
                      <Pause className="w-4 h-4" />
                    </button>
                  )}
                  {banner.status === 'paused' && (
                    <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Resume Banner">
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Preview">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit Banner">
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
              
              {banner.ctaUrl && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ExternalLink className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Call to Action</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-blue-700">"{banner.ctaText}"</span>
                      <span className="text-blue-600 font-mono text-xs">{banner.ctaUrl}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const tabs = [
    { id: 'banners', label: 'Banners', icon: ImageIcon },
    { id: 'templates', label: 'Templates', icon: Layout },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Banners & Advertisements</h1>
            <p className="text-gray-600 mt-1">Create and manage promotional banners and advertisements</p>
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
              Upload Assets
            </button>
            <button 
              onClick={() => setShowBannerModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Banner
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Banners</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Banners</p>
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
              <p className="text-sm font-medium text-gray-600">Total Impressions</p>
              <p className="text-2xl font-bold text-purple-600">{(stats.totalImpressions / 1000).toFixed(0)}K</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Clicks</p>
              <p className="text-2xl font-bold text-orange-600">{(stats.totalClicks / 1000).toFixed(1)}K</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <MousePointer className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg CTR</p>
              <p className="text-2xl font-bold text-blue-600">{stats.avgCTR.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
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
              <TrendingUp className="w-6 h-6 text-green-600" />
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
        {activeTab === 'banners' && renderBannersTab()}
        {activeTab === 'templates' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Banner templates library coming soon...</p>
          </div>
        )}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Banner analytics dashboard coming soon...</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Banner settings panel coming soon...</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredBanners.length} of {banners.length} banners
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

export default Banners;