import React from 'react';
import StatusBadge from './StatusBadge';
import ActionButton from './ActionButton';
import DataCard from './DataCard';

const DataTable = ({
  data = [],
  columns = [],
  actions = [],
  renderCustomRow,
  showActions = true,
  className = "",
  emptyMessage = "No data available",
  loading = false
}) => {
  if (loading) {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${className}`}>
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center ${className}`}>
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  // If custom row renderer is provided, use it
  if (renderCustomRow) {
    return (
      <div className={`space-y-4 ${className}`}>
        {data.map((item, index) => renderCustomRow(item, index))}
      </div>
    );
  }

  // Default table rendering
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {column.header}
                </th>
              ))}
              {showActions && actions.length > 0 && (
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50">
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                    {column.render ? column.render(item, rowIndex) : (
                      <div className="text-sm text-gray-900">
                        {item[column.key] || '-'}
                      </div>
                    )}
                  </td>
                ))}
                {showActions && actions.length > 0 && (
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      {actions.map((action, actionIndex) => (
                        <ActionButton
                          key={actionIndex}
                          icon={action.icon}
                          onClick={() => action.onClick(item, rowIndex)}
                          title={action.title}
                          variant={action.variant}
                          size={action.size}
                        />
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;