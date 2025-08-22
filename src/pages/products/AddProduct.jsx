import React, { useState } from 'react';
import {
  Save,
  X,
  Upload,
  Plus,
  Minus,
  AlertCircle,
  CheckCircle,
  Image as ImageIcon,
  Package,
  Tag,
  DollarSign,
  Truck,
  Calendar,
  Info
} from 'lucide-react';

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '',
    subCategory: '',
    categoryType: '',
    form: '',
    description: '',
    shortDescription: '',
    sku: '',
    barcode: '',
    price: '',
    mrp: '',
    costPrice: '',
    stock: '',
    lowStockThreshold: '',
    weight: '',
    dimensions: { length: '', width: '', height: '' },
    manufacturer: '',
    expiryDate: '',
    batchNumber: '',
    prescription: false,
    status: 'active',
    tags: [],
    images: []
  });

  const [currentTag, setCurrentTag] = useState('');
  const [activeTab, setActiveTab] = useState('basic');

  const categories = [
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'personal-care', label: 'Personal Care' },
    { value: 'wellness', label: 'Wellness' }
  ];

  const subCategories = {
    healthcare: [
      { value: 'medicines', label: 'Medicines' },
      { value: 'medical-devices', label: 'Medical Devices' }
    ],
    'personal-care': [
      { value: 'skincare', label: 'Skincare' },
      { value: 'haircare', label: 'Haircare' },
      { value: 'oral-care', label: 'Oral Care' },
      { value: 'body-care', label: 'Body Care' }
    ],
    wellness: [
      { value: 'fitness-supplements', label: 'Fitness & Supplements' },
      { value: 'immunity-boosters', label: 'Immunity Boosters' },
      { value: 'womens-health', label: "Women's Health" }
    ]
  };

  const categoryTypes = {
    medicines: [
      { value: 'otc-medicines', label: 'Over-the-Counter (OTC) Medicines' },
      { value: 'prescription-medicines', label: 'Prescription Medicines' },
      { value: 'ayurvedic-medicines', label: 'Ayurvedic Medicines' }
    ],
    'medical-devices': [
      { value: 'diagnostic-equipment', label: 'Diagnostic Equipment' },
      { value: 'therapeutic-devices', label: 'Therapeutic Devices' },
      { value: 'surgical-instruments', label: 'Surgical Instruments' }
    ],
    skincare: [
      { value: 'face-care', label: 'Face Care' },
      { value: 'body-care-products', label: 'Body Care Products' },
      { value: 'sun-protection', label: 'Sun Protection' }
    ],
    haircare: [
      { value: 'shampoo-conditioner', label: 'Shampoo & Conditioner' },
      { value: 'hair-treatments', label: 'Hair Treatments' },
      { value: 'styling-products', label: 'Styling Products' }
    ],
    'oral-care': [
      { value: 'toothpaste-mouthwash', label: 'Toothpaste & Mouthwash' },
      { value: 'dental-accessories', label: 'Dental Accessories' }
    ],
    'body-care': [
      { value: 'bath-shower', label: 'Bath & Shower' },
      { value: 'moisturizers-lotions', label: 'Moisturizers & Lotions' },
      { value: 'deodorants', label: 'Deodorants' }
    ],
    'fitness-supplements': [
      { value: 'protein-supplements', label: 'Protein Supplements' },
      { value: 'vitamins-minerals', label: 'Vitamins & Minerals' },
      { value: 'pre-post-workout', label: 'Pre & Post Workout' }
    ],
    'immunity-boosters': [
      { value: 'herbal-supplements', label: 'Herbal Supplements' },
      { value: 'immunity-tablets', label: 'Immunity Tablets' },
      { value: 'natural-remedies', label: 'Natural Remedies' }
    ],
    'womens-health': [
      { value: 'feminine-hygiene', label: 'Feminine Hygiene' },
      { value: 'maternity-care', label: 'Maternity Care' },
      { value: 'womens-supplements', label: "Women's Supplements" }
    ]
  };

  const productForms = [
    { value: 'tablet', label: 'Tablet' },
    { value: 'capsule', label: 'Capsule' },
    { value: 'syrup', label: 'Syrup' },
    { value: 'injection', label: 'Injection' },
    { value: 'suspension', label: 'Suspension' },
    { value: 'cream', label: 'Cream' },
    { value: 'ointment', label: 'Ointment' },
    { value: 'powder', label: 'Powder' }
  ];

  const tabs = [
    { id: 'basic', label: 'Basic Information', icon: Info },
    { id: 'pricing', label: 'Pricing & Inventory', icon: DollarSign },
    { id: 'shipping', label: 'Shipping & Details', icon: Truck },
    { id: 'media', label: 'Images & Media', icon: ImageIcon }
  ];

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const addTag = () => {
    if (currentTag.trim() && !formData.tags.includes(currentTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, currentTag.trim()]
      }));
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Product data:', formData);
    // Handle form submission
  };

  const renderBasicInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter product name"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Brand *
          </label>
          <input
            type="text"
            value={formData.brand}
            onChange={(e) => handleInputChange('brand', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter brand name"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            value={formData.category}
            onChange={(e) => {
              handleInputChange('category', e.target.value);
              handleInputChange('subCategory', '');
              handleInputChange('categoryType', '');
            }}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sub Category *
          </label>
          <select
            value={formData.subCategory}
            onChange={(e) => {
              handleInputChange('subCategory', e.target.value);
              handleInputChange('categoryType', '');
            }}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={!formData.category}
            required
          >
            <option value="">Select Sub Category</option>
            {formData.category && subCategories[formData.category]?.map(sub => (
              <option key={sub.value} value={sub.value}>{sub.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category Type *
          </label>
          <select
            value={formData.categoryType}
            onChange={(e) => handleInputChange('categoryType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={!formData.subCategory}
            required
          >
            <option value="">Select Category Type</option>
            {formData.subCategory && categoryTypes[formData.subCategory]?.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Form *
          </label>
          <select
            value={formData.form}
            onChange={(e) => handleInputChange('form', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Select Form</option>
            {productForms.map(form => (
              <option key={form.value} value={form.value}>{form.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Short Description
        </label>
        <input
          type="text"
          value={formData.shortDescription}
          onChange={(e) => handleInputChange('shortDescription', e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Brief product description"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Detailed Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          rows="4"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Detailed product description, usage instructions, benefits..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SKU *
          </label>
          <input
            type="text"
            value={formData.sku}
            onChange={(e) => handleInputChange('sku', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Product SKU"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Barcode
          </label>
          <input
            type="text"
            value={formData.barcode}
            onChange={(e) => handleInputChange('barcode', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Product barcode"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tags
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.tags.map((tag, index) => (
            <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="ml-2 hover:text-blue-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={currentTag}
            onChange={(e) => setCurrentTag(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Add tags..."
          />
          <button
            type="button"
            onClick={addTag}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          id="prescription"
          checked={formData.prescription}
          onChange={(e) => handleInputChange('prescription', e.target.checked)}
          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <label htmlFor="prescription" className="text-sm font-medium text-gray-700">
          Prescription Required
        </label>
      </div>
    </div>
  );

  const renderPricingInventory = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Selling Price (₹) *
          </label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => handleInputChange('price', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
            min="0"
            step="0.01"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            MRP (₹) *
          </label>
          <input
            type="number"
            value={formData.mrp}
            onChange={(e) => handleInputChange('mrp', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
            min="0"
            step="0.01"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cost Price (₹)
          </label>
          <input
            type="number"
            value={formData.costPrice}
            onChange={(e) => handleInputChange('costPrice', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
            min="0"
            step="0.01"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Stock Quantity *
          </label>
          <input
            type="number"
            value={formData.stock}
            onChange={(e) => handleInputChange('stock', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
            min="0"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Low Stock Threshold
          </label>
          <input
            type="number"
            value={formData.lowStockThreshold}
            onChange={(e) => handleInputChange('lowStockThreshold', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="10"
            min="0"
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-blue-800">Pricing Information</h3>
            <p className="text-sm text-blue-700 mt-1">
              MRP should be higher than selling price. The difference will be shown as discount to customers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderShippingDetails = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Manufacturer
          </label>
          <input
            type="text"
            value={formData.manufacturer}
            onChange={(e) => handleInputChange('manufacturer', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Manufacturer name"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Batch Number
          </label>
          <input
            type="text"
            value={formData.batchNumber}
            onChange={(e) => handleInputChange('batchNumber', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Batch number"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Expiry Date
          </label>
          <input
            type="date"
            value={formData.expiryDate}
            onChange={(e) => handleInputChange('expiryDate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Weight (grams)
          </label>
          <input
            type="number"
            value={formData.weight}
            onChange={(e) => handleInputChange('weight', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Dimensions (cm)
        </label>
        <div className="grid grid-cols-3 gap-4">
          <input
            type="number"
            value={formData.dimensions.length}
            onChange={(e) => handleInputChange('dimensions.length', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Length"
            min="0"
          />
          <input
            type="number"
            value={formData.dimensions.width}
            onChange={(e) => handleInputChange('dimensions.width', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Width"
            min="0"
          />
          <input
            type="number"
            value={formData.dimensions.height}
            onChange={(e) => handleInputChange('dimensions.height', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Height"
            min="0"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status
        </label>
        <select
          value={formData.status}
          onChange={(e) => handleInputChange('status', e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="draft">Draft</option>
        </select>
      </div>
    </div>
  );

  const renderMediaUpload = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Product Images
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
          <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">Drag and drop images here, or click to browse</p>
          <p className="text-sm text-gray-500">Supports: JPG, PNG, WebP (Max 5MB each)</p>
          <button
            type="button"
            className="mt-4 inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Upload className="w-4 h-4 mr-2" />
            Choose Files
          </button>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-yellow-800">Image Guidelines</h3>
            <ul className="text-sm text-yellow-700 mt-1 space-y-1">
              <li>• Use high-quality images with good lighting</li>
              <li>• First image will be used as the main product image</li>
              <li>• Recommended size: 800x800 pixels</li>
              <li>• Show product from multiple angles</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic':
        return renderBasicInfo();
      case 'pricing':
        return renderPricingInventory();
      case 'shipping':
        return renderShippingDetails();
      case 'media':
        return renderMediaUpload();
      default:
        return renderBasicInfo();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Add New Product</h1>
            <p className="text-gray-600 mt-1">Create a new product for your medical store</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </button>
            <button
              type="submit"
              form="add-product-form"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Product
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tab Navigation */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <IconComponent className="w-4 h-4 mr-3" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1">
          <form id="add-product-form" onSubmit={handleSubmit}>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              {renderTabContent()}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;