import React from 'react';

const PageHeader = ({ 
  title, 
  description, 
  actions = [], 
  className = "" 
}) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {description && <p className="text-gray-600 mt-1">{description}</p>}
        </div>
        {actions.length > 0 && (
          <div className="flex gap-2">
            {actions.map((action, index) => (
              <button
                key={index}
                onClick={action.onClick}
                className={`inline-flex items-center px-4 py-2 rounded-lg transition-colors ${
                  action.variant === 'primary' 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {action.icon && <action.icon className="w-4 h-4 mr-2" />}
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;