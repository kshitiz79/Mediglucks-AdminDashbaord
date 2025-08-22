import React, { useState } from 'react';
import {
  Search,
  Filter,
  User,
  Edit,
  Eye,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  ShoppingCart,
  CreditCard,
  Gift,
  MessageSquare,
  FileText,
  Activity,
  TrendingUp,
  TrendingDown,
  Heart,
  Award,
  Target,
  Clock,
  DollarSign,
  Package,
  Truck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Settings,
  Download,
  RefreshCw,
  Plus,
  Minus,
  Building,
  Briefcase,
  Users,
  Smartphone,
  Globe,
  Camera,
  Upload,
  Save,
  X,
  Info,
  Shield,
  Bell,
  Tag,
  BarChart3
} from 'lucide-react';

const CustomerProfiles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [selectedTier, setSelectedTier] = useState('all');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Sample customer profiles data
  const [customerProfiles] = useState([
    {
      id: 1,
      customerId: 'CUST-001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 9876543210',
      alternatePhone: '+91 9876543211',
      avatar: null,
      address: {
        primary: {
          street: '123 MG Road',
          area: 'Andheri West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400058',
          country: 'India',
          type: 'Home'
        },
        secondary: {
          street: '456 Business Park',
          area: 'BKC',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400051',
          country: 'India',
          type: 'Office'
        }
      },
      personalInfo: {
        birthDate: '1985-06-15T00:00:00Z',
        age: 38,
        gender: 'Male',
        maritalStatus: 'Married',
        occupation: 'Software Engineer',
        company: 'Tech Solutions Pvt Ltd',
        annualIncome: '800000',
        education: 'B.Tech Computer Science',
        familySize: 4,
        dependents: ['Spouse', 'Child 1', 'Child 2']
      },
      healthProfile: {
        chronicConditions: ['Diabetes Type 2', 'Hypertension'],
        allergies: ['Penicillin', 'Shellfish'],
        medications: ['Metformin 500mg', 'Amlodipine 5mg'],
        bloodGroup: 'B+',
        height: '175 cm',
        weight: '78 kg',
        bmi: 25.4,
        emergencyContact: {
          name: 'Priya Kumar',
          relation: 'Spouse',
          phone: '+91 9876543211'
        }
      },
      loyaltyInfo: {
        tier: 'Gold',
        points: 1540,
        pointsEarned: 2340,
        pointsRedeemed: 800,
        memberSince: '2023-01-15T10:00:00Z',
        nextTierPoints: 460,
        benefits: ['Free Delivery', '10% Discount', 'Priority Support']
      },
      orderHistory: {
        totalOrders: 24,
        totalSpent: 15420,
        averageOrderValue: 642,
        lastOrder: '2024-02-18T14:25:00Z',
        favoriteCategories: ['Medicines', 'Wellness'],
        frequentProducts: ['Metformin 500mg', 'Blood Pressure Monitor', 'Vitamin D3'],
        paymentMethods: ['UPI', 'Credit Card'],
        preferredDeliveryTime: 'Evening (6-9 PM)'
      },
      engagement: {
        lastLogin: '2024-02-20T09:30:00Z',
        appUsage: 'High',
        emailEngagement: 'Medium',
        smsEngagement: 'High',
        pushNotifications: true,
        marketingConsent: true,
        communicationPreference: 'Email',
        socialProfiles: {
          facebook: 'rajesh.kumar.fb',
          instagram: null,
          twitter: null
        }
      },
      businessMetrics: {
        lifetimeValue: 18500,
        churnRisk: 'Low',
        engagementScore: 85,
        satisfactionScore: 4.8,
        npsScore: 9,
        complaintCount: 1,
        returnRate: 2.5,
        referralsCount: 3,
        avgResponseTime: '2 hours'
      },
      preferences: {
        language: 'English',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
        notifications: {
          orderUpdates: true,
          promotions: true,
          healthTips: true,
          prescriptionReminders: true
        },
        privacy: {
          profileVisibility: 'Private',
          dataSharing: false,
          analyticsTracking: true
        }
      },
      subscription: {
        hasSubscription: true,
        type: 'Premium',
        startDate: '2023-06-01T00:00:00Z',
        expiryDate: '2024-12-31T23:59:59Z',
        autoRenewal: true,
        benefits: ['Free Delivery', 'Priority Support', 'Health Consultations']
      },
      tags: ['High Value', 'Loyal', 'Diabetic Care', 'Tech Savvy'],
      notes: 'Prefers evening delivery. Regular customer for diabetes medications. Very responsive to health-related content.',
      riskFactors: ['Chronic conditions require regular medication'],
      opportunities: ['Wellness products', 'Family health plans', 'Preventive care']
    }
    // Add more customer profiles as needed
  ]);

  const segmentOptions = [
    { value: 'all', label: 'All Segments' },
    { value: 'vip', label: 'VIP' },
    { value: 'regular', label: 'Regular' },
    { value: 'new', label: 'New' }
  ];

  const tierOptions = [
    { value: 'all', label: 'All Tiers' },
    { value: 'Platinum', label: 'Platinum' },
    { value: 'Gold', label: 'Gold' },
    { value: 'Silver', label: 'Silver' },
    { value: 'Bronze', label: 'Bronze' }
  ];

  const filteredProfiles = customerProfiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         profile.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         profile.customerId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === 'all' || profile.loyaltyInfo.tier === selectedTier;
    
    return matchesSearch && matchesTier;
  });

  const getTierColor = (tier) => {
    const colors = {
      'Platinum': 'bg-gray-800 text-white',
      'Gold': 'bg-yellow-100 text-yellow-800',
      'Silver': 'bg-gray-100 text-gray-800',
      'Bronze': 'bg-orange-100 text-orange-800'
    };
    return colors[tier] || 'bg-gray-100 text-gray-800';
  };

  const getEngagementColor = (level) => {
    const colors = {
      'High': 'text-green-600',
      'Medium': 'text-yellow-600',
      'Low': 'text-red-600'
    };
    return colors[level] || 'text-gray-600';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const handleViewProfile = (customer) => {
    setSelectedCustomer(customer);
    setShowProfileModal(true);
    setActiveTab('overview');
  };

  const renderOverviewTab = (customer) => (
    <div className="space-y-6">
      {/* Personal Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Full Name</p>
            <p className="font-medium text-gray-900">{customer.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Age</p>
            <p className="font-medium text-gray-900">{customer.personalInfo.age} years</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Gender</p>
            <p className="font-medium text-gray-900">{customer.personalInfo.gender}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Marital Status</p>
            <p className="font-medium text-gray-900">{customer.personalInfo.maritalStatus}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Occupation</p>
            <p className="font-medium text-gray-900">{customer.personalInfo.occupation}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Company</p>
            <p className="font-medium text-gray-900">{customer.personalInfo.company}</p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-900">{customer.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-900">{customer.phone}</span>
              </div>
              {customer.alternatePhone && (
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-900">{customer.alternatePhone}</span>
                  <span className="text-xs text-gray-500">(Alternate)</span>
                </div>
              )}
            </div>
          </div>
          <div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Primary Address</p>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div className="text-gray-900">
                    <p>{customer.address.primary.street}</p>
                    <p>{customer.address.primary.area}, {customer.address.primary.city}</p>
                    <p>{customer.address.primary.state} - {customer.address.primary.pincode}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Business Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-gray-600">Lifetime Value</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(customer.businessMetrics.lifetimeValue)}</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Engagement Score</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{customer.businessMetrics.engagementScore}%</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Star className="w-5 h-5 text-yellow-600" />
            <span className="text-sm font-medium text-gray-600">Satisfaction</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{customer.businessMetrics.satisfactionScore}/5</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-medium text-gray-600">NPS Score</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{customer.businessMetrics.npsScore}/10</p>
        </div>
      </div>
    </div>
  );

  const renderHealthTab = (customer) => (
    <div className="space-y-6">
      {/* Health Profile */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Health Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Blood Group</p>
            <p className="font-medium text-gray-900">{customer.healthProfile.bloodGroup}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Height</p>
            <p className="font-medium text-gray-900">{customer.healthProfile.height}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Weight</p>
            <p className="font-medium text-gray-900">{customer.healthProfile.weight}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">BMI</p>
            <p className="font-medium text-gray-900">{customer.healthProfile.bmi}</p>
          </div>
        </div>
      </div>

      {/* Chronic Conditions */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Chronic Conditions</h3>
        <div className="flex flex-wrap gap-2">
          {customer.healthProfile.chronicConditions.map((condition, index) => (
            <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
              <AlertTriangle className="w-3 h-3 mr-1" />
              {condition}
            </span>
          ))}
        </div>
      </div>

      {/* Current Medications */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Medications</h3>
        <div className="space-y-2">
          {customer.healthProfile.medications.map((medication, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Package className="w-4 h-4 text-blue-600" />
              <span className="text-gray-900">{medication}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Allergies */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Allergies</h3>
        <div className="flex flex-wrap gap-2">
          {customer.healthProfile.allergies.map((allergy, index) => (
            <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
              <AlertTriangle className="w-3 h-3 mr-1" />
              {allergy}
            </span>
          ))}
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="font-medium text-gray-900">{customer.healthProfile.emergencyContact.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Relation</p>
            <p className="font-medium text-gray-900">{customer.healthProfile.emergencyContact.relation}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Phone</p>
            <p className="font-medium text-gray-900">{customer.healthProfile.emergencyContact.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOrdersTab = (customer) => (
    <div className="space-y-6">
      {/* Order Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total Orders</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{customer.orderHistory.totalOrders}</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-gray-600">Total Spent</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(customer.orderHistory.totalSpent)}</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Avg Order Value</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(customer.orderHistory.averageOrderValue)}</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Last Order</span>
          </div>
          <p className="text-sm font-bold text-gray-900">{formatDate(customer.orderHistory.lastOrder)}</p>
        </div>
      </div>

      {/* Favorite Categories */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Favorite Categories</h3>
        <div className="flex flex-wrap gap-2">
          {customer.orderHistory.favoriteCategories.map((category, index) => (
            <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {category}
            </span>
          ))}
        </div>
      </div>

      {/* Frequent Products */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Ordered Products</h3>
        <div className="space-y-2">
          {customer.orderHistory.frequentProducts.map((product, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Package className="w-4 h-4 text-gray-400" />
              <span className="text-gray-900">{product}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Payment & Delivery Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
          <div className="space-y-2">
            {customer.orderHistory.paymentMethods.map((method, index) => (
              <div key={index} className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-gray-400" />
                <span className="text-gray-900">{method}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Preference</h3>
          <div className="flex items-center space-x-2">
            <Truck className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900">{customer.orderHistory.preferredDeliveryTime}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLoyaltyTab = (customer) => (
    <div className="space-y-6">
      {/* Loyalty Overview */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold">{customer.loyaltyInfo.tier} Member</h3>
            <p className="text-purple-100">Member since {formatDate(customer.loyaltyInfo.memberSince)}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{customer.loyaltyInfo.points}</p>
            <p className="text-purple-100">Points Available</p>
          </div>
        </div>
        
        <div className="bg-white bg-opacity-20 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-purple-100">Progress to next tier</span>
            <span className="text-white font-medium">{customer.loyaltyInfo.nextTierPoints} points needed</span>
          </div>
          <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full" 
              style={{ width: `${(customer.loyaltyInfo.points / (customer.loyaltyInfo.points + customer.loyaltyInfo.nextTierPoints)) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Points History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Plus className="w-5 h-5 text-green-600" />
            <span className="text-lg font-semibold text-gray-900">Points Earned</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{customer.loyaltyInfo.pointsEarned}</p>
          <p className="text-sm text-gray-500">Total lifetime earnings</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Minus className="w-5 h-5 text-red-600" />
            <span className="text-lg font-semibold text-gray-900">Points Redeemed</span>
          </div>
          <p className="text-3xl font-bold text-red-600">{customer.loyaltyInfo.pointsRedeemed}</p>
          <p className="text-sm text-gray-500">Total redemptions</p>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {customer.loyaltyInfo.benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-2 bg-white rounded-lg p-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-gray-900">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Info */}
      {customer.subscription.hasSubscription && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600">Plan Type</p>
              <p className="font-medium text-gray-900">{customer.subscription.type}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Expires On</p>
              <p className="font-medium text-gray-900">{formatDate(customer.subscription.expiryDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Auto Renewal</p>
              <p className="font-medium text-gray-900">{customer.subscription.autoRenewal ? 'Enabled' : 'Disabled'}</p>
            </div>
          </div>
          
          <div className="mt-4">
            <h4 className="font-medium text-gray-900 mb-2">Subscription Benefits</h4>
            <div className="flex flex-wrap gap-2">
              {customer.subscription.benefits.map((benefit, index) => (
                <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {benefit}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'health', label: 'Health Profile', icon: Heart },
    { id: 'orders', label: 'Order History', icon: ShoppingCart },
    { id: 'loyalty', label: 'Loyalty & Rewards', icon: Gift }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customer Profiles</h1>
            <p className="text-gray-600 mt-1">Detailed customer profiles with comprehensive information</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export Profiles
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name, email, or customer ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedSegment}
            onChange={(e) => setSelectedSegment(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {segmentOptions.map(segment => (
              <option key={segment.value} value={segment.value}>{segment.label}</option>
            ))}
          </select>
          
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {tierOptions.map(tier => (
              <option key={tier.value} value={tier.value}>{tier.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Customer Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfiles.map((profile) => (
          <div key={profile.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{profile.name}</h3>
                  <p className="text-sm text-gray-500">{profile.customerId}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTierColor(profile.loyaltyInfo.tier)}`}>
                {profile.loyaltyInfo.tier}
              </span>
            </div>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{profile.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{profile.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{profile.address.primary.city}, {profile.address.primary.state}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <p className="text-gray-600">Total Orders</p>
                <p className="font-semibold text-gray-900">{profile.orderHistory.totalOrders}</p>
              </div>
              <div>
                <p className="text-gray-600">Total Spent</p>
                <p className="font-semibold text-gray-900">{formatCurrency(profile.orderHistory.totalSpent)}</p>
              </div>
              <div>
                <p className="text-gray-600">Loyalty Points</p>
                <p className="font-semibold text-purple-600">{profile.loyaltyInfo.points}</p>
              </div>
              <div>
                <p className="text-gray-600">Engagement</p>
                <p className={`font-semibold ${getEngagementColor(profile.engagement.appUsage)}`}>
                  {profile.engagement.appUsage}
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1 mb-4">
              {profile.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {tag}
                </span>
              ))}
              {profile.tags.length > 3 && (
                <span className="text-xs text-gray-500">+{profile.tags.length - 3} more</span>
              )}
            </div>
            
            <div className="flex space-x-2">
              <button 
                onClick={() => handleViewProfile(profile)}
                className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <Eye className="w-4 h-4 mr-1 inline" />
                View Profile
              </button>
              <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <MessageSquare className="w-4 h-4" />
              </button>
              <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Profile Modal */}
      {showProfileModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">{selectedCustomer.name}</h2>
                    <p className="text-gray-500">{selectedCustomer.customerId} • {selectedCustomer.loyaltyInfo.tier} Member</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Tab Navigation */}
              <div className="border-b border-gray-200 mb-6">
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
                {activeTab === 'overview' && renderOverviewTab(selectedCustomer)}
                {activeTab === 'health' && renderHealthTab(selectedCustomer)}
                {activeTab === 'orders' && renderOrdersTab(selectedCustomer)}
                {activeTab === 'loyalty' && renderLoyaltyTab(selectedCustomer)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredProfiles.length} of {customerProfiles.length} profiles
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              1
            </button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              2
            </button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfiles;