import React from 'react';

const EmptyState = ({
  icon: Icon,
  title = "No data found",
  description = "There are no items to display at the moment.",
  action,
  className = ""
}) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center ${className}`}>
      {Icon && (
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon className="w-8 h-8 text-gray-400" />
        </div>
      )}
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 mb-6 max-w-md mx-auto">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {action.icon && <action.icon className="w-4 h-4 mr-2" />}
          {action.label}
        </button>
      )}
    </div>
  );
};

export default EmptyState;