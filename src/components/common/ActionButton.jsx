import React from 'react';

const ActionButton = ({ 
  icon: Icon, 
  onClick, 
  title, 
  variant = 'default',
  size = 'md',
  className = "" 
}) => {
  const getVariantClasses = (variant) => {
    const variants = {
      default: 'text-gray-600 hover:bg-gray-50',
      primary: 'text-blue-600 hover:bg-blue-50',
      success: 'text-green-600 hover:bg-green-50',
      warning: 'text-yellow-600 hover:bg-yellow-50',
      danger: 'text-red-600 hover:bg-red-50',
      info: 'text-purple-600 hover:bg-purple-50'
    };
    return variants[variant] || variants.default;
  };

  const getSizeClasses = (size) => {
    const sizes = {
      sm: 'p-1',
      md: 'p-2',
      lg: 'p-3'
    };
    return sizes[size] || sizes.md;
  };

  const getIconSize = (size) => {
    const iconSizes = {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-5 h-5'
    };
    return iconSizes[size] || iconSizes.md;
  };

  return (
    <button
      onClick={onClick}
      title={title}
      className={`${getSizeClasses(size)} ${getVariantClasses(variant)} rounded-lg transition-colors ${className}`}
    >
      <Icon className={getIconSize(size)} />
    </button>
  );
};

export default ActionButton;