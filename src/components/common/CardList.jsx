import React from 'react';
import StatusBadge from './StatusBadge';
import ActionButton from './ActionButton';
import DataCard from './DataCard';

const CardList = ({
  data = [],
  renderCard,
  actions = [],
  showActions = true,
  className = "",
  cardClassName = "bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow",
  emptyMessage = "No items found",
  loading = false,
  columns = 1
}) => {
  const getGridColumns = () => {
    const colMap = {
      1: 'grid-cols-1',
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
    };
    return colMap[columns] || 'grid-cols-1';
  };

  if (loading) {
    return (
      <div className={`space-y-4 ${className}`}>
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`${cardClassName} animate-pulse`}>
            <div className="h-32 bg-gray-200 rounded-lg"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className={`${cardClassName} text-center ${className}`}>
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  if (columns > 1) {
    return (
      <div className={`grid ${getGridColumns()} gap-6 ${className}`}>
        {data.map((item, index) => (
          <div key={index} className={cardClassName}>
            {renderCard ? renderCard(item, index) : (
              <div>
                <pre className="text-sm text-gray-600">
                  {JSON.stringify(item, null, 2)}
                </pre>
              </div>
            )}
            {showActions && actions.length > 0 && (
              <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t border-gray-200">
                {actions.map((action, actionIndex) => (
                  <ActionButton
                    key={actionIndex}
                    icon={action.icon}
                    onClick={() => action.onClick(item, index)}
                    title={action.title}
                    variant={action.variant}
                    size={action.size}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {data.map((item, index) => (
        <div key={index} className={cardClassName}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {renderCard ? renderCard(item, index) : (
                <div>
                  <pre className="text-sm text-gray-600">
                    {JSON.stringify(item, null, 2)}
                  </pre>
                </div>
              )}
            </div>
            {showActions && actions.length > 0 && (
              <div className="flex items-center space-x-2 ml-4">
                {actions.map((action, actionIndex) => (
                  <ActionButton
                    key={actionIndex}
                    icon={action.icon}
                    onClick={() => action.onClick(item, index)}
                    title={action.title}
                    variant={action.variant}
                    size={action.size}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardList;