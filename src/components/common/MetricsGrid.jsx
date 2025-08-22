import React from 'react';
import StatsCard from './StatsCard';

const MetricsGrid = ({ 
  metrics = [], 
  columns = 'auto',
  className = "",
  cardClassName = ""
}) => {
  // Determine grid columns based on metrics length or explicit columns prop
  const getGridColumns = () => {
    if (columns !== 'auto') return columns;
    
    const count = metrics.length;
    if (count <= 2) return 'grid-cols-1 md:grid-cols-2';
    if (count <= 3) return 'grid-cols-1 md:grid-cols-3';
    if (count <= 4) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
    if (count <= 5) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-5';
    if (count <= 6) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6';
    if (count <= 8) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8';
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
  };

  if (!metrics || metrics.length === 0) {
    return null;
  }

  return (
    <div className={`grid ${getGridColumns()} gap-6 ${className}`}>
      {metrics.map((metric, index) => (
        <StatsCard
          key={metric.key || index}
          title={metric.title}
          value={metric.value}
          icon={metric.icon}
          color={metric.color || 'blue'}
          trend={metric.trend}
          subtitle={metric.subtitle}
          className={cardClassName}
        />
      ))}
    </div>
  );
};

export default MetricsGrid;