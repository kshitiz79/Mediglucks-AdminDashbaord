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
  Gift,
  Tag,
  Percent,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Copy,
  RefreshCw,
  Download,
  Upload,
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
  QrCode,
  Smartphone,
  Mail,
  MessageSquare,
  Globe,
  BarChart3,
  PieChart,
  Layers,
  Database
} from 'lucide-react';

const Coupons = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [activeTab, setActiveTab] = useState('coupons');

  // Sample coupons data
  const [coupons] = useState([
    {
      id: 1,
      code: 'SUMMER25',
      name: 'Summer Health Special',
      description: '25% off on all summer health essentials and wellness products',
      type: 'percentage',
      value: 25,
      minOrderValue: 500,
      maxDiscount: 200,
      status: 'active',
      category: 'seasonal',
      startDate: '2024-06-01T00:00:00Z',
      endDate: '2024-08-31T23:59:59Z',
      usageLimit: 1000,
      usageCount: 456,
      userLimit: 1,
      userUsageCount: 0,
      applicableProducts: ['all'],
      excludedProducts: [],
      applicableCategories: ['Wellness', 'Vitamins', 'Supplements'],
      excludedCategories: ['Prescription Medicines'],
      applicableUsers: 'all',
      newUsersOnly: false,
      firstOrderOnly: false,
      createdBy: 'Sarah Johnson',
      createdAt: '2024-05-15T10:00:00Z',
      lastModified: '2024-06-10T14:30:00Z',
      revenue: 45600,
      orders: 456,
      avgOrderValue: 750,
      conversionRate: 12.5,
      tags: ['summer', 'seasonal', 'wellness'],
      channels: ['website', 'app', 'email'],
      locations: ['all'],
      deviceTypes: ['all'],
      isPublic: true,
      isStackable: false,
      autoApply: false,
      priority: 1
    },
    {
      id: 2,
      code: 'WELCOME15',
      name: 'New Customer Welcome',
      description: '15% off on your first order - Welcome to Medi Glucks!',
      type: 'percentage',
      value: 15,
      minOrderValue: 300,
      maxDiscount: 150,
      status: 'active',
      category: 'welcome',
      startDate: '2024-01-01T00:00:00Z',
      endDate: '2024-12-31T23:59:59Z',
      usageLimit: null,
      usageCount: 1240,
      userLimit: 1,
      userUsageCount: 0,
      applicableProducts: ['all'],
      excludedProducts: [],
      applicableCategories: ['all'],
      excludedCategories: [],
      applicableUsers: 'new',
      newUsersOnly: true,
      firstOrderOnly: true,
      createdBy: 'Emily Davis',
      createdAt: '2023-12-20T16:45:00Z',
      lastModified: '2024-01-05T09:20:00Z',
      revenue: 186000,
      orders: 1240,
      avgOrderValue: 450,
      conversionRate: 18.7,
      tags: ['welcome', 'new customer', 'first order'],
      channels: ['website', 'app'],
      locations: ['all'],
      deviceTypes: ['all'],
      isPublic: true,
      isStackable: false,
      autoApply: true,
      priority: 2
    },
    {
      id: 3,
      code: 'DIABETES50',
      name: 'Diabetes Care Support',
      description: 'Flat ₹50 off on diabetes care products and monitoring devices',
      type: 'fixed',
      value: 50,
      minOrderValue: 200,
      maxDiscount: 50,
      status: 'active',
      category: 'health-condition',
      startDate: '2024-06-01T00:00:00Z',
      endDate: '2024-12-31T23:59:59Z',
      usageLimit: 2000,
      usageCount: 890,
      userLimit: 3,
      userUsageCount: 0,
      applicableProducts: ['Blood Glucose Monitors', 'Test Strips', 'Diabetic Supplements'],
      excludedProducts: [],
      applicableCategories: ['Diabetes Care', 'Medical Devices'],
      excludedCategories: [],
      applicableUsers: 'all',
      newUsersOnly: false,
      firstOrderOnly: false,
      createdBy: 'Mike Wilson',
      createdAt: '2024-05-25T11:30:00Z',
      lastModified: '2024-06-15T13:45:00Z',
      revenue: 44500,
      orders: 890,
      avgOrderValue: 320,
      conversionRate: 15.2,
      tags: ['diabetes', 'health condition', 'medical'],
      channels: ['website', 'app', 'email'],
      locations: ['all'],
      deviceTypes: ['all'],
      isPublic: true,
      isStackable: true,
      autoApply: false,
      priority: 3
    },
    {
      id: 4,
      code: 'FLASH40',
      name: 'Weekend Flash Sale',
      description: '40% off on selected items - Limited time weekend offer',
      type: 'percentage',
      value: 40,
      minOrderValue: 400,
      maxDiscount: 300,
      status: 'expired',
      category: 'flash-sale',
      startDate: '2024-06-22T00:00:00Z',
      endDate: '2024-06-23T23:59:59Z',
      usageLimit: 500,
      usageCount: 425,
      userLimit: 1,
      userUsageCount: 0,
      applicableProducts: ['Pain Relief', 'Cold & Cough', 'First Aid'],
      excludedProducts: [],
      applicableCategories: ['OTC Medicines', 'Personal Care'],
      excludedCategories: ['Prescription Medicines'],
      applicableUsers: 'all',
      newUsersOnly: false,
      firstOrderOnly: false,
      createdBy: 'David Brown',
      createdAt: '2024-06-20T09:00:00Z',
      lastModified: '2024-06-23T23:59:59Z',
      revenue: 85000,
      orders: 425,
      avgOrderValue: 650,
      conversionRate: 22.3,
      tags: ['flash sale', 'weekend', 'limited time'],
      channels: ['app', 'push'],
      locations: ['all'],
      deviceTypes: ['mobile'],
      isPublic: true,
      isStackable: false,
      autoApply: false,
      priority: 1
    },
    {
      id: 5,
      code: 'LOYALTY100',
      name: 'Loyalty Member Exclusive',
      description: '₹100 off for Gold and Platinum loyalty members',
      type: 'fixed',
      value: 100,
      minOrderValue: 800,
      maxDiscount: 100,
      status: 'active',
      category: 'loyalty',
      startDate: '2024-06-01T00:00:00Z',
      endDate: '2024-07-31T23:59:59Z',
      usageLimit: 1500,
      usageCount: 234,
      userLimit: 2,
      userUsageCount: 0,
      applicableProducts: ['all'],
      excludedProducts: [],
      applicableCategories: ['all'],
      excludedCategories: [],
      applicableUsers: 'loyalty',
      newUsersOnly: false,
      firstOrderOnly: false,
      createdBy: 'Sarah Johnson',
      createdAt: '2024-05-28T14:15:00Z',
      lastModified: '2024-06-05T10:20:00Z',
      revenue: 23400,
      orders: 234,
      avgOrderValue: 950,
      conversionRate: 8.9,
      tags: ['loyalty', 'exclusive', 'premium'],
      channels: ['email', 'app'],
      locations: ['all'],
      deviceTypes: ['all'],
      isPublic: false,
      isStackable: true,
      autoApply: true,
      priority: 2
    },
    {
      id: 6,
      code: 'FREESHIP',
      name: 'Free Shipping Offer',
      description: 'Free shipping on orders above ₹299',
      type: 'shipping',
      value: 0,
      minOrderValue: 299,
      maxDiscount: 50,
      status: 'active',
      category: 'shipping',
      startDate: '2024-01-01T00:00:00Z',
      endDate: '2024-12-31T23:59:59Z',
      usageLimit: null,
      usageCount: 3450,
      userLimit: null,
      userUsageCount: 0,
      applicableProducts: ['all'],
      excludedProducts: [],
      applicableCategories: ['all'],
      excludedCategories: [],
      applicableUsers: 'all',
      newUsersOnly: false,
      firstOrderOnly: false,
      createdBy: 'Emily Davis',
      createdAt: '2023-12-15T12:00:00Z',
      lastModified: '2024-01-10T15:30:00Z',
      revenue: 172500,
      orders: 3450,
      avgOrderValue: 380,
      conversionRate: 25.8,
      tags: ['free shipping', 'delivery', 'ongoing'],
      channels: ['website', 'app'],
      locations: ['all'],
      deviceTypes: ['all'],
      isPublic: true,
      isStackable: true,
      autoApply: true,
      priority: 5
    }
  ]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'expired', label: 'Expired' },
    { value: 'paused', label: 'Paused' },
    { value: 'draft', label: 'Draft' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'percentage', label: 'Percentage' },
    { value: 'fixed', label: 'Fixed Amount' },
    { value: 'shipping', label: 'Free Shipping' },
    { value: 'bogo', label: 'Buy One Get One' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'seasonal', label: 'Seasonal' },
    { value: 'welcome', label: 'Welcome' },
    { value: 'loyalty', label: 'Loyalty' },
    { value: 'flash-sale', label: 'Flash Sale' },
    { value: 'health-condition', label: 'Health Condition' },
    { value: 'shipping', label: 'Shipping' }
  ];

  const filteredCoupons = coupons.filter(coupon => {
    const matchesSearch = coupon.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         coupon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         coupon.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || coupon.status === selectedStatus;
    const matchesType = selectedType === 'all' || coupon.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || coupon.category === selectedCategory;
    
    return matchesSearch && matchesStatus && matchesType && matchesCategory;
  });

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      scheduled: 'bg-blue-100 text-blue-800',
      expired: 'bg-red-100 text-red-800',
      paused: 'bg-yellow-100 text-yellow-800',
      draft: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: CheckCircle,
      scheduled: Clock,
      expired: XCircle,
      paused: AlertTriangle,
      draft: FileText
    };
    return icons[status] || FileText;
  };

  const getTypeIcon = (type) => {
    const icons = {
      percentage: Percent,
      fixed: DollarSign,
      shipping: Package,
      bogo: Gift
    };
    return icons[type] || Gift;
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

  const getCouponStats = () => {
    const total = coupons.length;
    const active = coupons.filter(c => c.status === 'active').length;
    const totalRevenue = coupons.reduce((sum, c) => sum + c.revenue, 0);
    const totalOrders = coupons.reduce((sum, c) => sum + c.orders, 0);
    const totalUsage = coupons.reduce((sum, c) => sum + c.usageCount, 0);
    const avgConversionRate = coupons.reduce((sum, c) => sum + c.conversionRate, 0) / coupons.length;
    
    return { total, active, totalRevenue, totalOrders, totalUsage, avgConversionRate };
  };

  const stats = getCouponStats();

  const handleCouponAction = (coupon, action) => {
    console.log(`${action} coupon:`, coupon.code);
    // Implement coupon actions
  };

  const renderCouponsTab = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search coupons by code, name, or description..."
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
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categoryOptions.map(category => (
              <option key={category.value} value={category.value}>{category.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Coupons List */}
      <div className="space-y-4">
        {filteredCoupons.map((coupon) => {
          const StatusIcon = getStatusIcon(coupon.status);
          const TypeIcon = getTypeIcon(coupon.type);
          const usagePercentage = coupon.usageLimit ? (coupon.usageCount / coupon.usageLimit) * 100 : 0;
          
          return (
            <div key={coupon.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getStatusColor(coupon.status).split(' ')[0]}`}>
                    <StatusIcon className={`w-6 h-6 ${getStatusColor(coupon.status).split(' ')[1]}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-bold text-gray-900 font-mono bg-gray-100 px-3 py-1 rounded-lg">
                          {coupon.code}
                        </h3>
                        <TypeIcon className="w-5 h-5 text-gray-400" />
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(coupon.status)}`}>
                        {coupon.status}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {coupon.category}
                      </span>
                      {!coupon.isPublic && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          Private
                        </span>
                      )}
                    </div>
                    
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{coupon.name}</h4>
                    <p className="text-gray-600 mb-4">{coupon.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Discount Details</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Type:</span>
                            <span className="font-medium capitalize">{coupon.type}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Value:</span>
                            <span className="font-medium">
                              {coupon.type === 'percentage' ? `${coupon.value}%` : 
                               coupon.type === 'fixed' ? formatCurrency(coupon.value) : 
                               coupon.type === 'shipping' ? 'Free Shipping' : `${coupon.value}`}
                            </span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Min Order:</span>
                            <span className="font-medium">{formatCurrency(coupon.minOrderValue)}</span>
                          </div>
                          {coupon.maxDiscount > 0 && (
                            <div className="flex justify-between text-xs">
                              <span>Max Discount:</span>
                              <span className="font-medium">{formatCurrency(coupon.maxDiscount)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Usage Statistics</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Used:</span>
                            <span className="font-medium">{coupon.usageCount.toLocaleString()}</span>
                          </div>
                          {coupon.usageLimit && (
                            <>
                              <div className="flex justify-between text-xs">
                                <span>Limit:</span>
                                <span className="font-medium">{coupon.usageLimit.toLocaleString()}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                <div 
                                  className="bg-blue-500 h-2 rounded-full" 
                                  style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                                ></div>
                              </div>
                            </>
                          )}
                          <div className="flex justify-between text-xs">
                            <span>Per User:</span>
                            <span className="font-medium">{coupon.userLimit || 'Unlimited'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Performance</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Revenue:</span>
                            <span className="font-medium text-green-600">{formatCurrency(coupon.revenue)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Orders:</span>
                            <span className="font-medium">{coupon.orders.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Avg Order:</span>
                            <span className="font-medium">{formatCurrency(coupon.avgOrderValue)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Conversion:</span>
                            <span className="font-medium">{coupon.conversionRate}%</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Validity Period</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Start:</span>
                            <span className="font-medium">{formatDate(coupon.startDate)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>End:</span>
                            <span className="font-medium">{formatDate(coupon.endDate)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Created:</span>
                            <span className="font-medium">{formatDate(coupon.createdAt)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span>Priority:</span>
                            <span className="font-medium">{coupon.priority}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {coupon.tags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </span>
                        ))}
                        {coupon.tags.length > 3 && (
                          <span className="text-xs text-gray-500">+{coupon.tags.length - 3} more</span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Globe className="w-3 h-3" />
                          <span>{coupon.channels.length} channels</span>
                        </div>
                        {coupon.autoApply && (
                          <div className="flex items-center space-x-1">
                            <Zap className="w-3 h-3 text-yellow-500" />
                            <span>Auto-apply</span>
                          </div>
                        )}
                        {coupon.isStackable && (
                          <div className="flex items-center space-x-1">
                            <Layers className="w-3 h-3 text-blue-500" />
                            <span>Stackable</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit Coupon">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Duplicate">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors" title="Share">
                    <Share2 className="w-4 h-4" />
                  </button>
                  <div className="relative">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
              
              {(coupon.applicableCategories.length > 0 && coupon.applicableCategories[0] !== 'all') && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Applicable Categories</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {coupon.applicableCategories.map((category, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {category}
                      </span>
                    ))}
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
    { id: 'coupons', label: 'Coupons', icon: Gift },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Coupons & Discounts</h1>
            <p className="text-gray-600 mt-1">Create and manage discount coupons and promotional offers</p>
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
              <QrCode className="w-4 h-4 mr-2" />
              Generate QR
            </button>
            <button 
              onClick={() => setShowCouponModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Coupon
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Coupons</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Gift className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Coupons</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Usage</p>
              <p className="text-2xl font-bold text-purple-600">{stats.totalUsage.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-orange-600">{stats.totalOrders.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Revenue Generated</p>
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
              <p className="text-sm font-medium text-gray-600">Avg Conversion</p>
              <p className="text-2xl font-bold text-blue-600">{stats.avgConversionRate.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600" />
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
        {activeTab === 'coupons' && renderCouponsTab()}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Coupon analytics dashboard coming soon...</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Coupon settings panel coming soon...</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredCoupons.length} of {coupons.length} coupons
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

export default Coupons;