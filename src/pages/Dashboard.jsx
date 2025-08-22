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
  Settings
} from 'lucide-react';

// Import reusable components
import {
  MetricsGrid,
  StatusBadge,
  ActionButton,
  LoadingState
} from '../components/common';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [refreshing, setRefreshing] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Sample dashboard data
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
        paymentMethod: 'UPI'
      },
      {
        id: 'ORD-2024-002',
        customer: 'Priya Sharma',
        amount: 1250,
        status: 'processing',
        items: 5,
        time: '5 mins ago',
        paymentMethod: 'Credit Card'
      },
      {
        id: 'ORD-2024-003',
        customer: 'Amit Patel',
        amount: 320,
        status: 'pending',
        items: 2,
        time: '8 mins ago',
        paymentMethod: 'Net Banking'
      },
      {
        id: 'ORD-2024-004',
        customer: 'Sneha Reddy',
        amount: 890,
        status: 'shipped',
        items: 4,
        time: '12 mins ago',
        paymentMethod: 'Wallet'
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
        stock: 850
      },
      {
        id: 2,
        name: 'Vitamin D3 Supplements',
        category: 'Vitamins',
        sales: 1960,
        revenue: 98000,
        growth: 22.8,
        stock: 420
      },
      {
        id: 3,
        name: 'Blood Glucose Monitor',
        category: 'Medical Devices',
        sales: 175,
        revenue: 87500,
        growth: -5.3,
        stock: 65
      },
      {
        id: 4,
        name: 'Hand Sanitizer 500ml',
        category: 'Personal Care',
        sales: 1524,
        revenue: 76200,
        growth: 8.7,
        stock: 1200
      }
    ],
    alerts: [
      {
        id: 1,
        type: 'stock',
        title: 'Low Stock Alert',
        message: '15 products are running low on stock',
        severity: 'warning',
        time: '10 mins ago'
      },
      {
        id: 2,
        type: 'order',
        title: 'High Order Volume',
        message: 'Order volume increased by 25% today',
        severity: 'info',
        time: '30 mins ago'
      },
      {
        id: 3,
        type: 'payment',
        title: 'Payment Failed',
        message: '3 payments failed in the last hour',
        severity: 'error',
        time: '45 mins ago'
      },
      {
        id: 4,
        type: 'customer',
        title: 'New Reviews',
        message: '12 new customer reviews received',
        severity: 'success',
        time: '1 hour ago'
      }
    ],
    salesChart: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      data: [45000, 52000, 48000, 61000, 55000, 67000, 59000]
    },
    categoryDistribution: [
      { name: 'OTC Medicines', value: 35, color: '#3B82F6' },
      { name: 'Prescription', value: 25, color: '#10B981' },
      { name: 'Vitamins', value: 20, color: '#F59E0B' },
      { name: 'Personal Care', value: 12, color: '#EF4444' },
      { name: 'Medical Devices', value: 8, color: '#8B5CF6' }
    ],
    deviceStats: [
      { device: 'Mobile', percentage: 65, users: 10023 },
      { device: 'Desktop', percentage: 28, users: 4312 },
      { device: 'Tablet', percentage: 7, users: 1078 }
    ],
    topLocations: [
      { city: 'Mumbai', orders: 2188, revenue: 612500 },
      { city: 'Delhi', orders: 1750, revenue: 490000 },
      { city: 'Bangalore', orders: 1313, revenue: 367500 },
      { city: 'Chennai', orders: 875, revenue: 245000 },
      { city: 'Hyderabad', orders: 788, revenue: 220500 }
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

  // Main metrics for the top cards
  const mainMetrics = [
    {
      key: 'revenue',
      title: 'Total Revenue',
      value: formatCurrency(dashboardData.overview.totalRevenue),
      icon: DollarSign,
      color: 'green',
      trend: {
        direction: 'up',
        value: `+${dashboardData.overview.revenueGrowth}%`
      },
      subtitle: 'This month'
    },
    {
      key: 'orders',
      title: 'Total Orders',
      value: dashboardData.overview.totalOrders.toLocaleString(),
      icon: ShoppingCart,
      color: 'blue',
      trend: {
        direction: 'up',
        value: `+${dashboardData.overview.orderGrowth}%`
      },
      subtitle: 'This month'
    },
    {
      key: 'customers',
      title: 'Total Customers',
      value: dashboardData.overview.totalCustomers.toLocaleString(),
      icon: Users,
      color: 'purple',
      trend: {
        direction: 'up',
        value: `+${dashboardData.overview.customerGrowth}%`
      },
      subtitle: 'Active users'
    },
    {
      key: 'products',
      title: 'Total Products',
      value: dashboardData.overview.totalProducts.toLocaleString(),
      icon: Package,
      color: 'orange',
      trend: {
        direction: 'up',
        value: `+${dashboardData.overview.productGrowth}%`
      },
      subtitle: 'In catalog'
    }
  ];

  // Today's performance metrics
  const todayMetrics = [
    {
      key: 'today-revenue',
      title: "Today's Revenue",
      value: formatCurrency(dashboardData.todayStats.revenue),
      icon: DollarSign,
      color: 'green',
      trend: {
        direction: dashboardData.todayStats.revenueChange > 0 ? 'up' : 'down',
        value: `${dashboardData.todayStats.revenueChange > 0 ? '+' : ''}${dashboardData.todayStats.revenueChange}%`
      }
    },
    {
      key: 'today-orders',
      title: "Today's Orders",
      value: dashboardData.todayStats.orders.toString(),
      icon: ShoppingCart,
      color: 'blue',
      trend: {
        direction: 'up',
        value: `+${dashboardData.todayStats.ordersChange}%`
      }
    },
    {
      key: 'today-visitors',
      title: "Today's Visitors",
      value: dashboardData.todayStats.visitors.toLocaleString(),
      icon: Users,
      color: 'purple',
      trend: {
        direction: dashboardData.todayStats.visitorsChange > 0 ? 'up' : 'down',
        value: `${dashboardData.todayStats.visitorsChange}%`
      }
    },
    {
      key: 'new-customers',
      title: 'New Customers',
      value: dashboardData.todayStats.newCustomers.toString(),
      icon: Users,
      color: 'orange',
      trend: {
        direction: 'up',
        value: `+${dashboardData.todayStats.customersChange}%`
      }
    }
  ];

  // Additional KPI metrics
  const kpiMetrics = [
    {
      key: 'aov',
      title: 'Avg Order Value',
      value: formatCurrency(dashboardData.overview.avgOrderValue),
      icon: Target,
      color: 'blue',
      trend: {
        direction: 'up',
        value: '+3.8%'
      }
    },
    {
      key: 'conversion',
      title: 'Conversion Rate',
      value: `${dashboardData.overview.conversionRate}%`,
      icon: TrendingUp,
      color: 'green'
    },
    {
      key: 'satisfaction',
      title: 'Customer Satisfaction',
      value: `${dashboardData.overview.customerSatisfaction}/5`,
      icon: Star,
      color: 'yellow'
    },
    {
      key: 'return-rate',
      title: 'Return Rate',
      value: `${dashboardData.overview.returnRate}%`,
      icon: TrendingDown,
      color: 'red'
    }
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingState type="cards" count={4} />
        <LoadingState type="grid" count={6} />
        <LoadingState type="cards" count={3} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Dashboard Overview</h2>
          <p className="text-sm text-gray-600">Welcome back! Here's what's happening with your store today.</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button className="inline-flex items-center px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Main Metrics */}
      <MetricsGrid metrics={mainMetrics} columns={4} />

      {/* Today's Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Today's Performance</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-500">Live</span>
          </div>
        </div>
        <MetricsGrid metrics={todayMetrics} columns={4} />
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
                  <span className="text-sm font-medium text-gray-900">{category.name}</span>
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
        <MetricsGrid metrics={kpiMetrics} columns={4} />
      </div>

      {/* Recent Orders and Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {dashboardData.recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-blue-600" />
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
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {dashboardData.topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">#{index + 1}</span>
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
              const DeviceIcon = device.device === 'Mobile' ? Smartphone : 
                               device.device === 'Desktop' ? Monitor : Tablet;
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
                  <div className="text-sm text-gray-600">{location.orders} orders</div>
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
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All Alerts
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
              <div key={alert.id} className={`p-4 rounded-lg border ${getAlertColor(alert.severity)}`}>
                <div className="flex items-start space-x-3">
                  <AlertIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm">{alert.title}</h4>
                    <p className="text-sm opacity-90 mt-1">{alert.message}</p>
                    <p className="text-xs opacity-75 mt-2">{alert.time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Quick Actions</h3>
            <p className="text-blue-100">Manage your store efficiently with these shortcuts</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
              <Package className="w-4 h-4 mr-2" />
              Add Product
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
              <Users className="w-4 h-4 mr-2" />
              View Customers
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Reports
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;