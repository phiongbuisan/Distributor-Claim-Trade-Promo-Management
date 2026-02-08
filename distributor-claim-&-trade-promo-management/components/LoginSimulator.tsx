
import React from 'react';
import { UserRole, UserInfo } from '../types';

interface Props {
  onLogin: (user: UserInfo) => void;
}

const LoginSimulator: React.FC<Props> = ({ onLogin }) => {
  const testUsers: UserInfo[] = [
    { email: 'admin.sales@company.com', nama: 'Budi Sales Admin', role: UserRole.SALES_ADMIN, status: 'Active', username: 'sales_admin' },
    { email: 'admin.verif@company.com', nama: 'Siti Admin Verif', role: UserRole.ADMIN, status: 'Active', username: 'admin_verif' },
    { email: 'trade.deal@company.com', nama: 'Andi Trade Deal', role: UserRole.TRADE_DEAL, status: 'Active', username: 'trade_deal' },
    { email: 'manager.sales@company.com', nama: 'Robert Sales Mgr', role: UserRole.SALES_MGR, status: 'Active', username: 'sales_mgr' },
    { email: 'finance@company.com', nama: 'Linda Finance', role: UserRole.FINANCE_MGR, status: 'Active', username: 'finance_mgr' },
    { email: 'direktur@company.com', nama: 'Pak Bos Direktur', role: UserRole.DIREKTUR, status: 'Active', username: 'direktur' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-3.614A9.99 9.99 0 0010 11.22V7a3 3 0 013-3h4a3 3 0 013 3v4.22c0 3.187-1.478 6.03-3.788 7.846" />
            </svg>
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Login Simulator</h1>
          <p className="text-slate-500 text-sm mt-2">Pilih identitas untuk mengakses portal</p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {testUsers.map((user) => (
            <button
              key={user.email}
              onClick={() => onLogin(user)}
              className="group flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-indigo-600 hover:border-indigo-600 transition-all text-left"
            >
              <div>
                <p className="text-sm font-bold text-slate-800 group-hover:text-white">{user.nama}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase group-hover:text-indigo-200">{user.role.replace('_', ' ')}</p>
              </div>
              <svg className="w-5 h-5 text-slate-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginSimulator;
