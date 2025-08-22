import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  TrendingUp,
  Users,
  Package,
  Target,
  DollarSign,
  ShoppingCart,
  Activity,
  Calendar,
  Download,
  RefreshCw,
  Eye,
  ArrowRight,
  PieChart,
  LineChart,
  FileText,
  Filter,
  Clock,
  Star,
  Heart,
  Zap,
  Award,
  Globe,
  Smartphone,
  Mail,
  MessageSquare
} from 'lucide-react';

// Import reusable components
import PageHeader from '../../components/common/PageHeader';
import StatsCard from '../../components/common/StatsCard';

const Reports = () => {
  const navigate = useNavigate();

  // Sample dashboard data
  const [dashboardData] = useState({
    overview: {
      totalRevenue: 2450000,
      totalOrders: 8750,
      totalCustomers: 15420,
      avgOrderValue: 280,
      revenueGrowth: 12.5,
      orderGrowth: 8.3,
      customerGrowth: 15.2,
      aovGrowth: 3.8
    },
    quickStats: [
      {
        title: 'Today\'s Revenue',
        value: '₹45,600',
        change: '+8.2%',
        trend: 'up',
        icon: DollarSign,
        color: 'green'
      },
      {
        title: 'Today\'s Orders',
        value: '163',
        change: '+12.5%',
        trend: 'up',
        icon: ShoppingCart,
        color: 'blue'
      },
      {
        title: 'Active Customers',
        value: '12,850',
        change: '+5.3%',
        trend: 'up',
        icon: Users,
        color: 'purple'
      },
      {
        title: 'Conversion Rate',
        value: '3.2%',
        change: '-0.5%',
        trend: 'down',
        icon: Target,
        color: 'orange'
      }
    ],
    reportCategories: [
      {
        id: 'sales',
        title: 'Sales Reports',
        description: 'Revenue, orders, and sales performance analytics',
        icon: BarChart3,
        color: 'blue',
        reports: [
          { name: 'Revenue Analysis', description: 'Daily, weekly, monthly revenue trends' },
          { name: 'Order Analytics', description: 'Order volume, patterns, and insights' },
          { name: 'Product Performance', description: 'Top selling products and categories' },
          { name: 'Payment Methods', description: 'Payment method preferences and trends' }
        ],
        route: '/reports/sales'
      },
      {
        id: 'customers',
        title: 'Customer Insights',
        description: 'Customer behavior, segmentation, and lifecycle analytics',
        icon: Users,
        color: 'green',
        reports: [
          { name: 'Customer Segmentation', description: 'Demographics and behavior analysis' },
          { name: 'Retention Analysis', description: 'Customer lifetime value and churn' },
          { name: 'Acquisition Channels', description: 'Customer acquisition sources' },
          { name: 'Engagement Metrics', description: 'App usage and interaction patterns' }
        ],
        route: '/reports/customers'
      },
      {
        id: 'products',
        title: 'Product Insights',
        description: 'Inventory, catalog, and product performance analytics',
        icon: Package,
        color: 'purple',
        reports: [
          { name: 'Inventory Analysis', description: 'Stock levels, turnover, and optimization' },
          { name: 'Category Performance', description: 'Category-wise sales and trends' },
          { name: 'Product Lifecycle', description: 'Product performance over time' },
          { name: 'Pricing Analytics', description: 'Price optimization and elasticity' }
        ],
        route: '/reports/products'
      },
      {
        id: 'marketing',
        title: 'Marketing Performance',
        description: 'Campaign effectiveness, ROI, and marketing analytics',
        icon: Target,
        color: 'orange',
        reports: [
          { name: 'Campaign Analytics', description: 'Marketing campaign performance and ROI' },
          { name: 'Channel Attribution', description: 'Marketing channel effectiveness' },
          { name: 'Email Marketing', description: 'Email campaign metrics and engagement' },
          { name: 'Social Media', description: 'Social media reach and engagement' }
        ],
        route: '/reports/marketing'
      }
    ],
    recentReports: [
      {
        id: 1,
        name: 'Monthly Sales Summary - June 2024',
        type: 'Sales Report',
        generatedAt: '2024-06-20T10:30:00Z',
        generatedBy: 'Sarah Johnson',
        size: '2.4 MB',
        downloads: 15
      },
      {
        id: 2,
        name: 'Customer Retention Analysis Q2',
        type: 'Customer Report',
        generatedAt: '2024-06-19T14:45:00Z',
        generatedBy: 'Mike Wilson',
        size: '1.8 MB',
        downloads: 8
      },
      {
        id: 3,
        name: 'Product Performance Dashboard',
        type: 'Product Report',
        generatedAt: '2024-06-18T16:20:00Z',
        generatedBy: 'Emily Davis',
        size: '3.1 MB',
        downloads: 22
      }
    ]
  });

  const headerActions = [
    { icon: RefreshCw, label: 'Refresh', onClick: () => {} },
    { icon: Calendar, label: 'Schedule Report', onClick: () => {} },
    { icon: Download, label: 'Export All', onClick: () => {} },
    { icon: FileText, label: 'Custom Report', onClick: () => {}, variant: 'primary' }
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Comprehensive business intelligence and reporting dashboard"
        actions={headerActions}
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {dashboardData.quickStats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            trend={{
              direction: stat.trend,
              value: stat.change
            }}
          />
        ))}
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={`₹${(dashboardData.overview.totalRevenue / 100000).toFixed(1)}L`}
          icon={DollarSign}
          color="green"
          trend={{
            direction: 'up',
            value: `+${dashboardData.overview.revenueGrowth}%`
          }}
          subtitle="This month"
        />
        <StatsCard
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
        <StatsCard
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
        <StatsCard
          title="Avg Order Value"
          value={`₹${dashboardData.overview.avgOrderValue}`}
          icon={Target}
          color="orange"
          trend={{
            direction: 'up',
            value: `+${dashboardData.overview.aovGrowth}%`
          }}
          subtitle="Per transaction"
        />
      </div>

      {/* Report Categories */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Report Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dashboardData.reportCategories.map((category) => {
            const IconComponent = category.icon;
            const colorClasses = {
              blue: 'bg-blue-100 text-blue-600 border-blue-200',
              green: 'bg-green-100 text-green-600 border-green-200',
              purple: 'bg-purple-100 text-purple-600 border-purple-200',
              orange: 'bg-orange-100 text-orange-600 border-orange-200'
            };

            return (
              <div
                key={category.id}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all cursor-pointer group"
                onClick={() => navigate(category.route)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[category.color]}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                
                <div className="space-y-2">
                  {category.reports.map((report, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{report.name}</p>
                        <p className="text-xs text-gray-500">{report.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Reports</h2>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All Reports
          </button>
        </div>
        
        <div className="space-y-4">
          {dashboardData.recentReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{report.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{report.type}</span>
                    <span>•</span>
                    <span>Generated by {report.generatedBy}</span>
                    <span>•</span>
                    <span>{formatDate(report.generatedAt)}</span>
                    <span>•</span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">{report.downloads} downloads</span>
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Download className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Generate Sales Report</h3>
              <p className="text-sm text-gray-500">Create custom sales analytics report</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Customer Analysis</h3>
              <p className="text-sm text-gray-500">Analyze customer behavior and trends</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Marketing ROI</h3>
              <p className="text-sm text-gray-500">Measure marketing campaign effectiveness</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;