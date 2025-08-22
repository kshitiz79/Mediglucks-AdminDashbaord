import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  Calendar,
  User,
  Tag,
  Image as ImageIcon,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  MessageSquare,
  Heart,
  Share2,
  BookOpen,
  Bookmark,
  Upload,
  Save,
  X,
  RefreshCw,
  Download
} from 'lucide-react';

const BlogManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState('table');

  // Sample blog posts data
  const [blogPosts] = useState([
    {
      id: 1,
      title: '10 Essential Vitamins for Better Health',
      slug: '10-essential-vitamins-better-health',
      excerpt: 'Discover the most important vitamins your body needs and how to get them naturally through food and supplements.',
      content: 'Full blog content here...',
      featuredImage: '/images/vitamins-blog.jpg',
      author: 'Dr. Sarah Johnson',
      authorAvatar: '/images/author1.jpg',
      category: 'Health Tips',
      tags: ['vitamins', 'health', 'nutrition', 'wellness'],
      status: 'published',
      publishedAt: '2024-02-18T10:00:00Z',
      createdAt: '2024-02-15T14:30:00Z',
      updatedAt: '2024-02-18T10:00:00Z',
      views: 2450,
      likes: 89,
      comments: 23,
      shares: 15,
      readTime: 5,
      seoTitle: '10 Essential Vitamins for Better Health - Complete Guide',
      seoDescription: 'Learn about the 10 most important vitamins for optimal health, their benefits, and natural food sources.',
      featured: true
    },
    {
      id: 2,
      title: 'Managing Diabetes: A Complete Guide',
      slug: 'managing-diabetes-complete-guide',
      excerpt: 'Learn effective strategies for managing diabetes, including diet, exercise, and medication management.',
      content: 'Full blog content here...',
      featuredImage: '/images/diabetes-blog.jpg',
      author: 'Dr. Rajesh Kumar',
      authorAvatar: '/images/author2.jpg',
      category: 'Medical Conditions',
      tags: ['diabetes', 'health management', 'diet', 'exercise'],
      status: 'published',
      publishedAt: '2024-02-16T09:30:00Z',
      createdAt: '2024-02-12T11:20:00Z',
      updatedAt: '2024-02-16T09:30:00Z',
      views: 1890,
      likes: 67,
      comments: 31,
      shares: 22,
      readTime: 8,
      seoTitle: 'Diabetes Management Guide - Tips for Better Control',
      seoDescription: 'Comprehensive guide to managing diabetes effectively with diet, exercise, and proper medication.',
      featured: false
    },
    {
      id: 3,
      title: 'Natural Remedies for Common Cold',
      slug: 'natural-remedies-common-cold',
      excerpt: 'Explore effective natural remedies and home treatments for common cold symptoms.',
      content: 'Full blog content here...',
      featuredImage: '/images/cold-remedies-blog.jpg',
      author: 'Dr. Priya Sharma',
      authorAvatar: '/images/author3.jpg',
      category: 'Home Remedies',
      tags: ['cold', 'natural remedies', 'home treatment', 'immunity'],
      status: 'draft',
      publishedAt: null,
      createdAt: '2024-02-19T16:45:00Z',
      updatedAt: '2024-02-20T08:15:00Z',
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      readTime: 6,
      seoTitle: 'Natural Cold Remedies - Effective Home Treatments',
      seoDescription: 'Discover proven natural remedies and home treatments for common cold symptoms.',
      featured: false
    },
    {
      id: 4,
      title: 'Mental Health Awareness: Breaking the Stigma',
      slug: 'mental-health-awareness-breaking-stigma',
      excerpt: 'Understanding mental health issues and how to support those who are struggling.',
      content: 'Full blog content here...',
      featuredImage: '/images/mental-health-blog.jpg',
      author: 'Dr. Amit Patel',
      authorAvatar: '/images/author4.jpg',
      category: 'Mental Health',
      tags: ['mental health', 'awareness', 'support', 'wellness'],
      status: 'scheduled',
      publishedAt: '2024-02-25T10:00:00Z',
      createdAt: '2024-02-18T13:20:00Z',
      updatedAt: '2024-02-19T09:45:00Z',
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      readTime: 7,
      seoTitle: 'Mental Health Awareness - Breaking Stigma Together',
      seoDescription: 'Learn about mental health awareness and how to support those struggling with mental health issues.',
      featured: true
    },
    {
      id: 5,
      title: 'Healthy Eating Habits for Busy Professionals',
      slug: 'healthy-eating-habits-busy-professionals',
      excerpt: 'Practical tips for maintaining a healthy diet even with a busy work schedule.',
      content: 'Full blog content here...',
      featuredImage: '/images/healthy-eating-blog.jpg',
      author: 'Dr. Sneha Reddy',
      authorAvatar: '/images/author5.jpg',
      category: 'Nutrition',
      tags: ['nutrition', 'healthy eating', 'busy lifestyle', 'meal planning'],
      status: 'published',
      publishedAt: '2024-02-14T12:00:00Z',
      createdAt: '2024-02-10T10:30:00Z',
      updatedAt: '2024-02-14T12:00:00Z',
      views: 3200,
      likes: 124,
      comments: 45,
      shares: 38,
      readTime: 4,
      seoTitle: 'Healthy Eating Tips for Busy Professionals',
      seoDescription: 'Discover practical healthy eating habits and meal planning tips for busy professionals.',
      featured: false
    }
  ]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Health Tips', label: 'Health Tips' },
    { value: 'Medical Conditions', label: 'Medical Conditions' },
    { value: 'Home Remedies', label: 'Home Remedies' },
    { value: 'Mental Health', label: 'Mental Health' },
    { value: 'Nutrition', label: 'Nutrition' },
    { value: 'Fitness', label: 'Fitness' },
    { value: 'Wellness', label: 'Wellness' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'published', label: 'Published' },
    { value: 'draft', label: 'Draft' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'archived', label: 'Archived' }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || post.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-gray-100 text-gray-800',
      scheduled: 'bg-blue-100 text-blue-800',
      archived: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      published: CheckCircle,
      draft: FileText,
      scheduled: Clock,
      archived: XCircle
    };
    return icons[status] || FileText;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSelectPost = (postId) => {
    setSelectedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPosts.length === filteredPosts.length) {
      setSelectedPosts([]);
    } else {
      setSelectedPosts(filteredPosts.map(post => post.id));
    }
  };

  const getBlogStats = () => {
    const total = blogPosts.length;
    const published = blogPosts.filter(p => p.status === 'published').length;
    const drafts = blogPosts.filter(p => p.status === 'draft').length;
    const totalViews = blogPosts.reduce((sum, post) => sum + post.views, 0);
    
    return { total, published, drafts, totalViews };
  };

  const stats = getBlogStats();

  const renderTableView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedPosts.length === filteredPosts.length && filteredPosts.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Post
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Author & Category
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Engagement
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredPosts.map((post) => {
              const StatusIcon = getStatusIcon(post.status);
              
              return (
                <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedPosts.includes(post.id)}
                      onChange={() => handleSelectPost(post.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-16 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ImageIcon className="w-6 h-6 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-sm font-semibold text-gray-900 truncate">{post.title}</h3>
                          {post.featured && (
                            <Bookmark className="w-4 h-4 text-yellow-500" title="Featured" />
                          )}
                        </div>
                        <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-500">{post.readTime} min read</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{post.author}</div>
                      <div className="text-sm text-gray-500">{post.category}</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {post.tags.slice(0, 2).map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {tag}
                          </span>
                        ))}
                        {post.tags.length > 2 && (
                          <span className="text-xs text-gray-500">+{post.tags.length - 2}</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm space-y-1">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Eye className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-600">{post.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-600">{post.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageSquare className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-600">{post.comments}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="text-gray-900">{formatDate(post.publishedAt || post.createdAt)}</div>
                      <div className="text-xs text-gray-500">
                        {post.status === 'published' ? 'Published' : 
                         post.status === 'scheduled' ? 'Scheduled' : 'Created'}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View Post">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors" title="Edit Post">
                        <Edit className="w-4 h-4" />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setShowDropdown(showDropdown === post.id ? null : post.id)}
                          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                        {showDropdown === post.id && (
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
                                <Share2 className="w-4 h-4 mr-2" />
                                Share
                              </button>
                              <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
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

  const renderCardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredPosts.map((post) => {
        const StatusIcon = getStatusIcon(post.status);
        
        return (
          <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <ImageIcon className="w-12 h-12 text-gray-400" />
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {post.status}
                  </span>
                  {post.featured && (
                    <Bookmark className="w-4 h-4 text-yellow-500" title="Featured" />
                  )}
                </div>
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(showDropdown === post.id ? null : post.id)}
                    className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
              
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{post.author}</p>
                  <p className="text-xs text-gray-500">{post.category}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{post.views}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-3 h-3" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageSquare className="w-3 h-3" />
                    <span>{post.comments}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{post.readTime} min</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  <Edit className="w-4 h-4 mr-1 inline" />
                  Edit
                </button>
                <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="px-3 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Blog Management</h1>
            <p className="text-gray-600 mt-1">Create and manage your blog content</p>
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
              New Post
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Posts</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-600" />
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
              <FileText className="w-6 h-6 text-yellow-600" />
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
              placeholder="Search posts by title, author, or tags..."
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

          <div className="flex border border-gray-200 rounded-lg">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                viewMode === 'cards' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Cards
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedPosts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedPosts.length} post{selectedPosts.length > 1 ? 's' : ''} selected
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

      {/* Blog Posts */}
      {viewMode === 'table' ? renderTableView() : renderCardView()}

      {/* Pagination */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredPosts.length} of {blogPosts.length} posts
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

export default BlogManagement;