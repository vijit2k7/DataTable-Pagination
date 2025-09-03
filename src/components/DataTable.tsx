import React from 'react';
import { DataRow, SortConfig, FilterConfig, PaginationConfig } from '../types/data';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import TableFilters from './TableFilters';
import TablePagination from './TablePagination';

interface DataTableProps {
  data: DataRow[];
  totalItems: number;
  sortConfig: SortConfig;
  filterConfig: FilterConfig;
  paginationConfig: PaginationConfig;
  uniqueStatuses: string[];
  onSort: (field: SortConfig['field']) => void;
  onFilterChange: (filters: Partial<FilterConfig>) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const DataTable: React.FC<DataTableProps> = ({
  data,
  totalItems,
  sortConfig,
  filterConfig,
  paginationConfig,
  uniqueStatuses,
  onSort,
  onFilterChange,
  onPageChange,
  onPageSizeChange
}) => {
  if (data.length === 0) {
    return (
      <div className="px-6 py-12 text-center">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No data found</h3>
        <p className="text-gray-500 mb-4">Try adjusting your search or filter criteria.</p>
        <button
          onClick={() => onFilterChange({ searchTerm: '', statusFilter: 'all' })}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Filters */}
      <TableFilters
        filterConfig={filterConfig}
        uniqueStatuses={uniqueStatuses}
        onFilterChange={onFilterChange}
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <TableHeader
            sortConfig={sortConfig}
            onSort={onSort}
          />
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row) => (
              <TableRow key={row.id} row={row} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <TablePagination
        paginationConfig={paginationConfig}
        totalItems={totalItems}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </div>
  );
};

export default DataTable;
