import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye,
  Package,
  TrendingUp,
  Users,
  ShoppingCart,
  Heart,
  Shield,
  Zap,
  Pill,
  Stethoscope,
  Sparkles,
  Dumbbell,
  Activity,
  Leaf,
  FileText,
  Star,
  AlertCircle
} from 'lucide-react';

const CategorieTypes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedParent, setSelectedParent] = useState('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);

  // Parent categories and subcategories for reference
  const parentCategories = [
    { id: 1, name: 'Healthcare', color: 'bg-red-500' },
    { id: 2, name: 'Personal Care', color: 'bg-pink-500' },
    { id: 3, name: 'Wellness', color: 'bg-green-500' }
  ];

  const subCategories = [
    // Healthcare
    { id: 1, name: 'Medicines', parentId: 1, parentName: 'Healthcare' },
    { id: 2, name: 'Medical Devices', parentId: 1, parentName: 'Healthcare' },
    // Personal Care
    { id: 3, name: 'Skincare', parentId: 2, parentName: 'Personal Care' },
    { id: 4, name: 'Haircare', parentId: 2, parentName: 'Personal Care' },
    { id: 5, name: 'Oral Care', parentId: 2, parentName: 'Personal Care' },
    { id: 6, name: 'Body Care', parentId: 2, parentName: 'Personal Care' },
    // Wellness
    { id: 7, name: 'Fitness & Supplements', parentId: 3, parentName: 'Wellness' },
    { id: 8, name: 'Immunity Boosters', parentId: 3, parentName: 'Wellness' },
    { id: 9, name: "Women's Health", parentId: 3, parentName: 'Wellness' }
  ];

  // Category Types (Sub-subcategories) with complex hierarchy
  const [categoryTypes, setCategoryTypes] = useState([
    // Medicines Category Types
    {
      id: 1,
      name: 'Over-the-Counter (OTC) Medicines',
      description: 'Non-prescription medicines available without doctor consultation',
      parentCategory: 'Healthcare',
      subCategory: 'Medicines',
      parentId: 1,
      subCategoryId: 1,
      icon: Pill,
      color: 'bg-green-500',
      products: 180,
      status: 'active',
      createdAt: '2024-01-15',
      totalSales: '₹85,000',
      productTypes: ['Pain Relief', 'Cold & Cough', 'Digestive Health']
    },
    {
      id: 2,
      name: 'Prescription Medicines',
      description: 'Medicines requiring doctor prescription',
      parentCategory: 'Healthcare',
      subCategory: 'Medicines',
      parentId: 1,
      subCategoryId: 1,
      icon: FileText,
      color: 'bg-red-500',
      products: 220,
      status: 'active',
      createdAt: '2024-01-16',
      totalSales: '₹1,25,000',
      productTypes: ['Analgesics', 'Antibiotics']
    },
    {
      id: 3,
      name: 'Ayurvedic Medicines',
      description: 'Traditional herbal and natural medicines',
      parentCategory: 'Healthcare',
      subCategory: 'Medicines',
      parentId: 1,
      subCategoryId: 1,
      icon: Leaf,
      color: 'bg-green-600',
      products: 150,
      status: 'active',
      createdAt: '2024-01-18',
      totalSales: '₹65,000',
      productTypes: ['Herbal Pain Relief', 'Herbal Cough Remedies']
    },
    // Medical Devices Category Types
    {
      id: 4,
      name: 'Diagnostic Equipment',
      description: 'Medical diagnostic and monitoring devices',
      parentCategory: 'Healthcare',
      subCategory: 'Medical Devices',
      parentId: 1,
      subCategoryId: 2,
      icon: Stethoscope,
      color: 'bg-blue-500',
      products: 85,
      status: 'active',
      createdAt: '2024-01-20',
      totalSales: '₹45,000',
      productTypes: ['Blood Pressure Monitors', 'Thermometers', 'Glucometers']
    },
    {
      id: 5,
      name: 'Surgical Instruments',
      description: 'Professional surgical and medical instruments',
      parentCategory: 'Healthcare',
      subCategory: 'Medical Devices',
      parentId: 1,
      subCategoryId: 2,
      icon: Shield,
      color: 'bg-red-600',
      products: 95,
      status: 'active',
      createdAt: '2024-01-22',
      totalSales: '₹55,000',
      productTypes: ['Surgical Tools', 'Safety Equipment']
    },
    // Skincare Category Types
    {
      id: 6,
      name: 'Face Care',
      description: 'Facial skincare products and treatments',
      parentCategory: 'Personal Care',
      subCategory: 'Skincare',
      parentId: 2,
      subCategoryId: 3,
      icon: Sparkles,
      color: 'bg-pink-500',
      products: 160,
      status: 'active',
      createdAt: '2024-01-25',
      totalSales: '₹75,000',
      productTypes: ['Cleansers', 'Moisturizers', 'Serums', 'Masks']
    },
    {
      id: 7,
      name: 'Body Care Products',
      description: 'Body skincare and treatment products',
      parentCategory: 'Personal Care',
      subCategory: 'Skincare',
      parentId: 2,
      subCategoryId: 3,
      icon: Heart,
      color: 'bg-pink-600',
      products: 120,
      status: 'active',
      createdAt: '2024-01-28',
      totalSales: '₹55,000',
      productTypes: ['Body Lotions', 'Body Wash', 'Scrubs']
    },
    // Fitness & Supplements Category Types
    {
      id: 8,
      name: 'Protein Supplements',
      description: 'Protein powders and muscle building supplements',
      parentCategory: 'Wellness',
      subCategory: 'Fitness & Supplements',
      parentId: 3,
      subCategoryId: 7,
      icon: Dumbbell,
      color: 'bg-green-500',
      products: 95,
      status: 'active',
      createdAt: '2024-02-01',
      totalSales: '₹65,000',
      productTypes: ['Whey Protein', 'Plant Protein', 'Mass Gainers']
    },
    {
      id: 9,
      name: 'Vitamins & Minerals',
      description: 'Essential vitamins and mineral supplements',
      parentCategory: 'Wellness',
      subCategory: 'Fitness & Supplements',
      parentId: 3,
      subCategoryId: 7,
      icon: Star,
      color: 'bg-yellow-500',
      products: 140,
      status: 'active',
      createdAt: '2024-02-03',
      totalSales: '₹85,000',
      productTypes: ['Multivitamins', 'Vitamin D', 'Calcium', 'Iron']
    }
  ]);

  const [newCategoryType, setNewCategoryType] = useState({
    name: '',
    description: '',
    parentId: '',
    subCategoryId: '',
    icon: 'Package',
    color: 'bg-blue-500'
  });

  const iconOptions = [
    { name: 'Pill', icon: Pill, value: 'Pill' },
    { name: 'FileText', icon: FileText, value: 'FileText' },
    { name: 'Leaf', icon: Leaf, value: 'Leaf' },
    { name: 'Stethoscope', icon: Stethoscope, value: 'Stethoscope' },
    { name: 'Shield', icon: Shield, value: 'Shield' },
    { name: 'Sparkles', icon: Sparkles, value: 'Sparkles' },
    { name: 'Heart', icon: Heart, value: 'Heart' },
    { name: 'Dumbbell', icon: Dumbbell, value: 'Dumbbell' },
    { name: 'Star', icon: Star, value: 'Star' },
    { name: 'Package', icon: Package, value: 'Package' }
  ];

  const colorOptions = [
    'bg-red-500', 'bg-red-600', 'bg-green-500', 'bg-green-600',
    'bg-blue-500', 'bg-pink-500', 'bg-pink-600', 'bg-yellow-500',
    'bg-purple-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500'
  ];

  const getFilteredSubCategories = () => {
    if (selectedParent === 'all') return subCategories;
    return subCategories.filter(sub => sub.parentId.toString() === selectedParent);
  };

  const filteredCategoryTypes = categoryTypes.filter(categoryType => {
    const matchesSearch = categoryType.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         categoryType.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesParent = selectedParent === 'all' || categoryType.parentId.toString() === selectedParent;
    const matchesSubCategory = selectedSubCategory === 'all' || categoryType.subCategoryId.toString() === selectedSubCategory;
    return matchesSearch && matchesParent && matchesSubCategory;
  });

  const handleAddCategoryType = () => {
    if (newCategoryType.name && newCategoryType.description && newCategoryType.parentId && newCategoryType.subCategoryId) {
      const parentCat = parentCategories.find(p => p.id.toString() === newCategoryType.parentId);
      const subCat = subCategories.find(s => s.id.toString() === newCategoryType.subCategoryId);
      
      const categoryType = {
        id: Date.now(),
        ...newCategoryType,
        parentCategory: parentCat.name,
        subCategory: subCat.name,
        parentId: parseInt(newCategoryType.parentId),
        subCategoryId: parseInt(newCategoryType.subCategoryId),
        products: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        totalSales: '₹0',
        productTypes: []
      };
      setCategoryTypes([...categoryTypes, categoryType]);
      setNewCategoryType({ name: '', description: '', parentId: '', subCategoryId: '', icon: 'Package', color: 'bg-blue-500' });
      setShowAddModal(false);
    }
  };

  const handleDeleteCategoryType = (id) => {
    setCategoryTypes(categoryTypes.filter(cat => cat.id !== id));
    setShowDropdown(null);
  };

  const getIconComponent = (iconName) => {
    const iconMap = {
      Pill, FileText, Leaf, Stethoscope, Shield, Sparkles, Heart, Dumbbell, Star, Package
    };
    return iconMap[iconName] || Package;
  };

  const getCategoryTypeStats = () => {
    const totalProducts = categoryTypes.reduce((sum, cat) => sum + cat.products, 0);
    const totalSales = categoryTypes.reduce((sum, cat) => sum + parseInt(cat.totalSales.replace(/[₹,]/g, '')), 0);
    const activeTypes = categoryTypes.filter(cat => cat.status === 'active').length;
    
    return { totalProducts, totalSales, activeTypes, totalTypes: categoryTypes.length };
  };

  const stats = getCategoryTypeStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Category Types</h1>
            <p className="text-gray-600 mt-1">Manage detailed category types and sub-subcategories</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Category Type
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Types</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalTypes}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Types</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeTypes}</p>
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
              placeholder="Search category types..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedParent}
            onChange={(e) => {
              setSelectedParent(e.target.value);
              setSelectedSubCategory('all');
            }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Parent Categories</option>
            {parentCategories.map(parent => (
              <option key={parent.id} value={parent.id.toString()}>{parent.name}</option>
            ))}
          </select>
          <select
            value={selectedSubCategory}
            onChange={(e) => setSelectedSubCategory(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Sub Categories</option>
            {getFilteredSubCategories().map(sub => (
              <option key={sub.id} value={sub.id.toString()}>{sub.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategoryTypes.map((categoryType) => {
          const IconComponent = getIconComponent(categoryType.icon);
          return (
            <div key={categoryType.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${categoryType.color} rounded-lg flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => setShowDropdown(showDropdown === categoryType.id ? null : categoryType.id)}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                    {showDropdown === categoryType.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                        <div className="py-1">
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Type
                          </button>
                          <button 
                            onClick={() => handleDeleteCategoryType(categoryType.id)}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Type
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="mb-3 space-y-1">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {categoryType.parentCategory}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 ml-1">
                    {categoryType.subCategory}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{categoryType.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{categoryType.description}</p>
                
                {categoryType.productTypes && categoryType.productTypes.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-medium text-gray-500 mb-2">Product Types:</p>
                    <div className="flex flex-wrap gap-1">
                      {categoryType.productTypes.slice(0, 3).map((type, index) => (
                        <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                          {type}
                        </span>
                      ))}
                      {categoryType.productTypes.length > 3 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                          +{categoryType.productTypes.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="grid grid-cols-1 gap-2 mb-4">
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-900">{categoryType.products}</p>
                    <p className="text-xs text-gray-500">Products</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {categoryType.status}
                  </span>
                  <span className="text-sm font-medium text-gray-900">{categoryType.totalSales}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Category Type Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Category Type</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parent Category</label>
                  <select
                    value={newCategoryType.parentId}
                    onChange={(e) => {
                      setNewCategoryType({...newCategoryType, parentId: e.target.value, subCategoryId: ''});
                    }}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Parent Category</option>
                    {parentCategories.map(parent => (
                      <option key={parent.id} value={parent.id.toString()}>{parent.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sub Category</label>
                  <select
                    value={newCategoryType.subCategoryId}
                    onChange={(e) => setNewCategoryType({...newCategoryType, subCategoryId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={!newCategoryType.parentId}
                  >
                    <option value="">Select Sub Category</option>
                    {subCategories
                      .filter(sub => sub.parentId.toString() === newCategoryType.parentId)
                      .map(sub => (
                        <option key={sub.id} value={sub.id.toString()}>{sub.name}</option>
                      ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category Type Name</label>
                  <input
                    type="text"
                    value={newCategoryType.name}
                    onChange={(e) => setNewCategoryType({...newCategoryType, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter category type name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newCategoryType.description}
                    onChange={(e) => setNewCategoryType({...newCategoryType, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Enter category type description"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                  <div className="grid grid-cols-5 gap-2">
                    {iconOptions.map((option) => {
                      const IconComp = option.icon;
                      return (
                        <button
                          key={option.value}
                          onClick={() => setNewCategoryType({...newCategoryType, icon: option.value})}
                          className={`p-2 rounded-lg border-2 transition-colors ${
                            newCategoryType.icon === option.value 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <IconComp className="w-4 h-4 mx-auto" />
                        </button>
                      );
                    })}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <div className="grid grid-cols-6 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewCategoryType({...newCategoryType, color})}
                        className={`w-8 h-8 rounded-lg ${color} ${
                          newCategoryType.color === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddCategoryType}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Category Type
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategorieTypes;