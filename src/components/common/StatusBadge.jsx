import React from 'react';

const StatusBadge = ({ 
  status, 
  variant = 'default',
  icon: Icon = null,
  className = "" 
}) => {
  const getStatusColor = (status, variant) => {
    const colorMaps = {
      default: {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-gray-100 text-gray-800',
        pending: 'bg-yellow-100 text-yellow-800',
        completed: 'bg-green-100 text-green-800',
        failed: 'bg-red-100 text-red-800',
        cancelled: 'bg-gray-100 text-gray-800',
        scheduled: 'bg-blue-100 text-blue-800',
        paused: 'bg-yellow-100 text-yellow-800',
        expired: 'bg-red-100 text-red-800',
        draft: 'bg-purple-100 text-purple-800'
      },
      priority: {
        low: 'bg-blue-100 text-blue-800',
        medium: 'bg-yellow-100 text-yellow-800',
        high: 'bg-orange-100 text-orange-800',
        urgent: 'bg-red-100 text-red-800'
      },
      risk: {
        low: 'bg-green-100 text-green-800',
        medium: 'bg-yellow-100 text-yellow-800',
        high: 'bg-red-100 text-red-800'
      }
    };

    return colorMaps[variant]?.[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status, variant)} ${className}`}>
      {Icon && <Icon className="w-3 h-3 mr-1" />}
      {status}
    </span>
  );
};

export default StatusBadge;