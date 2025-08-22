import React, { useState } from 'react';
import {
  Save,
  Bell,
  Mail,
  MessageSquare,
  Smartphone,
  Volume2,
  VolumeX,
  CheckCircle,
  AlertTriangle,
  Clock,
  Settings,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Info
} from 'lucide-react';

const NotificationSettings = () => {
  const [saveStatus, setSaveStatus] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const [emailNotifications, setEmailNotifications] = useState({
    newOrders: true,
    orderStatusUpdates: true,
    lowStockAlerts: true,
    newCustomerRegistrations: false,
    paymentReceived: true,
    paymentFailed: true,
    productReviews: false,
    systemUpdates: true,
    securityAlerts: true,
    marketingUpdates: false,
    weeklyReports: true,
    monthlyReports: true
  });

  const [smsNotifications, setSmsNotifications] = useState({
    criticalAlerts: true,
    orderConfirmations: false,
    paymentAlerts: true,
    securityAlerts: true,
    systemDowntime: true
  });

  const [pushNotifications, setPushNotifications] = useState({
    newOrders: true,
    urgentAlerts: true,
    lowStock: true,
    systemAlerts: true,
    customerMessages: false
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailFrequency: 'immediate',
    smsFrequency: 'immediate',
    quietHoursEnabled: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    weekendNotifications: false,
    notificationSound: true,
    desktopNotifications: true,
    mobileNotifications: true
  });

  const [customNotifications, setCustomNotifications] = useState([
    {
      id: 1,
      name: 'High Value Orders',
      description: 'Orders above ₹5000',
      condition: 'order_value > 5000',
      channels: ['email', 'push'],
      enabled: true
    },
    {
      id: 2,
      name: 'Prescription Orders',
      description: 'Orders containing prescription medicines',
      condition: 'has_prescription_items = true',
      channels: ['email', 'sms'],
      enabled: true
    },
    {
      id: 3,
      name: 'Bulk Orders',
      description: 'Orders with more than 10 items',
      condition: 'item_count > 10',
      channels: ['email'],
      enabled: false
    }
  ]);

  const handleEmailNotificationChange = (key) => {
    setEmailNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSmsNotificationChange = (key) => {
    setSmsNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePushNotificationChange = (key) => {
    setPushNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleNotificationSettingChange = (key, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleCustomNotificationToggle = (id) => {
    setCustomNotifications(prev =>
      prev.map(notification =>
        notification.id === id
          ? { ...notification, enabled: !notification.enabled }
          : notification
      )
    );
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

  const testNotification = (type) => {
    // Handle test notification
    console.log(`Testing ${type} notification`);
    alert(`Test ${type} notification sent!`);
  };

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
              {saveStatus === 'success' ? 'Notification settings saved successfully!' : 'Failed to save settings. Please try again.'}
            </p>
          </div>
        </div>
      )}

      {/* Email Notifications */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Email Notifications</h2>
              <p className="text-sm text-gray-500">Configure email notification preferences</p>
            </div>
          </div>
          <button
            onClick={() => testNotification('email')}
            className="px-3 py-1 text-sm border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Test Email
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Order Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">New Orders</p>
                  <p className="text-xs text-gray-500">When new orders are placed</p>
                </div>
                <button
                  onClick={() => handleEmailNotificationChange('newOrders')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailNotifications.newOrders ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailNotifications.newOrders ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Order Status Updates</p>
                  <p className="text-xs text-gray-500">When order status changes</p>
                </div>
                <button
                  onClick={() => handleEmailNotificationChange('orderStatusUpdates')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailNotifications.orderStatusUpdates ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailNotifications.orderStatusUpdates ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Inventory Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Low Stock Alerts</p>
                  <p className="text-xs text-gray-500">When products are running low</p>
                </div>
                <button
                  onClick={() => handleEmailNotificationChange('lowStockAlerts')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailNotifications.lowStockAlerts ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailNotifications.lowStockAlerts ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Customer Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">New Customer Registrations</p>
                  <p className="text-xs text-gray-500">When new customers sign up</p>
                </div>
                <button
                  onClick={() => handleEmailNotificationChange('newCustomerRegistrations')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailNotifications.newCustomerRegistrations ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailNotifications.newCustomerRegistrations ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Product Reviews</p>
                  <p className="text-xs text-gray-500">When customers leave reviews</p>
                </div>
                <button
                  onClick={() => handleEmailNotificationChange('productReviews')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailNotifications.productReviews ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailNotifications.productReviews ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Payment Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Payment Received</p>
                  <p className="text-xs text-gray-500">When payments are successful</p>
                </div>
                <button
                  onClick={() => handleEmailNotificationChange('paymentReceived')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailNotifications.paymentReceived ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailNotifications.paymentReceived ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Payment Failed</p>
                  <p className="text-xs text-gray-500">When payments fail</p>
                </div>
                <button
                  onClick={() => handleEmailNotificationChange('paymentFailed')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailNotifications.paymentFailed ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailNotifications.paymentFailed ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SMS Notifications */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">SMS Notifications</h2>
              <p className="text-sm text-gray-500">Configure SMS notification preferences</p>
            </div>
          </div>
          <button
            onClick={() => testNotification('SMS')}
            className="px-3 py-1 text-sm border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Test SMS
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Critical Alerts</p>
              <p className="text-xs text-gray-500">System failures, security breaches</p>
            </div>
            <button
              onClick={() => handleSmsNotificationChange('criticalAlerts')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                smsNotifications.criticalAlerts ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  smsNotifications.criticalAlerts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Payment Alerts</p>
              <p className="text-xs text-gray-500">High-value payments and failures</p>
            </div>
            <button
              onClick={() => handleSmsNotificationChange('paymentAlerts')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                smsNotifications.paymentAlerts ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  smsNotifications.paymentAlerts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Security Alerts</p>
              <p className="text-xs text-gray-500">Suspicious login attempts</p>
            </div>
            <button
              onClick={() => handleSmsNotificationChange('securityAlerts')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                smsNotifications.securityAlerts ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  smsNotifications.securityAlerts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Push Notifications */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Push Notifications</h2>
              <p className="text-sm text-gray-500">Configure browser and mobile push notifications</p>
            </div>
          </div>
          <button
            onClick={() => testNotification('push')}
            className="px-3 py-1 text-sm border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Test Push
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">New Orders</p>
              <p className="text-xs text-gray-500">Instant notifications for new orders</p>
            </div>
            <button
              onClick={() => handlePushNotificationChange('newOrders')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                pushNotifications.newOrders ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  pushNotifications.newOrders ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Urgent Alerts</p>
              <p className="text-xs text-gray-500">Critical system alerts</p>
            </div>
            <button
              onClick={() => handlePushNotificationChange('urgentAlerts')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                pushNotifications.urgentAlerts ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  pushNotifications.urgentAlerts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Low Stock</p>
              <p className="text-xs text-gray-500">When inventory is running low</p>
            </div>
            <button
              onClick={() => handlePushNotificationChange('lowStock')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                pushNotifications.lowStock ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  pushNotifications.lowStock ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Notification Settings</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Frequency</label>
            <select
              value={notificationSettings.emailFrequency}
              onChange={(e) => handleNotificationSettingChange('emailFrequency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="immediate">Immediate</option>
              <option value="hourly">Hourly Digest</option>
              <option value="daily">Daily Digest</option>
              <option value="weekly">Weekly Digest</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">SMS Frequency</label>
            <select
              value={notificationSettings.smsFrequency}
              onChange={(e) => handleNotificationSettingChange('smsFrequency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="immediate">Immediate</option>
              <option value="urgent_only">Urgent Only</option>
              <option value="daily">Daily Summary</option>
            </select>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Enable Quiet Hours</p>
              <p className="text-xs text-gray-500">Disable non-urgent notifications during specified hours</p>
            </div>
            <button
              onClick={() => handleNotificationSettingChange('quietHoursEnabled', !notificationSettings.quietHoursEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notificationSettings.quietHoursEnabled ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notificationSettings.quietHoursEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {notificationSettings.quietHoursEnabled && (
            <div className="grid grid-cols-2 gap-4 ml-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                <input
                  type="time"
                  value={notificationSettings.quietHoursStart}
                  onChange={(e) => handleNotificationSettingChange('quietHoursStart', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                <input
                  type="time"
                  value={notificationSettings.quietHoursEnd}
                  onChange={(e) => handleNotificationSettingChange('quietHoursEnd', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Weekend Notifications</p>
              <p className="text-xs text-gray-500">Receive notifications on weekends</p>
            </div>
            <button
              onClick={() => handleNotificationSettingChange('weekendNotifications', !notificationSettings.weekendNotifications)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notificationSettings.weekendNotifications ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notificationSettings.weekendNotifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Notification Sound</p>
              <p className="text-xs text-gray-500">Play sound for notifications</p>
            </div>
            <button
              onClick={() => handleNotificationSettingChange('notificationSound', !notificationSettings.notificationSound)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notificationSettings.notificationSound ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notificationSettings.notificationSound ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Custom Notifications */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Custom Notifications</h2>
          <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Add Custom Rule
          </button>
        </div>
        
        <div className="space-y-4">
          {customNotifications.map((notification) => (
            <div key={notification.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{notification.name}</h3>
                <p className="text-sm text-gray-500">{notification.description}</p>
                <div className="flex items-center space-x-2 mt-2">
                  {notification.channels.map((channel) => (
                    <span key={channel} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {channel}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleCustomNotificationToggle(notification.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notification.enabled ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notification.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <button className="text-gray-400 hover:text-gray-600">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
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
          {isSaving ? 'Saving...' : 'Save Notification Settings'}
        </button>
      </div>
    </div>
  );
};

export default NotificationSettings;