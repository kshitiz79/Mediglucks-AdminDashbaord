import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Download,
  Upload,
  RefreshCw,
  UserPlus,
  Star,
  ShoppingCart,
  CreditCard,
  Gift,
  MessageSquare,
  Ban,
  UserCheck,
  TrendingUp,
  Users as UsersIcon,
  Heart,
  Package,
  Target,
  Award,
  Activity,
  DollarSign,
  Percent,
  FileText,
  Settings,
  Send,
  Smartphone,
  Globe,
  Building
} from 'lucide-react';

const AllCustomers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState('table');

  // Sample customers data with comprehensive details
  const [customers] = useState([
    {
      id: 1,
      customerId: 'CUST-001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 9876543210',
      alternatePhone: '+91 9876543211',
      address: {
        street: '123 MG Road',
        area: 'Andheri West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400058',
        country: 'India'
      },
      dateJoined: '2023-01-15T10:00:00Z',
      lastOrder: '2024-02-18T14:25:00Z',
      lastLogin: '2024-02-20T09:30:00Z',
      totalOrders: 24,
      totalSpent: 15420,
      averageOrderValue: 642,
      status: 'active',
      segment: 'vip',
      loyaltyPoints: 1540,
      loyaltyTier: 'Gold',
      prescriptionUploads: 8,
      favoriteCategories: ['Medicines', 'Wellness'],
      paymentMethods: ['UPI', 'Credit Card'],
      isVerified: true,
      hasSubscription: true,
      subscriptionType: 'Premium',
      subscriptionExpiry: '2024-12-31T23:59:59Z',
      birthDate: '1985-06-15T00:00:00Z',
      gender: 'Male',
      occupation: 'Software Engineer',
      annualIncome: '800000',
      familySize: 4,
      chronicConditions: ['Diabetes', 'Hypertension'],
      allergies: ['Penicillin'],
      preferredDeliveryTime: 'Evening',
      communicationPreference: 'Email',
      referralCode: 'RAJ123',
      referredBy: null,
      referralsCount: 3,
      socialProfiles: {
        facebook: 'rajesh.kumar.fb',
        instagram: null,
        twitter: null
      },
      deviceInfo: {
        platform: 'Android',
        appVersion: '2.1.0',
        lastDevice: 'Samsung Galaxy S21'
      },
      marketingConsent: true,
      dataProcessingConsent: true,
      riskScore: 'Low',
      creditLimit: 5000,
      outstandingAmount: 0,
      tags: ['High Value', 'Loyal', 'Diabetic Care'],
      notes: 'Prefers evening delivery. Regular customer for diabetes medications.',
      customerSince: 395, // days
      lifetimeValue: 18500,
      churnRisk: 'Low',
      engagementScore: 85,
      satisfactionScore: 4.8,
      complaintCount: 1,
      returnRate: 2.5,
      avgResponseTime: '2 hours'
    },
    {
      id: 2,
      customerId: 'CUST-002',
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 9876543211',
      alternatePhone: null,
      address: {
        street: '456 Brigade Road',
        area: 'Koramangala',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560034',
        country: 'India'
      },
      dateJoined: '2023-03-20T14:30:00Z',
      lastOrder: '2024-02-19T16:45:00Z',
      lastLogin: '2024-02-19T18:20:00Z',
      totalOrders: 18,
      totalSpent: 8750,
      averageOrderValue: 486,
      status: 'active',
      segment: 'regular',
      loyaltyPoints: 875,
      loyaltyTier: 'Silver',
      prescriptionUploads: 12,
      favoriteCategories: ['Personal Care', 'Baby Care'],
      paymentMethods: ['UPI', 'Wallet'],
      isVerified: true,
      hasSubscription: false,
      subscriptionType: null,
      subscriptionExpiry: null,
      birthDate: '1990-09-22T00:00:00Z',
      gender: 'Female',
      occupation: 'Marketing Manager',
      annualIncome: '600000',
      familySize: 3,
      chronicConditions: [],
      allergies: [],
      preferredDeliveryTime: 'Morning',
      communicationPreference: 'SMS',
      referralCode: 'PRI456',
      referredBy: 'CUST-001',
      referralsCount: 1,
      socialProfiles: {
        facebook: null,
        instagram: 'priya.sharma.ig',
        twitter: null
      },
      deviceInfo: {
        platform: 'iOS',
        appVersion: '2.0.8',
        lastDevice: 'iPhone 13'
      },
      marketingConsent: true,
      dataProcessingConsent: true,
      riskScore: 'Low',
      creditLimit: 3000,
      outstandingAmount: 0,
      tags: ['New Mother', 'Personal Care'],
      notes: 'Recently became a mother. Interested in baby care products.',
      customerSince: 335,
      lifetimeValue: 10200,
      churnRisk: 'Low',
      engagementScore: 72,
      satisfactionScore: 4.6,
      complaintCount: 0,
      returnRate: 1.8,
      avgResponseTime: '1.5 hours'
    },
    {
      id: 3,
      customerId: 'CUST-003',
      name: 'Amit Patel',
      email: 'amit.patel@email.com',
      phone: '+91 9876543212',
      alternatePhone: '+91 9876543213',
      address: {
        street: '789 CG Road',
        area: 'Satellite',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380015',
        country: 'India'
      },
      dateJoined: '2023-06-10T11:15:00Z',
      lastOrder: '2024-02-15T12:30:00Z',
      lastLogin: '2024-02-20T11:45:00Z',
      totalOrders: 32,
      totalSpent: 22340,
      averageOrderValue: 698,
      status: 'active',
      segment: 'vip',
      loyaltyPoints: 2234,
      loyaltyTier: 'Platinum',
      prescriptionUploads: 15,
      favoriteCategories: ['Medicines', 'Medical Devices'],
      paymentMethods: ['Credit Card', 'Net Banking'],
      isVerified: true,
      hasSubscription: true,
      subscriptionType: 'Premium Plus',
      subscriptionExpiry: '2025-06-10T23:59:59Z',
      birthDate: '1978-03-12T00:00:00Z',
      gender: 'Male',
      occupation: 'Business Owner',
      annualIncome: '1200000',
      familySize: 5,
      chronicConditions: ['Arthritis', 'High Cholesterol'],
      allergies: ['Sulfa drugs'],
      preferredDeliveryTime: 'Anytime',
      communicationPreference: 'Phone',
      referralCode: 'AMI789',
      referredBy: null,
      referralsCount: 7,
      socialProfiles: {
        facebook: 'amit.patel.fb',
        instagram: null,
        twitter: 'amit_patel_tw'
      },
      deviceInfo: {
        platform: 'Android',
        appVersion: '2.1.0',
        lastDevice: 'OnePlus 11'
      },
      marketingConsent: true,
      dataProcessingConsent: true,
      riskScore: 'Very Low',
      creditLimit: 10000,
      outstandingAmount: 0,
      tags: ['VIP', 'High Spender', 'Business Owner', 'Chronic Care'],
      notes: 'VIP customer with high spending. Prefers premium products and services.',
      customerSince: 255,
      lifetimeValue: 28900,
      churnRisk: 'Very Low',
      engagementScore: 92,
      satisfactionScore: 4.9,
      complaintCount: 0,
      returnRate: 0.8,
      avgResponseTime: '30 minutes'
    },
    {
      id: 4,
      customerId: 'CUST-004',
      name: 'Sneha Reddy',
      email: 'sneha.reddy@email.com',
      phone: '+91 9876543213',
      alternatePhone: null,
      address: {
        street: '321 Jubilee Hills',
        area: 'Banjara Hills',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500034',
        country: 'India'
      },
      dateJoined: '2023-08-05T13:20:00Z',
      lastOrder: '2024-01-28T10:15:00Z',
      lastLogin: '2024-01-28T10:15:00Z',
      totalOrders: 6,
      totalSpent: 2180,
      averageOrderValue: 363,
      status: 'inactive',
      segment: 'new',
      loyaltyPoints: 218,
      loyaltyTier: 'Bronze',
      prescriptionUploads: 2,
      favoriteCategories: ['Wellness', 'Fitness'],
      paymentMethods: ['UPI'],
      isVerified: false,
      hasSubscription: false,
      subscriptionType: null,
      subscriptionExpiry: null,
      birthDate: '1995-11-08T00:00:00Z',
      gender: 'Female',
      occupation: 'Fitness Trainer',
      annualIncome: '400000',
      familySize: 2,
      chronicConditions: [],
      allergies: [],
      preferredDeliveryTime: 'Morning',
      communicationPreference: 'WhatsApp',
      referralCode: 'SNE321',
      referredBy: null,
      referralsCount: 0,
      socialProfiles: {
        facebook: null,
        instagram: 'sneha.fitness.ig',
        twitter: null
      },
      deviceInfo: {
        platform: 'iOS',
        appVersion: '1.9.5',
        lastDevice: 'iPhone 12'
      },
      marketingConsent: false,
      dataProcessingConsent: true,
      riskScore: 'Medium',
      creditLimit: 1000,
      outstandingAmount: 0,
      tags: ['Fitness Enthusiast', 'Inactive', 'Young Professional'],
      notes: 'Fitness trainer interested in wellness products. Inactive for 3+ weeks.',
      customerSince: 198,
      lifetimeValue: 2500,
      churnRisk: 'High',
      engagementScore: 35,
      satisfactionScore: 4.2,
      complaintCount: 1,
      returnRate: 5.2,
      avgResponseTime: '4 hours'
    },
    {
      id: 5,
      customerId: 'CUST-005',
      name: 'Vikram Singh',
      email: 'vikram.singh@email.com',
      phone: '+91 9876543214',
      alternatePhone: '+91 9876543215',
      address: {
        street: '654 Connaught Place',
        area: 'Central Delhi',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110001',
        country: 'India'
      },
      dateJoined: '2023-11-12T15:45:00Z',
      lastOrder: '2024-02-20T08:30:00Z',
      lastLogin: '2024-02-20T08:30:00Z',
      totalOrders: 12,
      totalSpent: 5640,
      averageOrderValue: 470,
      status: 'active',
      segment: 'regular',
      loyaltyPoints: 564,
      loyaltyTier: 'Silver',
      prescriptionUploads: 6,
      favoriteCategories: ['Medicines', 'Personal Care'],
      paymentMethods: ['UPI', 'COD'],
      isVerified: true,
      hasSubscription: false,
      subscriptionType: null,
      subscriptionExpiry: null,
      birthDate: '1982-07-25T00:00:00Z',
      gender: 'Male',
      occupation: 'Government Officer',
      annualIncome: '700000',
      familySize: 4,
      chronicConditions: ['Migraine'],
      allergies: [],
      preferredDeliveryTime: 'Evening',
      communicationPreference: 'Email',
      referralCode: 'VIK654',
      referredBy: null,
      referralsCount: 2,
      socialProfiles: {
        facebook: 'vikram.singh.fb',
        instagram: null,
        twitter: null
      },
      deviceInfo: {
        platform: 'Android',
        appVersion: '2.0.9',
        lastDevice: 'Xiaomi Mi 11'
      },
      marketingConsent: true,
      dataProcessingConsent: true,
      riskScore: 'Low',
      creditLimit: 2500,
      outstandingAmount: 0,
      tags: ['Government Employee', 'Regular Customer', 'COD Preferred'],
      notes: 'Government officer who prefers COD payments. Regular customer for migraine medications.',
      customerSince: 100,
      lifetimeValue: 6800,
      churnRisk: 'Low',
      engagementScore: 68,
      satisfactionScore: 4.4,
      complaintCount: 0,
      returnRate: 3.1,
      avgResponseTime: '3 hours'
    }
  ]);

  const segmentOptions = [
    { value: 'all', label: 'All Segments' },
    { value: 'vip', label: 'VIP Customers' },
    { value: 'regular', label: 'Regular Customers' },
    { value: 'new', label: 'New Customers' },
    { value: 'inactive', label: 'Inactive Customers' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'Mumbai', label: 'Mumbai' },
    { value: 'Bangalore', label: 'Bangalore' },
    { value: 'Ahmedabad', label: 'Ahmedabad' },
    { value: 'Hyderabad', label: 'Hyderabad' },
    { value: 'New Delhi', label: 'New Delhi' }
  ];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm) ||
                         customer.customerId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSegment = selectedSegment === 'all' || customer.segment === selectedSegment;
    const matchesStatus = selectedStatus === 'all' || customer.status === selectedStatus;
    const matchesLocation = selectedLocation === 'all' || customer.address.city === selectedLocation;
    
    return matchesSearch && matchesSegment && matchesStatus && matchesLocation;
  });

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      suspended: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: CheckCircle,
      inactive: XCircle,
      suspended: AlertTriangle
    };
    return icons[status] || XCircle;
  };

  const getSegmentColor = (segment) => {
    const colors = {
      vip: 'bg-purple-100 text-purple-800',
      regular: 'bg-blue-100 text-blue-800',
      new: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800'
    };
    return colors[segment] || 'bg-gray-100 text-gray-800';
  };

  const getTierColor = (tier) => {
    const colors = {
      'Platinum': 'bg-gray-800 text-white',
      'Gold': 'bg-yellow-100 text-yellow-800',
      'Silver': 'bg-gray-100 text-gray-800',
      'Bronze': 'bg-orange-100 text-orange-800'
    };
    return colors[tier] || 'bg-gray-100 text-gray-800';
  };

  const getChurnRiskColor = (risk) => {
    const colors = {
      'Very Low': 'text-green-600',
      'Low': 'text-blue-600',
      'Medium': 'text-yellow-600',
      'High': 'text-red-600'
    };
    return colors[risk] || 'text-gray-600';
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

  const handleSelectCustomer = (customerId) => {
    setSelectedCustomers(prev => 
      prev.includes(customerId) 
        ? prev.filter(id => id !== customerId)
        : [...prev, customerId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCustomers.length === filteredCustomers.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(filteredCustomers.map(customer => customer.id));
    }
  };

  const getCustomerStats = () => {
    const total = customers.length;
    const active = customers.filter(c => c.status === 'active').length;
    const vip = customers.filter(c => c.segment === 'vip').length;
    const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalSpent, 0);
    const avgLifetimeValue = customers.reduce((sum, customer) => sum + customer.lifetimeValue, 0) / customers.length;
    
    return { total, active, vip, totalRevenue, avgLifetimeValue };
  };

  const stats = getCustomerStats();

  const renderTableView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedCustomers.length === filteredCustomers.length && filteredCustomers.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Segment & Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Orders & Spending
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loyalty & Engagement
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location & Contact
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredCustomers.map((customer) => {
              const StatusIcon = getStatusIcon(customer.status);
              
              return (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedCustomers.includes(customer.id)}
                      onChange={() => handleSelectCustomer(customer.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        {customer.isVerified && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <div className="text-sm font-semibold text-gray-900">{customer.name}</div>
                          {customer.hasSubscription && (
                            <Star className="w-4 h-4 text-yellow-500" title="Subscription Active" />
                          )}
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTierColor(customer.loyaltyTier)}`}>
                            {customer.loyaltyTier}
                          </span>
                        </div>
                        <div className="text-sm text-gray-500">{customer.email}</div>
                        <div className="text-xs text-gray-400">{customer.customerId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSegmentColor(customer.segment)}`}>
                        {customer.segment.toUpperCase()}
                      </span>
                      <div>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {customer.status}
                        </span>
                      </div>
                      <div className={`text-xs ${getChurnRiskColor(customer.churnRisk)}`}>
                        Churn Risk: {customer.churnRisk}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-semibold text-gray-900">{customer.totalOrders} orders</div>
                      <div className="text-gray-600">{formatCurrency(customer.totalSpent)} spent</div>
                      <div className="text-xs text-gray-500">Avg: {formatCurrency(customer.averageOrderValue)}</div>
                      <div className="text-xs text-gray-500">LTV: {formatCurrency(customer.lifetimeValue)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="flex items-center space-x-2 mb-1">
                        <Gift className="w-4 h-4 text-purple-500" />
                        <span className="font-medium text-gray-900">{customer.loyaltyPoints}</span>
                      </div>
                      <div className="text-xs text-gray-500">Engagement: {customer.engagementScore}%</div>
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span>{customer.satisfactionScore}/5</span>
                      </div>
                      <div className="text-xs text-gray-500">{customer.customerSince} days</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="flex items-center space-x-1 mb-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-900">{customer.address.city}</span>
                      </div>
                      <div className="flex items-center space-x-1 mb-1">
                        <Phone className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-600">{customer.phone}</span>
                      </div>
                      <div className="text-xs text-gray-500">{customer.communicationPreference}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View Profile">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors" title="Edit Customer">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-purple-600 hover:bg-purple-50 rounded transition-colors" title="Send Message">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setShowDropdown(showDropdown === customer.id ? null : customer.id)}
                          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                        {showDropdown === customer.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                            <div className="py-1">
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <ShoppingCart className="w-4 h-4 mr-2" />
                                View Orders
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <CreditCard className="w-4 h-4 mr-2" />
                                Payment History
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <Gift className="w-4 h-4 mr-2" />
                                Loyalty Points
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <FileText className="w-4 h-4 mr-2" />
                                Prescriptions
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                <Ban className="w-4 h-4 mr-2" />
                                Suspend Account
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">All Customers</h1>
            <p className="text-gray-600 mt-1">Comprehensive customer management and analytics</p>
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
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Customer
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">VIP Customers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.vip}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg LTV</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.avgLifetimeValue)}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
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
              placeholder="Search by name, email, phone, or customer ID..."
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
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {statusOptions.map(status => (
              <option key={status.value} value={status.value}>{status.label}</option>
            ))}
          </select>
          
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {locationOptions.map(location => (
              <option key={location.value} value={location.value}>{location.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedCustomers.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedCustomers.length} customer{selectedCustomers.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                <Send className="w-3 h-3 mr-1 inline" />
                Send Message
              </button>
              <button className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
                <Target className="w-3 h-3 mr-1 inline" />
                Add to Segment
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                <Download className="w-3 h-3 mr-1 inline" />
                Export Selected
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer List */}
      {renderTableView()}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredCustomers.length} of {customers.length} customers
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

export default AllCustomers;