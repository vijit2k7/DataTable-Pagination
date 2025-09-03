import React from 'react';
import { SortConfig, SortField, TableField } from '../types/data';
import clsx from 'clsx';

interface TableHeaderProps {
  sortConfig: SortConfig;
  onSort: (field: SortField) => void;
}

const TableHeader: React.FC<TableHeaderProps> = ({ sortConfig, onSort }) => {
  const columns: { field: TableField; label: string; sortable: boolean }[] = [
    { field: 'patient', label: 'Patient', sortable: true },
    { field: 'serviceDate', label: 'Service Date', sortable: true },
    { field: 'insuranceCarrier', label: 'Insurance Carrier', sortable: false },
    { field: 'amount', label: 'Amount', sortable: false },
    { field: 'status', label: 'Status', sortable: true },
    { field: 'lastUpdated', label: 'Last Updated', sortable: true },
    { field: 'user', label: 'User', sortable: false },
    { field: 'dateSent', label: 'Date Sent', sortable: false },
    { field: 'dateSentOrig', label: 'Date Sent Orig', sortable: false },
    { field: 'pmsSyncStatus', label: 'PMS Sync Status', sortable: false },
    { field: 'provider', label: 'Provider', sortable: false }
  ];

  const getSortIcon = (field: TableField) => {
    // Only show sort icons for sortable fields
    if (!columns.find(col => col.field === field)?.sortable) {
      return null;
    }

    if (sortConfig.field !== field) {
      return (
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }

    if (sortConfig.direction === 'asc') {
      return (
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      );
    }

    return (
      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );
  };

  return (
    <thead className="bg-gray-50">
      <tr>
        {columns.map((column) => (
          <th
            key={column.field}
            className={clsx(
              'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
              column.sortable && 'cursor-pointer hover:bg-gray-100 select-none',
              column.sortable && 'group'
            )}
            onClick={() => column.sortable && onSort(column.field as SortField)}
          >
            <div className={clsx(
              'flex items-center space-x-1',
              column.sortable && 'group-hover:text-gray-700'
            )}>
              <span>{column.label}</span>
              {column.sortable && (
                <span className="ml-1">
                  {getSortIcon(column.field)}
                </span>
              )}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
