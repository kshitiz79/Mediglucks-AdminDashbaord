import React, { useState } from 'react';
import {
  Search,
  Filter,
  Star,

  Truck,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Reply,
  Flag,
  MoreVertical,
  User,
  Calendar,
  Package,
  ShoppingCart,
  Heart,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Download,
  RefreshCw,
  Send,
  Edit,
  Trash2,
  Award,
  Target,
  Zap,
  Activity,
  Users,
  MessageCircle,
  FileText,
  Image as ImageIcon,
  Video,
  Mic,
  Camera,
  Phone,
  Mail,
  Tag,
  MapPin,
  Smartphone
} from 'lucide-react';

const CustomerFeedback = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRating, setSelectedRating] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedFeedback, setSelectedFeedback] = useState([]);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [selectedFeedbackItem, setSelectedFeedbackItem] = useState(null);

  // Sample feedback data
  const [feedbackData] = useState([
    {
      id: 1,
      feedbackId: 'FB-001',
      customer: {
        id: 'CUST-001',
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 9876543210',
        avatar: null,
        tier: 'Gold',
        totalOrders: 24
      },
      type: 'product_review',
      category: 'Product Quality',
      rating: 5,
      title: 'Excellent quality medicines',
      content: 'I have been ordering diabetes medications from Medi Glucks for over a year now. The quality is consistently excellent and delivery is always on time. The packaging is secure and professional. Highly recommended!',
      orderId: 'ORD-2024-001',
      productId: 'PROD-001',
      productName: 'Metformin 500mg Tablets',
      images: ['/images/feedback1.jpg'],
      videos: [],
      audioNotes: [],
      sentiment: 'positive',
      tags: ['quality', 'delivery', 'packaging', 'diabetes'],
      isVerified: true,
      isPublic: true,
      status: 'published',
      createdAt: '2024-02-18T14:30:00Z',
      updatedAt: '2024-02-18T14:30:00Z',
      helpfulVotes: 12,
      unhelpfulVotes: 1,
      replies: [
        {
          id: 1,
          author: 'Customer Support Team',
          content: 'Thank you so much for your wonderful feedback, Rajesh! We\'re delighted to hear about your positive experience with our diabetes medications and delivery service.',
          createdAt: '2024-02-18T16:45:00Z',
          isOfficial: true
        }
      ],
      location: 'Mumbai, Maharashtra',
      deviceInfo: 'Mobile App - Android',
      source: 'mobile_app',
      followUpRequired: false,
      escalated: false,
      internalNotes: 'Excellent customer feedback. Use for testimonials.',
      responseTime: '2h 15m',
      satisfactionScore: 5,
      npsScore: 10,
      wouldRecommend: true
    },
    {
      id: 2,
      feedbackId: 'FB-002',
      customer: {
        id: 'CUST-002',
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 9876543211',
        avatar: null,
        tier: 'Silver',
        totalOrders: 18
      },
      type: 'service_feedback',
      category: 'Delivery Service',
      rating: 2,
      title: 'Delayed delivery and poor packaging',
      content: 'My order was delayed by 3 days without any prior notification. When it finally arrived, the packaging was damaged and one of the medicine bottles was cracked. Very disappointed with the service quality.',
      orderId: 'ORD-2024-002',
      productId: null,
      productName: null,
      images: ['/images/feedback2.jpg', '/images/feedback2b.jpg'],
      videos: [],
      audioNotes: [],
      sentiment: 'negative',
      tags: ['delivery', 'packaging', 'delay', 'damage'],
      isVerified: true,
      isPublic: false,
      status: 'under_review',
      createdAt: '2024-02-17T09:20:00Z',
      updatedAt: '2024-02-17T11:30:00Z',
      helpfulVotes: 8,
      unhelpfulVotes: 2,
      replies: [
        {
          id: 1,
          author: 'Customer Support Team',
          content: 'We sincerely apologize for the delayed delivery and damaged packaging. We have initiated a full refund and replacement order. Our team will contact you shortly.',
          createdAt: '2024-02-17T11:30:00Z',
          isOfficial: true
        }
      ],
      location: 'Bangalore, Karnataka',
      deviceInfo: 'Website - Chrome',
      source: 'website',
      followUpRequired: true,
      escalated: true,
      internalNotes: 'Escalated to delivery partner. Refund processed. Follow up in 3 days.',
      responseTime: '2h 10m',
      satisfactionScore: 2,
      npsScore: 3,
      wouldRecommend: false
    },
    {
      id: 3,
      feedbackId: 'FB-003',
      customer: {
        id: 'CUST-003',
        name: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 9876543212',
        avatar: null,
        tier: 'Platinum',
        totalOrders: 32
      },
      type: 'app_feedback',
      category: 'User Experience',
      rating: 4,
      title: 'Great app but needs prescription upload improvement',
      content: 'The mobile app is generally very user-friendly and fast. However, the prescription upload feature sometimes fails and I have to try multiple times. Also, it would be great to have a dark mode option.',
      orderId: null,
      productId: null,
      productName: null,
      images: [],
      videos: [],
      audioNotes: [],
      sentiment: 'neutral',
      tags: ['app', 'prescription', 'upload', 'dark_mode', 'ux'],
      isVerified: true,
      isPublic: true,
      status: 'published',
      createdAt: '2024-02-16T16:15:00Z',
      updatedAt: '2024-02-16T16:15:00Z',
      helpfulVotes: 15,
      unhelpfulVotes: 3,
      replies: [
        {
          id: 1,
          author: 'Product Team',
          content: 'Thank you for the valuable feedback! We\'re working on improving the prescription upload feature and dark mode is in our roadmap for the next update.',
          createdAt: '2024-02-16T18:30:00Z',
          isOfficial: true
        }
      ],
      location: 'Ahmedabad, Gujarat',
      deviceInfo: 'Mobile App - Android',
      source: 'mobile_app',
      followUpRequired: false,
      escalated: false,
      internalNotes: 'Feature request logged. Good feedback for product team.',
      responseTime: '2h 15m',
      satisfactionScore: 4,
      npsScore: 7,
      wouldRecommend: true
    },
    {
      id: 4,
      feedbackId: 'FB-004',
      customer: {
        id: 'CUST-004',
        name: 'Sneha Reddy',
        email: 'sneha.reddy@email.com',
        phone: '+91 9876543213',
        avatar: null,
        tier: 'Bronze',
        totalOrders: 6
      },
      type: 'complaint',
      category: 'Customer Service',
      rating: 1,
      title: 'Rude customer service representative',
      content: 'I called customer service regarding a billing issue and the representative was extremely rude and unhelpful. They kept interrupting me and didn\'t listen to my concern properly. This is unacceptable behavior.',
      orderId: 'ORD-2024-003',
      productId: null,
      productName: null,
      images: [],
      videos: [],
      audioNotes: ['/audio/complaint1.mp3'],
      sentiment: 'negative',
      tags: ['customer_service', 'rude', 'billing', 'complaint'],
      isVerified: true,
      isPublic: false,
      status: 'escalated',
      createdAt: '2024-02-15T11:45:00Z',
      updatedAt: '2024-02-15T14:20:00Z',
      helpfulVotes: 5,
      unhelpfulVotes: 0,
      replies: [
        {
          id: 1,
          author: 'Customer Service Manager',
          content: 'We deeply apologize for this unacceptable experience. We have identified the representative and taken corrective action. A senior team member will contact you personally to resolve your billing issue.',
          createdAt: '2024-02-15T14:20:00Z',
          isOfficial: true
        }
      ],
      location: 'Hyderabad, Telangana',
      deviceInfo: 'Phone Call',
      source: 'phone',
      followUpRequired: true,
      escalated: true,
      internalNotes: 'Escalated to HR. Representative counseled. Personal follow-up scheduled.',
      responseTime: '2h 35m',
      satisfactionScore: 1,
      npsScore: 1,
      wouldRecommend: false
    },
    {
      id: 5,
      feedbackId: 'FB-005',
      customer: {
        id: 'CUST-005',
        name: 'Vikram Singh',
        email: 'vikram.singh@email.com',
        phone: '+91 9876543214',
        avatar: null,
        tier: 'Silver',
        totalOrders: 12
      },
      type: 'suggestion',
      category: 'Feature Request',
      rating: 4,
      title: 'Suggestion for medicine reminder feature',
      content: 'It would be really helpful if the app could send reminders for taking medicines based on prescription schedules. Also, a feature to track medicine inventory at home would be great for chronic patients like me.',
      orderId: null,
      productId: null,
      productName: null,
      images: [],
      videos: [],
      audioNotes: [],
      sentiment: 'positive',
      tags: ['reminder', 'feature_request', 'chronic_care', 'inventory'],
      isVerified: true,
      isPublic: true,
      status: 'under_review',
      createdAt: '2024-02-14T13:30:00Z',
      updatedAt: '2024-02-14T13:30:00Z',
      helpfulVotes: 22,
      unhelpfulVotes: 1,
      replies: [],
      location: 'New Delhi, Delhi',
      deviceInfo: 'Website - Firefox',
      source: 'website',
      followUpRequired: false,
      escalated: false,
      internalNotes: 'Excellent suggestion. Forward to product team for roadmap consideration.',
      responseTime: null,
      satisfactionScore: 4,
      npsScore: 8,
      wouldRecommend: true
    }
  ]);

  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '5', label: '5 Stars' },
    { value: '4', label: '4 Stars' },
    { value: '3', label: '3 Stars' },
    { value: '2', label: '2 Stars' },
    { value: '1', label: '1 Star' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'product_review', label: 'Product Review' },
    { value: 'service_feedback', label: 'Service Feedback' },
    { value: 'app_feedback', label: 'App Feedback' },
    { value: 'complaint', label: 'Complaint' },
    { value: 'suggestion', label: 'Suggestion' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'published', label: 'Published' },
    { value: 'under_review', label: 'Under Review' },
    { value: 'escalated', label: 'Escalated' },
    { value: 'resolved', label: 'Resolved' }
  ];

  const filteredFeedback = feedbackData.filter(feedback => {
    const matchesSearch = feedback.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         feedback.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         feedback.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = selectedRating === 'all' || feedback.rating.toString() === selectedRating;
    const matchesType = selectedType === 'all' || feedback.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || feedback.status === selectedStatus;
    
    return matchesSearch && matchesRating && matchesType && matchesStatus;
  });

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'text-green-600';
    if (rating >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSentimentColor = (sentiment) => {
    const colors = {
      positive: 'bg-green-100 text-green-800',
      neutral: 'bg-yellow-100 text-yellow-800',
      negative: 'bg-red-100 text-red-800'
    };
    return colors[sentiment] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      published: 'bg-green-100 text-green-800',
      under_review: 'bg-yellow-100 text-yellow-800',
      escalated: 'bg-red-100 text-red-800',
      resolved: 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type) => {
    const icons = {
      product_review: Package,
      service_feedback: Truck,
      app_feedback: Smartphone,
      complaint: AlertTriangle,
      suggestion: Zap
    };
    return icons[type] || MessageSquare;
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

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const handleSelectFeedback = (feedbackId) => {
    setSelectedFeedback(prev => 
      prev.includes(feedbackId) 
        ? prev.filter(id => id !== feedbackId)
        : [...prev, feedbackId]
    );
  };

  const handleSelectAll = () => {
    if (selectedFeedback.length === filteredFeedback.length) {
      setSelectedFeedback([]);
    } else {
      setSelectedFeedback(filteredFeedback.map(feedback => feedback.id));
    }
  };

  const handleReply = (feedback) => {
    setSelectedFeedbackItem(feedback);
    setShowReplyModal(true);
  };

  const getFeedbackStats = () => {
    const total = feedbackData.length;
    const avgRating = feedbackData.reduce((sum, f) => sum + f.rating, 0) / feedbackData.length;
    const positive = feedbackData.filter(f => f.sentiment === 'positive').length;
    const negative = feedbackData.filter(f => f.sentiment === 'negative').length;
    const escalated = feedbackData.filter(f => f.escalated).length;
    const avgNPS = feedbackData.reduce((sum, f) => sum + f.npsScore, 0) / feedbackData.length;
    
    return { total, avgRating, positive, negative, escalated, avgNPS };
  };

  const stats = getFeedbackStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customer Feedback</h1>
            <p className="text-gray-600 mt-1">Monitor and respond to customer reviews, complaints, and suggestions</p>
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
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Feedback</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Rating</p>
              <p className="text-2xl font-bold text-gray-900">{stats.avgRating.toFixed(1)}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Positive</p>
              <p className="text-2xl font-bold text-green-600">{stats.positive}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ThumbsUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Negative</p>
              <p className="text-2xl font-bold text-red-600">{stats.negative}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <ThumbsDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Escalated</p>
              <p className="text-2xl font-bold text-orange-600">{stats.escalated}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg NPS</p>
              <p className="text-2xl font-bold text-purple-600">{stats.avgNPS.toFixed(1)}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600" />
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
              placeholder="Search feedback by title, content, or customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {ratingOptions.map(rating => (
              <option key={rating.value} value={rating.value}>{rating.label}</option>
            ))}
          </select>
          
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {typeOptions.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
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
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedFeedback.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedFeedback.length} feedback{selectedFeedback.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                Mark Resolved
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                Escalate
              </button>
              <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                Archive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Feedback List */}
      <div className="space-y-4">
        {filteredFeedback.map((feedback) => {
          const TypeIcon = getTypeIcon(feedback.type);
          
          return (
            <div key={feedback.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <input
                    type="checkbox"
                    checked={selectedFeedback.includes(feedback.id)}
                    onChange={() => handleSelectFeedback(feedback.id)}
                    className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getSentimentColor(feedback.sentiment).split(' ')[0]}`}>
                    <TypeIcon className={`w-6 h-6 ${getSentimentColor(feedback.sentiment).split(' ')[1]}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{feedback.title}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(feedback.sentiment)}`}>
                        {feedback.sentiment}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feedback.status)}`}>
                        {feedback.status.replace('_', ' ')}
                      </span>
                      {feedback.escalated && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Escalated
                        </span>
                      )}
                      {feedback.isVerified && (
                        <CheckCircle className="w-4 h-4 text-green-500" title="Verified Purchase" />
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      {renderStars(feedback.rating)}
                      <span className={`font-medium ${getRatingColor(feedback.rating)}`}>
                        {feedback.rating}/5
                      </span>
                    </div>
                    
                    <p className="text-gray-700 mb-4 line-clamp-3">{feedback.content}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-gray-600 mb-1">Customer</p>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{feedback.customer.name}</span>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800`}>
                            {feedback.customer.tier}
                          </span>
                        </div>
                        <p className="text-gray-500 text-xs">{feedback.customer.totalOrders} orders</p>
                      </div>
                      
                      <div>
                        <p className="text-gray-600 mb-1">Feedback Details</p>
                        <p className="text-gray-900">ID: {feedback.feedbackId}</p>
                        <p className="text-gray-500 text-xs">{feedback.type.replace('_', ' ')}</p>
                        <p className="text-gray-500 text-xs">{feedback.source}</p>
                      </div>
                      
                      <div>
                        <p className="text-gray-600 mb-1">Location & Device</p>
                        <div className="flex items-center space-x-1 mb-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-900 text-xs">{feedback.location}</span>
                        </div>
                        <p className="text-gray-500 text-xs">{feedback.deviceInfo}</p>
                      </div>
                      
                      <div>
                        <p className="text-gray-600 mb-1">Engagement</p>
                        <div className="flex items-center space-x-3 text-xs">
                          <div className="flex items-center space-x-1">
                            <ThumbsUp className="w-3 h-3 text-green-500" />
                            <span>{feedback.helpfulVotes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <ThumbsDown className="w-3 h-3 text-red-500" />
                            <span>{feedback.unhelpfulVotes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="w-3 h-3 text-blue-500" />
                            <span>{feedback.replies.length}</span>
                          </div>
                        </div>
                        <p className="text-gray-500 text-xs">NPS: {feedback.npsScore}/10</p>
                      </div>
                    </div>
                    
                    {feedback.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {feedback.tags.map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    {(feedback.images.length > 0 || feedback.videos.length > 0 || feedback.audioNotes.length > 0) && (
                      <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                        {feedback.images.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <ImageIcon className="w-4 h-4" />
                            <span>{feedback.images.length} image{feedback.images.length > 1 ? 's' : ''}</span>
                          </div>
                        )}
                        {feedback.videos.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <Video className="w-4 h-4" />
                            <span>{feedback.videos.length} video{feedback.videos.length > 1 ? 's' : ''}</span>
                          </div>
                        )}
                        {feedback.audioNotes.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <Mic className="w-4 h-4" />
                            <span>{feedback.audioNotes.length} audio note{feedback.audioNotes.length > 1 ? 's' : ''}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {feedback.replies.length > 0 && (
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">Latest Reply</h4>
                        <div className="space-y-2">
                          {feedback.replies.slice(-1).map((reply) => (
                            <div key={reply.id} className="flex items-start space-x-2">
                              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-3 h-3 text-blue-600" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="font-medium text-gray-900 text-sm">{reply.author}</span>
                                  {reply.isOfficial && (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                      Official
                                    </span>
                                  )}
                                  <span className="text-xs text-gray-500">{formatDate(reply.createdAt)}</span>
                                </div>
                                <p className="text-gray-700 text-sm">{reply.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleReply(feedback)}
                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                    title="Reply"
                  >
                    <Reply className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors" title="Flag">
                    <Flag className="w-4 h-4" />
                  </button>
                  <div className="relative">
                    <button
                      onClick={() => setShowDropdown(showDropdown === feedback.id ? null : feedback.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                    {showDropdown === feedback.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                        <div className="py-1">
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Status
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <Users className="w-4 h-4 mr-2" />
                            Assign Agent
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            <FileText className="w-4 h-4 mr-2" />
                            Add Internal Note
                          </button>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Archive
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>Created: {formatDate(feedback.createdAt)}</span>
                  </div>
                  {feedback.orderId && (
                    <div className="flex items-center space-x-1">
                      <ShoppingCart className="w-3 h-3" />
                      <span>Order: {feedback.orderId}</span>
                    </div>
                  )}
                  {feedback.responseTime && (
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Response: {feedback.responseTime}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  {!feedback.replies.length && (
                    <button 
                      onClick={() => handleReply(feedback)}
                      className="inline-flex items-center px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Reply className="w-3 h-3 mr-1" />
                      Reply
                    </button>
                  )}
                  {feedback.followUpRequired && (
                    <button className="inline-flex items-center px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                      <Clock className="w-3 h-3 mr-1" />
                      Follow Up
                    </button>
                  )}
                  <button className="inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    <Phone className="w-3 h-3 mr-1" />
                    Contact
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reply Modal */}
      {showReplyModal && selectedFeedbackItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Reply to Feedback</h2>
                <button
                  onClick={() => setShowReplyModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  {renderStars(selectedFeedbackItem.rating)}
                  <span className="font-medium text-gray-900">{selectedFeedbackItem.title}</span>
                </div>
                <p className="text-gray-700 text-sm">{selectedFeedbackItem.content}</p>
                <p className="text-gray-500 text-xs mt-2">
                  By {selectedFeedbackItem.customer.name} • {formatDate(selectedFeedbackItem.createdAt)}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Reply</label>
                  <textarea
                    rows="6"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Write your response to the customer..."
                  />
                </div>
                
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm text-gray-700">Send email notification to customer</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm text-gray-700">Mark as resolved</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowReplyModal(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Send className="w-4 h-4 mr-2 inline" />
                  Send Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredFeedback.length} of {feedbackData.length} feedback items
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

export default CustomerFeedback;