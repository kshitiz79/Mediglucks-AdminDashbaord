import React, { useState } from 'react';
import {
  RefreshCw,
  Download,
  Settings,
  Plus,
  Eye,
  Edit,
  MoreVertical,
  CreditCard,
  Smartphone,
  Building,
  Wallet,
  Globe,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
  Activity,
  BarChart3,
  Shield,
  Lock,
  Key,
  Server,
  Zap,
  Link,
  Code,
  Database,
  Monitor,
  Wifi,
  WifiOff
} from 'lucide-react';

// Import reusable components
import PageHeader from '../../components/common/PageHeader';
import StatsCard from '../../components/common/StatsCard';
import StatusBadge from '../../components/common/StatusBadge';
import ActionButton from '../../components/common/ActionButton';
import TabNavigation from '../../components/common/TabNavigation';

const PaymentGateway = () => {
  const [activeTab, setActiveTab] = useState('gateways');

  // Sample payment gateways data
  const [gateways] = useState([
    {
      id: 1,
      name: 'Razorpay',
      provider: 'Razorpay',
      type: 'full_stack',
      status: 'active',
      environment: 'production',
      logo: '/images/razorpay-logo.png',
      supportedMethods: ['credit_card', 'debit_card', 'upi', 'net_banking', 'wallet'],
      currencies: ['INR'],
      countries: ['India'],
      fees: {
        creditCard: { percentage: 2.0, fixed: 0 },
        debitCard: { percentage: 1.0, fixed: 0 },
        upi: { percentage: 0.0, fixed: 0 },
        netBanking: { percentage: 1.5, fixed: 0 },
        wallet: { percentage: 1.5, fixed: 0 }
      },
      limits: {
        min: 1,
        max: 1000000,
        daily: 5000000
      },
      apiCredentials: {
        keyId: 'rzp_live_xxxxxxxxxx',
        keySecret: '••••••••••••••••',
        webhookSecret: '••••••••••••••••'
      },
      webhookUrl: 'https://api.mediglucks.com/webhooks/razorpay',
      settlementTime: '2-3 business days',
      uptime: 99.9,
      lastHealthCheck: '2024-06-20T16:45:00Z',
      monthlyVolume: 2500000,
      monthlyTransactions: 3500,
      successRate: 96.5,
      avgResponseTime: 1.2,
      features: ['instant_refunds', 'recurring_payments', 'smart_routing', 'fraud_detection'],
      integrationDate: '2023-01-15T00:00:00Z',
      lastUpdated: '2024-06-15T10:30:00Z'
    },
    {
      id: 2,
      name: 'PayU',
      provider: 'PayU',
      type: 'payment_gateway',
      status: 'active',
      environment: 'production',
      logo: '/images/payu-logo.png',
      supportedMethods: ['credit_card', 'debit_card', 'net_banking', 'upi'],
      currencies: ['INR'],
      countries: ['India'],
      fees: {
        creditCard: { percentage: 2.3, fixed: 0 },
        debitCard: { percentage: 1.2, fixed: 0 },
        upi: { percentage: 0.5, fixed: 0 },
        netBanking: { percentage: 1.8, fixed: 0 }
      },
      limits: {
        min: 1,
        max: 500000,
        daily: 2000000
      },
      apiCredentials: {
        merchantId: 'MEDIGLUCKS',
        merchantKey: '••••••••••••••••',
        salt: '••••••••••••••••'
      },
      webhookUrl: 'https://api.mediglucks.com/webhooks/payu',
      settlementTime: '3-5 business days',
      uptime: 99.5,
      lastHealthCheck: '2024-06-20T16:40:00Z',
      monthlyVolume: 1200000,
      monthlyTransactions: 1800,
      successRate: 94.2,
      avgResponseTime: 1.8,
      features: ['emi_options', 'saved_cards', 'tokenization'],
      integrationDate: '2023-03-20T00:00:00Z',
      lastUpdated: '2024-06-10T14:20:00Z'
    },
    {
      id: 3,
      name: 'Paytm',
      provider: 'Paytm',
      type: 'wallet',
      status: 'active',
      environment: 'production',
      logo: '/images/paytm-logo.png',
      supportedMethods: ['wallet', 'upi'],
      currencies: ['INR'],
      countries: ['India'],
      fees: {
        wallet: { percentage: 1.0, fixed: 0 },
        upi: { percentage: 0.0, fixed: 0 }
      },
      limits: {
        min: 1,
        max: 100000,
        daily: 1000000
      },
      apiCredentials: {
        merchantId: 'MEDIGLUCKS_PAYTM',
        merchantKey: '••••••••••••••••',
        website: 'WEBSTAGING'
      },
      webhookUrl: 'https://api.mediglucks.com/webhooks/paytm',
      settlementTime: '1-2 business days',
      uptime: 99.7,
      lastHealthCheck: '2024-06-20T16:50:00Z',
      monthlyVolume: 800000,
      monthlyTransactions: 2200,
      successRate: 97.8,
      avgResponseTime: 0.9,
      features: ['instant_settlement', 'qr_payments', 'subscription'],
      integrationDate: '2023-05-10T00:00:00Z',
      lastUpdated: '2024-06-05T09:15:00Z'
    },
    {
      id: 4,
      name: 'Stripe',
      provider: 'Stripe',
      type: 'full_stack',
      status: 'inactive',
      environment: 'sandbox',
      logo: '/images/stripe-logo.png',
      supportedMethods: ['credit_card', 'debit_card'],
      currencies: ['INR', 'USD'],
      countries: ['India', 'Global'],
      fees: {
        creditCard: { percentage: 2.9, fixed: 30 },
        debitCard: { percentage: 2.9, fixed: 30 }
      },
      limits: {
        min: 50,
        max: 2000000,
        daily: 10000000
      },
      apiCredentials: {
        publishableKey: 'pk_test_xxxxxxxxxx',
        secretKey: '••••••••••••••••',
        webhookSecret: '••••••••••••••••'
      },
      webhookUrl: 'https://api.mediglucks.com/webhooks/stripe',
      settlementTime: '2-7 business days',
      uptime: 99.95,
      lastHealthCheck: '2024-06-20T16:35:00Z',
      monthlyVolume: 0,
      monthlyTransactions: 0,
      successRate: 0,
      avgResponseTime: 0.8,
      features: ['global_payments', 'subscriptions', 'marketplace', 'connect'],
      integrationDate: '2024-01-20T00:00:00Z',
      lastUpdated: '2024-06-01T11:45:00Z'
    }
  ]);

  const [webhooks] = useState([
    {
      id: 1,
      gatewayId: 1,
      gatewayName: 'Razorpay',
      event: 'payment.captured',
      url: 'https://api.mediglucks.com/webhooks/razorpay',
      status: 'active',
      lastTriggered: '2024-06-20T16:30:00Z',
      successRate: 99.2,
      totalEvents: 3500,
      failedEvents: 28,
      retryCount: 3,
      timeout: 30
    },
    {
      id: 2,
      gatewayId: 1,
      gatewayName: 'Razorpay',
      event: 'payment.failed',
      url: 'https://api.mediglucks.com/webhooks/razorpay',
      status: 'active',
      lastTriggered: '2024-06-20T15:45:00Z',
      successRate: 98.8,
      totalEvents: 180,
      failedEvents: 2,
      retryCount: 3,
      timeout: 30
    },
    {
      id: 3,
      gatewayId: 2,
      gatewayName: 'PayU',
      event: 'payment_status',
      url: 'https://api.mediglucks.com/webhooks/payu',
      status: 'active',
      lastTriggered: '2024-06-20T14:20:00Z',
      successRate: 97.5,
      totalEvents: 1800,
      failedEvents: 45,
      retryCount: 2,
      timeout: 25
    }
  ]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getGatewayStats = () => {
    const activeGateways = gateways.filter(g => g.status === 'active').length;
    const totalVolume = gateways.reduce((sum, g) => sum + g.monthlyVolume, 0);
    const totalTransactions = gateways.reduce((sum, g) => sum + g.monthlyTransactions, 0);
    const avgSuccessRate = gateways.reduce((sum, g) => sum + g.successRate, 0) / gateways.length;
    const avgUptime = gateways.reduce((sum, g) => sum + g.uptime, 0) / gateways.length;
    const avgResponseTime = gateways.reduce((sum, g) => sum + g.avgResponseTime, 0) / gateways.length;
    
    return { activeGateways, totalVolume, totalTransactions, avgSuccessRate, avgUptime, avgResponseTime };
  };

  const stats = getGatewayStats();

  const headerActions = [
    { icon: RefreshCw, label: 'Refresh', onClick: () => {} },
    { icon: Download, label: 'Export Config', onClick: () => {} },
    { icon: Settings, label: 'Global Settings', onClick: () => {} },
    { icon: Plus, label: 'Add Gateway', onClick: () => {}, variant: 'primary' }
  ];

  const tabs = [
    { id: 'gateways', label: 'Payment Gateways', icon: CreditCard, count: gateways.length },
    { id: 'webhooks', label: 'Webhooks', icon: Link, count: webhooks.length },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getMethodIcon = (method) => {
    const icons = {
      credit_card: CreditCard,
      debit_card: CreditCard,
      upi: Smartphone,
      net_banking: Building,
      wallet: Wallet
    };
    return icons[method] || CreditCard;
  };

  const renderGatewaysTab = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        {gateways.map((gateway) => (
          <div key={gateway.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start space-x-4">
                <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                  gateway.status === 'active' ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  <CreditCard className={`w-8 h-8 ${
                    gateway.status === 'active' ? 'text-green-600' : 'text-gray-600'
                  }`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{gateway.name}</h3>
                    <StatusBadge status={gateway.status} />
                    <StatusBadge status={gateway.environment} variant="priority" />
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {gateway.type.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-2">Performance</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Success Rate:</span>
                          <span className="font-medium text-green-600">{gateway.successRate}%</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Uptime:</span>
                          <span className="font-medium text-blue-600">{gateway.uptime}%</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Response Time:</span>
                          <span className="font-medium">{gateway.avgResponseTime}s</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Settlement:</span>
                          <span className="font-medium">{gateway.settlementTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-2">Monthly Volume</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Amount:</span>
                          <span className="font-medium text-green-600">{formatCurrency(gateway.monthlyVolume)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Transactions:</span>
                          <span className="font-medium">{gateway.monthlyTransactions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Avg Ticket:</span>
                          <span className="font-medium">{formatCurrency(gateway.monthlyVolume / gateway.monthlyTransactions || 0)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-2">Limits & Fees</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Min Amount:</span>
                          <span className="font-medium">{formatCurrency(gateway.limits.min)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Max Amount:</span>
                          <span className="font-medium">{formatCurrency(gateway.limits.max)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Daily Limit:</span>
                          <span className="font-medium">{formatCurrency(gateway.limits.daily)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Card Fee:</span>
                          <span className="font-medium">{gateway.fees.creditCard?.percentage || 0}%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-2">Integration</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Integrated:</span>
                          <span className="font-medium">{formatDate(gateway.integrationDate)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Last Updated:</span>
                          <span className="font-medium">{formatDate(gateway.lastUpdated)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Health Check:</span>
                          <span className="font-medium text-green-600">{formatDate(gateway.lastHealthCheck)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-xs text-gray-600 mb-2">Supported Payment Methods</p>
                    <div className="flex flex-wrap gap-2">
                      {gateway.supportedMethods.map((method, index) => {
                        const MethodIcon = getMethodIcon(method);
                        return (
                          <div key={index} className="flex items-center space-x-1 px-2 py-1 bg-blue-50 rounded-lg">
                            <MethodIcon className="w-3 h-3 text-blue-600" />
                            <span className="text-xs text-blue-800">{method.replace('_', ' ')}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-xs text-gray-600 mb-2">Features</p>
                    <div className="flex flex-wrap gap-1">
                      {gateway.features.map((feature, index) => (
                        <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {feature.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-2">
                      <Key className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm font-medium text-yellow-800">API Configuration</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      {Object.entries(gateway.apiCredentials).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-yellow-700">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                          <span className="font-mono text-yellow-800">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {gateway.status === 'active' ? (
                  <ActionButton icon={WifiOff} onClick={() => {}} title="Disable Gateway" variant="warning" />
                ) : (
                  <ActionButton icon={Wifi} onClick={() => {}} title="Enable Gateway" variant="success" />
                )}
                <ActionButton icon={Eye} onClick={() => {}} title="View Details" variant="primary" />
                <ActionButton icon={Edit} onClick={() => {}} title="Edit Configuration" variant="info" />
                <ActionButton icon={Monitor} onClick={() => {}} title="Test Connection" variant="success" />
                <ActionButton icon={MoreVertical} onClick={() => {}} title="More Actions" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderWebhooksTab = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        {webhooks.map((webhook) => (
          <div key={webhook.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  webhook.status === 'active' ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  <Link className={`w-6 h-6 ${
                    webhook.status === 'active' ? 'text-green-600' : 'text-gray-600'
                  }`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{webhook.gatewayName}</h3>
                    <StatusBadge status={webhook.status} />
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {webhook.event}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3 font-mono text-sm">{webhook.url}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Performance</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Success Rate:</span>
                          <span className="font-medium text-green-600">{webhook.successRate}%</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Total Events:</span>
                          <span className="font-medium">{webhook.totalEvents.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Failed:</span>
                          <span className="font-medium text-red-600">{webhook.failedEvents}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Configuration</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Retry Count:</span>
                          <span className="font-medium">{webhook.retryCount}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Timeout:</span>
                          <span className="font-medium">{webhook.timeout}s</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Last Triggered:</span>
                          <span className="font-medium">{formatDate(webhook.lastTriggered)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <ActionButton icon={Eye} onClick={() => {}} title="View Logs" variant="primary" />
                <ActionButton icon={Edit} onClick={() => {}} title="Edit Webhook" variant="info" />
                <ActionButton icon={Zap} onClick={() => {}} title="Test Webhook" variant="success" />
                <ActionButton icon={MoreVertical} onClick={() => {}} title="More Actions" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment Gateway Management"
        description="Configure and monitor payment gateways and integrations"
        actions={headerActions}
      />

      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <StatsCard title="Active Gateways" value={stats.activeGateways} icon={CreditCard} color="green" />
        <StatsCard title="Monthly Volume" value={formatCurrency(stats.totalVolume)} icon={DollarSign} color="blue" />
        <StatsCard title="Transactions" value={stats.totalTransactions.toLocaleString()} icon={Activity} color="purple" />
        <StatsCard title="Success Rate" value={`${stats.avgSuccessRate.toFixed(1)}%`} icon={Target} color="green" />
        <StatsCard title="Avg Uptime" value={`${stats.avgUptime.toFixed(1)}%`} icon={Server} color="blue" />
        <StatsCard title="Response Time" value={`${stats.avgResponseTime.toFixed(1)}s`} icon={Zap} color="orange" />
      </div>

      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div>
        {activeTab === 'gateways' && renderGatewaysTab()}
        {activeTab === 'webhooks' && renderWebhooksTab()}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Gateway analytics dashboard coming soon...</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500">Gateway settings panel coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentGateway;