export interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

export interface InsuranceCarrier {
  name: string;
  plan: string;
  isPrimary: boolean;
}

export interface Provider {
  id: string;
  firstName: string;
  lastName: string;
}

export interface User {
  initials: string;
  name: string;
}

export interface DataRow {
  id: string;
  patient: Patient;
  serviceDate: Date;
  insuranceCarrier: InsuranceCarrier;
  amount: number;
  status: string;
  lastUpdated: Date;
  user: User;
  dateSent: Date;
  dateSentOrig: Date;
  pmsSyncStatus: string;
  provider: Provider;
}

// All possible table fields
export type TableField = 'patient' | 'serviceDate' | 'insuranceCarrier' | 'amount' | 'status' | 'lastUpdated' | 'user' | 'dateSent' | 'dateSentOrig' | 'pmsSyncStatus' | 'provider';

// Only the fields that can be sorted
export type SortField = 'patient' | 'status' | 'serviceDate' | 'lastUpdated';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

export interface FilterConfig {
  searchTerm: string;
  statusFilter: string;
}

export interface PaginationConfig {
  currentPage: number;
  pageSize: number;
  totalItems: number;
}
