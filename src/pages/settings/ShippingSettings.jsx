import React, { useState } from 'react';
import {
  Save,
  Truck,
  MapPin,
  Clock,
  Package,
  DollarSign,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Globe,
  Calculator,
  Settings,
  Info
} from 'lucide-react';

const ShippingSettings = () => {
  const [saveStatus, setSaveStatus] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('zones');

  const [shippingZones, setShippingZones] = useState([
    {
      id: 1,
      name: 'Local (Mumbai)',
      regions: ['Mumbai', 'Navi Mumbai', 'Thane'],
      methods: [
        { name: 'Standard Delivery', cost: 50, time: '1-2 days', enabled: true },
        { name: 'Express Delivery', cost: 100, time: 'Same day', enabled: true }
      ]
    },
    {
      id: 2,
      name: 'Maharashtra',
      regions: ['Pune', 'Nashik', 'Nagpur', 'Aurangabad'],
      methods: [
        { name: 'Standard Delivery', cost: 80, time: '2-3 days', enabled: true },
        { name: 'Express Delivery', cost: 150, time: '1-2 days', enabled: true }
      ]
    },
    {
      id: 3,
      name: 'Rest of India',
      regions: ['All other states'],
      methods: [
        { name: 'Standard Delivery', cost: 120, time: '3-5 days', enabled: true },
        { name: 'Express Delivery', cost: 200, time: '2-3 days', enabled: false }
      ]
    }
  ]);

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 500,
    enableFreeShipping: true,
    defaultWeight: 100,
    weightUnit: 'grams',
    dimensionUnit: 'cm',
    handlingFee: 25,
    enableHandlingFee: true,
    maxOrderWeight: 10000,
    enableWeightBasedShipping: false,
    enableCOD: true,
    codFee: 30,
    codLimit: 5000,
    enableExpressDelivery: true,
    enableSameDayDelivery: true,
    sameDayDeliveryCutoff: '14:00',
    enableScheduledDelivery: false,
    enableSignatureRequired: false,
    enableInsurance: true,
    insuranceRate: 0.5,
    enableTrackingNotifications: true
  });

  const [carriers, setCarriers] = useState([
    {
      id: 1,
      name: 'Delhivery',
      enabled: true,
      apiKey: 'delhivery_api_key_***',
      services: ['Standard', 'Express', 'COD'],
      coverage: 'Pan India'
    },
    {
      id: 2,
      name: 'Blue Dart',
      enabled: true,
      apiKey: 'bluedart_api_key_***',
      services: ['Express', 'Same Day'],
      coverage: 'Major Cities'
    },
    {
      id: 3,
      name: 'DTDC',
      enabled: false,
      apiKey: '',
      services: ['Standard', 'Express'],
      coverage: 'Pan India'
    }
  ]);

  const [packagingOptions, setPackagingOptions] = useState([
    {
      id: 1,
      name: 'Small Box',
      dimensions: { length: 15, width: 10, height: 5 },
      weight: 50,
      cost: 10,
      enabled: true
    },
    {
      id: 2,
      name: 'Medium Box',
      dimensions: { length: 25, width: 20, height: 10 },
      weight: 100,
      cost: 15,
      enabled: true
    },
    {
      id: 3,
      name: 'Large Box',
      dimensions: { length: 35, width: 30, height: 15 },
      weight: 200,
      cost: 25,
      enabled: true
    },
    {
      id: 4,
      name: 'Medicine Pouch',
      dimensions: { length: 20, width: 15, height: 3 },
      weight: 25,
      cost: 5,
      enabled: true
    }
  ]);

  const handleSettingChange = (key, value) => {
    setShippingSettings(prev => ({
      ...prev,
      [key]: value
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

  const toggleCarrier = (carrierId) => {
    setCarriers(prev =>
      prev.map(carrier =>
        carrier.id === carrierId
          ? { ...carrier, enabled: !carrier.enabled }
          : carrier
      )
    );
  };

  const togglePackaging = (packagingId) => {
    setPackagingOptions(prev =>
      prev.map(packaging =>
        packaging.id === packagingId
          ? { ...packaging, enabled: !packaging.enabled }
          : packaging
      )
    );
  };

  const renderShippingZones = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Shipping Zones</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Zone
        </button>
      </div>

      <div className="space-y-4">
        {shippingZones.map((zone) => (
          <div key={zone.id} className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-medium text-gray-900">{zone.name}</h4>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 text-red-400 hover:text-red-600 hover:bg-white rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Regions:</p>
              <div className="flex flex-wrap gap-2">
                {zone.regions.map((region, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {region}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3">Shipping Methods:</p>
              <div className="space-y-2">
                {zone.methods.map((method, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={method.enabled}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{method.name}</p>
                        <p className="text-sm text-gray-500">{method.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₹{method.cost}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">General Shipping Settings</h3>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Enable Free Shipping</p>
              <p className="text-sm text-gray-500">Offer free shipping above a certain amount</p>
            </div>
            <button
              onClick={() => handleSettingChange('enableFreeShipping', !shippingSettings.enableFreeShipping)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                shippingSettings.enableFreeShipping ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  shippingSettings.enableFreeShipping ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {shippingSettings.enableFreeShipping && (
            <div className="ml-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Free Shipping Threshold (₹)</label>
              <input
                type="number"
                value={shippingSettings.freeShippingThreshold}
                onChange={(e) => handleSettingChange('freeShippingThreshold', parseInt(e.target.value))}
                className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Enable Handling Fee</p>
              <p className="text-sm text-gray-500">Add handling fee to all orders</p>
            </div>
            <button
              onClick={() => handleSettingChange('enableHandlingFee', !shippingSettings.enableHandlingFee)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                shippingSettings.enableHandlingFee ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  shippingSettings.enableHandlingFee ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {shippingSettings.enableHandlingFee && (
            <div className="ml-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Handling Fee (₹)</label>
              <input
                type="number"
                value={shippingSettings.handlingFee}
                onChange={(e) => handleSettingChange('handlingFee', parseInt(e.target.value))}
                className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Weight</label>
              <div className="flex">
                <input
                  type="number"
                  value={shippingSettings.defaultWeight}
                  onChange={(e) => handleSettingChange('defaultWeight', parseInt(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select
                  value={shippingSettings.weightUnit}
                  onChange={(e) => handleSettingChange('weightUnit', e.target.value)}
                  className="px-3 py-2 border-l-0 border border-gray-200 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="grams">grams</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Dimension Unit</label>
              <select
                value={shippingSettings.dimensionUnit}
                onChange={(e) => handleSettingChange('dimensionUnit', e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="cm">Centimeters</option>
                <option value="inches">Inches</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Order Weight ({shippingSettings.weightUnit})</label>
              <input
                type="number"
                value={shippingSettings.maxOrderWeight}
                onChange={(e) => handleSettingChange('maxOrderWeight', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Cash on Delivery (COD)</h3>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Enable COD</p>
              <p className="text-sm text-gray-500">Allow customers to pay on delivery</p>
            </div>
            <button
              onClick={() => handleSettingChange('enableCOD', !shippingSettings.enableCOD)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                shippingSettings.enableCOD ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  shippingSettings.enableCOD ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {shippingSettings.enableCOD && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">COD Fee (₹)</label>
                <input
                  type="number"
                  value={shippingSettings.codFee}
                  onChange={(e) => handleSettingChange('codFee', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">COD Limit (₹)</label>
                <input
                  type="number"
                  value={shippingSettings.codLimit}
                  onChange={(e) => handleSettingChange('codLimit', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Delivery Options</h3>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Same Day Delivery</p>
              <p className="text-sm text-gray-500">Offer same day delivery for local orders</p>
            </div>
            <button
              onClick={() => handleSettingChange('enableSameDayDelivery', !shippingSettings.enableSameDayDelivery)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                shippingSettings.enableSameDayDelivery ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  shippingSettings.enableSameDayDelivery ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {shippingSettings.enableSameDayDelivery && (
            <div className="ml-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Same Day Delivery Cutoff Time</label>
              <input
                type="time"
                value={shippingSettings.sameDayDeliveryCutoff}
                onChange={(e) => handleSettingChange('sameDayDeliveryCutoff', e.target.value)}
                className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Orders placed before this time will be eligible for same day delivery</p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Scheduled Delivery</p>
              <p className="text-sm text-gray-500">Allow customers to choose delivery date and time</p>
            </div>
            <button
              onClick={() => handleSettingChange('enableScheduledDelivery', !shippingSettings.enableScheduledDelivery)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                shippingSettings.enableScheduledDelivery ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  shippingSettings.enableScheduledDelivery ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Signature Required</p>
              <p className="text-sm text-gray-500">Require signature for delivery confirmation</p>
            </div>
            <button
              onClick={() => handleSettingChange('enableSignatureRequired', !shippingSettings.enableSignatureRequired)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                shippingSettings.enableSignatureRequired ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  shippingSettings.enableSignatureRequired ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCarriers = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Shipping Carriers</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Carrier
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {carriers.map((carrier) => (
          <div key={carrier.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-medium text-gray-900">{carrier.name}</h4>
              <button
                onClick={() => toggleCarrier(carrier.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  carrier.enabled ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    carrier.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">API Key:</p>
                <p className="text-sm font-mono text-gray-900">{carrier.apiKey || 'Not configured'}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Services:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {carrier.services.map((service, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Coverage:</p>
                <p className="text-sm text-gray-900">{carrier.coverage}</p>
              </div>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <button className="flex-1 px-3 py-2 text-sm border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                Configure
              </button>
              <button className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPackaging = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Packaging Options</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Packaging
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {packagingOptions.map((packaging) => (
          <div key={packaging.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-medium text-gray-900">{packaging.name}</h4>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => togglePackaging(packaging.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    packaging.enabled ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      packaging.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Dimensions (L × W × H):</p>
                <p className="text-sm text-gray-900">
                  {packaging.dimensions.length} × {packaging.dimensions.width} × {packaging.dimensions.height} {shippingSettings.dimensionUnit}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Weight:</p>
                <p className="text-sm text-gray-900">{packaging.weight} {shippingSettings.weightUnit}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Cost:</p>
                <p className="text-sm text-gray-900">₹{packaging.cost}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const tabs = [
    { id: 'zones', label: 'Shipping Zones', icon: MapPin },
    { id: 'general', label: 'General Settings', icon: Settings },
    { id: 'carriers', label: 'Carriers', icon: Truck },
    { id: 'packaging', label: 'Packaging', icon: Package }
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
              {saveStatus === 'success' ? 'Shipping settings saved successfully!' : 'Failed to save settings. Please try again.'}
            </p>
          </div>
        </div>
      )}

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
        {activeTab === 'zones' && renderShippingZones()}
        {activeTab === 'general' && renderGeneralSettings()}
        {activeTab === 'carriers' && renderCarriers()}
        {activeTab === 'packaging' && renderPackaging()}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Shipping Settings'}
        </button>
      </div>
    </div>
  );
};

export default ShippingSettings;