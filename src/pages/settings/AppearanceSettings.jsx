import React, { useState } from 'react';
import {
  Save,
  Palette,
  Monitor,
  Sun,
  Moon,
  Smartphone,
  Eye,
  Type,
  Layout,
  Image as ImageIcon,
  Upload,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Download,
  Copy,
  Settings,
  Zap
} from 'lucide-react';

const AppearanceSettings = () => {
  const [saveStatus, setSaveStatus] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('theme');

  const [themeSettings, setThemeSettings] = useState({
    mode: 'light', // light, dark, auto
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
    accentColor: '#F59E0B',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#F9FAFB',
    textColor: '#111827',
    borderRadius: 'medium', // small, medium, large
    fontFamily: 'Inter',
    fontSize: 'medium', // small, medium, large
    compactMode: false,
    highContrast: false,
    reducedMotion: false
  });

  const [layoutSettings, setLayoutSettings] = useState({
    sidebarWidth: 'normal', // compact, normal, wide
    headerHeight: 'normal', // compact, normal, tall
    contentSpacing: 'normal', // tight, normal, relaxed
    cardStyle: 'elevated', // flat, elevated, outlined
    navigationStyle: 'sidebar', // sidebar, topbar, hybrid
    showBreadcrumbs: true,
    showPageTitles: true,
    stickyHeader: true,
    collapsibleSidebar: true
  });

  const [brandingSettings, setBrandingSettings] = useState({
    logo: null,
    favicon: null,
    brandName: 'Medi Glucks',
    tagline: 'Your Health, Our Priority',
    footerText: '© 2024 Medi Glucks. All rights reserved.',
    customCSS: '',
    showBrandingInEmails: true,
    showPoweredBy: false
  });

  const [customization, setCustomization] = useState({
    dashboardLayout: 'grid', // grid, list, cards
    chartTheme: 'modern', // classic, modern, minimal
    tableStyle: 'striped', // plain, striped, bordered
    buttonStyle: 'rounded', // square, rounded, pill
    inputStyle: 'outlined', // filled, outlined, underlined
    animationSpeed: 'normal', // slow, normal, fast
    showAnimations: true,
    showShadows: true,
    showGradients: false
  });

  const colorPresets = [
    { name: 'Blue', primary: '#3B82F6', secondary: '#10B981', accent: '#F59E0B' },
    { name: 'Green', primary: '#10B981', secondary: '#3B82F6', accent: '#EF4444' },
    { name: 'Purple', primary: '#8B5CF6', secondary: '#06B6D4', accent: '#F59E0B' },
    { name: 'Red', primary: '#EF4444', secondary: '#10B981', accent: '#3B82F6' },
    { name: 'Orange', primary: '#F97316', secondary: '#8B5CF6', accent: '#10B981' },
    { name: 'Pink', primary: '#EC4899', secondary: '#06B6D4', accent: '#84CC16' }
  ];

  const fontOptions = [
    { value: 'Inter', label: 'Inter (Recommended)' },
    { value: 'Roboto', label: 'Roboto' },
    { value: 'Open Sans', label: 'Open Sans' },
    { value: 'Poppins', label: 'Poppins' },
    { value: 'Lato', label: 'Lato' },
    { value: 'Montserrat', label: 'Montserrat' }
  ];

  const handleThemeSettingChange = (key, value) => {
    setThemeSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleLayoutSettingChange = (key, value) => {
    setLayoutSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleBrandingSettingChange = (key, value) => {
    setBrandingSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleCustomizationChange = (key, value) => {
    setCustomization(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const applyColorPreset = (preset) => {
    setThemeSettings(prev => ({
      ...prev,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    }));
  };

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

  const exportTheme = () => {
    const themeData = {
      theme: themeSettings,
      layout: layoutSettings,
      branding: brandingSettings,
      customization: customization
    };
    
    const dataStr = JSON.stringify(themeData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'mediglucks-theme.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const resetToDefault = () => {
    setThemeSettings({
      mode: 'light',
      primaryColor: '#3B82F6',
      secondaryColor: '#10B981',
      accentColor: '#F59E0B',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#F9FAFB',
      textColor: '#111827',
      borderRadius: 'medium',
      fontFamily: 'Inter',
      fontSize: 'medium',
      compactMode: false,
      highContrast: false,
      reducedMotion: false
    });
  };

  const renderThemeSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Theme Mode</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => handleThemeSettingChange('mode', 'light')}
            className={`p-4 border-2 rounded-lg transition-colors ${
              themeSettings.mode === 'light' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
            <p className="font-medium text-gray-900">Light</p>
            <p className="text-sm text-gray-500">Clean and bright interface</p>
          </button>
          
          <button
            onClick={() => handleThemeSettingChange('mode', 'dark')}
            className={`p-4 border-2 rounded-lg transition-colors ${
              themeSettings.mode === 'dark' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Moon className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <p className="font-medium text-gray-900">Dark</p>
            <p className="text-sm text-gray-500">Easy on the eyes</p>
          </button>
          
          <button
            onClick={() => handleThemeSettingChange('mode', 'auto')}
            className={`p-4 border-2 rounded-lg transition-colors ${
              themeSettings.mode === 'auto' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Monitor className="w-6 h-6 mx-auto mb-2 text-gray-500" />
            <p className="font-medium text-gray-900">Auto</p>
            <p className="text-sm text-gray-500">Follows system preference</p>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Color Scheme</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Color Presets</label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {colorPresets.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => applyColorPreset(preset)}
                  className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                >
                  <div className="flex space-x-1 mb-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.primary }}></div>
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.secondary }}></div>
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.accent }}></div>
                  </div>
                  <p className="text-xs font-medium text-gray-700">{preset.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={themeSettings.primaryColor}
                  onChange={(e) => handleThemeSettingChange('primaryColor', e.target.value)}
                  className="w-12 h-10 border border-gray-200 rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={themeSettings.primaryColor}
                  onChange={(e) => handleThemeSettingChange('primaryColor', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={themeSettings.secondaryColor}
                  onChange={(e) => handleThemeSettingChange('secondaryColor', e.target.value)}
                  className="w-12 h-10 border border-gray-200 rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={themeSettings.secondaryColor}
                  onChange={(e) => handleThemeSettingChange('secondaryColor', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Accent Color</label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={themeSettings.accentColor}
                  onChange={(e) => handleThemeSettingChange('accentColor', e.target.value)}
                  className="w-12 h-10 border border-gray-200 rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={themeSettings.accentColor}
                  onChange={(e) => handleThemeSettingChange('accentColor', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Typography</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
            <select
              value={themeSettings.fontFamily}
              onChange={(e) => handleThemeSettingChange('fontFamily', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {fontOptions.map(font => (
                <option key={font.value} value={font.value}>{font.label}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
            <select
              value={themeSettings.fontSize}
              onChange={(e) => handleThemeSettingChange('fontSize', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Accessibility</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">High Contrast Mode</p>
              <p className="text-sm text-gray-500">Increase contrast for better visibility</p>
            </div>
            <button
              onClick={() => handleThemeSettingChange('highContrast', !themeSettings.highContrast)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                themeSettings.highContrast ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  themeSettings.highContrast ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Reduced Motion</p>
              <p className="text-sm text-gray-500">Minimize animations and transitions</p>
            </div>
            <button
              onClick={() => handleThemeSettingChange('reducedMotion', !themeSettings.reducedMotion)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                themeSettings.reducedMotion ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  themeSettings.reducedMotion ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Compact Mode</p>
              <p className="text-sm text-gray-500">Reduce spacing for more content</p>
            </div>
            <button
              onClick={() => handleThemeSettingChange('compactMode', !themeSettings.compactMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                themeSettings.compactMode ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  themeSettings.compactMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLayoutSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Layout Configuration</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sidebar Width</label>
            <select
              value={layoutSettings.sidebarWidth}
              onChange={(e) => handleLayoutSettingChange('sidebarWidth', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="compact">Compact</option>
              <option value="normal">Normal</option>
              <option value="wide">Wide</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Header Height</label>
            <select
              value={layoutSettings.headerHeight}
              onChange={(e) => handleLayoutSettingChange('headerHeight', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="compact">Compact</option>
              <option value="normal">Normal</option>
              <option value="tall">Tall</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content Spacing</label>
            <select
              value={layoutSettings.contentSpacing}
              onChange={(e) => handleLayoutSettingChange('contentSpacing', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="tight">Tight</option>
              <option value="normal">Normal</option>
              <option value="relaxed">Relaxed</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card Style</label>
            <select
              value={layoutSettings.cardStyle}
              onChange={(e) => handleLayoutSettingChange('cardStyle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="flat">Flat</option>
              <option value="elevated">Elevated</option>
              <option value="outlined">Outlined</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Navigation</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Navigation Style</label>
            <select
              value={layoutSettings.navigationStyle}
              onChange={(e) => handleLayoutSettingChange('navigationStyle', e.target.value)}
              className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="sidebar">Sidebar</option>
              <option value="topbar">Top Bar</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Show Breadcrumbs</p>
              <p className="text-sm text-gray-500">Display navigation breadcrumbs</p>
            </div>
            <button
              onClick={() => handleLayoutSettingChange('showBreadcrumbs', !layoutSettings.showBreadcrumbs)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                layoutSettings.showBreadcrumbs ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  layoutSettings.showBreadcrumbs ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Sticky Header</p>
              <p className="text-sm text-gray-500">Keep header visible when scrolling</p>
            </div>
            <button
              onClick={() => handleLayoutSettingChange('stickyHeader', !layoutSettings.stickyHeader)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                layoutSettings.stickyHeader ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  layoutSettings.stickyHeader ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Collapsible Sidebar</p>
              <p className="text-sm text-gray-500">Allow sidebar to be collapsed</p>
            </div>
            <button
              onClick={() => handleLayoutSettingChange('collapsibleSidebar', !layoutSettings.collapsibleSidebar)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                layoutSettings.collapsibleSidebar ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  layoutSettings.collapsibleSidebar ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBrandingSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Brand Identity</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Brand Name</label>
            <input
              type="text"
              value={brandingSettings.brandName}
              onChange={(e) => handleBrandingSettingChange('brandName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
            <input
              type="text"
              value={brandingSettings.tagline}
              onChange={(e) => handleBrandingSettingChange('tagline', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Footer Text</label>
          <input
            type="text"
            value={brandingSettings.footerText}
            onChange={(e) => handleBrandingSettingChange('footerText', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Logo & Assets</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Logo</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">Upload your logo</p>
              <p className="text-xs text-gray-500">Recommended: 200x80px, PNG/SVG</p>
              <button className="mt-2 inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                <Upload className="w-3 h-3 mr-1" />
                Choose File
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Favicon</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">Upload favicon</p>
              <p className="text-xs text-gray-500">Recommended: 32x32px, ICO/PNG</p>
              <button className="mt-2 inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                <Upload className="w-3 h-3 mr-1" />
                Choose File
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Custom CSS</h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Additional Styles</label>
          <textarea
            value={brandingSettings.customCSS}
            onChange={(e) => handleBrandingSettingChange('customCSS', e.target.value)}
            rows="8"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
            placeholder="/* Add your custom CSS here */&#10;.custom-class {&#10;  color: #333;&#10;  font-weight: bold;&#10;}"
          />
          <p className="text-xs text-gray-500 mt-1">Add custom CSS to override default styles</p>
        </div>
      </div>
    </div>
  );

  const renderCustomizationSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Component Styles</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Button Style</label>
            <select
              value={customization.buttonStyle}
              onChange={(e) => handleCustomizationChange('buttonStyle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="square">Square</option>
              <option value="rounded">Rounded</option>
              <option value="pill">Pill</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Input Style</label>
            <select
              value={customization.inputStyle}
              onChange={(e) => handleCustomizationChange('inputStyle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="filled">Filled</option>
              <option value="outlined">Outlined</option>
              <option value="underlined">Underlined</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Table Style</label>
            <select
              value={customization.tableStyle}
              onChange={(e) => handleCustomizationChange('tableStyle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="plain">Plain</option>
              <option value="striped">Striped</option>
              <option value="bordered">Bordered</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Chart Theme</label>
            <select
              value={customization.chartTheme}
              onChange={(e) => handleCustomizationChange('chartTheme', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Visual Effects</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Show Animations</p>
              <p className="text-sm text-gray-500">Enable smooth transitions and animations</p>
            </div>
            <button
              onClick={() => handleCustomizationChange('showAnimations', !customization.showAnimations)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                customization.showAnimations ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  customization.showAnimations ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Show Shadows</p>
              <p className="text-sm text-gray-500">Add depth with drop shadows</p>
            </div>
            <button
              onClick={() => handleCustomizationChange('showShadows', !customization.showShadows)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                customization.showShadows ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  customization.showShadows ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Show Gradients</p>
              <p className="text-sm text-gray-500">Use gradient backgrounds</p>
            </div>
            <button
              onClick={() => handleCustomizationChange('showGradients', !customization.showGradients)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                customization.showGradients ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  customization.showGradients ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Animation Speed</label>
            <select
              value={customization.animationSpeed}
              onChange={(e) => handleCustomizationChange('animationSpeed', e.target.value)}
              className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="slow">Slow</option>
              <option value="normal">Normal</option>
              <option value="fast">Fast</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'theme', label: 'Theme', icon: Palette },
    { id: 'layout', label: 'Layout', icon: Layout },
    { id: 'branding', label: 'Branding', icon: ImageIcon },
    { id: 'customization', label: 'Customization', icon: Settings }
  ];

  return (
    <div className="space-y-6">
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
              {saveStatus === 'success' ? 'Appearance settings saved successfully!' : 'Failed to save settings. Please try again.'}
            </p>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Appearance Settings</h2>
          <div className="flex space-x-2">
            <button
              onClick={exportTheme}
              className="inline-flex items-center px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Theme
            </button>
            <button
              onClick={resetToDefault}
              className="inline-flex items-center px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset to Default
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'theme' && renderThemeSettings()}
        {activeTab === 'layout' && renderLayoutSettings()}
        {activeTab === 'branding' && renderBrandingSettings()}
        {activeTab === 'customization' && renderCustomizationSettings()}
      </div>

      {/* Preview Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h3>
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="text-center text-gray-500">
            <Eye className="w-12 h-12 mx-auto mb-2" />
            <p>Theme preview will be shown here</p>
            <p className="text-sm">Changes will be reflected in real-time</p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Appearance Settings'}
        </button>
      </div>
    </div>
  );
};

export default AppearanceSettings;