
import React from 'react';
import { UserInfo } from '../types';

interface Props {
  user: UserInfo;
  syncing: boolean;
}

const Header: React.FC<Props> = ({ user, syncing }) => {
  return (
    <header className="h-24 bg-white border-b border-slate-100 px-10 flex items-center justify-between sticky top-0 z-20">
      <div>
        <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Portal Management</h2>
        <div className="flex items-center gap-2">
          <span className="text-xl font-black text-slate-800 tracking-tight">Dashboard Overview</span>
          {syncing && (
            <div className="flex items-center gap-2 text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full animate-pulse border border-indigo-100 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
              Syncing
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-black text-slate-800">{user.email}</p>
          <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Server Connection Stable</p>
        </div>
        <div className="h-10 w-[1px] bg-slate-100"></div>
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-sm">2</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
