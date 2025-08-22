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
  Clock
} from 'lucide-react';

const Reports = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [selectedReport, setSelectedReport] = useState('overview');

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const reportTypes = [
    { value: 'overview', label: 'Overview', icon: BarChart3 },
    { value: 'sales', label: 'Sales Analytics', icon: TrendingUp },
    { value: 'products', label: 'Product Performance', icon: Package },
    { value: 'customers', label: 'Customer Insights', icon: Users },
    { value: 'inventory', label: 'Inventory Reports', icon: Package }
  ];

  // Sample analytics data
  const overviewStats = {
    revenue: { value: 1245000, change: 12.5, trend: 'up', previous: 1107143 },
    orders: { value: 2847, change: 8.2, trend: 'up', previous: 2631 },
    customers: { value: 1234, change: -2.1, trend: 'down', previous: 1260 },
    products: { value: 3456, change: 15.3, trend: 'up', previous: 2997 },
    avgOrderValue: { value: 437, change: 4.1, trend: 'up', previous: 420 },
    conversionRate: { value: 3.2, change: -0.5, trend: 'down', previous: 3.7 }
  };

  const salesData = [
    { month: 'Jan', revenue: 85000, orders: 245, customers: 189 },
    { month: 'Feb', revenue: 92000, orders: 267, customers: 201 },
    { month: 'Mar', revenue: 78000, orders: 223, customers: 178 },
    { month: 'Apr', revenue: 105000, orders: 298, customers: 234 },
    { month: 'May', revenue: 118000, orders: 334, customers: 267 },
    { month: 'Jun', revenue: 125000, orders: 356, customers: 289 },
    { month: 'Jul', revenue: 132000, orders: 378, customers: 312 },
    { month: 'Aug', revenue: 128000, orders: 365, customers: 298 },
    { month: 'Sep', revenue: 145000, orders: 412, customers: 334 },
    { month: 'Oct', revenue: 158000, orders: 445, customers: 367 },
    { month: 'Nov', revenue: 162000, orders: 467, customers: 389 },
    { month: 'Dec', revenue: 175000, orders: 498, customers: 412 }
  ];

  const topProducts = [
    { name: 'Paracetamol 500mg', category: 'Healthcare', sales: 1245, revenue: 31125, growth: 15.2 },
    { name: 'Vitamin D3 Capsules', category: 'Wellness', sales: 987, revenue: 295113, growth: 12.8 },
    { name: 'Face Moisturizer', category: 'Personal Care', sales: 756, revenue: 340200, growth: 8.5 },
    { name: 'Cough Syrup', category: 'Healthcare', sales: 654, revenue: 55590, growth: -3.2 },
    { name: 'Protein Powder', category: 'Wellness', sales: 543, revenue: 1357500, growth: 22.1 }
  ];

  const categoryPerformance = [
    { name: 'Healthcare', revenue: 585000, orders: 1245, growth: 15.2, percentage: 47 },
    { name: 'Personal Care', revenue: 325000, orders: 789, growth: 8.7, percentage: 26 },
    { name: 'Wellness', revenue: 285000, orders: 654, growth: 12.3, percentage: 23 },
    { name: 'Others', revenue: 50000, orders: 159, growth: -5.1, percentage: 4 }
  ];

  const customerSegments = [
    { segment: 'New Customers', count: 234, percentage: 19, revenue: 156000, avgOrder: 667 },
    { segment: 'Regular Customers', count: 567, percentage: 46, revenue: 445000, avgOrder: 785 },
    { segment: 'Premium Customers', count: 189, percentage: 15, revenue: 378000, avgOrder: 2000 },
    { segment: 'VIP Customers', count: 45, percentage: 4, revenue: 266000, avgOrder: 5911 },
    { segment: 'Inactive Customers', count: 199, percentage: 16, revenue: 0, avgOrder: 0 }
  ];

  const inventoryAlerts = [
    { product: 'Paracetamol 500mg', currentStock: 12, minStock: 50, status: 'critical' },
    { product: 'Vitamin C Tablets', currentStock: 25, minStock: 30, status: 'low' },
    { product: 'Face Moisturizer', currentStock: 0, minStock: 20, status: 'out_of_stock' },
    { product: 'Cough Syrup', currentStock: 18, minStock: 25, status: 'low' },
    { product: 'Blood Pressure Monitor', currentStock: 5, minStock: 15, status: 'critical' }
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

  const getStockStatusColor = (status) => {
    const colors = {
      critical: 'bg-red-100 text-red-800',
      low: 'bg-yellow-100 text-yellow-800',
      out_of_stock: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive business insights and performance metrics</p>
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
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Report Type Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-wrap gap-2">
          {reportTypes.map((report) => {
            const IconComponent = report.icon;
            return (
              <button
                key={report.value}
                onClick={() => setSelectedReport(report.value)}
                className={`inline-flex items-center px-4 py-2 rounded-lg transition-colors ${
                  selectedReport === report.value
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <IconComponent className="w-4 h-4 mr-2" />
                {report.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Overview Stats */}
      {selectedReport === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(overviewStats.revenue.value)}</p>
                  <div className="flex items-center mt-2">
                    {React.createElement(getChangeIcon(overviewStats.revenue.trend), {
                      className: `w-4 h-4 mr-1 ${getChangeColor(overviewStats.revenue.trend)}`
                    })}
                    <span className={`text-sm font-medium ${getChangeColor(overviewStats.revenue.trend)}`}>
                      {Math.abs(overviewStats.revenue.change)}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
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
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{overviewStats.orders.value.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    {React.createElement(getChangeIcon(overviewStats.orders.trend), {
                      className: `w-4 h-4 mr-1 ${getChangeColor(overviewStats.orders.trend)}`
                    })}
                    <span className={`text-sm font-medium ${getChangeColor(overviewStats.orders.trend)}`}>
                      {Math.abs(overviewStats.orders.change)}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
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
                  <p className="text-sm font-medium text-gray-600">Total Customers</p>
                  <p className="text-2xl font-bold text-gray-900">{overviewStats.customers.value.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    {React.createElement(getChangeIcon(overviewStats.customers.trend), {
                      className: `w-4 h-4 mr-1 ${getChangeColor(overviewStats.customers.trend)}`
                    })}
                    <span className={`text-sm font-medium ${getChangeColor(overviewStats.customers.trend)}`}>
                      {Math.abs(overviewStats.customers.change)}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Products</p>
                  <p className="text-2xl font-bold text-gray-900">{overviewStats.products.value.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    {React.createElement(getChangeIcon(overviewStats.products.trend), {
                      className: `w-4 h-4 mr-1 ${getChangeColor(overviewStats.products.trend)}`
                    })}
                    <span className={`text-sm font-medium ${getChangeColor(overviewStats.products.trend)}`}>
                      {Math.abs(overviewStats.products.change)}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(overviewStats.avgOrderValue.value)}</p>
                  <div className="flex items-center mt-2">
                    {React.createElement(getChangeIcon(overviewStats.avgOrderValue.trend), {
                      className: `w-4 h-4 mr-1 ${getChangeColor(overviewStats.avgOrderValue.trend)}`
                    })}
                    <span className={`text-sm font-medium ${getChangeColor(overviewStats.avgOrderValue.trend)}`}>
                      {Math.abs(overviewStats.avgOrderValue.change)}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-teal-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{overviewStats.conversionRate.value}%</p>
                  <div className="flex items-center mt-2">
                    {React.createElement(getChangeIcon(overviewStats.conversionRate.trend), {
                      className: `w-4 h-4 mr-1 ${getChangeColor(overviewStats.conversionRate.trend)}`
                    })}
                    <span className={`text-sm font-medium ${getChangeColor(overviewStats.conversionRate.trend)}`}>
                      {Math.abs(overviewStats.conversionRate.change)}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Percent className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sales Trend Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Sales Trend</h2>
                <div className="flex items-center space-x-2">
                  <LineChart className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">Monthly</span>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Sales trend chart would be displayed here</p>
                  <p className="text-xs text-gray-400 mt-1">Integration with charting library required</p>
                </div>
              </div>
            </div>

            {/* Category Performance */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Category Performance</h2>
                <div className="flex items-center space-x-2">
                  <PieChart className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">Revenue Share</span>
                </div>
              </div>
              <div className="space-y-4">
                {categoryPerformance.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' :
                        index === 1 ? 'bg-green-500' :
                        index === 2 ? 'bg-purple-500' : 'bg-gray-400'
                      }`}></div>
                      <div>
                        <p className="font-medium text-gray-900">{category.name}</p>
                        <p className="text-sm text-gray-500">{category.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatCurrency(category.revenue)}</p>
                      <div className="flex items-center">
                        <span className={`text-sm ${category.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {category.growth > 0 ? '+' : ''}{category.growth}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Top Products Performance */}
      {(selectedReport === 'overview' || selectedReport === 'products') && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Top Performing Products</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All Products</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 rounded-lg">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sales</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {topProducts.map((product, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{product.sales}</div>
                      <div className="text-xs text-gray-500">units sold</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{formatCurrency(product.revenue)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {product.growth > 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${product.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {product.growth > 0 ? '+' : ''}{product.growth}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Customer Segments */}
      {(selectedReport === 'overview' || selectedReport === 'customers') && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Customer Segments</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View Customer Analytics</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {customerSegments.map((segment, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4">
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">{segment.segment}</h3>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{segment.count}</div>
                  <div className="text-sm text-gray-500 mb-3">{segment.percentage}% of total</div>
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-gray-900">{formatCurrency(segment.revenue)}</div>
                    <div className="text-xs text-gray-500">Revenue</div>
                    {segment.avgOrder > 0 && (
                      <>
                        <div className="text-sm font-medium text-gray-900">{formatCurrency(segment.avgOrder)}</div>
                        <div className="text-xs text-gray-500">Avg Order</div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inventory Alerts */}
      {(selectedReport === 'overview' || selectedReport === 'inventory') && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Inventory Alerts</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All Alerts</button>
          </div>
          <div className="space-y-3">
            {inventoryAlerts.map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{alert.product}</h3>
                    <p className="text-sm text-gray-500">
                      Current: {alert.currentStock} | Minimum: {alert.minStock}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStockStatusColor(alert.status)}`}>
                    {alert.status.replace('_', ' ')}
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Restock
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-8 h-8 text-blue-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">Export Sales Report</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="w-8 h-8 text-green-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">Customer Analysis</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Package className="w-8 h-8 text-purple-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">Inventory Report</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Activity className="w-8 h-8 text-orange-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">Performance Metrics</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;