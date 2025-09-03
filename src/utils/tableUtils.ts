import { DataRow, SortField, SortDirection, FilterConfig, PaginationConfig } from '../types/data';
import { format } from 'date-fns';

// Sorting function
export const sortData = (data: DataRow[], field: SortField, direction: SortDirection): DataRow[] => {
  return [...data].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (field) {
      case 'patient':
        aValue = `${a.patient.firstName} ${a.patient.lastName}`.toLowerCase();
        bValue = `${b.patient.firstName} ${b.patient.lastName}`.toLowerCase();
        break;
      case 'status':
        aValue = a.status.toLowerCase();
        bValue = b.status.toLowerCase();
        break;
      case 'serviceDate':
        aValue = a.serviceDate.getTime();
        bValue = b.serviceDate.getTime();
        break;
      case 'lastUpdated':
        aValue = a.lastUpdated.getTime();
        bValue = b.lastUpdated.getTime();
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return direction === 'asc' ? 1 : -1;
    return 0;
  });
};

// Filtering function
export const filterData = (data: DataRow[], filters: FilterConfig): DataRow[] => {
  return data.filter(row => {
    // Search term filter (on patient name)
    if (filters.searchTerm) {
      const patientName = `${row.patient.firstName} ${row.patient.lastName}`.toLowerCase();
      if (!patientName.includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
    }

    // Status filter
    if (filters.statusFilter && filters.statusFilter !== 'all') {
      if (row.status !== filters.statusFilter) {
        return false;
      }
    }

    return true;
  });
};

// Pagination function
export const paginateData = (data: DataRow[], pagination: PaginationConfig): DataRow[] => {
  const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
  const endIndex = startIndex + pagination.pageSize;
  return data.slice(startIndex, endIndex);
};

// Format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Format date
export const formatDate = (date: Date): string => {
  return format(date, 'MMM dd, yyyy');
};

// Format date with time
export const formatDateTime = (date: Date): string => {
  return format(date, 'MMM dd, yyyy');
};

// Get unique statuses for filter dropdown
export const getUniqueStatuses = (data: DataRow[]): string[] => {
  const statuses = Array.from(new Set(data.map(row => row.status)));
  return statuses.sort();
};

// Calculate total pages
export const calculateTotalPages = (totalItems: number, pageSize: number): number => {
  return Math.ceil(totalItems / pageSize);
};
