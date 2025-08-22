import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  Activity,
  BarChart3,
  PieChart,
  LineChart,
  Target,
  Zap,
  Heart,
  Award,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  CreditCard,
  RefreshCw,
  Download,
  Calendar,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  MoreVertical,
  MapPin,
  Truck,
  Bell,
  Mail,
  MessageSquare,
  Plus,
  Settings
} from 'lucide-react';

const DashboardOptimized = () => {
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Sample dashboard data with realistic medical e-commerce data
  const dashboardData = {
    overview: {
      totalRevenue: 2450000,
      totalOrders: 8750,
      totalCustomers: 15420,
      totalProducts: 1250,
      revenueGrowth: 12.5,
      orderGrowth: 8.3,
      customerGrowth: 15.2,
      productGrowth: 5.8,
      avgOrderValue: 280,
      conversionRate: 3.2,
      customerSatisfaction: 4.8,
      returnRate: 2.1
    },
    todayStats: {
      revenue: 45600,
      orders: 163,
      visitors: 2840,
      newCustomers: 28,
      revenueChange: 8.2,
      ordersChange: 12.5,
      visitorsChange: -3.1,
      customersChange: 15.8
    },
    recentOrders: [
      {
        id: 'ORD-2024-001',
        customer: 'Rajesh Kumar',
        amount: 750,
        status: 'completed',
        items: 3,
        time: '2 mins ago',
        paymentMethod: 'UPI',
        avatar: 'RK'
      },
      {
        id: 'ORD-2024-002',
        customer: 'Priya Sharma',
        amount: 1250,
        status: 'processing',
        items: 5,
        time: '5 mins ago',
        paymentMethod: 'Credit Card',
        avatar: 'PS'
      },
      {
        id: 'ORD-2024-003',
        customer: 'Amit Patel',
        amount: 320,
        status: 'pending',
        items: 2,
        time: '8 mins ago',
        paymentMethod: 'Net Banking',
        avatar: 'AP'
      },
      {
        id: 'ORD-2024-004',
        customer: 'Sneha Reddy',
        amount: 890,
        status: 'shipped',
        items: 4,
        time: '12 mins ago',
        paymentMethod: 'Wallet',
        avatar: 'SR'
      }
    ],
    topProducts: [
      {
        id: 1,
        name: 'Paracetamol 500mg Tablets',
        category: 'OTC Medicines',
        sales: 2500,
        revenue: 125000,
        growth: 15.2,
        stock: 850,
        image: '💊'
      },
      {
        id: 2,
        name: 'Vitamin D3 Supplements',
        category: 'Vitamins',
        sales: 1960,
        revenue: 98000,
        growth: 22.8,
        stock: 420,
        image: '🧴'
      },
      {
        id: 3,
        name: 'Blood Glucose Monitor',
        category: 'Medical Devices',
        sales: 175,
        revenue: 87500,
        growth: -5.3,
        stock: 65,
        image: '🩺'
      },
      {
        id: 4,
        name: 'Hand Sanitizer 500ml',
        category: 'Personal Care',
        sales: 1524,
        revenue: 76200,
        growth: 8.7,
        stock: 1200,
        image: '🧴'
      }
    ],
    alerts: [
      {
        id: 1,
        type: 'stock',
        title: 'Low Stock Alert',
        message: '15 products are running low on stock',
        severity: 'warning',
        time: '10 mins ago',
        count: 15
      },
      {
        id: 2,
        type: 'order',
        title: 'High Order Volume',
        message: 'Order volume increased by 25% today',
        severity: 'info',
        time: '30 mins ago',
        count: 25
      },
      {
        id: 3,
        type: 'payment',
        title: 'Payment Issues',
        message: '3 payments failed in the last hour',
        severity: 'error',
        time: '45 mins ago',
        count: 3
      },
      {
        id: 4,
        type: 'customer',
        title: 'New Reviews',
        message: '12 new customer reviews received',
        severity: 'success',
        time: '1 hour ago',
        count: 12
      }
    ],
    salesChart: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      data: [45000, 52000, 48000, 61000, 55000, 67000, 59000]
    },
    categoryDistribution: [
      { name: 'OTC Medicines', value: 35, color: '#3B82F6', amount: 857500 },
      { name: 'Prescription', value: 25, color: '#10B981', amount: 612500 },
      { name: 'Vitamins', value: 20, color: '#F59E0B', amount: 490000 },
      { name: 'Personal Care', value: 12, color: '#EF4444', amount: 294000 },
      { name: 'Medical Devices', value: 8, color: '#8B5CF6', amount: 196000 }
    ],
    deviceStats: [
      { device: 'Mobile', percentage: 65, users: 10023, icon: Smartphone },
      { device: 'Desktop', percentage: 28, users: 4312, icon: Monitor },
      { device: 'Tablet', percentage: 7, users: 1078, icon: Tablet }
    ],
    topLocations: [
      { city: 'Mumbai', orders: 2188, revenue: 612500, growth: 12.5 },
      { city: 'Delhi', orders: 1750, revenue: 490000, growth: 8.3 },
      { city: 'Bangalore', orders: 1313, revenue: 367500, growth: 15.2 },
      { city: 'Chennai', orders: 875, revenue: 245000, growth: 5.8 },
      { city: 'Hyderabad', orders: 788, revenue: 220500, growth: 9.1 }
    ]
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  // Loading State Component
  const LoadingState = ({ count = 4 }) => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[...Array(count)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
                <div className="h-3 bg-gray-200 rounded w-12"></div>
              </div>
              <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Status Badge Component
  const StatusBadge = ({ status, variant = 'default' }) => {
    const getStatusColor = (status, variant) => {
      const colorMaps = {
        default: {
          completed: 'bg-green-100 text-green-800 border-green-200',
          processing: 'bg-blue-100 text-blue-800 border-blue-200',
          pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          shipped: 'bg-purple-100 text-purple-800 border-purple-200',
          cancelled: 'bg-red-100 text-red-800 border-red-200'
        }
      };
      return colorMaps[variant]?.[status] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(status, variant)}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  // Metric Card Component
  const MetricCard = ({ title, value, icon: Icon, color, trend, subtitle }) => {
    const colorClasses = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', trend: 'text-blue-600' },
      green: { bg: 'bg-green-100', text: 'text-green-600', trend: 'text-green-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', trend: 'text-purple-600' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', trend: 'text-orange-600' },
      red: { bg: 'bg-red-100', text: 'text-red-600', trend: 'text-red-600' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', trend: 'text-yellow-600' }
    };

    const colors = colorClasses[color] || colorClasses.blue;

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mb-2">{value}</p>
            {subtitle && (
              <p className="text-xs text-gray-500 mb-2">{subtitle}</p>
            )}
            {trend && (
              <div className="flex items-center space-x-1">
                {trend.direction === 'up' ? (
                  <TrendingUp className={`w-3 h-3 ${colors.trend}`} />
                ) : (
                  <TrendingDown className={`w-3 h-3 ${colors.trend}`} />
                )}
                <span className={`text-xs font-medium ${colors.trend}`}>
                  {trend.value}
                </span>
              </div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors.bg}`}>
            <Icon className={`w-6 h-6 ${colors.text}`} />
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-6">
        <LoadingState count={4} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-3xl font-bold text-gray-900">
              Good {currentTime.getHours() < 12 ? 'Morning' : currentTime.getHours() < 18 ? 'Afternoon' : 'Evening'}! 👋
            </h1>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600 font-medium">Live</span>
            </div>
          </div>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your medical store today • {currentTime.toLocaleDateString('en-IN', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue"
          value={formatCurrency(dashboardData.overview.totalRevenue)}
          icon={DollarSign}
          color="green"
          trend={{
            direction: 'up',
            value: `+${dashboardData.overview.revenueGrowth}%`
          }}
          subtitle="This month"
        />
        <MetricCard
          title="Total Orders"
          value={dashboardData.overview.totalOrders.toLocaleString()}
          icon={ShoppingCart}
          color="blue"
          trend={{
            direction: 'up',
            value: `+${dashboardData.overview.orderGrowth}%`
          }}
          subtitle="This month"
        />
        <MetricCard
          title="Total Customers"
          value={dashboardData.overview.totalCustomers.toLocaleString()}
          icon={Users}
          color="purple"
          trend={{
            direction: 'up',
            value: `+${dashboardData.overview.customerGrowth}%`
          }}
          subtitle="Active users"
        />
        <MetricCard
          title="Total Products"
          value={dashboardData.overview.totalProducts.toLocaleString()}
          icon={Package}
          color="orange"
          trend={{
            direction: 'up',
            value: `+${dashboardData.overview.productGrowth}%`
          }}
          subtitle="In catalog"
        />
      </div>

      {/* Today's Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Today's Performance</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-500">Live Updates</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Today's Revenue"
            value={formatCurrency(dashboardData.todayStats.revenue)}
            icon={DollarSign}
            color="green"
            trend={{
              direction: dashboardData.todayStats.revenueChange > 0 ? 'up' : 'down',
              value: `${dashboardData.todayStats.revenueChange > 0 ? '+' : ''}${dashboardData.todayStats.revenueChange}%`
            }}
          />
          <MetricCard
            title="Today's Orders"
            value={dashboardData.todayStats.orders.toString()}
            icon={ShoppingCart}
            color="blue"
            trend={{
              direction: 'up',
              value: `+${dashboardData.todayStats.ordersChange}%`
            }}
          />
          <MetricCard
            title="Today's Visitors"
            value={dashboardData.todayStats.visitors.toLocaleString()}
            icon={Users}
            color="purple"
            trend={{
              direction: dashboardData.todayStats.visitorsChange > 0 ? 'up' : 'down',
              value: `${dashboardData.todayStats.visitorsChange}%`
            }}
          />
          <MetricCard
            title="New Customers"
            value={dashboardData.todayStats.newCustomers.toString()}
            icon={Users}
            color="orange"
            trend={{
              direction: 'up',
              value: `+${dashboardData.todayStats.customersChange}%`
            }}
          />
        </div>
      </div>

      {/* Charts and Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales Trend</h3>
            <div className="flex items-center space-x-2">
              <LineChart className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-500">Last 7 days</span>
            </div>
          </div>
          
          {/* Simple Chart Visualization */}
          <div className="h-64 flex items-end justify-between space-x-2">
            {dashboardData.salesChart.data.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg mb-2 relative group cursor-pointer hover:from-blue-600 hover:to-blue-500 transition-all duration-300"
                  style={{ height: `${(value / Math.max(...dashboardData.salesChart.data)) * 200}px` }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {formatCurrency(value)}
                  </div>
                </div>
                <span className="text-xs text-gray-600 font-medium">
                  {dashboardData.salesChart.labels[index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales by Category</h3>
            <PieChart className="w-5 h-5 text-purple-500" />
          </div>
          
          <div className="space-y-4">
            {dashboardData.categoryDistribution.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <div>
                    <span className="text-sm font-medium text-gray-900">{category.name}</span>
                    <p className="text-xs text-gray-500">{formatCurrency(category.amount)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${category.value}%`,
                        backgroundColor: category.color 
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700 w-8 text-right">
                    {category.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Key Performance Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Avg Order Value"
            value={formatCurrency(dashboardData.overview.avgOrderValue)}
            icon={Target}
            color="blue"
            trend={{
              direction: 'up',
              value: '+3.8%'
            }}
          />
          <MetricCard
            title="Conversion Rate"
            value={`${dashboardData.overview.conversionRate}%`}
            icon={TrendingUp}
            color="green"
          />
          <MetricCard
            title="Customer Satisfaction"
            value={`${dashboardData.overview.customerSatisfaction}/5`}
            icon={Star}
            color="yellow"
          />
          <MetricCard
            title="Return Rate"
            value={`${dashboardData.overview.returnRate}%`}
            icon={TrendingDown}
            color="red"
          />
        </div>
      </div>

      {/* Recent Orders and Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1">
              <span>View All</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-4">
            {dashboardData.recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {order.avatar}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900">{order.id}</span>
                      <StatusBadge status={order.status} />
                    </div>
                    <div className="text-sm text-gray-600">
                      {order.customer} • {order.items} items • {order.time}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{formatCurrency(order.amount)}</div>
                  <div className="text-xs text-gray-500">{order.paymentMethod}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1">
              <span>View All</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-4">
            {dashboardData.topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-2xl">
                    {product.image}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-600">{product.category}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{formatCurrency(product.revenue)}</div>
                  <div className="flex items-center space-x-1 text-sm">
                    <span className="text-gray-600">{product.sales} sold</span>
                    <span className={`font-medium ${product.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.growth > 0 ? '+' : ''}{product.growth}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Device Stats and Top Locations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Device Usage</h3>
            <Activity className="w-5 h-5 text-green-500" />
          </div>
          
          <div className="space-y-4">
            {dashboardData.deviceStats.map((device, index) => {
              const DeviceIcon = device.icon;
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <DeviceIcon className="w-5 h-5 text-gray-400" />
                    <span className="font-medium text-gray-900">{device.device}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${device.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700 w-8 text-right">
                      {device.percentage}%
                    </span>
                    <span className="text-sm text-gray-500 w-16 text-right">
                      {device.users.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Locations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Locations</h3>
            <MapPin className="w-5 h-5 text-red-500" />
          </div>
          
          <div className="space-y-4">
            {dashboardData.topLocations.map((location, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-bold">#{index + 1}</span>
                  </div>
                  <span className="font-medium text-gray-900">{location.city}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{formatCurrency(location.revenue)}</div>
                  <div className="flex items-center space-x-1 text-sm">
                    <span className="text-gray-600">{location.orders} orders</span>
                    <span className="text-green-600 font-medium">+{location.growth}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts and Notifications */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1">
            <span>View All Alerts</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {dashboardData.alerts.map((alert) => {
            const getAlertIcon = (type) => {
              switch (type) {
                case 'stock': return AlertTriangle;
                case 'order': return ShoppingCart;
                case 'payment': return CreditCard;
                case 'customer': return Users;
                default: return Bell;
              }
            };

            const getAlertColor = (severity) => {
              switch (severity) {
                case 'error': return 'bg-red-50 border-red-200 text-red-800';
                case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
                case 'success': return 'bg-green-50 border-green-200 text-green-800';
                case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
                default: return 'bg-gray-50 border-gray-200 text-gray-800';
              }
            };

            const AlertIcon = getAlertIcon(alert.type);

            return (
              <div key={alert.id} className={`p-4 rounded-lg border ${getAlertColor(alert.severity)} hover:shadow-md transition-shadow cursor-pointer`}>
                <div className="flex items-start space-x-3">
                  <AlertIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <span className="text-lg font-bold">{alert.count}</span>
                    </div>
                    <p className="text-sm opacity-90 mb-2">{alert.message}</p>
                    <p className="text-xs opacity-75">{alert.time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Quick Actions</h3>
            <p className="text-blue-100">Manage your medical store efficiently with these shortcuts</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors backdrop-blur-sm">
              <Package className="w-4 h-4 mr-2" />
              Add Product
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors backdrop-blur-sm">
              <Users className="w-4 h-4 mr-2" />
              View Customers
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors backdrop-blur-sm">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Reports
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors backdrop-blur-sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOptimized;