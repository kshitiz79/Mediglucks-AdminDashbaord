import React, { useState } from 'react';
import {
  Search,
  Filter,
  AlertTriangle,
  Package,
  TrendingDown,
  RefreshCw,
  Download,
  Bell,
  BellOff,
  Eye,
  Edit,
  ShoppingCart,
  Plus,
  Minus,
  Calendar,
  Clock,
  BarChart3,
  Truck,
  DollarSign,
  Tag,
  MapPin,
  User,
  CheckCircle,
  XCircle,
  Settings,
  Mail,
  MessageSquare,
  ExternalLink,
  Zap,
  Target,
  TrendingUp,
  Settings2
} from 'lucide-react';

const LowStockAlerts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedSupplier, setSelectedSupplier] = useState('all');
  const [showSettings, setShowSettings] = useState(false);

  // Sample low stock alerts data
  const [stockAlerts] = useState([
    {
      id: 1,
      productName: 'Paracetamol 500mg Tablets',
      sku: 'MED-PAR-500-100',
      category: 'Medicines',
      subCategory: 'Pain Relief',
      currentStock: 15,
      minThreshold: 50,
      maxThreshold: 200,
      reorderPoint: 75,
      reorderQuantity: 500,
      unitPrice: 2.50,
      totalValue: 37.50,
      supplier: 'PharmaCorp Ltd',
      supplierContact: '+91 9876543210',
      lastRestocked: '2024-02-10T10:30:00Z',
      averageDailySales: 8,
      daysUntilStockout: 2,
      severity: 'critical',
      location: 'Warehouse A - Shelf 12',
      batchNumber: 'PC240210',
      expiryDate: '2025-02-10',
      leadTime: 7,
      isActive: true,
      alertCreated: '2024-02-20T08:00:00Z',
      lastSold: '2024-02-19T16:30:00Z',
      salesTrend: 'increasing',
      seasonalDemand: 'high',
      autoReorder: false
    },
    {
      id: 2,
      productName: 'Vitamin D3 1000 IU Capsules',
      sku: 'SUP-VIT-D3-60',
      category: 'Supplements',
      subCategory: 'Vitamins',
      currentStock: 8,
      minThreshold: 25,
      maxThreshold: 100,
      reorderPoint: 40,
      reorderQuantity: 200,
      unitPrice: 15.00,
      totalValue: 120.00,
      supplier: 'NutriHealth Supplies',
      supplierContact: '+91 9876543211',
      lastRestocked: '2024-02-05T14:20:00Z',
      averageDailySales: 3,
      daysUntilStockout: 3,
      severity: 'high',
      location: 'Warehouse B - Shelf 5',
      batchNumber: 'NH240205',
      expiryDate: '2025-08-05',
      leadTime: 5,
      isActive: true,
      alertCreated: '2024-02-19T12:00:00Z',
      lastSold: '2024-02-19T14:45:00Z',
      salesTrend: 'stable',
      seasonalDemand: 'medium',
      autoReorder: true
    },
    {
      id: 3,
      productName: 'Digital Thermometer',
      sku: 'DEV-THERM-DIG-001',
      category: 'Medical Devices',
      subCategory: 'Diagnostic Equipment',
      currentStock: 12,
      minThreshold: 20,
      maxThreshold: 80,
      reorderPoint: 30,
      reorderQuantity: 100,
      unitPrice: 250.00,
      totalValue: 3000.00,
      supplier: 'MedTech Solutions',
      supplierContact: '+91 9876543212',
      lastRestocked: '2024-01-28T11:15:00Z',
      averageDailySales: 2,
      daysUntilStockout: 6,
      severity: 'medium',
      location: 'Warehouse A - Shelf 8',
      batchNumber: 'MT240128',
      expiryDate: '2027-01-28',
      leadTime: 10,
      isActive: true,
      alertCreated: '2024-02-18T09:30:00Z',
      lastSold: '2024-02-18T13:20:00Z',
      salesTrend: 'decreasing',
      seasonalDemand: 'low',
      autoReorder: false
    },
    {
      id: 4,
      productName: 'Hand Sanitizer 500ml',
      sku: 'HYG-SAN-500',
      category: 'Personal Care',
      subCategory: 'Hygiene',
      currentStock: 22,
      minThreshold: 100,
      maxThreshold: 500,
      reorderPoint: 150,
      reorderQuantity: 1000,
      unitPrice: 45.00,
      totalValue: 990.00,
      supplier: 'CleanCare Industries',
      supplierContact: '+91 9876543213',
      lastRestocked: '2024-02-12T16:45:00Z',
      averageDailySales: 15,
      daysUntilStockout: 1,
      severity: 'critical',
      location: 'Warehouse C - Shelf 3',
      batchNumber: 'CC240212',
      expiryDate: '2025-02-12',
      leadTime: 3,
      isActive: true,
      alertCreated: '2024-02-20T06:00:00Z',
      lastSold: '2024-02-19T18:15:00Z',
      salesTrend: 'increasing',
      seasonalDemand: 'high',
      autoReorder: true
    },
    {
      id: 5,
      productName: 'Omega-3 Fish Oil Capsules',
      sku: 'SUP-OME-FO-90',
      category: 'Supplements',
      subCategory: 'Nutritional',
      currentStock: 18,
      minThreshold: 30,
      maxThreshold: 120,
      reorderPoint: 45,
      reorderQuantity: 300,
      unitPrice: 25.00,
      totalValue: 450.00,
      supplier: 'Marine Nutrition Co',
      supplierContact: '+91 9876543214',
      lastRestocked: '2024-02-08T13:30:00Z',
      averageDailySales: 4,
      daysUntilStockout: 4,
      severity: 'medium',
      location: 'Warehouse B - Shelf 12',
      batchNumber: 'MN240208',
      expiryDate: '2025-05-08',
      leadTime: 6,
      isActive: true,
      alertCreated: '2024-02-19T15:20:00Z',
      lastSold: '2024-02-19T11:30:00Z',
      salesTrend: 'stable',
      seasonalDemand: 'medium',
      autoReorder: false
    }
  ]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Medicines', label: 'Medicines' },
    { value: 'Supplements', label: 'Supplements' },
    { value: 'Medical Devices', label: 'Medical Devices' },
    { value: 'Personal Care', label: 'Personal Care' }
  ];

  const severityOptions = [
    { value: 'all', label: 'All Severity' },
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const suppliers = [
    { value: 'all', label: 'All Suppliers' },
    { value: 'PharmaCorp Ltd', label: 'PharmaCorp Ltd' },
    { value: 'NutriHealth Supplies', label: 'NutriHealth Supplies' },
    { value: 'MedTech Solutions', label: 'MedTech Solutions' },
    { value: 'CleanCare Industries', label: 'CleanCare Industries' },
    { value: 'Marine Nutrition Co', label: 'Marine Nutrition Co' }
  ];

  const filteredAlerts = stockAlerts.filter(alert => {
    const matchesSearch = alert.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || alert.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'all' || alert.severity === selectedSeverity;
    const matchesSupplier = selectedSupplier === 'all' || alert.supplier === selectedSupplier;
    
    return matchesSearch && matchesCategory && matchesSeverity && matchesSupplier;
  });

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-red-100 text-red-800 border-red-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-blue-100 text-blue-800 border-blue-200'
    };
    return colors[severity] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getSeverityIcon = (severity) => {
    const icons = {
      critical: AlertTriangle,
      high: AlertTriangle,
      medium: AlertTriangle,
      low: AlertTriangle
    };
    return icons[severity] || AlertTriangle;
  };

  const getTrendIcon = (trend) => {
    const icons = {
      increasing: TrendingUp,
      decreasing: TrendingDown,
      stable: BarChart3
    };
    return icons[trend] || BarChart3;
  };

  const getTrendColor = (trend) => {
    const colors = {
      increasing: 'text-green-600',
      decreasing: 'text-red-600',
      stable: 'text-blue-600'
    };
    return colors[trend] || 'text-gray-600';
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
      maximumFractionDigits: 2
    }).format(amount);
  };

  const getStockStats = () => {
    const total = stockAlerts.length;
    const critical = stockAlerts.filter(a => a.severity === 'critical').length;
    const high = stockAlerts.filter(a => a.severity === 'high').length;
    const totalValue = stockAlerts.reduce((sum, alert) => sum + alert.totalValue, 0);
    const autoReorderEnabled = stockAlerts.filter(a => a.autoReorder).length;
    
    return { total, critical, high, totalValue, autoReorderEnabled };
  };

  const stats = getStockStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Low Stock Alerts</h1>
            <p className="text-gray-600 mt-1">Monitor and manage inventory levels to prevent stockouts</p>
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
              onClick={() => setShowSettings(true)}
              className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              Bulk Reorder
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Alerts</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Critical</p>
              <p className="text-2xl font-bold text-red-600">{stats.critical}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Priority</p>
              <p className="text-2xl font-bold text-orange-600">{stats.high}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stock Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalValue)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Auto Reorder</p>
              <p className="text-2xl font-bold text-gray-900">{stats.autoReorderEnabled}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-purple-600" />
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
              placeholder="Search by product name, SKU, or supplier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>{category.label}</option>
            ))}
          </select>
          
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {severityOptions.map(severity => (
              <option key={severity.value} value={severity.value}>{severity.label}</option>
            ))}
          </select>
          
          <select
            value={selectedSupplier}
            onChange={(e) => setSelectedSupplier(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {suppliers.map(supplier => (
              <option key={supplier.value} value={supplier.value}>{supplier.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => {
          const SeverityIcon = getSeverityIcon(alert.severity);
          const TrendIcon = getTrendIcon(alert.salesTrend);
          
          return (
            <div key={alert.id} className={`bg-white rounded-xl shadow-sm border-l-4 ${getSeverityColor(alert.severity).split(' ')[2]} p-6 hover:shadow-md transition-shadow`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getSeverityColor(alert.severity).split(' ')[0]} ${getSeverityColor(alert.severity).split(' ')[2]}`}>
                    <SeverityIcon className={`w-6 h-6 ${getSeverityColor(alert.severity).split(' ')[1]}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{alert.productName}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      {alert.autoReorder && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <Zap className="w-3 h-3 mr-1" />
                          Auto Reorder
                        </span>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">SKU</p>
                        <p className="font-medium text-gray-900">{alert.sku}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Current Stock</p>
                        <p className="font-bold text-red-600">{alert.currentStock} units</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Min Threshold</p>
                        <p className="font-medium text-gray-900">{alert.minThreshold} units</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Days Until Stockout</p>
                        <p className="font-bold text-orange-600">{alert.daysUntilStockout} days</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Stock Value</p>
                        <p className="font-medium text-gray-900">{formatCurrency(alert.totalValue)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Sales Trend</p>
                        <div className="flex items-center space-x-1">
                          <TrendIcon className={`w-4 h-4 ${getTrendColor(alert.salesTrend)}`} />
                          <span className={`font-medium ${getTrendColor(alert.salesTrend)}`}>
                            {alert.salesTrend}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Reorder">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Contact Supplier">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Supplier Information</p>
                    <p className="font-medium text-gray-900">{alert.supplier}</p>
                    <p className="text-gray-500">{alert.supplierContact}</p>
                    <p className="text-gray-500">Lead Time: {alert.leadTime} days</p>
                  </div>
                  
                  <div>
                    <p className="text-gray-600 mb-1">Location & Batch</p>
                    <div className="flex items-center space-x-1 mb-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-900">{alert.location}</span>
                    </div>
                    <p className="text-gray-500">Batch: {alert.batchNumber}</p>
                    <p className="text-gray-500">Expires: {new Date(alert.expiryDate).toLocaleDateString()}</p>
                  </div>
                  
                  <div>
                    <p className="text-gray-600 mb-1">Sales Analytics</p>
                    <p className="text-gray-900">Avg Daily Sales: {alert.averageDailySales} units</p>
                    <p className="text-gray-500">Seasonal Demand: {alert.seasonalDemand}</p>
                    <p className="text-gray-500">Last Sold: {formatDate(alert.lastSold)}</p>
                  </div>
                  
                  <div>
                    <p className="text-gray-600 mb-1">Reorder Information</p>
                    <p className="text-gray-900">Reorder Point: {alert.reorderPoint} units</p>
                    <p className="text-gray-500">Reorder Qty: {alert.reorderQuantity} units</p>
                    <p className="text-gray-500">Last Restocked: {formatDate(alert.lastRestocked)}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Alert Created: {formatDate(alert.alertCreated)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Tag className="w-3 h-3" />
                      <span>{alert.category} , {alert.subCategory}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="inline-flex items-center px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      <ShoppingCart className="w-3 h-3 mr-1" />
                      Quick Reorder
                    </button>
                    <button className="inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <Mail className="w-3 h-3 mr-1" />
                      Email Supplier
                    </button>
                    <button className="inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <Settings2 className="w-3 h-3 mr-1" />
                      Adjust Threshold
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredAlerts.length} of {stockAlerts.length} alerts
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

export default LowStockAlerts;