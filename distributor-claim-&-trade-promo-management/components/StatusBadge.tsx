
import React from 'react';
import { ClaimStatus } from '../types';

const StatusBadge: React.FC<{ status: ClaimStatus }> = ({ status }) => {
  const styles: Record<ClaimStatus, string> = {
    [ClaimStatus.OPEN]: 'bg-blue-100 text-blue-700 border-blue-200',
    [ClaimStatus.ADMIN_VERIFIED]: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    [ClaimStatus.TRADE_CHECKED]: 'bg-purple-100 text-purple-700 border-purple-200',
    [ClaimStatus.SALES_APPROVED]: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    [ClaimStatus.FINANCE_APPROVED]: 'bg-teal-100 text-teal-700 border-teal-200',
    [ClaimStatus.COMPLETED]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    [ClaimStatus.REJECTED]: 'bg-rose-100 text-rose-700 border-rose-200',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${styles[status]}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

export default StatusBadge;
