import React from 'react';
import { DataRow } from '../types/data';
import { formatCurrency, formatDate } from '../utils/tableUtils';

interface TableRowProps {
  row: DataRow;
}

const TableRow: React.FC<TableRowProps> = ({ row }) => {
  return (
    <tr className="hover:bg-gray-50">
      {/* Patient */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm font-medium text-gray-900">
            {row.patient.firstName} {row.patient.lastName}
          </div>
          <div className="text-sm text-gray-500">
            ID: {row.patient.id}
          </div>
        </div>
      </td>

      {/* Service Date */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {formatDate(row.serviceDate)}
      </td>

      {/* Insurance Carrier */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm text-gray-900">{row.insuranceCarrier.name}</div>
          <div className="text-sm text-gray-500">{row.insuranceCarrier.plan}</div>
          {row.insuranceCarrier.isPrimary && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
              Primary
            </span>
          )}
        </div>
      </td>

      {/* Amount */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {formatCurrency(row.amount)}
      </td>

      {/* Status */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {row.status}
      </td>

      {/* Last Updated */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm text-gray-900">{formatDate(row.lastUpdated)}</div>
          <div className="text-sm text-gray-500">
            {row.lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </td>

      {/* User */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
            <span className="text-sm font-medium text-green-800">
              {row.user.initials}
            </span>
          </div>
        </div>
      </td>

      {/* Date Sent */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {formatDate(row.dateSent)}
      </td>

      {/* Date Sent Orig */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {formatDate(row.dateSentOrig)}
      </td>

      {/* PMS Sync Status */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
              {row.pmsSyncStatus}
            </span>
          </div>
          <div className="text-sm text-gray-500 mt-1">
            Status modified today
          </div>
        </div>
      </td>

      {/* Provider */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm font-medium text-gray-900">
            {row.provider.firstName} {row.provider.lastName}
          </div>
          <div className="text-sm text-gray-500">
            ID: {row.provider.id}
          </div>
        </div>
      </td>
    </tr>
  );
};

export default TableRow;
