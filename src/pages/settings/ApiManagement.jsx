import React, { useState } from 'react';
import {
  Save,
  Key,
  Plus,
  Copy,
  Eye,
  EyeOff,
  Trash2,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Activity,
  Globe,
  Shield,
  Clock,
  BarChart3,
  Settings,
  Code,
  Database,
  Zap,
  Link,
  Info
} from 'lucide-react';

const ApiManagement = () => {
  const [saveStatus, setSaveStatus] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('keys');
  const [showApiKey, setShowApiKey] = useState({});

  const [apiKeys, setApiKeys] = useState([
    {
      id: 1,
      name: 'Production API Key',
      key: 'mg_live_sk_1234567890abcdef',
      type: 'live',
      permissions: ['read', 'write', 'delete'],
      lastUsed: '2024-02-20T14:25:00Z',
      requests: 15420,
      status: 'active',
      createdAt: '2024-01-15T10:00:00Z',
      expiresAt: '2024-12-31T23:59:59Z'
    },
    {
      id: 2,
      name: 'Development API Key',
      key: 'mg_test_sk_abcdef1234567890',
      type: 'test',
      permissions: ['read', 'write'],
      lastUsed: '2024-02-20T12:15:00Z',
      requests: 8750,
      status: 'active',
      createdAt: '2024-01-20T15:30:00Z',
      expiresAt: '2024-06-30T23:59:59Z'
    },
    {
      id: 3,
      name: 'Mobile App API Key',
      key: 'mg_live_sk_fedcba0987654321',
      type: 'live',
      permissions: ['read'],
      lastUsed: '2024-02-19T18:45:00Z',
      requests: 25680,
      status: 'active',
      createdAt: '2024-02-01T09:00:00Z',
      expiresAt: '2025-02-01T09:00:00Z'
    },
    {
      id: 4,
      name: 'Legacy Integration',
      key: 'mg_live_sk_legacy123456789',
      type: 'live',
      permissions: ['read', 'write'],
      lastUsed: '2024-01-15T10:30:00Z',
      requests: 2340,
      status: 'inactive',
      createdAt: '2023-12-01T12:00:00Z',
      expiresAt: '2024-03-01T12:00:00Z'
    }
  ]);

  const [webhooks, setWebhooks] = useState([
    {
      id: 1,
      name: 'Order Status Updates',
      url: 'https://api.mediglucks.com/webhooks/orders',
      events: ['order.created', 'order.updated', 'order.completed'],
      status: 'active',
      lastTriggered: '2024-02-20T14:25:00Z',
      successRate: 98.5,
      totalCalls: 1250
    },
    {
      id: 2,
      name: 'Payment Notifications',
      url: 'https://api.mediglucks.com/webhooks/payments',
      events: ['payment.success', 'payment.failed'],
      status: 'active',
      lastTriggered: '2024-02-20T13:15:00Z',
      successRate: 99.2,
      totalCalls: 890
    },
    {
      id: 3,
      name: 'Inventory Alerts',
      url: 'https://api.mediglucks.com/webhooks/inventory',
      events: ['inventory.low_stock', 'inventory.out_of_stock'],
      status: 'inactive',
      lastTriggered: '2024-02-18T09:30:00Z',
      successRate: 95.8,
      totalCalls: 340
    }
  ]);

  const [apiSettings, setApiSettings] = useState({
    rateLimitEnabled: true,
    rateLimitRequests: 1000,
    rateLimitWindow: 'hour',
    enableCors: true,
    corsOrigins: 'https://mediglucks.com, https://app.mediglucks.com',
    enableLogging: true,
    logLevel: 'info',
    enableAuthentication: true,
    authMethod: 'api_key',
    enableWebhooks: true,
    webhookRetries: 3,
    webhookTimeout: 30
  });

  const [apiStats] = useState({
    totalRequests: 125430,
    successfulRequests: 123890,
    failedRequests: 1540,
    averageResponseTime: 245,
    uptime: 99.8,
    topEndpoints: [
      { endpoint: '/api/v1/products', requests: 45230, percentage: 36.1 },
      { endpoint: '/api/v1/orders', requests: 32150, percentage: 25.6 },
      { endpoint: '/api/v1/customers', requests: 18940, percentage: 15.1 },
      { endpoint: '/api/v1/inventory', requests: 12560, percentage: 10.0 },
      { endpoint: '/api/v1/payments', requests: 8750, percentage: 7.0 }
    ]
  });

  const handleApiSettingChange = (key, value) => {
    setApiSettings(prev => ({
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

  const toggleApiKeyVisibility = (keyId) => {
    setShowApiKey(prev => ({
      ...prev,
      [keyId]: !prev[keyId]
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Show toast notification
    alert('API key copied to clipboard!');
  };

  const revokeApiKey = (keyId) => {
    setApiKeys(prev =>
      prev.map(key =>
        key.id === keyId
          ? { ...key, status: 'revoked' }
          : key
      )
    );
  };

  const toggleWebhook = (webhookId) => {
    setWebhooks(prev =>
      prev.map(webhook =>
        webhook.id === webhookId
          ? { ...webhook, status: webhook.status === 'active' ? 'inactive' : 'active' }
          : webhook
      )
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      revoked: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const renderApiKeys = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">API Keys</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Generate New Key
        </button>
      </div>

      <div className="space-y-4">
        {apiKeys.map((apiKey) => (
          <div key={apiKey.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-lg font-medium text-gray-900">{apiKey.name}</h4>
                <div className="flex items-center space-x-3 mt-1">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(apiKey.status)}`}>
                    {apiKey.status}
                  </span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    apiKey.type === 'live' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {apiKey.type}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => copyToClipboard(apiKey.key)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Copy API Key"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => revokeApiKey(apiKey.id)}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                  title="Revoke Key"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
              <div className="flex items-center space-x-2">
                <input
                  type={showApiKey[apiKey.id] ? 'text' : 'password'}
                  value={apiKey.key}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 font-mono text-sm"
                />
                <button
                  onClick={() => toggleApiKeyVisibility(apiKey.id)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {showApiKey[apiKey.id] ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Permissions</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {apiKey.permissions.map((permission, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {permission}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Total Requests</p>
                <p className="text-lg font-semibold text-gray-900">{apiKey.requests.toLocaleString()}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Last Used</p>
                <p className="text-sm text-gray-900">{formatDate(apiKey.lastUsed)}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Expires</p>
                <p className="text-sm text-gray-900">{formatDate(apiKey.expiresAt)}</p>
              </div>
            </div>

            <div className="text-xs text-gray-500">
              Created: {formatDate(apiKey.createdAt)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderWebhooks = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Webhooks</h3>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Add Webhook
        </button>
      </div>

      <div className="space-y-4">
        {webhooks.map((webhook) => (
          <div key={webhook.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-lg font-medium text-gray-900">{webhook.name}</h4>
                <p className="text-sm text-gray-500">{webhook.url}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(webhook.status)}`}>
                  {webhook.status}
                </span>
                <button
                  onClick={() => toggleWebhook(webhook.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    webhook.status === 'active' ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      webhook.status === 'active' ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-600">Events</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {webhook.events.map((event, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {event}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-lg font-semibold text-green-600">{webhook.successRate}%</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Total Calls</p>
                <p className="text-lg font-semibold text-gray-900">{webhook.totalCalls.toLocaleString()}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Last Triggered</p>
                <p className="text-sm text-gray-900">{formatDate(webhook.lastTriggered)}</p>
              </div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button className="px-3 py-1 text-sm border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                Test Webhook
              </button>
              <button className="px-3 py-1 text-sm border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                View Logs
              </button>
              <button className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">API Configuration</h3>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Enable Rate Limiting</p>
              <p className="text-sm text-gray-500">Limit the number of API requests per time window</p>
            </div>
            <button
              onClick={() => handleApiSettingChange('rateLimitEnabled', !apiSettings.rateLimitEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                apiSettings.rateLimitEnabled ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  apiSettings.rateLimitEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {apiSettings.rateLimitEnabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ml-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Requests Limit</label>
                <input
                  type="number"
                  value={apiSettings.rateLimitRequests}
                  onChange={(e) => handleApiSettingChange('rateLimitRequests', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time Window</label>
                <select
                  value={apiSettings.rateLimitWindow}
                  onChange={(e) => handleApiSettingChange('rateLimitWindow', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="minute">Per Minute</option>
                  <option value="hour">Per Hour</option>
                  <option value="day">Per Day</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Enable CORS</p>
              <p className="text-sm text-gray-500">Allow cross-origin requests from specified domains</p>
            </div>
            <button
              onClick={() => handleApiSettingChange('enableCors', !apiSettings.enableCors)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                apiSettings.enableCors ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  apiSettings.enableCors ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {apiSettings.enableCors && (
            <div className="ml-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Allowed Origins</label>
              <textarea
                value={apiSettings.corsOrigins}
                onChange={(e) => handleApiSettingChange('corsOrigins', e.target.value)}
                rows="3"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com, https://app.example.com"
              />
              <p className="text-xs text-gray-500 mt-1">Separate multiple origins with commas</p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Enable API Logging</p>
              <p className="text-sm text-gray-500">Log API requests and responses for debugging</p>
            </div>
            <button
              onClick={() => handleApiSettingChange('enableLogging', !apiSettings.enableLogging)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                apiSettings.enableLogging ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  apiSettings.enableLogging ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {apiSettings.enableLogging && (
            <div className="ml-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Log Level</label>
              <select
                value={apiSettings.logLevel}
                onChange={(e) => handleApiSettingChange('logLevel', e.target.value)}
                className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="error">Error</option>
                <option value="warn">Warning</option>
                <option value="info">Info</option>
                <option value="debug">Debug</option>
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Authentication Method</label>
              <select
                value={apiSettings.authMethod}
                onChange={(e) => handleApiSettingChange('authMethod', e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="api_key">API Key</option>
                <option value="oauth">OAuth 2.0</option>
                <option value="jwt">JWT Token</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Webhook Timeout (seconds)</label>
              <input
                type="number"
                value={apiSettings.webhookTimeout}
                onChange={(e) => handleApiSettingChange('webhookTimeout', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">API Analytics</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Requests</p>
              <p className="text-2xl font-bold text-gray-900">{apiStats.totalRequests.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-green-600">
                {((apiStats.successfulRequests / apiStats.totalRequests) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
              <p className="text-2xl font-bold text-gray-900">{apiStats.averageResponseTime}ms</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Uptime</p>
              <p className="text-2xl font-bold text-green-600">{apiStats.uptime}%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Top API Endpoints</h4>
        <div className="space-y-4">
          {apiStats.topEndpoints.map((endpoint, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{endpoint.endpoint}</p>
                  <p className="text-sm text-gray-500">{endpoint.requests.toLocaleString()} requests</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-blue-500"
                    style={{ width: `${endpoint.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900">{endpoint.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Request Status Distribution</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Successful (2xx)</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{apiStats.successfulRequests.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Failed (4xx/5xx)</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{apiStats.failedRequests.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-700">API key "Production API Key" used</span>
              <span className="text-xs text-gray-500">2 min ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Webhook "Order Status Updates" triggered</span>
              <span className="text-xs text-gray-500">5 min ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Rate limit warning for API key</span>
              <span className="text-xs text-gray-500">15 min ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDocumentation = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">API Documentation</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">API Reference</h4>
              <p className="text-sm text-gray-500">Complete API documentation</p>
            </div>
          </div>
          <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            View Documentation
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Quick Start Guide</h4>
              <p className="text-sm text-gray-500">Get started with our API</p>
            </div>
          </div>
          <button className="w-full px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
            View Guide
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">SDKs & Libraries</h4>
              <p className="text-sm text-gray-500">Official SDKs and code samples</p>
            </div>
          </div>
          <button className="w-full px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
            Download SDKs
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">API Endpoints Overview</h4>
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium text-gray-900">Products API</h5>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                GET, POST, PUT, DELETE
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Manage products, inventory, and categories</p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">https://api.mediglucks.com/v1/products</code>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium text-gray-900">Orders API</h5>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                GET, POST, PUT
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Create and manage customer orders</p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">https://api.mediglucks.com/v1/orders</code>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium text-gray-900">Customers API</h5>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                GET, POST, PUT
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Manage customer accounts and profiles</p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">https://api.mediglucks.com/v1/customers</code>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-blue-800">API Best Practices</h3>
            <ul className="text-sm text-blue-700 mt-1 space-y-1">
              <li>• Always use HTTPS for API requests</li>
              <li>• Include proper error handling in your applications</li>
              <li>• Implement exponential backoff for retries</li>
              <li>• Use webhooks for real-time updates instead of polling</li>
              <li>• Keep your API keys secure and rotate them regularly</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'keys', label: 'API Keys', icon: Key },
    { id: 'webhooks', label: 'Webhooks', icon: Link },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'docs', label: 'Documentation', icon: Code }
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
              {saveStatus === 'success' ? 'API settings saved successfully!' : 'Failed to save settings. Please try again.'}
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
        {activeTab === 'keys' && renderApiKeys()}
        {activeTab === 'webhooks' && renderWebhooks()}
        {activeTab === 'settings' && renderSettings()}
        {activeTab === 'analytics' && renderAnalytics()}
        {activeTab === 'docs' && renderDocumentation()}
      </div>

      {/* Save Button */}
      {(activeTab === 'settings') && (
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save API Settings'}
          </button>
        </div>
      )}
    </div>
  );
};

export default ApiManagement;