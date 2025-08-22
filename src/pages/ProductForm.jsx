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
  Syringe,
  Droplets,
  Circle,
  Beaker,
  Save,
  X
} from 'lucide-react';

const ProductForm = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedForm, setSelectedForm] = useState(null);

  // Product forms data
  const [productForms, setProductForms] = useState([
    {
      id: 1,
      name: 'Tablet',
      description: 'Solid dosage form containing active ingredients compressed into a hard mass',
      icon: Pill,
      color: 'bg-blue-500',
      products: 450,
      status: 'active',
      createdAt: '2024-01-15',
      characteristics: ['Solid', 'Oral', 'Compressed', 'Easy to store'],
      commonUses: ['Pain relief', 'Vitamins', 'Antibiotics', 'Supplements'],
      advantages: ['Precise dosing', 'Long shelf life', 'Easy to transport', 'Cost effective'],
      disadvantages: ['May be hard to swallow', 'Slower absorption', 'Not suitable for all ages']
    },
    {
      id: 2,
      name: 'Capsule',
      description: 'Encapsulated dosage form with active ingredients in a gelatin shell',
      icon: Circle,
      color: 'bg-green-500',
      products: 320,
      status: 'active',
      createdAt: '2024-01-18',
      characteristics: ['Encapsulated', 'Oral', 'Gelatin shell', 'Easy to swallow'],
      commonUses: ['Supplements', 'Probiotics', 'Herbal medicines', 'Vitamins'],
      advantages: ['Easy to swallow', 'Masks taste', 'Quick dissolution', 'Flexible dosing'],
      disadvantages: ['More expensive', 'Temperature sensitive', 'Not suitable for liquids']
    },
    {
      id: 3,
      name: 'Syrup',
      description: 'Liquid dosage form with active ingredients dissolved in sweetened solution',
      icon: Droplets,
      color: 'bg-purple-500',
      products: 280,
      status: 'active',
      createdAt: '2024-01-20',
      characteristics: ['Liquid', 'Oral', 'Sweetened', 'Easy to measure'],
      commonUses: ['Cough medicine', 'Pediatric medicines', 'Vitamins', 'Pain relief'],
      advantages: ['Easy for children', 'Quick absorption', 'Adjustable dosing', 'Pleasant taste'],
      disadvantages: ['Bulky packaging', 'Shorter shelf life', 'Requires measuring', 'Sugar content']
    },
    {
      id: 4,
      name: 'Injection',
      description: 'Sterile liquid preparation for parenteral administration',
      icon: Syringe,
      color: 'bg-red-500',
      products: 180,
      status: 'active',
      createdAt: '2024-01-22',
      characteristics: ['Sterile', 'Parenteral', 'Liquid', 'Professional use'],
      commonUses: ['Emergency medicine', 'Vaccines', 'Antibiotics', 'Pain management'],
      advantages: ['Immediate effect', '100% bioavailability', 'Precise dosing', 'Bypasses GI tract'],
      disadvantages: ['Requires training', 'Risk of infection', 'Expensive', 'Patient discomfort']
    },
    {
      id: 5,
      name: 'Suspension',
      description: 'Liquid preparation with solid particles dispersed in liquid medium',
      icon: Beaker,
      color: 'bg-orange-500',
      products: 150,
      status: 'active',
      createdAt: '2024-01-25',
      characteristics: ['Liquid', 'Dispersed particles', 'Shake before use', 'Oral/topical'],
      commonUses: ['Antibiotics', 'Antacids', 'Pediatric medicines', 'Topical applications'],
      advantages: ['Good for insoluble drugs', 'Flexible dosing', 'Suitable for children', 'Better stability'],
      disadvantages: ['Requires shaking', 'Settling issues', 'Bulky packaging', 'Measuring required']
    }
  ]);

  const [newProductForm, setNewProductForm] = useState({
    name: '',
    description: '',
    icon: 'Package',
    color: 'bg-blue-500',
    characteristics: [],
    commonUses: [],
    advantages: [],
    disadvantages: []
  });

  const [newCharacteristic, setNewCharacteristic] = useState('');
  const [newCommonUse, setNewCommonUse] = useState('');
  const [newAdvantage, setNewAdvantage] = useState('');
  const [newDisadvantage, setNewDisadvantage] = useState('');

  const iconOptions = [
    { name: 'Pill', icon: Pill, value: 'Pill' },
    { name: 'Circle', icon: Circle, value: 'Circle' },
    { name: 'Droplets', icon: Droplets, value: 'Droplets' },
    { name: 'Syringe', icon: Syringe, value: 'Syringe' },
    { name: 'Beaker', icon: Beaker, value: 'Beaker' },
    { name: 'Package', icon: Package, value: 'Package' }
  ];

  const colorOptions = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 
    'bg-orange-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
    'bg-yellow-500', 'bg-gray-500'
  ];

  const filteredProductForms = productForms.filter(form =>
    form.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    form.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProductForm = () => {
    if (newProductForm.name && newProductForm.description) {
      const form = {
        id: Date.now(),
        ...newProductForm,
        products: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0]
      };
      setProductForms([...productForms, form]);
      setNewProductForm({
        name: '',
        description: '',
        icon: 'Package',
        color: 'bg-blue-500',
        characteristics: [],
        commonUses: [],
        advantages: [],
        disadvantages: []
      });
      setShowAddModal(false);
    }
  };

  const handleDeleteProductForm = (id) => {
    setProductForms(productForms.filter(form => form.id !== id));
    setShowDropdown(null);
  };

  const getIconComponent = (iconName) => {
    const iconMap = {
      Pill, Circle, Droplets, Syringe, Beaker, Package
    };
    return iconMap[iconName] || Package;
  };

  const addToArray = (arrayName, value, setter) => {
    if (value.trim()) {
      setNewProductForm(prev => ({
        ...prev,
        [arrayName]: [...prev[arrayName], value.trim()]
      }));
      setter('');
    }
  };

  const removeFromArray = (arrayName, index) => {
    setNewProductForm(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }));
  };

  const getProductFormStats = () => {
    const totalProducts = productForms.reduce((sum, form) => sum + form.products, 0);
    const activeForms = productForms.filter(form => form.status === 'active').length;
    
    return { totalProducts, activeForms, totalForms: productForms.length };
  };

  const stats = getProductFormStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Product Forms</h1>
            <p className="text-gray-600 mt-1">Manage different pharmaceutical product forms and dosage types</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Product Form
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search product forms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Product Forms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProductForms.map((form) => {
          const IconComponent = getIconComponent(form.icon);
          return (
            <div key={form.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 ${form.color} rounded-xl flex items-center justify-center`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{form.name}</h3>
                      <p className="text-gray-600 text-sm mt-1">{form.description}</p>
                    </div>
                  </div>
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
                          <button 
                            onClick={() => {
                              setSelectedForm(form);
                              setShowDropdown(null);
                            }}
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Form
                          </button>
                          <button 
                            onClick={() => handleDeleteProductForm(form.id)}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Form
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Characteristics */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Characteristics</h4>
                  <div className="flex flex-wrap gap-1">
                    {form.characteristics.slice(0, 4).map((char, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {char}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Common Uses */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Common Uses</h4>
                  <div className="flex flex-wrap gap-1">
                    {form.commonUses.slice(0, 3).map((use, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {use}
                      </span>
                    ))}
                    {form.commonUses.length > 3 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                        +{form.commonUses.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-2 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{form.products}</p>
                    <p className="text-xs text-gray-500">Products using this form</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {form.status}
                  </span>
                  <span className="text-sm text-gray-500">Created: {form.createdAt}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Product Form Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Product Form</h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Form Name</label>
                    <input
                      type="text"
                      value={newProductForm.name}
                      onChange={(e) => setNewProductForm({...newProductForm, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter form name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                    <div className="grid grid-cols-6 gap-2">
                      {iconOptions.map((option) => {
                        const IconComp = option.icon;
                        return (
                          <button
                            key={option.value}
                            onClick={() => setNewProductForm({...newProductForm, icon: option.value})}
                            className={`p-2 rounded-lg border-2 transition-colors ${
                              newProductForm.icon === option.value 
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
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newProductForm.description}
                    onChange={(e) => setNewProductForm({...newProductForm, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Enter form description"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <div className="grid grid-cols-10 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewProductForm({...newProductForm, color})}
                        className={`w-8 h-8 rounded-lg ${color} ${
                          newProductForm.color === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Characteristics */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Characteristics</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newCharacteristic}
                      onChange={(e) => setNewCharacteristic(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Add characteristic"
                      onKeyPress={(e) => e.key === 'Enter' && addToArray('characteristics', newCharacteristic, setNewCharacteristic)}
                    />
                    <button
                      onClick={() => addToArray('characteristics', newCharacteristic, setNewCharacteristic)}
                      className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {newProductForm.characteristics.map((char, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {char}
                        <button
                          onClick={() => removeFromArray('characteristics', index)}
                          className="ml-1 hover:text-blue-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Common Uses */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Common Uses</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newCommonUse}
                      onChange={(e) => setNewCommonUse(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Add common use"
                      onKeyPress={(e) => e.key === 'Enter' && addToArray('commonUses', newCommonUse, setNewCommonUse)}
                    />
                    <button
                      onClick={() => addToArray('commonUses', newCommonUse, setNewCommonUse)}
                      className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {newProductForm.commonUses.map((use, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {use}
                        <button
                          onClick={() => removeFromArray('commonUses', index)}
                          className="ml-1 hover:text-green-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Advantages */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Advantages</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newAdvantage}
                      onChange={(e) => setNewAdvantage(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Add advantage"
                      onKeyPress={(e) => e.key === 'Enter' && addToArray('advantages', newAdvantage, setNewAdvantage)}
                    />
                    <button
                      onClick={() => addToArray('advantages', newAdvantage, setNewAdvantage)}
                      className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {newProductForm.advantages.map((adv, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        {adv}
                        <button
                          onClick={() => removeFromArray('advantages', index)}
                          className="ml-1 hover:text-purple-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Disadvantages */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Disadvantages</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newDisadvantage}
                      onChange={(e) => setNewDisadvantage(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Add disadvantage"
                      onKeyPress={(e) => e.key === 'Enter' && addToArray('disadvantages', newDisadvantage, setNewDisadvantage)}
                    />
                    <button
                      onClick={() => addToArray('disadvantages', newDisadvantage, setNewDisadvantage)}
                      className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {newProductForm.disadvantages.map((dis, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {dis}
                        <button
                          onClick={() => removeFromArray('disadvantages', index)}
                          className="ml-1 hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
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
                  onClick={handleAddProductForm}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Product Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Form Details Modal */}
      {selectedForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 ${selectedForm.color} rounded-xl flex items-center justify-center`}>
                    {React.createElement(getIconComponent(selectedForm.icon), { className: "w-8 h-8 text-white" })}
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">{selectedForm.name}</h2>
                    <p className="text-gray-600">{selectedForm.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedForm(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Characteristics */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Characteristics</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedForm.characteristics.map((char, index) => (
                      <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {char}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Common Uses */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Common Uses</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedForm.commonUses.map((use, index) => (
                      <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Advantages */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Advantages</h3>
                  <ul className="space-y-2">
                    {selectedForm.advantages.map((advantage, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{advantage}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Disadvantages */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Disadvantages</h3>
                  <ul className="space-y-2">
                    {selectedForm.disadvantages.map((disadvantage, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{disadvantage}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{selectedForm.products}</p>
                      <p className="text-sm text-gray-500">Products</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-green-600">{selectedForm.status}</p>
                      <p className="text-sm text-gray-500">Status</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductForm;