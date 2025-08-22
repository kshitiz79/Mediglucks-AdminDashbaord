import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Users from './pages/Users';
import Reports from './pages/reports/Reports';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';

// Category Management
import ParentCategories from './pages/ParentCategories';
import SubCategories from './pages/SubCategories';
import CategorieTypes from './pages/CategorieTypes';
import Categories from './pages/Categories';

// Product Form
import ProductForm from './pages/ProductForm';
import AllProductForm from './pages/AllProductForm';

// Product Management
import AddProduct from './pages/products/AddProduct';
import Inventory from './pages/products/Inventory';
import BulkUpload from './pages/products/BulkUpload';

// Order Management
import PendingOrders from './pages/orders/PendingOrders';
import Returns from './pages/orders/Returns';
import Invoices from './pages/orders/Invoices';
import OrderAnalytics from './pages/orders/OrderAnalytics';

// Customer
import AllCustomers from './pages/customers/AllCustomers';
import CustomerProfiles from './pages/customers/CustomerProfiles';
import CustomerFeedback from './pages/customers/CustomerFeedback';
import LoyaltyProgram from './pages/customers/LoyaltyProgram';
import CustomerAnalytics from './pages/customers/CustomerAnalytics';
import CustomerSettings from './pages/customers/CustomerSettings';
import CustomerSupport from './pages/customers/CustomerSupport';

// Marketing
import Campaigns from './pages/marketing/Campaigns';
import EmailMarketing from './pages/marketing/EmailMarketing';
import Coupons from './pages/marketing/Coupons';
import Banners from './pages/marketing/Banners';

// Payment Management
import Transactions from './pages/payments/Transactions';
import Refunds from './pages/payments/Refunds';
import PaymentGateway from './pages/payments/PaymentGateway';

// Reports & Analytics
import SalesReports from './pages/reports/SalesReports';
import CustomerInsights from './pages/reports/CustomerInsights';
import ProductInsights from './pages/reports/ProductInsights';
import MarketingPerformance from './pages/reports/MarketingPerformance';

// Inventory Alerts
import LowStockAlerts from './pages/alerts/LowStockAlerts';
import ExpiryAlerts from './pages/alerts/ExpiryAlerts';

// Content Management
import Homepage from './pages/cms/Homepage';
import BlogManagement from './pages/cms/BlogManagement';
import Faqs from './pages/cms/Faqs';

// Support & Help
import AdminSupport from './pages/support/CustomerSupport';
import AdminHelp from './pages/support/AdminHelp';

// User Management
import AdminUsers from './pages/users/AdminUsers';
import Roles from './pages/users/Roles';
import ActivityLogs from './pages/users/ActivityLogs';

// Settings
import GeneralSettings from './pages/settings/GeneralSettings';
import ShippingSettings from './pages/settings/ShippingSettings';
import TaxSettings from './pages/settings/TaxSettings';
import NotificationSettings from './pages/settings/NotificationSettings';
import SecuritySettings from './pages/settings/SecuritySettings';
import ApiManagement from './pages/settings/ApiManagement';

import './App.css';
import AdminLayoutEnhanced from './components/Layout/AdminLayoutEnhanced';

function App() {
  return (
    <Router>
      <div className="App">
        <AdminLayoutEnhanced>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Category Management */}
            <Route path="/parent-categories" element={<ParentCategories />} />
            <Route path="/sub-categories" element={<SubCategories />} />
            <Route path="/categorie-types" element={<CategorieTypes />} />
            <Route path="/categories" element={<Categories />} />

            {/* Product Form */}
            <Route path="/products-form" element={<ProductForm />} />
            <Route path="/all-products-form" element={<AllProductForm />} />

            {/* Product Management */}
            <Route path="/products" element={<Products />} />
            <Route path="/products/add" element={<AddProduct />} />
            <Route path="/products/inventory" element={<Inventory />} />
            <Route path="/products/bulk-upload" element={<BulkUpload />} />

            {/* Order Management */}
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/pending" element={<PendingOrders />} />
            <Route path="/orders/returns" element={<Returns />} />
            <Route path="/orders/invoices" element={<Invoices />} />
            <Route path="/orders/analytics" element={<OrderAnalytics />} />

            {/* Customer Management */}
            <Route path="/customers" element={<AllCustomers />} />
            <Route path="/customers/profiles" element={<CustomerProfiles />} />
            <Route path="/customers/feedback" element={<CustomerFeedback />} />
            <Route path="/customers/loyalty" element={<LoyaltyProgram />} />
            <Route path="/customers/analytics" element={<CustomerAnalytics />} />
            <Route path="/customers/settings" element={<CustomerSettings />} />
            <Route path="/customers/support" element={<CustomerSupport />} />

            {/* Marketing */}
            <Route path="/marketing/campaigns" element={<Campaigns />} />
            <Route path="/marketing/email" element={<EmailMarketing />} />
            <Route path="/marketing/notifications" element={<Notifications />} />

            {/* Promotions */}
            <Route path="/marketing/coupons" element={<Coupons />} />
            <Route path="/marketing/banners" element={<Banners />} />

            {/* Payment Management */}
            <Route path="/payments/transactions" element={<Transactions />} />
            <Route path="/payments/refunds" element={<Refunds />} />
            <Route path="/payments/gateway" element={<PaymentGateway />} />

            {/* Reports & Analytics */}
            <Route path="/reports" element={<Reports />} />
            <Route path="/reports/sales" element={<SalesReports />} />
            <Route path="/reports/customers" element={<CustomerInsights />} />
            <Route path="/reports/products" element={<ProductInsights />} />
            <Route path="/reports/marketing" element={<MarketingPerformance />} />

            {/* Inventory Alerts */}
            <Route path="/alerts/stock" element={<LowStockAlerts />} />
            <Route path="/alerts/expiry" element={<ExpiryAlerts />} />

            {/* Content Management */}
            <Route path="/cms/homepage" element={<Homepage />} />
            <Route path="/cms/blog" element={<BlogManagement />} />
            <Route path="/cms/faqs" element={<Faqs />} />

            {/* Support & Help */}
            <Route path="/support/tickets" element={<AdminSupport />} />
            <Route path="/support/help" element={<AdminHelp />} />

            {/* User Management */}
            <Route path="/users" element={<Users />} />
            <Route path="/users/admins" element={<AdminUsers />} />
            <Route path="/users/roles" element={<Roles />} />
            <Route path="/users/logs" element={<ActivityLogs />} />

            {/* Settings */}
            <Route path="/settings" element={<Settings />} />
            <Route path="/settings/general" element={<GeneralSettings />} />
            <Route path="/settings/shipping" element={<ShippingSettings />} />
            <Route path="/settings/tax" element={<TaxSettings />} />
            <Route path="/settings/notifications" element={<NotificationSettings />} />
            <Route path="/settings/security" element={<SecuritySettings />} />
            <Route path="/settings/api" element={<ApiManagement />} />

            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AdminLayoutEnhanced>
      </div>
    </Router>
  );
}

export default App;