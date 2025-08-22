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
  Activity
} from 'lucide-react';

const SubCategories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedParent, setSelectedParent] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);

  // Parent categories for reference
  const parentCategories = [
    { id: 1, name: 'Healthcare', color: 'bg-red-500' },
    { id: 2, name: 'Personal Care', color: 'bg-pink-500' },
    { id: 3, name: 'Wellness', color: 'bg-green-500' }
  ];

  // Sample subcategories data with complex hierarchy
  const [subCategories, setSubCategories] = useState([
    // Healthcare Subcategories
    {
      id: 1,
      name: 'Medicines',
      description: 'All types of medicines including OTC, prescription, and ayurvedic',
      parentCategory: 'Healthcare',
      parentId: 1,
      icon: Pill,
      color: 'bg-red-500',
      categoryTypes: 3, // OTC, Prescription, Ayurvedic
      products: 450,
      status: 'active',
      createdAt: '2024-01-15',
      totalSales: '₹1,85,000'
    },
    {
      id: 2,
      name: 'Medical Devices',
      description: 'Medical equipment and diagnostic devices',
      parentCategory: 'Healthcare',
      parentId: 1,
      icon: Stethoscope,
      color: 'bg-red-600',
      categoryTypes: 2,
      products: 180,
      status: 'active',
      createdAt: '2024-01-18',
      totalSales: '₹85,000'
    },
    // Personal Care Subcategories
    {
      id: 3,
      name: 'Skincare',
      description: 'Face care, body care, and skin treatment products',
      parentCategory: 'Personal Care',
      parentId: 2,
      icon: Sparkles,
      color: 'bg-pink-500',
      categoryTypes: 4,
      products: 320,
      status: 'active',
      createdAt: '2024-01-20',
      totalSales: '₹95,000'
    },
    {
      id: 4,
      name: 'Haircare',
      description: 'Shampoos, conditioners, hair treatments, and styling products',
      parentCategory: 'Personal Care',
      parentId: 2,
      icon: Users,
      color: 'bg-pink-600',
      categoryTypes: 3,
      products: 250,
      status: 'active',
      createdAt: '2024-01-22',
      totalSales: '₹65,000'
    },
    {
      id: 5,
      name: 'Oral Care',
      description: 'Toothpaste, mouthwash, dental care products',
      parentCategory: 'Personal Care',
      parentId: 2,
      icon: Shield,
      color: 'bg-pink-700',
      categoryTypes: 2,
      products: 120,
      status: 'active',
      createdAt: '2024-01-25',
      totalSales: '₹35,000'
    },
    {
      id: 6,
      name: 'Body Care',
      description: 'Body lotions, soaps, deodorants, and personal hygiene',
      parentCategory: 'Personal Care',
      parentId: 2,
      icon: Heart,
      color: 'bg-pink-800',
      categoryTypes: 3,
      products: 200,
      status: 'active',
      createdAt: '2024-01-28',
      totalSales: '₹55,000'
    },
    // Wellness Subcategories
    {
      id: 7,
      name: 'Fitness & Supplements',
      description: 'Protein powders, vitamins, and fitness supplements',
      parentCategory: 'Wellness',
      parentId: 3,
      icon: Dumbbell,
      color: 'bg-green-500',
      categoryTypes: 4,
      products: 280,
      status: 'active',
      createdAt: '2024-02-01',
      totalSales: '₹75,000'
    },
    {
      id: 8,
      name: 'Immunity Boosters',
      description: 'Natural immunity enhancers and health boosters',
      parentCategory: 'Wellness',
      parentId: 3,
      icon: Shield,
      color: 'bg-green-600',
      categoryTypes: 2,
      products: 150,
      status: 'active',
      createdAt: '2024-02-05',
      totalSales: '₹45,000'
    },
    {
      id: 9,
      name: "Women's Health",
      description: 'Specialized products for women\'s health and wellness',
      parentCategory: 'Wellness',
      parentId: 3,
      icon: Activity,
      color: 'bg-green-700',
      categoryTypes: 3,
      products: 220,
      status: 'active',
      createdAt: '2024-02-08',
      totalSales: '₹65,000'
    }
  ]);

  const [newSubCategory, setNewSubCategory] = useState({
    name: '',
    description: '',
    parentId: '',
    icon: 'Package',
    color: 'bg-blue-500'
  });

  const iconOptions = [
    { name: 'Pill', icon: Pill, value: 'Pill' },
    { name: 'Stethoscope', icon: Stethoscope, value: 'Stethoscope' },
    { name: 'Sparkles', icon: Sparkles, value: 'Sparkles' },
    { name: 'Users', icon: Users, value: 'Users' },
    { name: 'Shield', icon: Shield, value: 'Shield' },
    { name: 'Heart', icon: Heart, value: 'Heart' },
    { name: 'Dumbbell', icon: Dumbbell, value: 'Dumbbell' },
    { name: 'Activity', icon: Activity, value: 'Activity' },
    { name: 'Package', icon: Package, value: 'Package' }
  ];

  const colorOptions = [
    'bg-red-500', 'bg-red-600', 'bg-red-700',
    'bg-pink-500', 'bg-pink-600', 'bg-pink-700', 'bg-pink-800',
    'bg-green-500', 'bg-green-600', 'bg-green-700',
    'bg-blue-500', 'bg-purple-500', 'bg-yellow-500', 'bg-indigo-500'
  ];

  const filteredSubCategories = subCategories.filter(category => {
    const matchesSearch = category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         category.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesParent = selectedParent === 'all' || category.parentId.toString() === selectedParent;
    return matchesSearch && matchesParent;
  });

  const handleAddSubCategory = () => {
    if (newSubCategory.name && newSubCategory.description && newSubCategory.parentId) {
      const parentCat = parentCategories.find(p => p.id.toString() === newSubCategory.parentId);
      const category = {
        id: Date.now(),
        ...newSubCategory,
        parentCategory: parentCat.name,
        parentId: parseInt(newSubCategory.parentId),
        categoryTypes: 0,
        products: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        totalSales: '₹0'
      };
      setSubCategories([...subCategories, category]);
      setNewSubCategory({ name: '', description: '', parentId: '', icon: 'Package', color: 'bg-blue-500' });
      setShowAddModal(false);
    }
  };

  const handleDeleteSubCategory = (id) => {
    setSubCategories(subCategories.filter(cat => cat.id !== id));
    setShowDropdown(null);
  };

  const getIconComponent = (iconName) => {
    const iconMap = {
      Pill, Stethoscope, Sparkles, Users, Shield, Heart, Dumbbell, Activity, Package
    };
    return iconMap[iconName] || Package;
  };

  const getParentCategoryStats = () => {
    const stats = parentCategories.map(parent => {
      const subcats = subCategories.filter(sub => sub.parentId === parent.id);
      return {
        ...parent,
        subcategories: subcats.length,
        products: subcats.reduce((sum, sub) => sum + sub.products, 0),
        sales: subcats.reduce((sum, sub) => sum + parseInt(sub.totalSales.replace(/[₹,]/g, '')), 0)
      };
    });
    return stats;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Sub Categories</h1>
            <p className="text-gray-600 mt-1">Manage subcategories under parent categories</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Sub Category
          </button>
        </div>
      </div>

      {/* Parent Category Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {getParentCategoryStats().map((parent) => (
          <div key={parent.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${parent.color} rounded-lg flex items-center justify-center`}>
                <Package className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm text-gray-500">{parent.name}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-lg font-bold text-gray-900">{parent.subcategories}</p>
                <p className="text-xs text-gray-500">Subcategories</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{parent.products}</p>
                <p className="text-xs text-gray-500">Products</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">₹{parent.sales.toLocaleString()}</p>
                <p className="text-xs text-gray-500">Sales</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search subcategories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedParent}
            onChange={(e) => setSelectedParent(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Parent Categories</option>
            {parentCategories.map(parent => (
              <option key={parent.id} value={parent.id.toString()}>{parent.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Subcategories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubCategories.map((category) => {
          const IconComponent = getIconComponent(category.icon);
          return (
            <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => setShowDropdown(showDropdown === category.id ? null : category.id)}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                    {showDropdown === category.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                        <div className="py-1">
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Category
                          </button>
                          <button 
                            onClick={() => handleDeleteSubCategory(category.id)}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Category
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="mb-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {category.parentCategory}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{category.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-900">{category.categoryTypes}</p>
                    <p className="text-xs text-gray-500">Category Types</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-900">{category.products}</p>
                    <p className="text-xs text-gray-500">Products</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {category.status}
                  </span>
                  <span className="text-sm font-medium text-gray-900">{category.totalSales}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add SubCategory Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Sub Category</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parent Category</label>
                  <select
                    value={newSubCategory.parentId}
                    onChange={(e) => setNewSubCategory({...newSubCategory, parentId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Parent Category</option>
                    {parentCategories.map(parent => (
                      <option key={parent.id} value={parent.id.toString()}>{parent.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sub Category Name</label>
                  <input
                    type="text"
                    value={newSubCategory.name}
                    onChange={(e) => setNewSubCategory({...newSubCategory, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter subcategory name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newSubCategory.description}
                    onChange={(e) => setNewSubCategory({...newSubCategory, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Enter subcategory description"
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
                          onClick={() => setNewSubCategory({...newSubCategory, icon: option.value})}
                          className={`p-2 rounded-lg border-2 transition-colors ${
                            newSubCategory.icon === option.value 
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
                  <div className="grid grid-cols-7 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewSubCategory({...newSubCategory, color})}
                        className={`w-8 h-8 rounded-lg ${color} ${
                          newSubCategory.color === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''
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
                  onClick={handleAddSubCategory}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Sub Category
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubCategories;