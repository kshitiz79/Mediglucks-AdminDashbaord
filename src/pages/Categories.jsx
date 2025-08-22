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
  ChevronDown,
  ChevronRight,
  Plus,
  Heart,
  Users,
  Zap,
  Pill,
  Stethoscope,
  Sparkles,
  Dumbbell,
  Activity,
  Shield,
  Leaf,
  FileText,
  Star,
  Syringe,
  Droplets,
  Circle,
  Beaker
} from 'lucide-react';

const Categories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState({});
  const [expandedSubCategories, setExpandedSubCategories] = useState({});
  const [showDropdown, setShowDropdown] = useState(null);
  const [viewMode, setViewMode] = useState('hierarchy'); // hierarchy, list, grid

  // Complete category hierarchy data
  const categoryHierarchy = [
    {
      id: 1,
      name: 'Healthcare',
      description: 'Medical products, medicines, and healthcare devices',
      icon: Heart,
      color: 'bg-red-500',
      products: 1250,
      subcategories: [
        {
          id: 11,
          name: 'Medicines',
          description: 'All types of medicines including OTC, prescription, and ayurvedic',
          icon: Pill,
          color: 'bg-red-500',
          products: 650,
          categoryTypes: [
            {
              id: 111,
              name: 'Over-the-Counter (OTC) Medicines',
              description: 'Non-prescription medicines',
              icon: Pill,
              color: 'bg-green-500',
              products: 250,
              productTypes: [
                { name: 'Pain Relief', products: 85, examples: ['Paracetamol Tablets (Crocin 500mg)', 'Paracetamol Syrup (Calpol)'] },
                { name: 'Cold & Cough', products: 95, examples: ['Cough Syrup (Benadryl)', 'Cough Capsules (Herbal)'] },
                { name: 'Digestive Health', products: 70, examples: ['Antacids (Eno)', 'Probiotics'] }
              ]
            },
            {
              id: 112,
              name: 'Prescription Medicines',
              description: 'Medicines requiring doctor prescription',
              icon: FileText,
              color: 'bg-red-600',
              products: 280,
              productTypes: [
                { name: 'Analgesics', products: 150, examples: ['High-dose Paracetamol', 'Tramadol'] },
                { name: 'Antibiotics', products: 130, examples: ['Amoxicillin Capsules'] }
              ]
            },
            {
              id: 113,
              name: 'Ayurvedic Medicines',
              description: 'Traditional herbal medicines',
              icon: Leaf,
              color: 'bg-green-600',
              products: 120,
              productTypes: [
                { name: 'Herbal Pain Relief', products: 60, examples: ['Ashwagandha Capsules'] },
                { name: 'Herbal Cough Remedies', products: 60, examples: ['Tulsi Cough Syrup'] }
              ]
            }
          ]
        },
        {
          id: 12,
          name: 'Medical Devices',
          description: 'Medical equipment and diagnostic devices',
          icon: Stethoscope,
          color: 'bg-red-600',
          products: 600,
          categoryTypes: [
            {
              id: 121,
              name: 'Diagnostic Equipment',
              description: 'Medical diagnostic devices',
              icon: Stethoscope,
              color: 'bg-blue-500',
              products: 300,
              productTypes: [
                { name: 'Blood Pressure Monitors', products: 120, examples: ['Digital BP Monitor', 'Manual BP Cuff'] },
                { name: 'Thermometers', products: 100, examples: ['Digital Thermometer', 'Infrared Thermometer'] },
                { name: 'Glucometers', products: 80, examples: ['Blood Glucose Monitor', 'Test Strips'] }
              ]
            },
            {
              id: 122,
              name: 'Surgical Instruments',
              description: 'Professional surgical instruments',
              icon: Shield,
              color: 'bg-red-700',
              products: 300,
              productTypes: [
                { name: 'Surgical Tools', products: 200, examples: ['Scalpels', 'Forceps', 'Scissors'] },
                { name: 'Safety Equipment', products: 100, examples: ['Gloves', 'Masks', 'Syringes'] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 2,
      name: 'Personal Care',
      description: 'Skincare, haircare, oral care, and body care products',
      icon: Users,
      color: 'bg-pink-500',
      products: 890,
      subcategories: [
        {
          id: 21,
          name: 'Skincare',
          description: 'Face care, body care, and skin treatment products',
          icon: Sparkles,
          color: 'bg-pink-500',
          products: 320,
          categoryTypes: [
            {
              id: 211,
              name: 'Face Care',
              description: 'Facial skincare products',
              icon: Sparkles,
              color: 'bg-pink-500',
              products: 180,
              productTypes: [
                { name: 'Cleansers', products: 45, examples: ['Face Wash', 'Cleansing Foam'] },
                { name: 'Moisturizers', products: 50, examples: ['Day Cream', 'Night Cream'] },
                { name: 'Serums', products: 40, examples: ['Vitamin C Serum', 'Hyaluronic Acid'] },
                { name: 'Masks', products: 45, examples: ['Clay Mask', 'Sheet Mask'] }
              ]
            },
            {
              id: 212,
              name: 'Body Care Products',
              description: 'Body skincare products',
              icon: Heart,
              color: 'bg-pink-600',
              products: 140,
              productTypes: [
                { name: 'Body Lotions', products: 60, examples: ['Moisturizing Lotion', 'Body Butter'] },
                { name: 'Body Wash', products: 50, examples: ['Shower Gel', 'Soap'] },
                { name: 'Scrubs', products: 30, examples: ['Body Scrub', 'Exfoliating Scrub'] }
              ]
            }
          ]
        },
        {
          id: 22,
          name: 'Haircare',
          description: 'Hair treatment and styling products',
          icon: Users,
          color: 'bg-pink-600',
          products: 250,
          categoryTypes: [
            {
              id: 221,
              name: 'Shampoos & Conditioners',
              description: 'Hair cleansing and conditioning',
              icon: Users,
              color: 'bg-pink-600',
              products: 150,
              productTypes: [
                { name: 'Shampoos', products: 80, examples: ['Anti-Dandruff Shampoo', 'Moisturizing Shampoo'] },
                { name: 'Conditioners', products: 70, examples: ['Deep Conditioning', 'Leave-in Conditioner'] }
              ]
            },
            {
              id: 222,
              name: 'Hair Treatments',
              description: 'Specialized hair treatments',
              icon: Star,
              color: 'bg-pink-700',
              products: 100,
              productTypes: [
                { name: 'Hair Oils', products: 50, examples: ['Coconut Oil', 'Argan Oil'] },
                { name: 'Hair Masks', products: 50, examples: ['Protein Mask', 'Hydrating Mask'] }
              ]
            }
          ]
        },
        {
          id: 23,
          name: 'Oral Care',
          description: 'Dental and oral hygiene products',
          icon: Shield,
          color: 'bg-pink-700',
          products: 160,
          categoryTypes: [
            {
              id: 231,
              name: 'Toothpaste & Mouthwash',
              description: 'Oral cleaning products',
              icon: Shield,
              color: 'bg-blue-600',
              products: 160,
              productTypes: [
                { name: 'Toothpaste', products: 100, examples: ['Fluoride Toothpaste', 'Whitening Toothpaste'] },
                { name: 'Mouthwash', products: 60, examples: ['Antiseptic Mouthwash', 'Fluoride Rinse'] }
              ]
            }
          ]
        },
        {
          id: 24,
          name: 'Body Care',
          description: 'Personal hygiene and body care',
          icon: Heart,
          color: 'bg-pink-800',
          products: 160,
          categoryTypes: [
            {
              id: 241,
              name: 'Personal Hygiene',
              description: 'Daily hygiene products',
              icon: Heart,
              color: 'bg-pink-800',
              products: 160,
              productTypes: [
                { name: 'Deodorants', products: 80, examples: ['Roll-on Deodorant', 'Spray Deodorant'] },
                { name: 'Soaps', products: 80, examples: ['Antibacterial Soap', 'Moisturizing Soap'] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 3,
      name: 'Wellness',
      description: 'Fitness supplements, immunity boosters, and women\'s health',
      icon: Zap,
      color: 'bg-green-500',
      products: 650,
      subcategories: [
        {
          id: 31,
          name: 'Fitness & Supplements',
          description: 'Protein powders and fitness supplements',
          icon: Dumbbell,
          color: 'bg-green-500',
          products: 280,
          categoryTypes: [
            {
              id: 311,
              name: 'Protein Supplements',
              description: 'Protein powders and muscle building',
              icon: Dumbbell,
              color: 'bg-green-500',
              products: 140,
              productTypes: [
                { name: 'Whey Protein', products: 60, examples: ['Whey Isolate', 'Whey Concentrate'] },
                { name: 'Plant Protein', products: 50, examples: ['Pea Protein', 'Soy Protein'] },
                { name: 'Mass Gainers', products: 30, examples: ['Weight Gainer', 'Muscle Mass'] }
              ]
            },
            {
              id: 312,
              name: 'Vitamins & Minerals',
              description: 'Essential vitamins and minerals',
              icon: Star,
              color: 'bg-yellow-500',
              products: 140,
              productTypes: [
                { name: 'Multivitamins', products: 50, examples: ['Daily Multivitamin', 'Senior Formula'] },
                { name: 'Vitamin D', products: 30, examples: ['Vitamin D3', 'Vitamin D2'] },
                { name: 'Calcium', products: 30, examples: ['Calcium Carbonate', 'Calcium Citrate'] },
                { name: 'Iron', products: 30, examples: ['Iron Sulfate', 'Iron Bisglycinate'] }
              ]
            }
          ]
        },
        {
          id: 32,
          name: 'Immunity Boosters',
          description: 'Natural immunity enhancers',
          icon: Shield,
          color: 'bg-green-600',
          products: 185,
          categoryTypes: [
            {
              id: 321,
              name: 'Natural Immunity',
              description: 'Natural immune system support',
              icon: Shield,
              color: 'bg-green-600',
              products: 185,
              productTypes: [
                { name: 'Vitamin C', products: 60, examples: ['Vitamin C Tablets', 'Chewable Vitamin C'] },
                { name: 'Zinc Supplements', products: 45, examples: ['Zinc Gluconate', 'Zinc Picolinate'] },
                { name: 'Herbal Immunity', products: 80, examples: ['Echinacea', 'Elderberry', 'Turmeric'] }
              ]
            }
          ]
        },
        {
          id: 33,
          name: "Women's Health",
          description: 'Specialized products for women\'s health',
          icon: Activity,
          color: 'bg-green-700',
          products: 185,
          categoryTypes: [
            {
              id: 331,
              name: 'Reproductive Health',
              description: 'Women\'s reproductive health products',
              icon: Activity,
              color: 'bg-green-700',
              products: 100,
              productTypes: [
                { name: 'Prenatal Vitamins', products: 50, examples: ['Folic Acid', 'Prenatal DHA'] },
                { name: 'Menstrual Health', products: 50, examples: ['Iron Supplements', 'Calcium + Magnesium'] }
              ]
            },
            {
              id: 332,
              name: 'General Wellness',
              description: 'General women\'s wellness products',
              icon: Heart,
              color: 'bg-pink-500',
              products: 85,
              productTypes: [
                { name: 'Bone Health', products: 45, examples: ['Calcium + D3', 'Magnesium'] },
                { name: 'Energy Support', products: 40, examples: ['B-Complex', 'Iron + Vitamin C'] }
              ]
            }
          ]
        }
      ]
    }
  ];

  // Product forms for reference
  const productForms = [
    { name: 'Tablet', icon: Pill, color: 'bg-blue-500' },
    { name: 'Capsule', icon: Circle, color: 'bg-green-500' },
    { name: 'Syrup', icon: Droplets, color: 'bg-purple-500' },
    { name: 'Injection', icon: Syringe, color: 'bg-red-500' },
    { name: 'Suspension', icon: Beaker, color: 'bg-orange-500' }
  ];

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const toggleSubCategory = (subCategoryId) => {
    setExpandedSubCategories(prev => ({
      ...prev,
      [subCategoryId]: !prev[subCategoryId]
    }));
  };

  const getIconComponent = (IconComponent) => {
    return IconComponent;
  };

  const filteredHierarchy = categoryHierarchy.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.subcategories.some(sub => 
      sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.categoryTypes.some(type => 
        type.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
  );

  const getTotalStats = () => {
    const totalProducts = categoryHierarchy.reduce((sum, cat) => sum + cat.products, 0);
    const totalSubcategories = categoryHierarchy.reduce((sum, cat) => sum + cat.subcategories.length, 0);
    const totalCategoryTypes = categoryHierarchy.reduce((sum, cat) => 
      sum + cat.subcategories.reduce((subSum, sub) => subSum + sub.categoryTypes.length, 0), 0
    );
    
    return { totalProducts, totalSubcategories, totalCategoryTypes, totalParentCategories: categoryHierarchy.length };
  };

  const stats = getTotalStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Complete Category Hierarchy</h1>
            <p className="text-gray-600 mt-1">View and manage the complete product category structure</p>
          </div>
          <div className="flex gap-2">
            <select
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="hierarchy">Hierarchy View</option>
              <option value="list">List View</option>
              <option value="grid">Grid View</option>
            </select>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Parent Categories</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalParentCategories}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Sub Categories</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalSubcategories}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Category Types</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalCategoryTypes}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search categories, subcategories, or types..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Product Forms Reference */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Product Forms</h2>
        <div className="flex flex-wrap gap-3">
          {productForms.map((form, index) => {
            const IconComponent = form.icon;
            return (
              <div key={index} className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg">
                <div className={`w-6 h-6 ${form.color} rounded flex items-center justify-center`}>
                  <IconComponent className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{form.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Hierarchy */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Category Hierarchy</h2>
        
        <div className="space-y-4">
          {filteredHierarchy.map((category) => {
            const CategoryIcon = getIconComponent(category.icon);
            const isExpanded = expandedCategories[category.id];
            
            return (
              <div key={category.id} className="border border-gray-200 rounded-lg">
                {/* Parent Category */}
                <div className="p-4 bg-gray-50 rounded-t-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-gray-600" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-600" />
                        )}
                      </button>
                      <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center`}>
                        <CategoryIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                        <p className="text-sm text-gray-600">{category.description}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-sm text-gray-500">{category.subcategories.length} subcategories</span>
                          <span className="text-sm text-gray-500">{category.products} products</span>
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <button
                        onClick={() => setShowDropdown(showDropdown === category.id ? null : category.id)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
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
                            <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete Category
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subcategories */}
                {isExpanded && (
                  <div className="p-4 space-y-4">
                    {category.subcategories.map((subcategory) => {
                      const SubIcon = getIconComponent(subcategory.icon);
                      const isSubExpanded = expandedSubCategories[subcategory.id];
                      
                      return (
                        <div key={subcategory.id} className="border border-gray-100 rounded-lg">
                          {/* Subcategory */}
                          <div className="p-3 bg-blue-50 rounded-t-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <button
                                  onClick={() => toggleSubCategory(subcategory.id)}
                                  className="p-1 hover:bg-blue-100 rounded transition-colors"
                                >
                                  {isSubExpanded ? (
                                    <ChevronDown className="w-3 h-3 text-gray-600" />
                                  ) : (
                                    <ChevronRight className="w-3 h-3 text-gray-600" />
                                  )}
                                </button>
                                <div className={`w-8 h-8 ${subcategory.color} rounded-lg flex items-center justify-center`}>
                                  <SubIcon className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-900">{subcategory.name}</h4>
                                  <p className="text-xs text-gray-600">{subcategory.description}</p>
                                  <div className="flex items-center space-x-3 mt-1">
                                    <span className="text-xs text-gray-500">{subcategory.categoryTypes.length} types</span>
                                    <span className="text-xs text-gray-500">{subcategory.products} products</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Category Types */}
                          {isSubExpanded && (
                            <div className="p-3 space-y-3">
                              {subcategory.categoryTypes.map((categoryType) => {
                                const TypeIcon = getIconComponent(categoryType.icon);
                                
                                return (
                                  <div key={categoryType.id} className="border border-gray-100 rounded-lg p-3 bg-green-50">
                                    <div className="flex items-start space-x-3">
                                      <div className={`w-6 h-6 ${categoryType.color} rounded flex items-center justify-center flex-shrink-0`}>
                                        <TypeIcon className="w-3 h-3 text-white" />
                                      </div>
                                      <div className="flex-1">
                                        <h5 className="font-medium text-gray-900 text-sm">{categoryType.name}</h5>
                                        <p className="text-xs text-gray-600 mb-2">{categoryType.description}</p>
                                        <div className="text-xs text-gray-500 mb-2">{categoryType.products} products</div>
                                        
                                        {/* Product Types */}
                                        <div className="space-y-2">
                                          {categoryType.productTypes.map((productType, index) => (
                                            <div key={index} className="bg-white rounded p-2 border border-gray-100">
                                              <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs font-medium text-gray-800">{productType.name}</span>
                                                <span className="text-xs text-gray-500">{productType.products} products</span>
                                              </div>
                                              <div className="text-xs text-gray-600">
                                                Examples: {productType.examples.join(', ')}
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Categories;