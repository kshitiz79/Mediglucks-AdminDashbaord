import React, { useState } from 'react';
import {
  Save,
  Eye,
  Edit,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  Type,
  Layout,
  Settings,
  RefreshCw,
  Monitor,
  Smartphone,
  Tablet,
  CheckCircle,
  AlertTriangle,
  Move,
  Copy,
  Palette,
  Link,
  Star,
  ShoppingCart,
  Heart,
  Award,
  Users,
  TrendingUp,
  Zap
} from 'lucide-react';

const Homepage = () => {
  const [activeTab, setActiveTab] = useState('hero');
  const [previewMode, setPreviewMode] = useState('desktop');
  const [saveStatus, setSaveStatus] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Homepage sections data
  const [homepageData, setHomepageData] = useState({
    hero: {
      title: 'Your Health, Our Priority',
      subtitle: 'Get medicines, healthcare products, and wellness items delivered to your doorstep',
      ctaText: 'Shop Now',
      ctaLink: '/products',
      backgroundImage: '/images/hero-bg.jpg',
      enabled: true
    },
    features: {
      title: 'Why Choose Medi Glucks?',
      items: [
        {
          id: 1,
          icon: 'ShoppingCart',
          title: 'Easy Ordering',
          description: 'Order medicines with just a few clicks',
          enabled: true
        },
        {
          id: 2,
          icon: 'Zap',
          title: 'Fast Delivery',
          description: 'Get your medicines delivered within 24 hours',
          enabled: true
        },
        {
          id: 3,
          icon: 'Award',
          title: 'Genuine Products',
          description: 'All products are sourced from verified suppliers',
          enabled: true
        },
        {
          id: 4,
          icon: 'Users',
          title: 'Expert Support',
          description: '24/7 customer support from healthcare experts',
          enabled: true
        }
      ],
      enabled: true
    },
    categories: {
      title: 'Shop by Category',
      subtitle: 'Find what you need from our wide range of healthcare products',
      items: [
        {
          id: 1,
          name: 'Medicines',
          image: '/images/medicines.jpg',
          productCount: 1250,
          enabled: true
        },
        {
          id: 2,
          name: 'Personal Care',
          image: '/images/personal-care.jpg',
          productCount: 850,
          enabled: true
        },
        {
          id: 3,
          name: 'Wellness',
          image: '/images/wellness.jpg',
          productCount: 650,
          enabled: true
        },
        {
          id: 4,
          name: 'Medical Devices',
          image: '/images/medical-devices.jpg',
          productCount: 420,
          enabled: true
        }
      ],
      enabled: true
    },
    testimonials: {
      title: 'What Our Customers Say',
      items: [
        {
          id: 1,
          name: 'Rajesh Kumar',
          location: 'Mumbai',
          rating: 5,
          comment: 'Excellent service! Got my medicines delivered on time.',
          avatar: '/images/customer1.jpg',
          enabled: true
        },
        {
          id: 2,
          name: 'Priya Sharma',
          location: 'Bangalore',
          rating: 5,
          comment: 'Very reliable and professional. Highly recommended!',
          avatar: '/images/customer2.jpg',
          enabled: true
        },
        {
          id: 3,
          name: 'Amit Patel',
          location: 'Ahmedabad',
          rating: 5,
          comment: 'Great quality products and fast delivery service.',
          avatar: '/images/customer3.jpg',
          enabled: true
        }
      ],
      enabled: true
    },
    newsletter: {
      title: 'Stay Updated',
      subtitle: 'Subscribe to get the latest health tips and exclusive offers',
      ctaText: 'Subscribe Now',
      enabled: true
    }
  });

  const tabs = [
    { id: 'hero', label: 'Hero Section', icon: Layout },
    { id: 'features', label: 'Features', icon: Star },
    { id: 'categories', label: 'Categories', icon: ShoppingCart },
    { id: 'testimonials', label: 'Testimonials', icon: Heart },
    { id: 'newsletter', label: 'Newsletter', icon: Users },
    { id: 'seo', label: 'SEO Settings', icon: TrendingUp }
  ];

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSectionToggle = (section) => {
    setHomepageData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        enabled: !prev[section].enabled
      }
    }));
  };

  const renderHeroSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Hero Section</h3>
        <button
          onClick={() => handleSectionToggle('hero')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            homepageData.hero.enabled ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              homepageData.hero.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Main Title</label>
          <input
            type="text"
            value={homepageData.hero.title}
            onChange={(e) => setHomepageData(prev => ({
              ...prev,
              hero: { ...prev.hero, title: e.target.value }
            }))}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">CTA Button Text</label>
          <input
            type="text"
            value={homepageData.hero.ctaText}
            onChange={(e) => setHomepageData(prev => ({
              ...prev,
              hero: { ...prev.hero, ctaText: e.target.value }
            }))}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
        <textarea
          value={homepageData.hero.subtitle}
          onChange={(e) => setHomepageData(prev => ({
            ...prev,
            hero: { ...prev.hero, subtitle: e.target.value }
          }))}
          rows="3"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Background Image</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
          <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-2">Upload hero background image</p>
          <p className="text-xs text-gray-500">Recommended: 1920x800px, JPG/PNG</p>
          <button className="mt-2 inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
            <Upload className="w-3 h-3 mr-1" />
            Choose File
          </button>
        </div>
      </div>
    </div>
  );

  const renderFeaturesSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Features Section</h3>
        <button
          onClick={() => handleSectionToggle('features')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            homepageData.features.enabled ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              homepageData.features.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Section Title</label>
        <input
          type="text"
          value={homepageData.features.title}
          onChange={(e) => setHomepageData(prev => ({
            ...prev,
            features: { ...prev.features, title: e.target.value }
          }))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-gray-900">Feature Items</h4>
          <button className="inline-flex items-center px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            <Plus className="w-3 h-3 mr-1" />
            Add Feature
          </button>
        </div>
        
        <div className="space-y-4">
          {homepageData.features.items.map((feature, index) => (
            <div key={feature.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-medium text-gray-900">Feature {index + 1}</h5>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      const newItems = [...homepageData.features.items];
                      newItems[index].enabled = !newItems[index].enabled;
                      setHomepageData(prev => ({
                        ...prev,
                        features: { ...prev.features, items: newItems }
                      }));
                    }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      feature.enabled ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        feature.enabled ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={feature.title}
                    onChange={(e) => {
                      const newItems = [...homepageData.features.items];
                      newItems[index].title = e.target.value;
                      setHomepageData(prev => ({
                        ...prev,
                        features: { ...prev.features, items: newItems }
                      }));
                    }}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
                  <select
                    value={feature.icon}
                    onChange={(e) => {
                      const newItems = [...homepageData.features.items];
                      newItems[index].icon = e.target.value;
                      setHomepageData(prev => ({
                        ...prev,
                        features: { ...prev.features, items: newItems }
                      }));
                    }}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="ShoppingCart">Shopping Cart</option>
                    <option value="Zap">Lightning</option>
                    <option value="Award">Award</option>
                    <option value="Users">Users</option>
                    <option value="Heart">Heart</option>
                    <option value="Star">Star</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={feature.description}
                  onChange={(e) => {
                    const newItems = [...homepageData.features.items];
                    newItems[index].description = e.target.value;
                    setHomepageData(prev => ({
                      ...prev,
                      features: { ...prev.features, items: newItems }
                    }));
                  }}
                  rows="2"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCategoriesSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Categories Section</h3>
        <button
          onClick={() => handleSectionToggle('categories')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            homepageData.categories.enabled ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              homepageData.categories.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Section Title</label>
          <input
            type="text"
            value={homepageData.categories.title}
            onChange={(e) => setHomepageData(prev => ({
              ...prev,
              categories: { ...prev.categories, title: e.target.value }
            }))}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
          <input
            type="text"
            value={homepageData.categories.subtitle}
            onChange={(e) => setHomepageData(prev => ({
              ...prev,
              categories: { ...prev.categories, subtitle: e.target.value }
            }))}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-gray-900">Category Items</h4>
          <button className="inline-flex items-center px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            <Plus className="w-3 h-3 mr-1" />
            Add Category
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {homepageData.categories.items.map((category, index) => (
            <div key={category.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-medium text-gray-900">{category.name}</h5>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      const newItems = [...homepageData.categories.items];
                      newItems[index].enabled = !newItems[index].enabled;
                      setHomepageData(prev => ({
                        ...prev,
                        categories: { ...prev.categories, items: newItems }
                      }));
                    }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      category.enabled ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        category.enabled ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                  <input
                    type="text"
                    value={category.name}
                    onChange={(e) => {
                      const newItems = [...homepageData.categories.items];
                      newItems[index].name = e.target.value;
                      setHomepageData(prev => ({
                        ...prev,
                        categories: { ...prev.categories, items: newItems }
                      }));
                    }}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Count</label>
                  <input
                    type="number"
                    value={category.productCount}
                    onChange={(e) => {
                      const newItems = [...homepageData.categories.items];
                      newItems[index].productCount = parseInt(e.target.value);
                      setHomepageData(prev => ({
                        ...prev,
                        categories: { ...prev.categories, items: newItems }
                      }));
                    }}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category Image</label>
                  <div className="border border-gray-200 rounded-lg p-3 text-center">
                    <ImageIcon className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Upload image</p>
                    <button className="mt-1 text-xs text-blue-600 hover:text-blue-700">Choose File</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSEOSection = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Page Title</label>
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Medi Glucks - Online Medical Store | Healthcare Products"
        />
        <p className="text-xs text-gray-500 mt-1">Recommended: 50-60 characters</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
        <textarea
          rows="3"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Buy medicines, healthcare products, and wellness items online. Fast delivery, genuine products, and expert consultation."
        />
        <p className="text-xs text-gray-500 mt-1">Recommended: 150-160 characters</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Meta Keywords</label>
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="online pharmacy, medicines, healthcare, medical store, wellness"
        />
        <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Open Graph Image</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
          <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-2">Upload Open Graph image</p>
          <p className="text-xs text-gray-500">Recommended: 1200x630px, JPG/PNG</p>
          <button className="mt-2 inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
            <Upload className="w-3 h-3 mr-1" />
            Choose File
          </button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'hero':
        return renderHeroSection();
      case 'features':
        return renderFeaturesSection();
      case 'categories':
        return renderCategoriesSection();
      case 'testimonials':
        return <div className="text-center text-gray-500 py-8">Testimonials section content</div>;
      case 'newsletter':
        return <div className="text-center text-gray-500 py-8">Newsletter section content</div>;
      case 'seo':
        return renderSEOSection();
      default:
        return renderHeroSection();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Homepage Management</h1>
            <p className="text-gray-600 mt-1">Customize your homepage content and layout</p>
          </div>
          <div className="flex gap-2">
            <div className="flex border border-gray-200 rounded-lg">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  previewMode === 'desktop' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewMode('tablet')}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  previewMode === 'tablet' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  previewMode === 'mobile' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* Save Status */}
      {saveStatus && (
        <div className={`p-4 rounded-lg ${
          saveStatus === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <div className="flex items-center space-x-3">
            {saveStatus === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-600" />
            )}
            <p className={`text-sm font-medium ${
              saveStatus === 'success' ? 'text-green-800' : 'text-red-800'
            }`}>
              {saveStatus === 'success' ? 'Homepage updated successfully!' : 'Failed to save changes. Please try again.'}
            </p>
          </div>
        </div>
      )}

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

        {/* Content Area */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;