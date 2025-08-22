import React, { useState } from 'react';
import {
  Search,
  Filter,
  AlertTriangle,
  Calendar,
  Clock,
  Package,
  RefreshCw,
  Download,
  Bell,
  BellOff,
  Eye,
  Edit,
  Trash2,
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
  TrendingDown,
  DollarSign,
  BarChart3,
  AlertCircle,
  Info,
  FileText,
  Truck,
  Phone,
  Building,
  TruckElectric
} from 'lucide-react';

const ExpiryAlerts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedUrgency, setSelectedUrgency] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [showSettings, setShowSettings] = useState(false);

  // Sample expiry alerts data
  const [expiryAlerts] = useState([
    {
      id: 1,
      productName: 'Amoxicillin 500mg Capsules',
      sku: 'MED-AMX-500-30',
      category: 'Medicines',
      subCategory: 'Antibiotics',
      batchNumber: 'AMX240115',
      expiryDate: '2024-02-25T00:00:00Z',
      daysUntilExpiry: 5,
      currentStock: 45,
      unitPrice: 8.50,
      totalValue: 382.50,
      supplier: 'PharmaCorp Ltd',
      supplierContact: '+91 9876543210',
      location: 'Warehouse A - Shelf 15',
      manufacturingDate: '2022-02-25T00:00:00Z',
      shelfLife: 24, // months
      urgency: 'critical',
      isActive: true,
      alertCreated: '2024-02-15T08:00:00Z',
      lastSold: '2024-02-18T14:30:00Z',
      averageDailySales: 3,
      estimatedSelloutDays: 15,
      canReturn: true,
      returnDeadline: '2024-02-23T00:00:00Z',
      discountApplied: false,
      discountPercentage: 0,
      regulatoryRequirement: 'Must be disposed as per pharmaceutical waste guidelines',
      storageConditions: 'Store below 25°C, protect from moisture',
      prescriptionRequired: true
    },
    {
      id: 2,
      productName: 'Vitamin C 1000mg Tablets',
      sku: 'SUP-VIT-C-60',
      category: 'Supplements',
      subCategory: 'Vitamins',
      batchNumber: 'VC240201',
      expiryDate: '2024-03-15T00:00:00Z',
      daysUntilExpiry: 24,
      currentStock: 120,
      unitPrice: 12.00,
      totalValue: 1440.00,
      supplier: 'NutriHealth Supplies',
      supplierContact: '+91 9876543211',
      location: 'Warehouse B - Shelf 8',
      manufacturingDate: '2022-03-15T00:00:00Z',
      shelfLife: 24,
      urgency: 'high',
      isActive: true,
      alertCreated: '2024-02-10T10:00:00Z',
      lastSold: '2024-02-19T16:45:00Z',
      averageDailySales: 8,
      estimatedSelloutDays: 15,
      canReturn: false,
      returnDeadline: null,
      discountApplied: true,
      discountPercentage: 20,
      regulatoryRequirement: 'Standard disposal guidelines apply',
      storageConditions: 'Store in cool, dry place',
      prescriptionRequired: false
    },
    {
      id: 3,
      productName: 'Insulin Pen Needles 32G',
      sku: 'DEV-INS-32G-100',
      category: 'Medical Devices',
      subCategory: 'Diabetic Care',
      batchNumber: 'IN240120',
      expiryDate: '2024-04-20T00:00:00Z',
      daysUntilExpiry: 60,
      currentStock: 200,
      unitPrice: 150.00,
      totalValue: 30000.00,
      supplier: 'DiabCare Solutions',
      supplierContact: '+91 9876543212',
      location: 'Warehouse A - Shelf 22',
      manufacturingDate: '2021-04-20T00:00:00Z',
      shelfLife: 36,
      urgency: 'medium',
      isActive: true,
      alertCreated: '2024-02-01T12:00:00Z',
      lastSold: '2024-02-19T11:20:00Z',
      averageDailySales: 5,
      estimatedSelloutDays: 40,
      canReturn: true,
      returnDeadline: '2024-04-10T00:00:00Z',
      discountApplied: false,
      discountPercentage: 0,
      regulatoryRequirement: 'Medical device disposal protocols required',
      storageConditions: 'Store at room temperature, avoid direct sunlight',
      prescriptionRequired: false
    },
    {
      id: 4,
      productName: 'Antiseptic Cream 50g',
      sku: 'TOP-ANT-50G',
      category: 'Topical Medicines',
      subCategory: 'Antiseptics',
      batchNumber: 'AC240105',
      expiryDate: '2024-02-28T00:00:00Z',
      daysUntilExpiry: 8,
      currentStock: 25,
      unitPrice: 45.00,
      totalValue: 1125.00,
      supplier: 'TopicalCare Pharma',
      supplierContact: '+91 9876543213',
      location: 'Warehouse C - Shelf 5',
      manufacturingDate: '2022-02-28T00:00:00Z',
      shelfLife: 24,
      urgency: 'critical',
      isActive: true,
      alertCreated: '2024-02-12T14:30:00Z',
      lastSold: '2024-02-18T09:15:00Z',
      averageDailySales: 2,
      estimatedSelloutDays: 12,
      canReturn: false,
      returnDeadline: null,
      discountApplied: true,
      discountPercentage: 30,
      regulatoryRequirement: 'Standard pharmaceutical disposal',
      storageConditions: 'Store below 30°C',
      prescriptionRequired: false
    },
    {
      id: 5,
      productName: 'Probiotic Capsules',
      sku: 'SUP-PRO-30',
      category: 'Supplements',
      subCategory: 'Digestive Health',
      batchNumber: 'PR240110',
      expiryDate: '2024-05-10T00:00:00Z',
      daysUntilExpiry: 80,
      currentStock: 80,
      unitPrice: 25.00,
      totalValue: 2000.00,
      supplier: 'GutHealth Industries',
      supplierContact: '+91 9876543214',
      location: 'Warehouse B - Shelf 12',
      manufacturingDate: '2022-05-10T00:00:00Z',
      shelfLife: 24,
      urgency: 'low',
      isActive: true,
      alertCreated: '2024-01-25T16:00:00Z',
      lastSold: '2024-02-19T13:40:00Z',
      averageDailySales: 1,
      estimatedSelloutDays: 80,
      canReturn: true,
      returnDeadline: '2024-04-25T00:00:00Z',
      discountApplied: false,
      discountPercentage: 0,
      regulatoryRequirement: 'Standard disposal guidelines',
      storageConditions: 'Refrigerate after opening',
      prescriptionRequired: false
    }
  ]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Medicines', label: 'Medicines' },
    { value: 'Supplements', label: 'Supplements' },
    { value: 'Medical Devices', label: 'Medical Devices' },
    { value: 'Topical Medicines', label: 'Topical Medicines' }
  ];

  const urgencyOptions = [
    { value: 'all', label: 'All Urgency' },
    { value: 'critical', label: 'Critical (< 7 days)' },
    { value: 'high', label: 'High (7-30 days)' },
    { value: 'medium', label: 'Medium (30-90 days)' },
    { value: 'low', label: 'Low (> 90 days)' }
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'Warehouse A', label: 'Warehouse A' },
    { value: 'Warehouse B', label: 'Warehouse B' },
    { value: 'Warehouse C', label: 'Warehouse C' }
  ];

  const filteredAlerts = expiryAlerts.filter(alert => {
    const matchesSearch = alert.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.batchNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || alert.category === selectedCategory;
    const matchesUrgency = selectedUrgency === 'all' || alert.urgency === selectedUrgency;
    const matchesLocation = selectedLocation === 'all' || alert.location.includes(selectedLocation);
    
    return matchesSearch && matchesCategory && matchesUrgency && matchesLocation;
  });

  const getUrgencyColor = (urgency) => {
    const colors = {
      critical: 'bg-red-100 text-red-800 border-red-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-blue-100 text-blue-800 border-blue-200'
    };
    return colors[urgency] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getUrgencyIcon = (urgency) => {
    const icons = {
      critical: AlertTriangle,
      high: AlertCircle,
      medium: Clock,
      low: Info
    };
    return icons[urgency] || Info;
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
      maximumFractionDigits: 2
    }).format(amount);
  };

  const getExpiryStats = () => {
    const total = expiryAlerts.length;
    const critical = expiryAlerts.filter(a => a.urgency === 'critical').length;
    const high = expiryAlerts.filter(a => a.urgency === 'high').length;
    const totalValue = expiryAlerts.reduce((sum, alert) => sum + alert.totalValue, 0);
    const canReturn = expiryAlerts.filter(a => a.canReturn).length;
    
    return { total, critical, high, totalValue, canReturn };
  };

  const stats = getExpiryStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Expiry Alerts</h1>
            <p className="text-gray-600 mt-1">Monitor products approaching expiry dates to minimize losses</p>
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
              <Tag className="w-4 h-4 mr-2" />
              Bulk Discount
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
              <Calendar className="w-6 h-6 text-blue-600" />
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
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Value</p>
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
              <p className="text-sm font-medium text-gray-600">Returnable</p>
              <p className="text-2xl font-bold text-gray-900">{stats.canReturn}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-purple-600" />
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
              placeholder="Search by product name, SKU, or batch number..."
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
            value={selectedUrgency}
            onChange={(e) => setSelectedUrgency(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {urgencyOptions.map(urgency => (
              <option key={urgency.value} value={urgency.value}>{urgency.label}</option>
            ))}
          </select>
          
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {locations.map(location => (
              <option key={location.value} value={location.value}>{location.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => {
          const UrgencyIcon = getUrgencyIcon(alert.urgency);
          
          return (
            <div key={alert.id} className={`bg-white rounded-xl shadow-sm border-l-4 ${getUrgencyColor(alert.urgency).split(' ')[2]} p-6 hover:shadow-md transition-shadow`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getUrgencyColor(alert.urgency).split(' ')[0]} ${getUrgencyColor(alert.urgency).split(' ')[2]}`}>
                    <UrgencyIcon className={`w-6 h-6 ${getUrgencyColor(alert.urgency).split(' ')[1]}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{alert.productName}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(alert.urgency)}`}>
                        {alert.urgency.toUpperCase()}
                      </span>
                      {alert.canReturn && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <Truck className="w-3 h-3 mr-1" />
                          Returnable
                        </span>
                      )}
                      {alert.discountApplied && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          <Tag className="w-3 h-3 mr-1" />
                          {alert.discountPercentage}% OFF
                        </span>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">SKU</p>
                        <p className="font-medium text-gray-900">{alert.sku}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Expiry Date</p>
                        <p className="font-bold text-red-600">{formatDate(alert.expiryDate)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Days Until Expiry</p>
                        <p className="font-bold text-orange-600">{alert.daysUntilExpiry} days</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Current Stock</p>
                        <p className="font-medium text-gray-900">{alert.currentStock} units</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Stock Value</p>
                        <p className="font-medium text-gray-900">{formatCurrency(alert.totalValue)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Batch Number</p>
                        <p className="font-medium text-gray-900">{alert.batchNumber}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Apply Discount">
                    <Tag className="w-4 h-4" />
                  </button>
                  {alert.canReturn && (
                    <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Return to Supplier">
                      <Truck className="w-4 h-4" />
                    </button>
                  )}
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Mark for Disposal">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Supplier Information</p>
                    <p className="font-medium text-gray-900">{alert.supplier}</p>
                    <p className="text-gray-500">{alert.supplierContact}</p>
                    {alert.canReturn && alert.returnDeadline && (
                      <p className="text-green-600">Return by: {formatDate(alert.returnDeadline)}</p>
                    )}
                  </div>
                  
                  <div>
                    <p className="text-gray-600 mb-1">Location & Storage</p>
                    <div className="flex items-center space-x-1 mb-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-900">{alert.location}</span>
                    </div>
                    <p className="text-gray-500">{alert.storageConditions}</p>
                    {alert.prescriptionRequired && (
                      <p className="text-blue-600">Prescription Required</p>
                    )}
                  </div>
                  
                  <div>
                    <p className="text-gray-600 mb-1">Sales Analytics</p>
                    <p className="text-gray-900">Avg Daily Sales: {alert.averageDailySales} units</p>
                    <p className="text-gray-500">Est. Sellout: {alert.estimatedSelloutDays} days</p>
                    <p className="text-gray-500">Last Sold: {formatDate(alert.lastSold)}</p>
                  </div>
                  
                  <div>
                    <p className="text-gray-600 mb-1">Manufacturing Info</p>
                    <p className="text-gray-900">Mfg Date: {formatDate(alert.manufacturingDate)}</p>
                    <p className="text-gray-500">Shelf Life: {alert.shelfLife} months</p>
                    <p className="text-gray-500">Unit Price: {formatCurrency(alert.unitPrice)}</p>
                  </div>
                </div>
                
                {alert.regulatoryRequirement && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <Info className="w-4 h-4 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-yellow-800">Regulatory Requirement</p>
                        <p className="text-sm text-yellow-700">{alert.regulatoryRequirement}</p>
                      </div>
                    </div>
                  </div>
                )}
                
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
                    {!alert.discountApplied && (
                      <button className="inline-flex items-center px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
                        <Tag className="w-3 h-3 mr-1" />
                        Apply Discount
                      </button>
                    )}
                    {alert.canReturn && (
                      <button className="inline-flex items-center px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                        <TruckElectric className="w-3 h-3 mr-1" />
                        Return to Supplier
                      </button>
                    )}
                    <button className="inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <Mail className="w-3 h-3 mr-1"/>
                      Contact Supplier
                    </button>
                    <button className="inline-flex items-center px-3 py-1 border border-red-200 text-red-700 rounded-lg hover:bg-red-50 transition-colors text-sm">
                      <Trash2 className="w-3 h-3 mr-1" />
                      Mark for Disposal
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
            Showing {filteredAlerts.length} of {expiryAlerts.length} alerts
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

export default ExpiryAlerts;