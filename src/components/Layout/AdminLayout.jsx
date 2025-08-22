import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Megaphone,
  BarChart3,
  Settings,
  Bell,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Shield,
  FileText,
  HelpCircle,
  Star,
  AlertTriangle,
  UserCog,
  Globe,
  MessageSquare,
  Zap,
  Archive,
  Tags,
  Mail,
  Truck,
  Calculator,
  BookOpen,
  Key,
  Clock,
  RotateCcw,
  Upload,
  BoxIcon,
  Search
} from 'lucide-react';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/dashboard', 
      icon: LayoutDashboard,
      type: 'single'
    },


{
      name: 'Category Manage..',
      icon: BoxIcon,
      type: 'dropdown',
      children: [

            { name: 'Parent Categories', href: '/parent-categories', icon: Package },
                        { name: 'Sub Categories', href: '/sub-categories', icon: Package },
                                  { name: ' Categorie Type', href: '/categorie-types', icon: Package },
                                { name: 'All Categories', href: '/categories', icon: Package },
                      
     
      ]
    },



 {
      name: 'Product Form',
      icon: Package,
      type: 'dropdown',
      children: [
        { name: ' Add Product Form', href: '/products-form', icon: Package },
            { name: ' All Product Form', href: '/all-products-form', icon: Package },
     
      ]
    },




    {
      name: 'Product Management',
      icon: Package,
      type: 'dropdown',
      children: [
        { name: 'All Products', href: '/products', icon: Package },
        { name: 'Add Product', href: '/products/add', icon: Package },
  
        { name: 'Inventory', href: '/products/inventory', icon: Archive },
        { name: 'Bulk Upload', href: '/products/bulk-upload', icon: Upload }
      ]
    },
    {
      name: 'Order Management',
      icon: ShoppingCart,
      type: 'dropdown',
      children: [
        { name: 'All Orders', href: '/orders', icon: ShoppingCart },
        { name: 'Pending Orders', href: '/orders/pending', icon: AlertTriangle },
        { name: 'Returns & Refunds', href: '/orders/returns', icon: RotateCcw },
        { name: 'Invoices', href: '/orders/invoices', icon: FileText },
        { name: 'Order Analytics', href: '/orders/analytics', icon: BarChart3 }
      ]
    },
    {
      name: 'Customer',
      icon: Users,
      type: 'dropdown',
      children: [
        { name: 'All Customers', href: '/customers', icon: Users },
        { name: 'Customer Profiles', href: '/customers/profiles', icon: User },
        { name: 'Customer Feedback', href: '/customers/feedback', icon: MessageSquare },
        { name: 'Loyalty Program', href: '/customers/loyalty', icon: Star }
      ]
    },
    {
  name: 'Marketing',
  icon: Megaphone,
  type: 'dropdown',
  children: [
    { name: 'Campaigns', href: '/marketing/campaigns', icon: Megaphone },
    { name: 'Email Marketing', href: '/marketing/email', icon: Mail },
    { name: 'Push Notifications', href: '/marketing/notifications', icon: Bell }
  ]
},
{
  name: 'Promotions',
  icon: Tags,
  type: 'dropdown',
  children: [
    { name: 'Coupons', href: '/marketing/coupons', icon: Tags },
    { name: 'Banners', href: '/marketing/banners', icon: Globe }
  ]
},


    {
      name: 'Payment Management',
      icon: CreditCard,
      type: 'dropdown',
      children: [
        { name: 'Transactions', href: '/payments/transactions', icon: CreditCard },
        { name: 'Refunds', href: '/payments/refunds', icon: RotateCcw },
        { name: 'Payment Gateway', href: '/payments/gateway', icon: Zap }
      ]
    },
    {
      name: 'Reports & Analytics',
      icon: BarChart3,
      type: 'dropdown',
      children: [
        { name: 'Sales Reports', href: '/reports/sales', icon: BarChart3 },
        { name: 'Customer Insights', href: '/reports/customers', icon: Users },
        { name: 'Product Insights', href: '/reports/products', icon: Package },
        { name: 'Marketing Performance', href: '/reports/marketing', icon: Megaphone }
      ]
    },
    {
      name: 'Inventory Alerts',
      icon: AlertTriangle,
      type: 'dropdown',
      children: [
        { name: 'Low Stock Alerts', href: '/alerts/stock', icon: AlertTriangle },
        { name: 'Expiry Alerts', href: '/alerts/expiry', icon: Clock }
      ]
    },
    {
      name: 'Content Management',
      icon: FileText,
      type: 'dropdown',
      children: [
        { name: 'Homepage', href: '/cms/homepage', icon: Globe },
        { name: 'Blog Management', href: '/cms/blog', icon: BookOpen },
        { name: 'FAQs', href: '/cms/faqs', icon: HelpCircle }
      ]
    },
    {
      name: 'Support & Help',
      icon: HelpCircle,
      type: 'dropdown',
      children: [
        { name: 'Customer Support', href: '/support/tickets', icon: MessageSquare },
        { name: 'Admin Help', href: '/support/help', icon: HelpCircle }
      ]
    },
    {
      name: 'User Management',
      icon: UserCog,
      type: 'dropdown',
      children: [
        { name: 'Admin Users', href: '/users/admins', icon: UserCog },
        { name: 'Roles & Permissions', href: '/users/roles', icon: Shield },
        { name: 'Activity Logs', href: '/users/logs', icon: FileText }
      ]
    },
    {
      name: 'Settings',
      icon: Settings,
      type: 'dropdown',
      children: [
        { name: 'General Settings', href: '/settings/general', icon: Settings },
        { name: 'Shipping Settings', href: '/settings/shipping', icon: Truck },
        { name: 'Tax Settings', href: '/settings/tax', icon: Calculator },
        { name: 'Notification Settings', href: '/settings/notifications', icon: Bell },
        { name: 'Security Settings', href: '/settings/security', icon: Shield },
        { name: 'API Management', href: '/settings/api', icon: Key }
      ]
    }
  ];

  const toggleMenu = (menuName) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  const handleNavigation = (href) => {
    navigate(href);
    setSidebarOpen(false);
  };

  const isActiveRoute = (href) => {
    return location.pathname === href;
  };

  const isParentActive = (children) => {
    return children.some(child => location.pathname === child.href);
  };

  const getCurrentPageTitle = () => {
    // Check single items first
    const singleItem = navigation.find(item => 
      item.type === 'single' && item.href === location.pathname
    );
    if (singleItem) return singleItem.name;

    // Check dropdown children
    for (const item of navigation) {
      if (item.type === 'dropdown' && item.children) {
        const childItem = item.children.find(child => child.href === location.pathname);
        if (childItem) return childItem.name;
      }
    }
    
    return 'Dashboard';
  };

 return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-gray-600 opacity-75"></div>
        </div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-xl flex flex-col`}>
        
        {/* Sidebar header - Fixed */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-white/10 flex-shrink-0">
          <button 
            onClick={() => handleNavigation('/dashboard')} 
            className="text-xl font-bold text-white hover:text-blue-200 transition-colors"
          >
            Medi Glucks Admin
          </button>
          <button
            className="lg:hidden text-white hover:bg-white/10 p-1 rounded transition-colors"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation - Scrollable */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/20 min-h-0">
          <div className="px-3 py-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              
              if (item.type === 'single') {
                const isActive = isActiveRoute(item.href);
                
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.href)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-white/20 text-white shadow-lg border-l-4 border-blue-300'
                        : 'text-white/80 hover:bg-white/10 hover:text-white hover:shadow-md'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                    {item.name}
                  </button>
                );
              }
              
              if (item.type === 'dropdown') {
                const isExpanded = expandedMenus[item.name];
                const isParentItemActive = isParentActive(item.children);
                
                return (
                  <div key={item.name}>
                    <button
                      onClick={() => toggleMenu(item.name)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                        isParentItemActive
                          ? 'bg-white/20 text-white shadow-lg border-l-4 border-blue-300'
                          : 'text-white/80 hover:bg-white/10 hover:text-white hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center">
                        <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                        {item.name}
                      </div>
                      <div className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>
                    
                    {/* Dropdown items */}
                    <div className={`mt-1 space-y-1 transition-all duration-300 ease-in-out ${
                      isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                    }`}>
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        const isActive = isActiveRoute(child.href);
                        
                        return (
                          <button
                            key={child.name}
                            onClick={() => handleNavigation(child.href)}
                            className={`w-full flex items-center px-4 py-2.5 ml-4 text-sm rounded-lg transition-all duration-200 group ${
                              isActive
                                ? 'bg-white/25 text-white shadow-md border-l-2 border-white/50'
                                : 'text-white/70 hover:bg-white/10 hover:text-white hover:border-l-2 hover:border-white/30'
                            }`}
                          >
                            <ChildIcon className="w-4 h-4 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform" />
                            {child.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }
              
              return null;
            })}
          </div>
        </nav>

        {/* Footer - Fixed */}
        <div className="p-4 border-t border-white/10 flex-shrink-0">
          <div className="text-xs text-white/60 text-center">
            © 2025 Medi Glucks Admin
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0 min-w-0">
        {/* Header - Fixed */}
      <header className="bg-white shadow-lg border-b border-gray-100 flex-shrink-0 backdrop-blur-sm">
          <div className="flex items-center justify-between h-16 px-6 max-w-full">
            <div className="flex items-center space-x-4">
              <button
                className="lg:hidden text-gray-600 hover:text-gray-800 hover:bg-gray-50 p-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="hidden lg:block w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
                <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                  {getCurrentPageTitle()}
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              {/* Search Bar */}
              <div className="hidden md:flex items-center bg-gray-50 rounded-xl px-4 py-2 mr-3 min-w-[280px] max-w-md">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Search products, orders, customers..." 
                  className="bg-transparent border-0 outline-none text-sm text-gray-600 placeholder-gray-400 flex-1"
                />
              </div>

              {/* Quick Actions */}
              <div className="flex items-center space-x-1">
                {/* Notifications */}
                <button className="relative p-2.5 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-xl transition-all duration-200 group">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-r from-red-500 to-red-600 rounded-full animate-pulse shadow-sm"></span>
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-400 rounded-full animate-ping"></span>
                </button>

                {/* Messages */}
                <button className="relative p-2.5 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-xl transition-all duration-200">
                  <MessageSquare className="w-5 h-5" />
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-500 rounded-full"></span>
                </button>

                {/* Settings Quick Access */}
                <button className="p-2.5 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-xl transition-all duration-200">
                  <Settings className="w-5 h-5" />
                </button>

                {/* Divider */}
                <div className="h-8 w-px bg-gray-200 mx-2"></div>

                {/* User Profile Dropdown */}
                <div className="relative">
                  <button className="flex items-center space-x-3 p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-xl transition-all duration-200 group">
                    <div className="relative">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-sm">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="hidden md:block text-left">
                      <div className="text-sm font-semibold text-gray-800">Admin User</div>
                      <div className="text-xs text-gray-500">Super Admin</div>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content - Scrollable */}
        <main className="flex-1 overflow-y-auto bg-gray-50 min-h-0">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;