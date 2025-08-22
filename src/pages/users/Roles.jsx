import React, { useState } from 'react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Shield,
  Users,
  Settings,
  Eye,
  Copy,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Key,
  Lock,
  Unlock,
  MoreVertical,
  Save,
  X
} from 'lucide-react';

const Roles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showDropdown, setShowDropdown] = useState(null);

  // Sample roles data
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access with all permissions',
      userCount: 1,
      permissions: [
        'dashboard', 'products', 'orders', 'customers', 'inventory', 
        'reports', 'settings', 'users', 'roles', 'api', 'billing'
      ],
      isSystem: true,
      createdAt: '2023-01-15T10:00:00Z',
      updatedAt: '2023-01-15T10:00:00Z'
    },
    {
      id: 2,
      name: 'Admin',
      description: 'Administrative access to most features',
      userCount: 3,
      permissions: [
        'dashboard', 'products', 'orders', 'customers', 'inventory', 
        'reports', 'settings'
      ],
      isSystem: false,
      createdAt: '2023-02-01T14:30:00Z',
      updatedAt: '2024-01-15T09:20:00Z'
    },
    {
      id: 3,
      name: 'Manager',
      description: 'Management level access to operations',
      userCount: 2,
      permissions: [
        'dashboard', 'products', 'orders', 'customers', 'inventory', 'reports'
      ],
      isSystem: false,
      createdAt: '2023-03-10T11:15:00Z',
      updatedAt: '2023-12-05T16:45:00Z'
    },
    {
      id: 4,
      name: 'Editor',
      description: 'Content management and product editing',
      userCount: 1,
      permissions: [
        'dashboard', 'products', 'inventory'
      ],
      isSystem: false,
      createdAt: '2023-04-05T13:20:00Z',
      updatedAt: '2023-11-20T10:30:00Z'
    },
    {
      id: 5,
      name: 'Support',
      description: 'Customer support and order management',
      userCount: 2,
      permissions: [
        'dashboard', 'orders', 'customers'
      ],
      isSystem: false,
      createdAt: '2023-05-12T15:45:00Z',
      updatedAt: '2023-10-08T14:15:00Z'
    },
    {
      id: 6,
      name: 'Viewer',
      description: 'Read-only access to reports and analytics',
      userCount: 0,
      permissions: [
        'dashboard', 'reports'
      ],
      isSystem: false,
      createdAt: '2023-06-20T09:30:00Z',
      updatedAt: '2023-06-20T09:30:00Z'
    }
  ]);

  // Available permissions
  const availablePermissions = [
    { id: 'dashboard', name: 'Dashboard', description: 'View dashboard and analytics' },
    { id: 'products', name: 'Products', description: 'Manage products and categories' },
    { id: 'orders', name: 'Orders', description: 'View and manage orders' },
    { id: 'customers', name: 'Customers', description: 'Manage customer accounts' },
    { id: 'inventory', name: 'Inventory', description: 'Manage stock and inventory' },
    { id: 'reports', name: 'Reports', description: 'View reports and analytics' },
    { id: 'settings', name: 'Settings', description: 'Manage system settings' },
    { id: 'users', name: 'Users', description: 'Manage admin users' },
    { id: 'roles', name: 'Roles', description: 'Manage roles and permissions' },
    { id: 'api', name: 'API Management', description: 'Manage API keys and webhooks' },
    { id: 'billing', name: 'Billing', description: 'Manage billing and subscriptions' }
  ];

  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: []
  });

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleAddRole = () => {
    const role = {
      id: roles.length + 1,
      ...newRole,
      userCount: 0,
      isSystem: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setRoles([...roles, role]);
    setNewRole({ name: '', description: '', permissions: [] });
    setShowAddModal(false);
  };

  const handleEditRole = (role) => {
    setSelectedRole(role);
    setNewRole({
      name: role.name,
      description: role.description,
      permissions: [...role.permissions]
    });
    setShowEditModal(true);
  };

  const handleUpdateRole = () => {
    setRoles(roles.map(role => 
      role.id === selectedRole.id 
        ? { ...role, ...newRole, updatedAt: new Date().toISOString() }
        : role
    ));
    setShowEditModal(false);
    setSelectedRole(null);
    setNewRole({ name: '', description: '', permissions: [] });
  };

  const handleDeleteRole = (roleId) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      setRoles(roles.filter(role => role.id !== roleId));
    }
  };

  const handlePermissionToggle = (permissionId) => {
    setNewRole(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter(p => p !== permissionId)
        : [...prev.permissions, permissionId]
    }));
  };

  const duplicateRole = (role) => {
    const duplicatedRole = {
      ...role,
      id: roles.length + 1,
      name: `${role.name} (Copy)`,
      userCount: 0,
      isSystem: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setRoles([...roles, duplicatedRole]);
  };

  const getRoleStats = () => {
    const totalRoles = roles.length;
    const systemRoles = roles.filter(r => r.isSystem).length;
    const customRoles = roles.filter(r => !r.isSystem).length;
    const totalUsers = roles.reduce((sum, role) => sum + role.userCount, 0);
    
    return { totalRoles, systemRoles, customRoles, totalUsers };
  };

  const stats = getRoleStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Roles & Permissions</h1>
            <p className="text-gray-600 mt-1">Manage user roles and their access permissions</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Settings className="w-4 h-4 mr-2" />
              Manage Permissions
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Role
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Roles</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalRoles}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">System Roles</p>
              <p className="text-2xl font-bold text-gray-900">{stats.systemRoles}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Custom Roles</p>
              <p className="text-2xl font-bold text-gray-900">{stats.customRoles}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Unlock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search roles by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRoles.map((role) => (
          <div key={role.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  role.isSystem ? 'bg-purple-100' : 'bg-blue-100'
                }`}>
                  <Shield className={`w-5 h-5 ${
                    role.isSystem ? 'text-purple-600' : 'text-blue-600'
                  }`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                  {role.isSystem && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      System Role
                    </span>
                  )}
                </div>
              </div>
              
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(showDropdown === role.id ? null : role.id)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
                {showDropdown === role.id && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10">
                    <div className="py-1">
                      <button 
                        onClick={() => handleEditRole(role)}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        disabled={role.isSystem}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Role
                      </button>
                      <button 
                        onClick={() => duplicateRole(role)}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Duplicate
                      </button>
                      <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Eye className="w-4 h-4 mr-2" />
                        View Users
                      </button>
                      {!role.isSystem && (
                        <button 
                          onClick={() => handleDeleteRole(role.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Role
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-gray-600 text-sm mb-4">{role.description}</p>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{role.userCount} users</span>
              </div>
              <div className="flex items-center space-x-2">
                <Key className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{role.permissions.length} permissions</span>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-xs font-medium text-gray-500 mb-2">PERMISSIONS</p>
              <div className="flex flex-wrap gap-1">
                {role.permissions.slice(0, 4).map((permission) => (
                  <span key={permission} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {permission}
                  </span>
                ))}
                {role.permissions.length > 4 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    +{role.permissions.length - 4} more
                  </span>
                )}
              </div>
            </div>
            
            <div className="text-xs text-gray-500 border-t border-gray-100 pt-3">
              <div>Created: {formatDate(role.createdAt)}</div>
              <div>Updated: {formatDate(role.updatedAt)}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Role Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Role</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role Name *</label>
                  <input
                    type="text"
                    value={newRole.name}
                    onChange={(e) => setNewRole({...newRole, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter role name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newRole.description}
                    onChange={(e) => setNewRole({...newRole, description: e.target.value})}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the role and its responsibilities"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Permissions</label>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {availablePermissions.map((permission) => (
                      <div key={permission.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                        <input
                          type="checkbox"
                          checked={newRole.permissions.includes(permission.id)}
                          onChange={() => handlePermissionToggle(permission.id)}
                          className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{permission.name}</h4>
                          <p className="text-sm text-gray-500">{permission.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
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
                  onClick={handleAddRole}
                  disabled={!newRole.name.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4 mr-2 inline" />
                  Create Role
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Role Modal */}
      {showEditModal && selectedRole && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Edit Role: {selectedRole.name}</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role Name *</label>
                  <input
                    type="text"
                    value={newRole.name}
                    onChange={(e) => setNewRole({...newRole, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter role name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newRole.description}
                    onChange={(e) => setNewRole({...newRole, description: e.target.value})}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the role and its responsibilities"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Permissions</label>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {availablePermissions.map((permission) => (
                      <div key={permission.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                        <input
                          type="checkbox"
                          checked={newRole.permissions.includes(permission.id)}
                          onChange={() => handlePermissionToggle(permission.id)}
                          className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{permission.name}</h4>
                          <p className="text-sm text-gray-500">{permission.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateRole}
                  disabled={!newRole.name.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4 mr-2 inline" />
                  Update Role
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roles;