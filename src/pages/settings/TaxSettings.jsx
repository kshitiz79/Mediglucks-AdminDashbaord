import React, { useState } from 'react';
import {
  Save,
  Calculator,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertTriangle,
  FileText,
  Building,
  MapPin,
  Percent,
  Info,
  Download,
  Upload
} from 'lucide-react';

const TaxSettings = () => {
  const [saveStatus, setSaveStatus] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('gst');

  const [gstSettings, setGstSettings] = useState({
    enableGST: true,
    gstNumber: '27AAAAA0000A1Z5',
    businessName: 'Medi Glucks Private Limited',
    businessAddress: '123 Medical Street, Healthcare District, Mumbai, Maharashtra 400001',
    businessType: 'private_limited',
    compositeScheme: false,
    reverseCharge: false,
    includeGSTInPrice: false
  });

  const [taxRates, setTaxRates] = useState([
    {
      id: 1,
      name: 'Medicines - Essential',
      category: 'Healthcare',
      subcategory: 'Medicines',
      gstRate: 5,
      cgst: 2.5,
      sgst: 2.5,
      igst: 5,
      cess: 0,
      enabled: true,
      description: 'Essential medicines and life-saving drugs'
    },
    {
      id: 2,
      name: 'Medicines - Non-Essential',
      category: 'Healthcare',
      subcategory: 'Medicines',
      gstRate: 12,
      cgst: 6,
      sgst: 6,
      igst: 12,
      cess: 0,
      enabled: true,
      description: 'Non-essential medicines and supplements'
    },
    {
      id: 3,
      name: 'Medical Devices',
      category: 'Healthcare',
      subcategory: 'Medical Devices',
      gstRate: 12,
      cgst: 6,
      sgst: 6,
      igst: 12,
      cess: 0,
      enabled: true,
      description: 'Medical equipment and devices'
    },
    {
      id: 4,
      name: 'Personal Care Products',
      category: 'Personal Care',
      subcategory: 'All',
      gstRate: 18,
      cgst: 9,
      sgst: 9,
      igst: 18,
      cess: 0,
      enabled: true,
      description: 'Cosmetics, skincare, and personal care items'
    },
    {
      id: 5,
      name: 'Wellness Products',
      category: 'Wellness',
      subcategory: 'All',
      gstRate: 12,
      cgst: 6,
      sgst: 6,
      igst: 12,
      cess: 0,
      enabled: true,
      description: 'Fitness supplements and wellness products'
    }
  ]);

  const [taxExemptions, setTaxExemptions] = useState([
    {
      id: 1,
      name: 'Life Saving Drugs',
      products: ['Insulin', 'Cancer medicines', 'HIV medicines'],
      exemptionType: 'full',
      validUntil: '2024-12-31',
      enabled: true
    },
    {
      id: 2,
      name: 'Government Schemes',
      products: ['Jan Aushadhi medicines'],
      exemptionType: 'partial',
      discountPercent: 50,
      validUntil: '2024-12-31',
      enabled: true
    }
  ]);

  const [stateSettings, setStateSettings] = useState([
    {
      state: 'Maharashtra',
      stateCode: '27',
      cgstRate: 'Variable',
      sgstRate: 'Variable',
      vatRate: 0,
      enabled: true
    },
    {
      state: 'Delhi',
      stateCode: '07',
      cgstRate: 'Variable',
      sgstRate: 'Variable',
      vatRate: 0,
      enabled: true
    },
    {
      state: 'Karnataka',
      stateCode: '29',
      cgstRate: 'Variable',
      sgstRate: 'Variable',
      vatRate: 0,
      enabled: true
    }
  ]);

  const businessTypes = [
    { value: 'private_limited', label: 'Private Limited Company' },
    { value: 'public_limited', label: 'Public Limited Company' },
    { value: 'partnership', label: 'Partnership Firm' },
    { value: 'proprietorship', label: 'Sole Proprietorship' },
    { value: 'llp', label: 'Limited Liability Partnership' }
  ];

  const handleGstSettingChange = (key, value) => {
    setGstSettings(prev => ({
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

  const toggleTaxRate = (taxId) => {
    setTaxRates(prev =>
      prev.map(tax =>
        tax.id === taxId
          ? { ...tax, enabled: !tax.enabled }
          : tax
      )
    );
  };

  const toggleTaxExemption = (exemptionId) => {
    setTaxExemptions(prev =>
      prev.map(exemption =>
        exemption.id === exemptionId
          ? { ...exemption, enabled: !exemption.enabled }
          : exemption
      )
    );
  };

  const renderGSTSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">GST Configuration</h3>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Enable GST</p>
              <p className="text-sm text-gray-500">Apply GST to all applicable products</p>
            </div>
            <button
              onClick={() => handleGstSettingChange('enableGST', !gstSettings.enableGST)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                gstSettings.enableGST ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  gstSettings.enableGST ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {gstSettings.enableGST && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">GST Number (GSTIN)</label>
                  <input
                    type="text"
                    value={gstSettings.gstNumber}
                    onChange={(e) => handleGstSettingChange('gstNumber', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="27AAAAA0000A1Z5"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
                  <select
                    value={gstSettings.businessType}
                    onChange={(e) => handleGstSettingChange('businessType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {businessTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                <input
                  type="text"
                  value={gstSettings.businessName}
                  onChange={(e) => handleGstSettingChange('businessName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Address</label>
                <textarea
                  value={gstSettings.businessAddress}
                  onChange={(e) => handleGstSettingChange('businessAddress', e.target.value)}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Composition Scheme</p>
                    <p className="text-sm text-gray-500">Applicable for small businesses with turnover less than ₹1.5 crores</p>
                  </div>
                  <button
                    onClick={() => handleGstSettingChange('compositeScheme', !gstSettings.compositeScheme)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      gstSettings.compositeScheme ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        gstSettings.compositeScheme ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Reverse Charge Mechanism</p>
                    <p className="text-sm text-gray-500">Applicable for specific categories of goods and services</p>
                  </div>
                  <button
                    onClick={() => handleGstSettingChange('reverseCharge', !gstSettings.reverseCharge)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      gstSettings.reverseCharge ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        gstSettings.reverseCharge ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Include GST in Product Price</p>
                    <p className="text-sm text-gray-500">Show prices inclusive of GST to customers</p>
                  </div>
                  <button
                    onClick={() => handleGstSettingChange('includeGSTInPrice', !gstSettings.includeGSTInPrice)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      gstSettings.includeGSTInPrice ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        gstSettings.includeGSTInPrice ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-blue-800">GST Information</h3>
            <ul className="text-sm text-blue-700 mt-1 space-y-1">
              <li>• CGST and SGST are applicable for intra-state transactions</li>
              <li>• IGST is applicable for inter-state transactions</li>
              <li>• Essential medicines have lower GST rates (5% or exempt)</li>
              <li>• Medical devices and equipment typically have 12% GST</li>
              <li>• Personal care products usually have 18% GST</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTaxRates = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Tax Rates by Category</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Tax Rate
        </button>
      </div>

      <div className="space-y-4">
        {taxRates.map((tax) => (
          <div key={tax.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-lg font-medium text-gray-900">{tax.name}</h4>
                <p className="text-sm text-gray-500">{tax.description}</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => toggleTaxRate(tax.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    tax.enabled ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      tax.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 text-red-400 hover:text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Total GST</p>
                <p className="text-lg font-semibold text-gray-900">{tax.gstRate}%</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">CGST</p>
                <p className="text-lg font-semibold text-gray-900">{tax.cgst}%</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">SGST</p>
                <p className="text-lg font-semibold text-gray-900">{tax.sgst}%</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">IGST</p>
                <p className="text-lg font-semibold text-gray-900">{tax.igst}%</p>
              </div>
            </div>
            
            <div className="mt-4 flex items-center space-x-4 text-sm text-gray-600">
              <span>Category: {tax.category}</span>
              <span>•</span>
              <span>Subcategory: {tax.subcategory}</span>
              {tax.cess > 0 && (
                <>
                  <span>•</span>
                  <span>Cess: {tax.cess}%</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTaxExemptions = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Tax Exemptions</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Exemption
        </button>
      </div>

      <div className="space-y-4">
        {taxExemptions.map((exemption) => (
          <div key={exemption.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-lg font-medium text-gray-900">{exemption.name}</h4>
                <p className="text-sm text-gray-500">
                  {exemption.exemptionType === 'full' ? 'Full exemption' : `${exemption.discountPercent}% discount`}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  exemption.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {exemption.enabled ? 'Active' : 'Inactive'}
                </span>
                <button
                  onClick={() => toggleTaxExemption(exemption.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    exemption.enabled ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      exemption.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-2">Applicable Products:</p>
                <div className="flex flex-wrap gap-2">
                  {exemption.products.map((product, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {product}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>Valid until: {new Date(exemption.validUntil).toLocaleDateString()}</span>
                <span>•</span>
                <span>Type: {exemption.exemptionType === 'full' ? 'Full Exemption' : 'Partial Exemption'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStateSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">State-wise Tax Settings</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add State
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  State
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  State Code
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CGST Rate
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  SGST Rate
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  VAT Rate
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stateSettings.map((state, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{state.state}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {state.stateCode}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {state.cgstRate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {state.sgstRate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {state.vatRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      state.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {state.enabled ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-700">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Tax Reports & Compliance</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">GSTR-1</h4>
              <p className="text-sm text-gray-500">Outward supplies</p>
            </div>
          </div>
          <div className="space-y-2">
            <button className="w-full px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              <Download className="w-4 h-4 mr-2 inline" />
              Download Report
            </button>
            <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              <Upload className="w-4 h-4 mr-2 inline" />
              File Return
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">GSTR-3B</h4>
              <p className="text-sm text-gray-500">Monthly summary</p>
            </div>
          </div>
          <div className="space-y-2">
            <button className="w-full px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              <Download className="w-4 h-4 mr-2 inline" />
              Download Report
            </button>
            <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              <Upload className="w-4 h-4 mr-2 inline" />
              File Return
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calculator className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Tax Summary</h4>
              <p className="text-sm text-gray-500">Monthly overview</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Tax Collected:</span>
              <span className="font-semibold text-gray-900">₹45,230</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">CGST:</span>
              <span className="font-semibold text-gray-900">₹22,615</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">SGST:</span>
              <span className="font-semibold text-gray-900">₹22,615</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-yellow-800">Compliance Reminder</h3>
            <p className="text-sm text-yellow-700 mt-1">
              GSTR-3B for February 2024 is due on March 20, 2024. Please ensure timely filing to avoid penalties.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'gst', label: 'GST Settings', icon: Building },
    { id: 'rates', label: 'Tax Rates', icon: Percent },
    { id: 'exemptions', label: 'Exemptions', icon: CheckCircle },
    { id: 'states', label: 'State Settings', icon: MapPin },
    { id: 'reports', label: 'Reports', icon: FileText }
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
              {saveStatus === 'success' ? 'Tax settings saved successfully!' : 'Failed to save settings. Please try again.'}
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
        {activeTab === 'gst' && renderGSTSettings()}
        {activeTab === 'rates' && renderTaxRates()}
        {activeTab === 'exemptions' && renderTaxExemptions()}
        {activeTab === 'states' && renderStateSettings()}
        {activeTab === 'reports' && renderReports()}
      </div>

      {/* Save Button */}
      {activeTab !== 'reports' && (
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save Tax Settings'}
          </button>
        </div>
      )}
    </div>
  );
};

export default TaxSettings;