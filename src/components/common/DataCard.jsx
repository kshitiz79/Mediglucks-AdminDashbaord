import React from 'react';

const DataCard = ({ 
  title, 
  data = [], 
  className = "",
  titleClassName = "text-xs text-gray-600 mb-1"
}) => {
  return (
    <div className={`bg-gray-50 rounded-lg p-3 ${className}`}>
      <p className={titleClassName}>{title}</p>
      <div className="space-y-1">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between text-xs">
            <span>{item.label}:</span>
            <span className={`font-medium ${item.className || ''}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataCard;