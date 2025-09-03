import React from 'react';
import { PaginationConfig } from '../types/data';
import { calculateTotalPages } from '../utils/tableUtils';

interface TablePaginationProps {
  paginationConfig: PaginationConfig;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const TablePagination: React.FC<TablePaginationProps> = ({
  paginationConfig,
  totalItems,
  onPageChange,
  onPageSizeChange
}) => {
  const totalPages = calculateTotalPages(totalItems, paginationConfig.pageSize);
  const pageSizeOptions = [10, 25, 50];

  const getPageNumbers = () => {
    const pages = [];
    const currentPage = paginationConfig.currentPage;
    const total = totalPages;

    // Always show first page
    if (total > 0) {
      pages.push(1);
    }

    // Show pages around current page
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(total - 1, currentPage + 1);

    if (start > 2) {
      pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      if (i > 1 && i < total) {
        pages.push(i);
      }
    }

    if (end < total - 1) {
      pages.push('...');
    }

    // Always show last page
    if (total > 1) {
      pages.push(total);
    }

    return pages;
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Page Size Selector */}
        <div className="flex items-center space-x-2">
          <label htmlFor="page-size" className="text-sm text-gray-700">
            Show
          </label>
          <select
            id="page-size"
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            value={paginationConfig.pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span className="text-sm text-gray-700">entries</span>
        </div>

        {/* Pagination Info */}
        <div className="text-sm text-gray-700">
          Showing{' '}
          <span className="font-medium">
            {(paginationConfig.currentPage - 1) * paginationConfig.pageSize + 1}
          </span>{' '}
          to{' '}
          <span className="font-medium">
            {Math.min(paginationConfig.currentPage * paginationConfig.pageSize, totalItems)}
          </span>{' '}
          of{' '}
          <span className="font-medium">{totalItems}</span> results
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center space-x-1">
          {/* Previous Button */}
          <button
            onClick={() => onPageChange(paginationConfig.currentPage - 1)}
            disabled={paginationConfig.currentPage === 1}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Previous
          </button>

          {/* Page Numbers */}
          <div className="flex items-center space-x-1">
            {getPageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && onPageChange(page)}
                disabled={page === '...'}
                className={`
                  px-3 py-1 border rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                  ${page === paginationConfig.currentPage
                    ? 'border-blue-500 bg-blue-50 text-blue-600'
                    : page === '...'
                    ? 'border-gray-300 text-gray-400 cursor-default'
                    : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                  }
                `}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() => onPageChange(paginationConfig.currentPage + 1)}
            disabled={paginationConfig.currentPage === totalPages}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TablePagination;
