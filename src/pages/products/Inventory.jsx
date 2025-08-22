import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  Package,
  TrendingUp,
  TrendingDown,
  Edit,
  Plus,
  Minus,
  Eye,
  MoreVertical,
  Calendar,
  BarChart3
} from 'lucide-react';

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [showStockModal, setShowStockModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sample inventory data
  const [inventory] = useState([
    {
      id: 1,
      name: 'Paracetamol 500mg',
      brand: 'Crocin',
      sku: 'MED-001',
      category: 'Healthcare',
      currentStock: 150,
      reservedStock: 25,
      availableStock: 125,
      lowStockThreshold: 50,
      reorderPoint: 30,
      maxStock: 500,
      costPrice: 20,
      sellingPrice: 25,
      totalValue: 3000,
      lastRestocked: '2024-02-15',
      supplier: 'GSK Pharmaceuticals',
      location: 'A-1-001',
      expiryDate: '2025-12-31',
      status: 'in_stock',
      movement: 'up',
      weeklyMovement: 45,
      monthlyMovement: 180
    },
    {
      id: 2,
      name: 'Vitamin D3 Capsules',
      brand: 'HealthVit',
      sku: 'SUP-002',
      category: 'Wellness',
      currentStock: 25,
      reservedStock: 5,
      availableStock: 20,
      lowStockThreshold: 30,
      reorderPoint: 20,
      maxStock: 200,
      costPrice: 250,
      sellingPrice: 299,
      totalValue: 6250,
      lastRestocked: '2024-02-10',
      supplier: 'HealthVit India',
      location: 'B-2-015',
      expiryDate: '2025-08-15',
      status: 'low_stock',
      movement: 'down',
      weeklyMovement: 12,
      monthlyMovement: 48
    },
    {
      id: 3,
      name: 'Face Moisturizer',
      brand: 'Cetaphil',
      sku: 'SKN-004',
      category: 'Personal Care',
      currentStock: 0,
      reservedStock: 0,
      availableStock: 0,
      lowStockThreshold: 20,
      reorderPoint: 10,
      maxStock: 100,
      costPrice: 400,
      sellingPrice: 450,
      totalValue: 0,
      lastRestocked: '2024-01-20',
      supplier: 'Galderma India',
      location: 'C-1-008',
      expiryDate: '2025-06-30',
      status: 'out_of_stock',
      movement: 'down',
      weeklyMovement: 0,
      monthlyMovement: 15
    },
    {
      id: 4,
      name: 'Cough Syrup',
      brand: 'Benadryl',
      sku: 'MED-003',
      category: 'Healthcare',
      currentStock: 12,
      reservedStock: 8,
      availableStock: 4,
      lowStockThreshold: 25,
      reorderPoint: 15,
      maxStock: 150,
      costPrice: 75,
      sellingPrice: 85,
      totalValue: 900,
      lastRestocked: '2024-02-05',
      supplier: 'Johnson & Johnson',
      location: 'A-2-012',
      expiryDate: '2024-12-31',
      status: 'critical',
      movement: 'up',
      weeklyMovement: 18,
      monthlyMovement: 72
    },
    {
      id: 5,
      name: 'Blood Pressure Monitor',
      brand: 'Omron',
      sku: 'DEV-006',
      category: 'Healthcare',
      currentStock: 45,
      reservedStock: 3,
      availableStock: 42,
      lowStockThreshold: 15,
      reorderPoint: 10,
      maxStock: 80,
      costPrice: 1000,
      sellingPrice: 1200,
      totalValue: 45000,
      lastRestocked: '2024-02-18',
      supplier: 'Omron Healthcare',
      location: 'D-1-005',
      expiryDate: '2027-01-01',
      status: 'in_stock',
      movement: 'up',
      weeklyMovement: 3,
      monthlyMovement: 12
    }
  ]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Personal Care', label: 'Personal Care' },
    { value: 'Wellness', label: 'Wellness' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'in_stock', label: 'In Stock' },
    { value: 'low_stock', label: 'Low Stock' },
    { value: 'critical', label: 'Critical' },
    { value: 'out_of_stock', label: 'Out of Stock' }
  ];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      in_stock: 'bg-green-100 text-green-800',
      low_stock: 'bg-yellow-100 text-yellow-800',
      critical: 'bg-red-100 text-red-800',
      out_of_stock: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      in_stock: CheckCircle,
      low_stock: AlertTriangle,
      critical: AlertTriangle,
      out_of_stock: Clock
    };
    return icons[status] || Clock;
  };

  const getMovementIcon = (movement) => {
    return movement === 'up' ? TrendingUp : TrendingDown;
  };

  const getMovementColor = (movement) => {
    return movement === 'up' ? 'text-green-500' : 'text-red-500';
  };

  const getInventoryStats = () => {
    const totalProducts = inventory.length;
    const inStock = inventory.filter(item => item.status === 'in_stock').length;
    const lowStock = inventory.filter(item => item.status === 'low_stock').length;
    const critical = inventory.filter(item => item.status === 'critical').length;
    const outOfStock = inventory.filter(item => item.status === 'out_of_stock').length;
    const totalValue = inventory.reduce((sum, item) => sum + item.totalValue, 0);
    
    return { totalProducts, inStock, lowStock, critical, outOfStock, totalValue };
  };

  const stats = getInventoryStats();

  const handleStockUpdate = (product, action) => {
    setSelectedProduct(product);
    setShowStockModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
            <p className="text-gray-600 mt-1">Monitor and manage your product inventory levels</p>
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
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Upload className="w-4 h-4 mr-2" />
              Bulk Update
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Stock</p>
              <p className="text-2xl font-bold text-gray-900">{stats.inStock}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock</p>
              <p className="text-2xl font-bold text-gray-900">{stats.lowStock}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Critical</p>
              <p className="text-2xl font-bold text-gray-900">{stats.critical}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Out of Stock</p>
              <p className="text-2xl font-bold text-gray-900">{stats.outOfStock}</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">₹{stats.totalValue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-purple-600" />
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
              placeholder="Search products by name, brand, or SKU..."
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
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {statusOptions.map(status => (
              <option key={status.value} value={status.value}>{status.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock Levels
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Movement
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredInventory.map((item) => {
                const StatusIcon = getStatusIcon(item.status);
                const MovementIcon = getMovementIcon(item.movement);
                
                return (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.brand}</p>
                          <p className="text-xs text-gray-400">SKU: {item.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Current:</span>
                          <span className="text-sm font-semibold text-gray-900">{item.currentStock}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Available:</span>
                          <span className="text-sm font-semibold text-gray-900">{item.availableStock}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Reserved:</span>
                          <span className="text-sm text-gray-500">{item.reservedStock}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              item.currentStock <= item.reorderPoint ? 'bg-red-500' :
                              item.currentStock <= item.lowStockThreshold ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${Math.min((item.currentStock / item.maxStock) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {item.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">₹{item.totalValue.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">Cost: ₹{item.costPrice}</div>
                      <div className="text-xs text-gray-500">Sell: ₹{item.sellingPrice}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1">
                        <MovementIcon className={`w-4 h-4 ${getMovementColor(item.movement)}`} />
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{item.weeklyMovement}/week</div>
                          <div className="text-xs text-gray-500">{item.monthlyMovement}/month</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{item.location}</div>
                      <div className="text-xs text-gray-500">Exp: {item.expiryDate}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleStockUpdate(item, 'add')}
                          className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                          title="Add Stock"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleStockUpdate(item, 'remove')}
                          className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Remove Stock"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setShowDropdown(showDropdown === item.id ? null : item.id)}
                            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </button>
                          {showDropdown === item.id && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                              <div className="py-1">
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit Product
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Calendar className="w-4 h-4 mr-2" />
                                  Restock Schedule
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Update Modal */}
      {showStockModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Update Stock</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Product: <span className="font-medium text-gray-900">{selectedProduct.name}</span></p>
                  <p className="text-sm text-gray-600">Current Stock: <span className="font-medium text-gray-900">{selectedProduct.currentStock}</span></p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter quantity"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                  <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select reason</option>
                    <option value="restock">Restock</option>
                    <option value="return">Customer Return</option>
                    <option value="damaged">Damaged</option>
                    <option value="expired">Expired</option>
                    <option value="sold">Sold</option>
                    <option value="adjustment">Stock Adjustment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Additional notes..."
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowStockModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Update Stock
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredInventory.length} of {inventory.length} products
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

export default Inventory;