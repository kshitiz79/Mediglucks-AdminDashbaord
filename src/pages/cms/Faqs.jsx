import React, { useState } from 'react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  CheckCircle,
  XCircle,
  Clock,
  Save,
  X,
  RefreshCw,
  Download,
  Upload,
  Move,
  Copy,
  Tag,
  Users,
  TrendingUp,
  MessageSquare,
  AlertTriangle,
  Info
} from 'lucide-react';

const Faqs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedFaqs, setSelectedFaqs] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [editingFaq, setEditingFaq] = useState(null);

  // Sample FAQs data
  const [faqs, setFaqs] = useState([
    {
      id: 1,
      question: 'How do I place an order on Medi Glucks?',
      answer: 'To place an order, simply browse our products, add items to your cart, and proceed to checkout. You can pay using various methods including UPI, credit/debit cards, or cash on delivery.',
      category: 'Orders',
      status: 'published',
      priority: 'high',
      views: 1250,
      helpful: 89,
      notHelpful: 12,
      tags: ['ordering', 'checkout', 'payment'],
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-02-10T14:30:00Z',
      author: 'Admin',
      featured: true
    },
    {
      id: 2,
      question: 'What payment methods do you accept?',
      answer: 'We accept multiple payment methods including UPI (Google Pay, PhonePe, Paytm), credit/debit cards (Visa, MasterCard, RuPay), net banking, digital wallets, and cash on delivery (COD) for eligible orders.',
      category: 'Payment',
      status: 'published',
      priority: 'high',
      views: 980,
      helpful: 76,
      notHelpful: 8,
      tags: ['payment', 'upi', 'cards', 'cod'],
      createdAt: '2024-01-20T11:30:00Z',
      updatedAt: '2024-02-05T09:15:00Z',
      author: 'Admin',
      featured: true
    },
    {
      id: 3,
      question: 'How long does delivery take?',
      answer: 'Standard delivery takes 1-3 business days within the city and 3-7 business days for other locations. Express delivery is available for same-day or next-day delivery in select areas.',
      category: 'Delivery',
      status: 'published',
      priority: 'high',
      views: 1450,
      helpful: 112,
      notHelpful: 15,
      tags: ['delivery', 'shipping', 'timeline'],
      createdAt: '2024-01-25T14:20:00Z',
      updatedAt: '2024-02-12T16:45:00Z',
      author: 'Admin',
      featured: true
    },
    {
      id: 4,
      question: 'Do I need a prescription for all medicines?',
      answer: 'No, you don\'t need a prescription for over-the-counter (OTC) medicines. However, prescription medicines require a valid prescription from a registered medical practitioner. You can upload your prescription during checkout.',
      category: 'Medicines',
      status: 'published',
      priority: 'high',
      views: 2100,
      helpful: 156,
      notHelpful: 23,
      tags: ['prescription', 'medicines', 'otc'],
      createdAt: '2024-02-01T09:45:00Z',
      updatedAt: '2024-02-15T11:20:00Z',
      author: 'Dr. Sarah Johnson',
      featured: true
    },
    {
      id: 5,
      question: 'Can I return or exchange products?',
      answer: 'Yes, we have a 7-day return policy for unopened products in original packaging. Medicines and health supplements cannot be returned once opened due to safety regulations. Please contact our customer support for return requests.',
      category: 'Returns',
      status: 'published',
      priority: 'medium',
      views: 750,
      helpful: 45,
      notHelpful: 18,
      tags: ['returns', 'exchange', 'policy'],
      createdAt: '2024-02-05T13:10:00Z',
      updatedAt: '2024-02-18T10:30:00Z',
      author: 'Admin',
      featured: false
    },
    {
      id: 6,
      question: 'How do I track my order?',
      answer: 'Once your order is shipped, you\'ll receive a tracking number via SMS and email. You can track your order status in the "My Orders" section of your account or use the tracking link provided.',
      category: 'Orders',
      status: 'published',
      priority: 'medium',
      views: 890,
      helpful: 67,
      notHelpful: 9,
      tags: ['tracking', 'orders', 'shipping'],
      createdAt: '2024-02-08T15:25:00Z',
      updatedAt: '2024-02-19T12:15:00Z',
      author: 'Admin',
      featured: false
    },
    {
      id: 7,
      question: 'Are your medicines genuine and safe?',
      answer: 'Yes, all our medicines are sourced directly from licensed manufacturers and authorized distributors. We maintain proper storage conditions and check expiry dates regularly to ensure product quality and safety.',
      category: 'Medicines',
      status: 'published',
      priority: 'high',
      views: 1680,
      helpful: 134,
      notHelpful: 11,
      tags: ['genuine', 'safety', 'quality'],
      createdAt: '2024-02-10T08:40:00Z',
      updatedAt: '2024-02-20T14:50:00Z',
      author: 'Dr. Rajesh Kumar',
      featured: true
    },
    {
      id: 8,
      question: 'Do you offer customer support?',
      answer: 'Yes, we provide 24/7 customer support through phone, email, and live chat. Our healthcare experts are available to help with product queries, order issues, and general health-related questions.',
      category: 'Support',
      status: 'draft',
      priority: 'medium',
      views: 0,
      helpful: 0,
      notHelpful: 0,
      tags: ['support', 'customer service', 'help'],
      createdAt: '2024-02-18T16:30:00Z',
      updatedAt: '2024-02-20T09:20:00Z',
      author: 'Admin',
      featured: false
    }
  ]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Orders', label: 'Orders' },
    { value: 'Payment', label: 'Payment' },
    { value: 'Delivery', label: 'Delivery' },
    { value: 'Medicines', label: 'Medicines' },
    { value: 'Returns', label: 'Returns' },
    { value: 'Support', label: 'Support' },
    { value: 'Account', label: 'Account' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'published', label: 'Published' },
    { value: 'draft', label: 'Draft' },
    { value: 'archived', label: 'Archived' }
  ];

  const [newFaq, setNewFaq] = useState({
    question: '',
    answer: '',
    category: '',
    priority: 'medium',
    tags: [],
    status: 'draft'
  });

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || faq.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-gray-100 text-gray-800',
      archived: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      published: CheckCircle,
      draft: Clock,
      archived: XCircle
    };
    return icons[status] || Clock;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-blue-100 text-blue-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleSelectFaq = (faqId) => {
    setSelectedFaqs(prev => 
      prev.includes(faqId) 
        ? prev.filter(id => id !== faqId)
        : [...prev, faqId]
    );
  };

  const handleSelectAll = () => {
    if (selectedFaqs.length === filteredFaqs.length) {
      setSelectedFaqs([]);
    } else {
      setSelectedFaqs(filteredFaqs.map(faq => faq.id));
    }
  };

  const handleAddFaq = () => {
    const faq = {
      id: faqs.length + 1,
      ...newFaq,
      views: 0,
      helpful: 0,
      notHelpful: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      author: 'Admin',
      featured: false
    };
    
    setFaqs([...faqs, faq]);
    setNewFaq({ question: '', answer: '', category: '', priority: 'medium', tags: [], status: 'draft' });
    setShowAddModal(false);
  };

  const handleDeleteFaq = (faqId) => {
    if (window.confirm('Are you sure you want to delete this FAQ?')) {
      setFaqs(faqs.filter(faq => faq.id !== faqId));
    }
  };

  const getFaqStats = () => {
    const total = faqs.length;
    const published = faqs.filter(f => f.status === 'published').length;
    const drafts = faqs.filter(f => f.status === 'draft').length;
    const totalViews = faqs.reduce((sum, faq) => sum + faq.views, 0);
    
    return { total, published, drafts, totalViews };
  };

  const stats = getFaqStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FAQ Management</h1>
            <p className="text-gray-600 mt-1">Manage frequently asked questions and help content</p>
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
            <button 
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add FAQ
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total FAQs</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Published</p>
              <p className="text-2xl font-bold text-gray-900">{stats.published}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Drafts</p>
              <p className="text-2xl font-bold text-gray-900">{stats.drafts}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Views</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalViews.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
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
              placeholder="Search FAQs by question, answer, or tags..."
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
            {categories.map(category => (
              <option key={category.value} value={category.value}>{category.label}</option>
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
      {selectedFaqs.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedFaqs.length} FAQ{selectedFaqs.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                Publish
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                Draft
              </button>
              <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQs List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Frequently Asked Questions</h3>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedFaqs.length === filteredFaqs.length && filteredFaqs.length > 0}
                onChange={handleSelectAll}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-500">Select All</span>
            </div>
          </div>
        </div>
        
        <div className="divide-y divide-gray-100">
          {filteredFaqs.map((faq) => {
            const StatusIcon = getStatusIcon(faq.status);
            const isExpanded = expandedFaq === faq.id;
            
            return (
              <div key={faq.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-4">
                  <input
                    type="checkbox"
                    checked={selectedFaqs.includes(faq.id)}
                    onChange={() => handleSelectFaq(faq.id)}
                    className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                          {faq.featured && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              Featured
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-4 mb-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(faq.status)}`}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {faq.status}
                          </span>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(faq.priority)}`}>
                            {faq.priority} priority
                          </span>
                          <span className="text-sm text-gray-500">{faq.category}</span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{faq.views} views</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>{faq.helpful} helpful</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <XCircle className="w-4 h-4 text-red-500" />
                            <span>{faq.notHelpful} not helpful</span>
                          </div>
                          <span>By {faq.author}</span>
                          <span>Updated {formatDate(faq.updatedAt)}</span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {faq.tags.map((tag, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              <Tag className="w-3 h-3 mr-1" />
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        {isExpanded && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <h4 className="font-medium text-gray-900 mb-2">Answer:</h4>
                            <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          title={isExpanded ? 'Collapse' : 'Expand'}
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                        
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit FAQ">
                          <Edit className="w-4 h-4" />
                        </button>
                        
                        <div className="relative">
                          <button
                            onClick={() => setShowDropdown(showDropdown === faq.id ? null : faq.id)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </button>
                          {showDropdown === faq.id && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                              <div className="py-1">
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Copy className="w-4 h-4 mr-2" />
                                  Duplicate
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <TrendingUp className="w-4 h-4 mr-2" />
                                  Analytics
                                </button>
                                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <Move className="w-4 h-4 mr-2" />
                                  Change Category
                                </button>
                                <button 
                                  onClick={() => handleDeleteFaq(faq.id)}
                                  className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add FAQ Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Add New FAQ</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Question *</label>
                  <input
                    type="text"
                    value={newFaq.question}
                    onChange={(e) => setNewFaq({...newFaq, question: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter the frequently asked question"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Answer *</label>
                  <textarea
                    value={newFaq.answer}
                    onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})}
                    rows="6"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Provide a detailed answer to the question"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                    <select
                      value={newFaq.category}
                      onChange={(e) => setNewFaq({...newFaq, category: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Category</option>
                      {categories.slice(1).map(category => (
                        <option key={category.value} value={category.value}>{category.label}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select
                      value={newFaq.priority}
                      onChange={(e) => setNewFaq({...newFaq, priority: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter tags separated by commas"
                  />
                  <p className="text-xs text-gray-500 mt-1">Add relevant tags to help users find this FAQ</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={newFaq.status}
                    onChange={(e) => setNewFaq({...newFaq, status: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddFaq}
                  disabled={!newFaq.question.trim() || !newFaq.answer.trim() || !newFaq.category}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4 mr-2 inline" />
                  Add FAQ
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
            Showing {filteredFaqs.length} of {faqs.length} FAQs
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

export default Faqs;