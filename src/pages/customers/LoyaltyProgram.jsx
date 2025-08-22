import React, { useState } from 'react';
import {
  Search,
  Filter,
  Gift,
  Star,
  Award,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Target,
  Zap,
  Plus,
  Minus,
  Edit,
  Eye,
  Settings,
  Download,
  RefreshCw,
  Calendar,
  Clock,
  User,
  Crown,
  Diamond,
  Medal,
  Trophy,
  Heart,
  ShoppingCart,
  CreditCard,
  Percent,
  Tag,
  Send,
  Bell,
  Activity,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Sparkles,
  Flame,
  Gem,
  Shield
} from 'lucide-react';

const LoyaltyProgram = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Sample loyalty program data
  const [loyaltyData] = useState({
    programStats: {
      totalMembers: 15420,
      activeMembers: 12850,
      totalPointsIssued: 2450000,
      totalPointsRedeemed: 1680000,
      redemptionRate: 68.6,
      averagePointsPerMember: 158,
      monthlyGrowth: 12.5,
      engagementRate: 78.3
    },
    tiers: [
      {
        id: 1,
        name: 'Bronze',
        icon: Medal,
        color: 'orange',
        minPoints: 0,
        maxPoints: 499,
        members: 8420,
        percentage: 54.6,
        benefits: [
          'Welcome bonus: 50 points',
          'Birthday bonus: 100 points',
          'Email support',
          'Order tracking'
        ],
        pointsMultiplier: 1,
        freeShippingThreshold: 500,
        discountPercentage: 0,
        prioritySupport: false,
        earlyAccess: false
      },
      {
        id: 2,
        name: 'Silver',
        icon: Shield,
        color: 'gray',
        minPoints: 500,
        maxPoints: 1499,
        members: 4280,
        percentage: 27.8,
        benefits: [
          'All Bronze benefits',
          '2x points on purchases',
          'Free shipping on orders above ₹300',
          '5% discount on select items',
          'Priority email support'
        ],
        pointsMultiplier: 2,
        freeShippingThreshold: 300,
        discountPercentage: 5,
        prioritySupport: true,
        earlyAccess: false
      },
      {
        id: 3,
        name: 'Gold',
        icon: Crown,
        color: 'yellow',
        minPoints: 1500,
        maxPoints: 2999,
        members: 2180,
        percentage: 14.1,
        benefits: [
          'All Silver benefits',
          '3x points on purchases',
          'Free shipping on all orders',
          '10% discount on all items',
          'Phone support',
          'Early access to new products',
          'Quarterly health consultation'
        ],
        pointsMultiplier: 3,
        freeShippingThreshold: 0,
        discountPercentage: 10,
        prioritySupport: true,
        earlyAccess: true
      },
      {
        id: 4,
        name: 'Platinum',
        icon: Diamond,
        color: 'purple',
        minPoints: 3000,
        maxPoints: null,
        members: 540,
        percentage: 3.5,
        benefits: [
          'All Gold benefits',
          '5x points on purchases',
          '15% discount on all items',
          'Dedicated account manager',
          'Same-day delivery in select cities',
          'Monthly health consultation',
          'Exclusive member events',
          'Personalized health recommendations'
        ],
        pointsMultiplier: 5,
        freeShippingThreshold: 0,
        discountPercentage: 15,
        prioritySupport: true,
        earlyAccess: true
      }
    ],
    recentActivity: [
      {
        id: 1,
        type: 'points_earned',
        customer: 'Rajesh Kumar',
        customerId: 'CUST-001',
        points: 150,
        description: 'Points earned from order #ORD-2024-001',
        timestamp: '2024-02-20T14:30:00Z',
        orderId: 'ORD-2024-001',
        orderValue: 750
      },
      {
        id: 2,
        type: 'points_redeemed',
        customer: 'Priya Sharma',
        customerId: 'CUST-002',
        points: -200,
        description: 'Points redeemed for ₹40 discount',
        timestamp: '2024-02-20T12:15:00Z',
        orderId: 'ORD-2024-002',
        discountValue: 40
      },
      {
        id: 3,
        type: 'tier_upgrade',
        customer: 'Amit Patel',
        customerId: 'CUST-003',
        points: 0,
        description: 'Upgraded from Gold to Platinum tier',
        timestamp: '2024-02-20T10:45:00Z',
        fromTier: 'Gold',
        toTier: 'Platinum'
      },
      {
        id: 4,
        type: 'bonus_points',
        customer: 'Sneha Reddy',
        customerId: 'CUST-004',
        points: 100,
        description: 'Birthday bonus points',
        timestamp: '2024-02-19T09:00:00Z',
        bonusType: 'birthday'
      },
      {
        id: 5,
        type: 'points_expired',
        customer: 'Vikram Singh',
        customerId: 'CUST-005',
        points: -50,
        description: 'Points expired after 12 months',
        timestamp: '2024-02-18T23:59:00Z',
        expiryReason: 'time_limit'
      }
    ],
    topMembers: [
      {
        id: 1,
        name: 'Amit Patel',
        customerId: 'CUST-003',
        tier: 'Platinum',
        totalPoints: 3450,
        pointsThisMonth: 280,
        totalSpent: 22340,
        ordersCount: 32,
        joinDate: '2023-06-10T11:15:00Z'
      },
      {
        id: 2,
        name: 'Rajesh Kumar',
        customerId: 'CUST-001',
        tier: 'Gold',
        totalPoints: 2180,
        pointsThisMonth: 150,
        totalSpent: 15420,
        ordersCount: 24,
        joinDate: '2023-01-15T10:00:00Z'
      },
      {
        id: 3,
        name: 'Kavya Nair',
        customerId: 'CUST-006',
        tier: 'Gold',
        totalPoints: 1890,
        pointsThisMonth: 120,
        totalSpent: 12650,
        ordersCount: 19,
        joinDate: '2023-04-22T14:30:00Z'
      },
      {
        id: 4,
        name: 'Priya Sharma',
        customerId: 'CUST-002',
        tier: 'Silver',
        totalPoints: 875,
        pointsThisMonth: 95,
        totalSpent: 8750,
        ordersCount: 18,
        joinDate: '2023-03-20T14:30:00Z'
      },
      {
        id: 5,
        name: 'Vikram Singh',
        customerId: 'CUST-005',
        tier: 'Silver',
        totalPoints: 564,
        pointsThisMonth: 85,
        totalSpent: 5640,
        ordersCount: 12,
        joinDate: '2023-11-12T15:45:00Z'
      }
    ],
    redemptionOptions: [
      {
        id: 1,
        name: 'Discount Voucher - ₹50',
        pointsRequired: 250,
        type: 'discount',
        value: 50,
        description: '₹50 off on orders above ₹500',
        popularity: 85,
        timesRedeemed: 1240,
        isActive: true
      },
      {
        id: 2,
        name: 'Discount Voucher - ₹100',
        pointsRequired: 500,
        type: 'discount',
        value: 100,
        description: '₹100 off on orders above ₹1000',
        popularity: 78,
        timesRedeemed: 890,
        isActive: true
      },
      {
        id: 3,
        name: 'Free Delivery',
        pointsRequired: 100,
        type: 'service',
        value: 0,
        description: 'Free delivery on your next order',
        popularity: 92,
        timesRedeemed: 2150,
        isActive: true
      },
      {
        id: 4,
        name: 'Health Consultation',
        pointsRequired: 1000,
        type: 'service',
        value: 500,
        description: '30-minute consultation with healthcare expert',
        popularity: 45,
        timesRedeemed: 125,
        isActive: true
      },
      {
        id: 5,
        name: 'Premium Membership - 1 Month',
        pointsRequired: 2000,
        type: 'membership',
        value: 299,
        description: '1 month premium membership with exclusive benefits',
        popularity: 35,
        timesRedeemed: 78,
        isActive: true
      }
    ]
  });

  const tierOptions = [
    { value: 'all', label: 'All Tiers' },
    { value: 'Bronze', label: 'Bronze' },
    { value: 'Silver', label: 'Silver' },
    { value: 'Gold', label: 'Gold' },
    { value: 'Platinum', label: 'Platinum' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const getTierColor = (tier) => {
    const colors = {
      'Bronze': 'bg-orange-100 text-orange-800',
      'Silver': 'bg-gray-100 text-gray-800',
      'Gold': 'bg-yellow-100 text-yellow-800',
      'Platinum': 'bg-purple-100 text-purple-800'
    };
    return colors[tier] || 'bg-gray-100 text-gray-800';
  };

  const getTierIcon = (tier) => {
    const icons = {
      'Bronze': Medal,
      'Silver': Shield,
      'Gold': Crown,
      'Platinum': Diamond
    };
    return icons[tier] || Medal;
  };

  const getActivityIcon = (type) => {
    const icons = {
      points_earned: Plus,
      points_redeemed: Minus,
      tier_upgrade: TrendingUp,
      bonus_points: Gift,
      points_expired: Clock
    };
    return icons[type] || Activity;
  };

  const getActivityColor = (type) => {
    const colors = {
      points_earned: 'text-green-600',
      points_redeemed: 'text-blue-600',
      tier_upgrade: 'text-purple-600',
      bonus_points: 'text-yellow-600',
      points_expired: 'text-red-600'
    };
    return colors[type] || 'text-gray-600';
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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Program Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Members</p>
              <p className="text-2xl font-bold text-gray-900">{loyaltyData.programStats.totalMembers.toLocaleString()}</p>
              <div className="flex items-center space-x-1 mt-1">
                <ArrowUp className="w-3 h-3 text-green-600" />
                <span className="text-xs text-green-600">+{loyaltyData.programStats.monthlyGrowth}%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Members</p>
              <p className="text-2xl font-bold text-gray-900">{loyaltyData.programStats.activeMembers.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{((loyaltyData.programStats.activeMembers / loyaltyData.programStats.totalMembers) * 100).toFixed(1)}% of total</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Points Issued</p>
              <p className="text-2xl font-bold text-gray-900">{(loyaltyData.programStats.totalPointsIssued / 1000).toFixed(0)}K</p>
              <p className="text-xs text-gray-500 mt-1">Avg: {loyaltyData.programStats.averagePointsPerMember} per member</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Gift className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Redemption Rate</p>
              <p className="text-2xl font-bold text-gray-900">{loyaltyData.programStats.redemptionRate}%</p>
              <p className="text-xs text-gray-500 mt-1">{(loyaltyData.programStats.totalPointsRedeemed / 1000).toFixed(0)}K points redeemed</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tier Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Tier Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loyaltyData.tiers.map((tier) => {
            const TierIcon = getTierIcon(tier.name);
            
            return (
              <div key={tier.id} className="text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${getTierColor(tier.name).split(' ')[0]}`}>
                  <TierIcon className={`w-8 h-8 ${getTierColor(tier.name).split(' ')[1]}`} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{tier.name}</h4>
                <p className="text-2xl font-bold text-gray-900 mb-1">{tier.members.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mb-3">{tier.percentage}% of members</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getTierColor(tier.name).split(' ')[0].replace('100', '500')}`}
                    style={{ width: `${tier.percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {tier.minPoints} - {tier.maxPoints || '∞'} points
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        <div className="space-y-4">
          {loyaltyData.recentActivity.slice(0, 5).map((activity) => {
            const ActivityIcon = getActivityIcon(activity.type);
            
            return (
              <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-white`}>
                  <ActivityIcon className={`w-5 h-5 ${getActivityColor(activity.type)}`} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.customer}</p>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                  <p className="text-xs text-gray-500">{formatDate(activity.timestamp)}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${activity.points > 0 ? 'text-green-600' : activity.points < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                    {activity.points > 0 ? '+' : ''}{activity.points !== 0 ? activity.points : ''}
                    {activity.points !== 0 && <span className="text-xs ml-1">pts</span>}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderMembersTab = () => (
    <div className="space-y-6">
      {/* Top Members */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Loyalty Members</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Member
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tier
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Points
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  This Month
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Member Since
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loyaltyData.topMembers.map((member, index) => {
                const TierIcon = getTierIcon(member.tier);
                
                return (
                  <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600" />
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{member.name}</p>
                          <p className="text-sm text-gray-500">{member.customerId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <TierIcon className={`w-5 h-5 ${getTierColor(member.tier).split(' ')[1]}`} />
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTierColor(member.tier)}`}>
                          {member.tier}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{member.totalPoints.toLocaleString()}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1">
                        <Plus className="w-3 h-3 text-green-600" />
                        <span className="font-medium text-green-600">{member.pointsThisMonth}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{formatCurrency(member.totalSpent)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{member.ordersCount}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{formatDate(member.joinDate)}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderRewardsTab = () => (
    <div className="space-y-6">
      {/* Redemption Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Redemption Options</h3>
          <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            Add Reward
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loyaltyData.redemptionOptions.map((option) => (
            <div key={option.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">{option.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{option.description}</p>
                  <div className="flex items-center space-x-2 mb-3">
                    <Gift className="w-4 h-4 text-purple-600" />
                    <span className="font-bold text-purple-600">{option.pointsRequired} points</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-600 hover:bg-gray-50 rounded">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Popularity:</span>
                  <span className="font-medium text-gray-900">{option.popularity}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Times Redeemed:</span>
                  <span className="font-medium text-gray-900">{option.timesRedeemed.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    option.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {option.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full" 
                    style={{ width: `${option.popularity}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">Popularity Score</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="space-y-6">
      {/* Tier Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Tier Configuration</h3>
        <div className="space-y-6">
          {loyaltyData.tiers.map((tier) => {
            const TierIcon = getTierIcon(tier.name);
            
            return (
              <div key={tier.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <TierIcon className={`w-6 h-6 ${getTierColor(tier.name).split(' ')[1]}`} />
                    <h4 className="text-lg font-semibold text-gray-900">{tier.name} Tier</h4>
                  </div>
                  <button className="inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Points Range</label>
                    <p className="text-sm text-gray-900">{tier.minPoints} - {tier.maxPoints || '∞'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Points Multiplier</label>
                    <p className="text-sm text-gray-900">{tier.pointsMultiplier}x</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Discount</label>
                    <p className="text-sm text-gray-900">{tier.discountPercentage}%</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Free Shipping</label>
                    <p className="text-sm text-gray-900">
                      {tier.freeShippingThreshold === 0 ? 'All orders' : `Above ₹${tier.freeShippingThreshold}`}
                    </p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Benefits</label>
                  <div className="space-y-1">
                    {tier.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Program Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Program Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Points Earning Rate</label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                defaultValue="1"
                className="w-20 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-sm text-gray-600">point per ₹1 spent</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Points Redemption Rate</label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                defaultValue="5"
                className="w-20 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-sm text-gray-600">points = ₹1</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Points Expiry</label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                defaultValue="12"
                className="w-20 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-sm text-gray-600">months</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Welcome Bonus</label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                defaultValue="50"
                className="w-20 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-sm text-gray-600">points</span>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Program Status</h4>
              <p className="text-sm text-gray-500">Enable or disable the loyalty program</p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Loyalty Program</h1>
            <p className="text-gray-600 mt-1">Manage customer loyalty tiers, rewards, and engagement</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Send className="w-4 h-4 mr-2" />
              Send Campaign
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
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'members' && renderMembersTab()}
        {activeTab === 'rewards' && renderRewardsTab()}
        {activeTab === 'settings' && renderSettingsTab()}
      </div>
    </div>
  );
};

export default LoyaltyProgram;