import React from 'react';
import PageHeader from './PageHeader';
import MetricsGrid from './MetricsGrid';
import FilterBar from './FilterBar';
import TabNavigation from './TabNavigation';
import Pagination from './Pagination';

const PageLayout = ({
  // Header props
  title,
  description,
  headerActions = [],
  
  // Metrics props
  metrics = [],
  metricsColumns = 'auto',
  showMetrics = true,
  
  // Filter props
  searchTerm = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters = [],
  showFilters = false,
  
  // Tab props
  tabs = [],
  activeTab = '',
  onTabChange,
  showTabs = false,
  
  // Content
  children,
  
  // Pagination props
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange,
  showPagination = false,
  paginationText = 'Showing',
  
  // Layout props
  className = '',
  spacing = 'space-y-6'
}) => {
  return (
    <div className={`${spacing} ${className}`}>
      {/* Page Header */}
      <PageHeader
        title={title}
        description={description}
        actions={headerActions}
      />

      {/* Metrics Grid */}
      {showMetrics && metrics.length > 0 && (
        <MetricsGrid
          metrics={metrics}
          columns={metricsColumns}
        />
      )}

      {/* Filter Bar */}
      {showFilters && (
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={onSearchChange}
          searchPlaceholder={searchPlaceholder}
          filters={filters}
        />
      )}

      {/* Tab Navigation */}
      {showTabs && tabs.length > 0 && (
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
      )}

      {/* Main Content */}
      <div>
        {children}
      </div>

      {/* Pagination */}
      {showPagination && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={onPageChange}
          showingText={paginationText}
        />
      )}
    </div>
  );
};

export default PageLayout;