import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  Filter,
  RefreshCw,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  LineChart,
  Activity,
  Target,
  Percent,
  Clock,
  CheckCircle,
  AlertTriangle,
  X,
  Truck,
  MapPin,
  Star
} from 'lucide-react';

const OrderAnalytics = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [selectedChart, setSelectedChart] = useState('overview');

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  // Sample analytics data
  const orderStats = {
    totalOrders: { value: 2847, change: 8.2, trend: 'up', previous: 2631 },
    totalRevenue: { value: 1245000, change: 12.5, trend: 'up', previous: 1107143 },
    avgOrderValue: { value: 437, change: 4.1, trend: 'up', previous: 420 },
    completionRate: { value: 94.2, change: 2.1, trend: 'up', previous: 92.1 },
    cancelationRate: { value: 3.8, change: -0.5, trend: 'down', previous: 4.3 },
    returnRate: { value: 2.1, change: -0.3, trend: 'down', previous: 2.4 }
  };

  const ordersByStatus = [
    { status: 'Completed', count: 2683, percentage: 94.2, color: 'bg-green-500', change: 8.5 },
    { status: 'Processing', count: 89, percentage: 3.1, color: 'bg-blue-500', change: -2.1 },
    { status: 'Cancelled', count: 54, percentage: 1.9, color: 'bg-red-500', change: -5.2 },
    { status: 'Returned', count: 21, percentage: 0.7, color: 'bg-yellow-500', change: -12.3 }
  ];

  const ordersByCategory = [
    { category: 'Healthcare', orders: 1423, revenue: 585000, percentage: 50.0, growth: 15.2 },
    { category: 'Personal Care', orders: 789, revenue: 325000, percentage: 27.7, growth: 8.7 },
    { category: 'Wellness', orders: 635, revenue: 285000, percentage: 22.3, growth: 12.3 }
  ];

  const ordersByPaymentMethod = [
    { method: 'Credit Card', orders: 1138, percentage: 40.0, avgValue: 485 },
    { method: 'UPI', orders: 854, percentage: 30.0, avgValue: 392 },
    { method: 'Net Banking', orders: 569, percentage: 20.0, avgValue: 523 },
    { method: 'Cash on Delivery', orders: 286, percentage: 10.0, avgValue: 298 }
  ];

  const topProducts = [
    { name: 'Paracetamol 500mg', orders: 245, revenue: 24500, category: 'Healthcare' },
    { name: 'Vitamin D3 Capsules', orders: 189, revenue: 56511, category: 'Wellness' },
    { name: 'Face Moisturizer', orders: 156, revenue: 70200, category: 'Personal Care' },
    { name: 'Cough Syrup', orders: 134, revenue: 11390, category: 'Healthcare' },
    { name: 'Protein Powder', orders: 98, revenue: 245000, category: 'Wellness' }
  ];

  const ordersByLocation = [
    { city: 'Mumbai', orders: 567, revenue: 248150, percentage: 19.9 },
    { city: 'Delhi', orders: 423, revenue: 186345, percentage: 14.9 },
    { city: 'Bangalore', orders: 389, revenue: 171230, percentage: 13.7 },
    { city: 'Chennai', orders: 298, revenue: 130890, percentage: 10.5 },
    { city: 'Pune', orders: 245, revenue: 107625, percentage: 8.6 },
    { city: 'Others', orders: 925, revenue: 406760, percentage: 32.5 }
  ];

  const hourlyOrderData = [
    { hour: '00:00', orders: 12 }, { hour: '01:00', orders: 8 }, { hour: '02:00', orders: 5 },
    { hour: '03:00', orders: 3 }, { hour: '04:00', orders: 2 }, { hour: '05:00', orders: 4 },
    { hour: '06:00', orders: 15 }, { hour: '07:00', orders: 28 }, { hour: '08:00', orders: 45 },
    { hour: '09:00', orders: 67 }, { hour: '10:00', orders: 89 }, { hour: '11:00', orders: 112 },
    { hour: '12:00', orders: 134 }, { hour: '13:00', orders: 145 }, { hour: '14:00', orders: 156 },
    { hour: '15:00', orders: 167 }, { hour: '16:00', orders: 178 }, { hour: '17:00', orders: 189 },
    { hour: '18:00', orders: 201 }, { hour: '19:00', orders: 223 }, { hour: '20:00', orders: 245 },
    { hour: '21:00', orders: 198 }, { hour: '22:00', orders: 156 }, { hour: '23:00', orders: 89 }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getChangeColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  const getChangeIcon = (trend) => {
    return trend === 'up' ? ArrowUpRight : ArrowDownRight;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive insights into your order performance and trends</p>
          </div>
          <div className="flex gap-2">
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {timeRangeOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{orderStats.totalOrders.value.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                {React.createElement(getChangeIcon(orderStats.totalOrders.trend), {
                  className: `w-4 h-4 mr-1 ${getChangeColor(orderStats.totalOrders.trend)}`
                })}
                <span className={`text-sm font-medium ${getChangeColor(orderStats.totalOrders.trend)}`}>
                  {Math.abs(orderStats.totalOrders.change)}%
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(orderStats.totalRevenue.value)}</p>
              <div className="flex items-center mt-2">
                {React.createElement(getChangeIcon(orderStats.totalRevenue.trend), {
                  className: `w-4 h-4 mr-1 ${getChangeColor(orderStats.totalRevenue.trend)}`
                })}
                <span className={`text-sm font-medium ${getChangeColor(orderStats.totalRevenue.trend)}`}>
                  {Math.abs(orderStats.totalRevenue.change)}%
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(orderStats.avgOrderValue.value)}</p>
              <div className="flex items-center mt-2">
                {React.createElement(getChangeIcon(orderStats.avgOrderValue.trend), {
                  className: `w-4 h-4 mr-1 ${getChangeColor(orderStats.avgOrderValue.trend)}`
                })}
                <span className={`text-sm font-medium ${getChangeColor(orderStats.avgOrderValue.trend)}`}>
                  {Math.abs(orderStats.avgOrderValue.change)}%
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900">{orderStats.completionRate.value}%</p>
              <div className="flex items-center mt-2">
                {React.createElement(getChangeIcon(orderStats.completionRate.trend), {
                  className: `w-4 h-4 mr-1 ${getChangeColor(orderStats.completionRate.trend)}`
                })}
                <span className={`text-sm font-medium ${getChangeColor(orderStats.completionRate.trend)}`}>
                  {Math.abs(orderStats.completionRate.change)}%
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Cancellation Rate</p>
              <p className="text-2xl font-bold text-gray-900">{orderStats.cancelationRate.value}%</p>
              <div className="flex items-center mt-2">
                {React.createElement(getChangeIcon(orderStats.cancelationRate.trend), {
                  className: `w-4 h-4 mr-1 ${getChangeColor(orderStats.cancelationRate.trend)}`
                })}
                <span className={`text-sm font-medium ${getChangeColor(orderStats.cancelationRate.trend)}`}>
                  {Math.abs(orderStats.cancelationRate.change)}%
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <X className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Return Rate</p>
              <p className="text-2xl font-bold text-gray-900">{orderStats.returnRate.value}%</p>
              <div className="flex items-center mt-2">
                {React.createElement(getChangeIcon(orderStats.returnRate.trend), {
                  className: `w-4 h-4 mr-1 ${getChangeColor(orderStats.returnRate.trend)}`
                })}
                <span className={`text-sm font-medium ${getChangeColor(orderStats.returnRate.trend)}`}>
                  {Math.abs(orderStats.returnRate.change)}%
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Status Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Orders by Status</h2>
            <div className="flex items-center space-x-2">
              <PieChart className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">Distribution</span>
            </div>
          </div>
          <div className="space-y-4">
            {ordersByStatus.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{item.status}</p>
                    <p className="text-sm text-gray-500">{item.count} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{item.percentage}%</p>
                  <div className="flex items-center">
                    <span className={`text-sm ${item.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.change > 0 ? '+' : ''}{item.change}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Order Pattern */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Hourly Order Pattern</h2>
            <div className="flex items-center space-x-2">
              <LineChart className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">24 Hours</span>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Hourly order pattern chart</p>
              <p className="text-xs text-gray-400 mt-1">Peak hours: 6 PM - 9 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Performance & Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders by Category */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Orders by Category</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View Details</button>
          </div>
          <div className="space-y-4">
            {ordersByCategory.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 ${
                    index === 0 ? 'bg-red-500' :
                    index === 1 ? 'bg-pink-500' : 'bg-green-500'
                  } rounded-lg flex items-center justify-center`}>
                    <Package className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{category.category}</h3>
                    <p className="text-sm text-gray-500">{category.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatCurrency(category.revenue)}</p>
                  <div className="flex items-center">
                    <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">{category.growth}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Payment Methods</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {ordersByPaymentMethod.map((method, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 ${
                    index === 0 ? 'bg-blue-500' :
                    index === 1 ? 'bg-green-500' :
                    index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                  } rounded-lg flex items-center justify-center`}>
                    <DollarSign className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{method.method}</p>
                    <p className="text-sm text-gray-500">{method.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{method.percentage}%</p>
                  <p className="text-sm text-gray-500">Avg: {formatCurrency(method.avgValue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products & Geographic Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Top Products by Orders</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{product.orders} orders</p>
                  <p className="text-sm text-gray-500">{formatCurrency(product.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Orders by Location</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View Map</button>
          </div>
          <div className="space-y-4">
            {ordersByLocation.map((location, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{location.city}</p>
                    <p className="text-sm text-gray-500">{location.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatCurrency(location.revenue)}</p>
                  <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${location.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-800">Peak Order Time</p>
                <p className="text-lg font-bold text-blue-900">8:00 PM - 9:00 PM</p>
                <p className="text-sm text-blue-700">245 orders on average</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Best Performing Day</p>
                <p className="text-lg font-bold text-green-900">Saturday</p>
                <p className="text-sm text-green-700">18% higher than average</p>
              </div>
            </div>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-purple-800">Repeat Customer Rate</p>
                <p className="text-lg font-bold text-purple-900">67.3%</p>
                <p className="text-sm text-purple-700">+5.2% from last month</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderAnalytics;