import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  Video,
  MessageSquare,
  HelpCircle,
  FileText,
  Download,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Play,
  Clock,
  User,
  Star,
  Lightbulb,
  Settings,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Package,
  CreditCard,
  Truck,
  BarChart3,
  Mail,
  Phone,
  Globe,
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

const AdminHelp = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedSection, setExpandedSection] = useState(null);
  const [activeTab, setActiveTab] = useState('guides');

  // Help content data
  const helpCategories = [
    { value: 'all', label: 'All Categories', icon: BookOpen },
    { value: 'getting-started', label: 'Getting Started', icon: Zap },
    { value: 'products', label: 'Product Management', icon: Package },
    { value: 'orders', label: 'Order Management', icon: Truck },
    { value: 'customers', label: 'Customer Management', icon: Users },
    { value: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { value: 'settings', label: 'Settings', icon: Settings },
    { value: 'security', label: 'Security', icon: Shield }
  ];

  const quickStartGuides = [
    {
      id: 1,
      title: 'Dashboard Overview',
      description: 'Learn about the main dashboard and key metrics',
      category: 'getting-started',
      duration: '5 min',
      difficulty: 'Beginner',
      views: 1250,
      rating: 4.8,
      lastUpdated: '2024-02-15',
      type: 'guide',
      content: 'Step-by-step guide to understanding your dashboard...'
    },
    {
      id: 2,
      title: 'Adding Your First Product',
      description: 'Complete guide to adding products with categories and pricing',
      category: 'products',
      duration: '8 min',
      difficulty: 'Beginner',
      views: 980,
      rating: 4.9,
      lastUpdated: '2024-02-18',
      type: 'guide',
      content: 'Learn how to add products step by step...'
    },
    {
      id: 3,
      title: 'Managing Customer Orders',
      description: 'How to process, track, and manage customer orders',
      category: 'orders',
      duration: '12 min',
      difficulty: 'Intermediate',
      views: 750,
      rating: 4.7,
      lastUpdated: '2024-02-20',
      type: 'guide',
      content: 'Complete order management workflow...'
    },
    {
      id: 4,
      title: 'Setting Up Payment Methods',
      description: 'Configure payment gateways and methods',
      category: 'settings',
      duration: '10 min',
      difficulty: 'Intermediate',
      views: 650,
      rating: 4.6,
      lastUpdated: '2024-02-12',
      type: 'guide',
      content: 'Payment gateway configuration guide...'
    }
  ];

  const videoTutorials = [
    {
      id: 1,
      title: 'Complete Dashboard Walkthrough',
      description: 'Comprehensive video tour of the admin dashboard',
      category: 'getting-started',
      duration: '15 min',
      views: 2100,
      rating: 4.9,
      thumbnail: '/images/video-thumb-1.jpg',
      videoUrl: 'https://example.com/video1'
    },
    {
      id: 2,
      title: 'Product Management Masterclass',
      description: 'Advanced product management techniques and best practices',
      category: 'products',
      duration: '25 min',
      views: 1800,
      rating: 4.8,
      thumbnail: '/images/video-thumb-2.jpg',
      videoUrl: 'https://example.com/video2'
    },
    {
      id: 3,
      title: 'Analytics and Reporting Deep Dive',
      description: 'Understanding reports and making data-driven decisions',
      category: 'reports',
      duration: '20 min',
      views: 1200,
      rating: 4.7,
      thumbnail: '/images/video-thumb-3.jpg',
      videoUrl: 'https://example.com/video3'
    }
  ];

  const faqs = [
    {
      id: 1,
      question: 'How do I reset my admin password?',
      answer: 'Go to Settings > Security > Change Password. Enter your current password and set a new one. Make sure it meets the security requirements.',
      category: 'security',
      helpful: 89,
      views: 1250
    },
    {
      id: 2,
      question: 'Can I bulk upload products?',
      answer: 'Yes, you can bulk upload products using the CSV import feature. Go to Products > Bulk Upload and download the template file first.',
      category: 'products',
      helpful: 76,
      views: 980
    },
    {
      id: 3,
      question: 'How do I set up automated email notifications?',
      answer: 'Navigate to Settings > Notifications and configure your email preferences. You can set up notifications for orders, low stock, and customer activities.',
      category: 'settings',
      helpful: 65,
      views: 750
    },
    {
      id: 4,
      question: 'What payment methods are supported?',
      answer: 'We support UPI, credit/debit cards, net banking, digital wallets, and cash on delivery. You can configure these in Settings > Payment Methods.',
      category: 'settings',
      helpful: 92,
      views: 1100
    }
  ];

  const resources = [
    {
      id: 1,
      title: 'API Documentation',
      description: 'Complete API reference for developers',
      type: 'documentation',
      url: '/api-docs',
      icon: FileText
    },
    {
      id: 2,
      title: 'Best Practices Guide',
      description: 'Recommended practices for optimal performance',
      type: 'guide',
      url: '/best-practices',
      icon: Lightbulb
    },
    {
      id: 3,
      title: 'Security Guidelines',
      description: 'Keep your store secure with these guidelines',
      type: 'security',
      url: '/security-guide',
      icon: Shield
    },
    {
      id: 4,
      title: 'Troubleshooting Guide',
      description: 'Common issues and their solutions',
      type: 'troubleshooting',
      url: '/troubleshooting',
      icon: HelpCircle
    }
  ];

  const filteredContent = (content) => {
    return content.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Beginner': 'bg-green-100 text-green-800',
      'Intermediate': 'bg-yellow-100 text-yellow-800',
      'Advanced': 'bg-red-100 text-red-800'
    };
    return colors[difficulty] || 'bg-gray-100 text-gray-800';
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const renderGuidesTab = () => (
    <div className="space-y-6">
      {filteredContent(quickStartGuides).map((guide) => (
        <div key={guide.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{guide.title}</h3>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
                  {guide.difficulty}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{guide.description}</p>
              
              <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{guide.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="w-4 h-4" />
                  <span>{guide.views} views</span>
                </div>
                <div className="flex items-center space-x-1">
                  {renderStars(guide.rating)}
                  <span className="ml-1">{guide.rating}</span>
                </div>
                <span>Updated {guide.lastUpdated}</span>
              </div>
              
              <div className="flex space-x-3">
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Read Guide
                </button>
                <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </button>
              </div>
            </div>
            
            <div className="ml-6">
              <div className="w-24 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderVideosTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredContent(videoTutorials).map((video) => (
        <div key={video.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
          <div className="aspect-video bg-gray-200 flex items-center justify-center relative">
            <Play className="w-12 h-12 text-white bg-black bg-opacity-50 rounded-full p-3 cursor-pointer hover:bg-opacity-70 transition-colors" />
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
              {video.duration}
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{video.title}</h3>
            <p className="text-gray-600 mb-4">{video.description}</p>
            
            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
              <div className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>{video.views} views</span>
              </div>
              <div className="flex items-center space-x-1">
                {renderStars(video.rating)}
                <span className="ml-1">{video.rating}</span>
              </div>
            </div>
            
            <button className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Play className="w-4 h-4 mr-2" />
              Watch Video
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderFaqsTab = () => (
    <div className="space-y-4">
      {filteredContent(faqs).map((faq) => {
        const isExpanded = expandedSection === faq.id;
        
        return (
          <div key={faq.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
            <button
              onClick={() => setExpandedSection(isExpanded ? null : faq.id)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
              {isExpanded ? (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-400" />
              )}
            </button>
            
            {isExpanded && (
              <div className="px-6 pb-4">
                <p className="text-gray-700 mb-4">{faq.answer}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span>{faq.views} views</span>
                    <span>{faq.helpful} found this helpful</span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Helpful
                    </button>
                    <button className="inline-flex items-center px-3 py-1 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <MessageSquare className="w-3 h-3 mr-1" />
                      Feedback
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderResourcesTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {resources.map((resource) => {
        const IconComponent = resource.icon;
        
        return (
          <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <IconComponent className="w-6 h-6 text-blue-600" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Resource
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const tabs = [
    { id: 'guides', label: 'Quick Start Guides', icon: BookOpen },
    { id: 'videos', label: 'Video Tutorials', icon: Video },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'resources', label: 'Resources', icon: FileText }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Help Center</h1>
            <p className="text-gray-600 mt-1">Find guides, tutorials, and resources to help you manage your store</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Support
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Download All Guides
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Quick Start</h3>
              <p className="text-blue-100">Get up and running fast</p>
            </div>
          </div>
          <button className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-colors">
            Start Tutorial
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Live Chat</h3>
              <p className="text-green-100">Get instant help</p>
            </div>
          </div>
          <button className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-colors">
            Start Chat
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Video Guides</h3>
              <p className="text-purple-100">Watch and learn</p>
            </div>
          </div>
          <button className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-colors">
            Watch Now
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search guides, tutorials, and FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {helpCategories.map(category => (
              <option key={category.value} value={category.value}>{category.label}</option>
            ))}
          </select>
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
        {activeTab === 'guides' && renderGuidesTab()}
        {activeTab === 'videos' && renderVideosTab()}
        {activeTab === 'faqs' && renderFaqsTab()}
        {activeTab === 'resources' && renderResourcesTab()}
      </div>

      {/* Contact Support */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Still Need Help?</h3>
          <p className="text-gray-600 mb-6">Can't find what you're looking for? Our support team is here to help.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Live Chat
            </button>
            <button className="inline-flex items-center px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Mail className="w-5 h-5 mr-2" />
              Send Email
            </button>
            <button className="inline-flex items-center px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Phone className="w-5 h-5 mr-2" />
              Call Support
            </button>
          </div>
          
          <div className="mt-6 text-sm text-gray-500">
            <p>Support Hours: Monday - Friday, 9:00 AM - 6:00 PM IST</p>
            <p>Average Response Time: 2 hours</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHelp;