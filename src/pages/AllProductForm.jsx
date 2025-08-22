import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Eye,
  Edit,
  Trash2,
  Package,
  TrendingUp,
  ShoppingCart,
  Pill,
  Syringe,
  Droplets,
  Circle,
  Beaker,
  Download,
  Upload,
  RefreshCw
} from 'lucide-react';

const AllProductForm = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedForms, setSelectedForms] = useState([]);

  // Product forms data
  const [productForms] = useState([
    {
      id: 1,
      name: 'Tablet',
      description: 'Solid dosage form containing active ingredients compressed into a hard mass',
      icon: 'Pill',
      color: 'bg-blue-500',
      products: 450,
      status: 'active',
      createdAt: '2024-01-15',
      lastUpdated: '2024-02-20',
      characteristics: ['Solid', 'Oral', 'Compressed', 'Easy to store'],
      commonUses: ['Pain relief', 'Vitamins', 'Antibiotics', 'Supplements'],
      totalSales: '₹2,85,000',
      avgPrice: '₹25'
    },
    {
      id: 2,
      name: 'Capsule',
      description: 'Encapsulated dosage form with active ingredients in a gelatin shell',
      icon: 'Circle',
      color: 'bg-green-500',
      products: 320,
      status: 'active',
      createdAt: '2024-01-18',
      lastUpdated: '2024-02-18',
      characteristics: ['Encapsulated', 'Oral', 'Gelatin shell', 'Easy to swallow'],
      commonUses: ['Supplements', 'Probiotics', 'Herbal medicines', 'Vitamins'],
      totalSales: '₹1,95,000',
      avgPrice: '₹35'
    },
    {
      id: 3,
      name: 'Syrup',
      description: 'Liquid dosage form with active ingredients dissolved in sweetened solution',
      icon: 'Droplets',
      color: 'bg-purple-500',
      products: 280,
      status: 'active',
      createdAt: '2024-01-20',
      lastUpdated: '2024-02-15',
      characteristics: ['Liquid', 'Oral', 'Sweetened', 'Easy to measure'],
      commonUses: ['Cough medicine', 'Pediatric medicines', 'Vitamins', 'Pain relief'],
      totalSales: '₹1,65,000',
      avgPrice: '₹45'
    },
    {
      id: 4,
      name: 'Injection',
      description: 'Sterile liquid preparation for parenteral administration',
      icon: 'Syringe',
      color: 'bg-red-500',
      products: 180,
      status: 'active',
      createdAt: '2024-01-22',
      lastUpdated: '2024-02-12',
      characteristics: ['Sterile', 'Parenteral', 'Liquid', 'Professional use'],
      commonUses: ['Emergency medicine', 'Vaccines', 'Antibiotics', 'Pain management'],
      totalSales: '₹3,25,000',
      avgPrice: '₹125'
    },
    {
      id: 5,
      name: 'Suspension',
      description: 'Liquid preparation with solid particles dispersed in liquid medium',
      icon: 'Beaker',
      color: 'bg-orange-500',
      products: 150,
      status: 'active',
      createdAt: '2024-01-25',
      lastUpdated: '2024-02-10',
      characteristics: ['Liquid', 'Dispersed particles', 'Shake before use', 'Oral/topical'],
      commonUses: ['Antibiotics', 'Antacids', 'Pediatric medicines', 'Topical applications'],
      totalSales: '₹1,25,000',
      avgPrice: '₹55'
    },
    {
      id: 6,
      name: 'Cream',
      description: 'Semi-solid topical preparation for external application',
      icon: 'Package',
      color: 'bg-pink-500',
      products: 95,
      status: 'active',
      createdAt: '2024-02-01',
      lastUpdated: '2024-02-08',
      characteristics: ['Semi-solid', 'Topical', 'External use', 'Easy application'],
      commonUses: ['Skin conditions', 'Pain relief', 'Moisturizing', 'Anti-inflammatory'],
      totalSales: '₹85,000',
      avgPrice: '₹65'
    },
    {
      id: 7,
      name: 'Ointment',
      description: 'Greasy semi-solid preparation for topical application',
      icon: 'Package',
      color: 'bg-teal-500',
      products: 75,
      status: 'active',
      createdAt: '2024-02-03',
      lastUpdated: '2024-02-05',
      characteristics: ['Greasy', 'Semi-solid', 'Topical', 'Long-lasting'],
      commonUses: ['Wound healing', 'Skin protection', 'Anti-bacterial', 'Moisturizing'],
      totalSales: '₹65,000',
      avgPrice: '₹75'
    },
    {
      id: 8,
      name: 'Powder',
      description: 'Dry solid preparation in fine particle form',
      icon: 'Package',
      color: 'bg-yellow-500',
      products: 60,
      status: 'inactive',
      createdAt: '2024-02-05',
      lastUpdated: '2024-02-05',
      characteristics: ['Dry', 'Fine particles', 'Oral/topical', 'Stable'],
      commonUses: ['Antacids', 'Supplements', 'Topical applications', 'Reconstitution'],
      totalSales: '₹45,000',
      avgPrice: '₹30'
    }
  ]);

  const getIconComponent = (iconName) => {
    const iconMap = {
      Pill, Circle, Droplets, Syringe, Beaker, Package
    };
    return iconMap[iconName] || Package;
  };

  const filteredAndSortedForms = productForms
    .filter(form =>
      form.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      form.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      form.commonUses.some(use => use.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'products' || sortBy === 'totalSales') {
        aValue = sortBy === 'totalSales' ? parseInt(a.totalSales.replace(/[₹,]/g, '')) : a.products;
        bValue = sortBy === 'totalSales' ? parseInt(b.totalSales.replace(/[₹,]/g, '')) : b.products;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const handleSelectForm = (formId) => {
    setSelectedForms(prev => 
      prev.includes(formId) 
        ? prev.filter(id => id !== formId)
        : [...prev, formId]
    );
  };

  const handleSelectAll = () => {
    if (selectedForms.length === filteredAndSortedForms.length) {
      setSelectedForms([]);
    } else {
      setSelectedForms(filteredAndSortedForms.map(form => form.id));
    }
  };

  const getFormStats = () => {
    const totalProducts = productForms.reduce((sum, form) => sum + form.products, 0);
    const totalSales = productForms.reduce((sum, form) => sum + parseInt(form.totalSales.replace(/[₹,]/g, '')), 0);
    const activeForms = productForms.filter(form => form.status === 'active').length;
    
    return { totalProducts, totalSales, activeForms, totalForms: productForms.length };
  };

  const stats = getFormStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">All Product Forms</h1>
            <p className="text-gray-600 mt-1">Complete overview of all pharmaceutical product forms</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Forms</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalForms}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Forms</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeForms}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sales</p>
              <p className="text-2xl font-bold text-gray-900">₹{stats.totalSales.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search product forms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="name">Sort by Name</option>
            <option value="products">Sort by Products</option>
            <option value="totalSales">Sort by Sales</option>
            <option value="createdAt">Sort by Date</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedForms.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedForms.length} form{selectedForms.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                Export Selected
              </button>
              <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                Delete Selected
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Forms Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedForms.length === filteredAndSortedForms.length && filteredAndSortedForms.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Form Details
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Products
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sales
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Price
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAndSortedForms.map((form) => {
                const IconComponent = getIconComponent(form.icon);
                return (
                  <tr key={form.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedForms.includes(form.id)}
                        onChange={() => handleSelectForm(form.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 ${form.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-gray-900">{form.name}</h3>
                          <p className="text-sm text-gray-500 truncate">{form.description}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {form.characteristics.slice(0, 2).map((char, index) => (
                              <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                {char}
                              </span>
                            ))}
                            {form.characteristics.length > 2 && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                                +{form.characteristics.length - 2}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{form.products}</div>
                      <div className="text-xs text-gray-500">products</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{form.totalSales}</div>
                      <div className="text-xs text-gray-500">total sales</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{form.avgPrice}</div>
                      <div className="text-xs text-gray-500">average</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        form.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {form.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{form.lastUpdated}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="relative">
                        <button
                          onClick={() => setShowDropdown(showDropdown === form.id ? null : form.id)}
                          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                        {showDropdown === form.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                            <div className="py-1">
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Form
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Form
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredAndSortedForms.length} of {productForms.length} product forms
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

export default AllProductForm;