import React, { useState, useEffect } from 'react';
import DataTable from './components/DataTable';
import { DataRow, SortConfig, FilterConfig, PaginationConfig } from './types/data';
import { dummyData } from './data/dummyData';
import { sortData, filterData, paginateData, getUniqueStatuses } from './utils/tableUtils';

function App() {
  const [data, setData] = useState<DataRow[]>([]);
  const [filteredData, setFilteredData] = useState<DataRow[]>([]);
  const [displayData, setDisplayData] = useState<DataRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'lastUpdated',
    direction: 'desc'
  });
  const [filterConfig, setFilterConfig] = useState<FilterConfig>({
    searchTerm: '',
    statusFilter: 'all'
  });
  const [paginationConfig, setPaginationConfig] = useState<PaginationConfig>({
    currentPage: 1,
    pageSize: 10,
    totalItems: 0
  });

  // Load data on component mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setData(dummyData);
      setLoading(false);
    };
    loadData();
  }, []);

  // Apply filters and sorting when data or configs change
  useEffect(() => {
    if (data.length === 0) return;

    let processed = [...data];
    
    // Apply filters
    processed = filterData(processed, filterConfig);
    
    // Apply sorting
    processed = sortData(processed, sortConfig.field, sortConfig.direction);
    
    setFilteredData(processed);
    
    // Reset to first page when filters change
    setPaginationConfig(prev => ({
      ...prev,
      currentPage: 1,
      totalItems: processed.length
    }));
  }, [data, filterConfig, sortConfig]);

  // Apply pagination when filtered data changes
  useEffect(() => {
    if (filteredData.length === 0) return;
    
    const paginated = paginateData(filteredData, paginationConfig);
    setDisplayData(paginated);
  }, [filteredData, paginationConfig]);

  const handleSort = (field: SortConfig['field']) => {
    setSortConfig(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleFilterChange = (newFilters: Partial<FilterConfig>) => {
    setFilterConfig(prev => ({ ...prev, ...newFilters }));
  };

  const handlePageChange = (newPage: number) => {
    setPaginationConfig(prev => ({ ...prev, currentPage: newPage }));
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPaginationConfig(prev => ({ 
      ...prev, 
      pageSize: newPageSize, 
      currentPage: 1 
    }));
  };

  const uniqueStatuses = getUniqueStatuses(data);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-semibold text-gray-900">Data Table</h1>
            <p className="mt-1 text-sm text-gray-500">
              Showing {displayData.length} of {filteredData.length} results
            </p>
          </div>
          
          <DataTable
            data={displayData}
            totalItems={filteredData.length}
            sortConfig={sortConfig}
            filterConfig={filterConfig}
            paginationConfig={paginationConfig}
            uniqueStatuses={uniqueStatuses}
            onSort={handleSort}
            onFilterChange={handleFilterChange}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
